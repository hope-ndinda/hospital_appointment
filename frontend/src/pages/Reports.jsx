import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip,
  PieChart, Pie, Cell, LineChart, Line,
} from 'recharts';
import api from '../services/api';
import { Layout, PageHeader } from '../components/layout/Layout';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Select } from '../components/ui/Input';
import Button from '../components/ui/Button';
import DataTable from '../components/ui/DataTable';
import Badge from '../components/ui/Badge';
import { showToast } from '../components/ui/Toaster';
import { formatDate } from '../utils/helpers';

const CHART_COLORS = ['#0D5C63', '#FF6B6B', '#59ADB7', '#F59E0B', '#10B981'];

const tabs = [
  { id: 'doctor', label: 'By Doctor' },
  { id: 'status', label: 'By Status' },
  { id: 'monthly', label: 'Monthly Count' },
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState('doctor');
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState(null);

  const [doctorFilters, setDoctorFilters] = useState({ doctorId: '', from: '', to: '' });
  const [statusFilter, setStatusFilter] = useState('PENDING');
  const [yearFilter, setYearFilter] = useState(new Date().getFullYear());

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    if (activeTab === 'monthly') fetchMonthlyReport();
  }, [activeTab, yearFilter]);

  const fetchDoctors = async () => {
    try {
      const { data } = await api.get('/doctors', { params: { limit: 100 } });
      setDoctors(data.data);
      if (data.data.length > 0) {
        setDoctorFilters((f) => ({ ...f, doctorId: data.data[0].id }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDoctorReport = async () => {
    if (!doctorFilters.doctorId) return;
    setLoading(true);
    try {
      const { data } = await api.get('/reports/by-doctor', { params: doctorFilters });
      setReportData(data);
    } catch (err) {
      showToast(toast, 'error', 'Error', 'Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const fetchStatusReport = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/reports/by-status', { params: { status: statusFilter } });
      setReportData(data);
    } catch (err) {
      showToast(toast, 'error', 'Error', 'Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const fetchMonthlyReport = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/reports/monthly-count', { params: { year: yearFilter } });
      setReportData(data);
    } catch (err) {
      showToast(toast, 'error', 'Error', 'Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = () => {
    if (activeTab === 'doctor') fetchDoctorReport();
    else if (activeTab === 'status') fetchStatusReport();
    else fetchMonthlyReport();
  };

  const statusBreakdownData = reportData?.statusBreakdown
    ? Object.entries(reportData.statusBreakdown).map(([name, value]) => ({ name, value }))
    : [];

  const appointmentColumns = [
    {
      key: 'date',
      label: 'Date',
      render: (row) => <span className="font-mono text-sm">{formatDate(row.appointmentDate)}</span>,
    },
    {
      key: 'patient',
      label: 'Patient',
      render: (row) => `${row.patient?.firstName || ''} ${row.patient?.lastName || ''}`,
    },
    {
      key: 'doctor',
      label: 'Doctor',
      render: (row) => row.doctor ? `Dr. ${row.doctor.lastName}` : '—',
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge status={row.status} />,
    },
  ];

  return (
    <Layout>
      <PageHeader title="Reports" subtitle="Analytics and appointment insights" />

      {/* Tab bar */}
      <div className="flex gap-1 p-1 rounded-2xl bg-teal/5 w-fit mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setReportData(null); }}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 min-h-[44px] active:scale-[0.98] ${
              activeTab === tab.id
                ? 'bg-teal text-white shadow-soft'
                : 'text-[var(--color-text-muted)] hover:text-teal'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardBody>
          {activeTab === 'doctor' && (
            <div className="grid sm:grid-cols-4 gap-4">
              <Select label="Doctor" value={doctorFilters.doctorId}
                onChange={(e) => setDoctorFilters({ ...doctorFilters, doctorId: e.target.value })}>
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>Dr. {d.firstName} {d.lastName}</option>
                ))}
              </Select>
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1.5">From</label>
                <input type="date" value={doctorFilters.from}
                  onChange={(e) => setDoctorFilters({ ...doctorFilters, from: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-teal/30" />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1.5">To</label>
                <input type="date" value={doctorFilters.to}
                  onChange={(e) => setDoctorFilters({ ...doctorFilters, to: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-teal/30" />
              </div>
              <div className="flex items-end">
                <Button variant="primary" className="w-full" onClick={handleGenerate} loading={loading}>
                  Generate
                </Button>
              </div>
            </div>
          )}

          {activeTab === 'status' && (
            <div className="grid sm:grid-cols-3 gap-4">
              <Select label="Status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="COMPLETED">Completed</option>
              </Select>
              <div className="sm:col-span-2 flex items-end">
                <Button variant="primary" onClick={handleGenerate} loading={loading}>Generate</Button>
              </div>
            </div>
          )}

          {activeTab === 'monthly' && (
            <div className="grid sm:grid-cols-3 gap-4">
              <Select label="Year" value={yearFilter} onChange={(e) => setYearFilter(Number(e.target.value))}>
                {[2024, 2025, 2026].map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </Select>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Results */}
      {loading && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="skeleton h-64 rounded-2xl" />
          <div className="skeleton h-64 rounded-2xl" />
        </div>
      )}

      {!loading && reportData && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          {activeTab === 'doctor' && (
            <>
              <div className="grid lg:grid-cols-3 gap-4">
                <StatMini label="Total Appointments" value={reportData.totalAppointments} />
                <StatMini label="Doctor" value={reportData.doctor?.name} />
                <StatMini label="Specialization" value={reportData.doctor?.specialization} />
              </div>
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader><h3 className="font-display font-bold">Status Breakdown</h3></CardHeader>
                  <CardBody>
                    <ResponsiveContainer width="100%" height={220}>
                      <PieChart>
                        <Pie data={statusBreakdownData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                          {statusBreakdownData.map((_, i) => (
                            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid var(--color-border)' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardBody>
                </Card>
                <Card>
                  <CardHeader><h3 className="font-display font-bold">Appointments</h3></CardHeader>
                  <CardBody>
                    <DataTable columns={appointmentColumns} data={reportData.appointments} />
                  </CardBody>
                </Card>
              </div>
            </>
          )}

          {activeTab === 'status' && (
            <>
              <StatMini label={`${statusFilter} Appointments`} value={reportData.total} large />
              <Card>
                <CardBody>
                  <DataTable columns={appointmentColumns} data={reportData.appointments} />
                </CardBody>
              </Card>
            </>
          )}

          {activeTab === 'monthly' && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold">{reportData.year} Monthly Overview</h3>
                  <span className="font-mono text-sm text-[var(--color-text-muted)]">
                    {reportData.totalAppointments} total
                  </span>
                </div>
              </CardHeader>
              <CardBody>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={reportData.monthlyData}>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid var(--color-border)' }} />
                    <Bar dataKey="total" fill="#0D5C63" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="confirmed" fill="#FF6B6B" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardBody>
            </Card>
          )}
        </motion.div>
      )}
    </Layout>
  );
}

function StatMini({ label, value, large }) {
  return (
    <div className="p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-soft">
      <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1">{label}</p>
      <p className={`font-mono font-medium ${large ? 'text-4xl text-teal' : 'text-lg'}`}>{value}</p>
    </div>
  );
}
