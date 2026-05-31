import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Layout, PageHeader } from '../components/layout/Layout';
import { Card, CardBody } from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import { Select } from '../components/ui/Input';
import Button from '../components/ui/Button';
import { formatDate, formatTime, getTodayString } from '../utils/helpers';

export default function Appointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    doctorId: '',
    status: '',
    date: '',
  });
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [filters, page]);

  const fetchDoctors = async () => {
    try {
      const { data } = await api.get('/doctors', { params: { limit: 100 } });
      setDoctors(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 15 };
      if (filters.doctorId) params.doctorId = filters.doctorId;
      if (filters.status) params.status = filters.status;
      if (filters.date) params.date = filters.date;

      const { data } = await api.get('/appointments', { params });
      setAppointments(data.data);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: 'date',
      label: 'Date & Time',
      render: (row) => (
        <div>
          <p className="font-mono text-sm">{formatDate(row.appointmentDate)}</p>
          <p className="text-xs text-coral font-mono">{formatTime(row.appointmentTime)}</p>
        </div>
      ),
    },
    {
      key: 'patient',
      label: 'Patient',
      render: (row) => (
        <span className="font-medium">{row.patient.firstName} {row.patient.lastName}</span>
      ),
    },
    {
      key: 'doctor',
      label: 'Doctor',
      render: (row) => (
        <span className="text-sm">Dr. {row.doctor.lastName}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge status={row.status} />,
    },
    {
      key: 'id',
      label: 'Ref',
      render: (row) => (
        <span className="font-mono text-xs text-[var(--color-text-muted)]">
          {row.id.slice(0, 8).toUpperCase()}
        </span>
      ),
    },
  ];

  return (
    <Layout>
      <PageHeader
        title="Appointments"
        subtitle={pagination ? `${pagination.total} total appointments` : 'Loading...'}
        action={
          <Button variant="coral" onClick={() => navigate('/book')}>Book new</Button>
        }
      />

      {/* Filters */}
      <div className="grid sm:grid-cols-4 gap-3 mb-6">
        <Select label="Doctor" value={filters.doctorId}
          onChange={(e) => { setFilters({ ...filters, doctorId: e.target.value }); setPage(1); }}>
          <option value="">All doctors</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>Dr. {d.lastName}</option>
          ))}
        </Select>
        <Select label="Status" value={filters.status}
          onChange={(e) => { setFilters({ ...filters, status: e.target.value }); setPage(1); }}>
          <option value="">All statuses</option>
          <option value="PENDING">Pending</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="CANCELLED">Cancelled</option>
          <option value="COMPLETED">Completed</option>
        </Select>
        <div>
          <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1.5">Date</label>
          <input
            type="date"
            value={filters.date}
            onChange={(e) => { setFilters({ ...filters, date: e.target.value }); setPage(1); }}
            className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-teal/30"
          />
        </div>
        <div className="flex items-end">
          <Button variant="ghost" className="w-full" onClick={() => {
            setFilters({ doctorId: '', status: '', date: getTodayString() });
            setPage(1);
          }}>
            Today only
          </Button>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardBody>
            {!loading && appointments.length === 0 ? (
              <EmptyState
                title="No appointments found"
                description="Try adjusting your filters or book a new appointment."
                actionLabel="Book appointment"
                onAction={() => navigate('/book')}
              />
            ) : (
              <>
                <DataTable
                  columns={columns}
                  data={appointments}
                  loading={loading}
                  onRowClick={(row) => navigate(`/appointments/${row.id}`)}
                />
                {pagination && pagination.totalPages > 1 && (
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-[var(--color-border)]">
                    <p className="text-sm text-[var(--color-text-muted)]">
                      Page {pagination.page} of {pagination.totalPages}
                    </p>
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm" disabled={!pagination.hasPrev}
                        onClick={() => setPage(page - 1)}>Previous</Button>
                      <Button variant="secondary" size="sm" disabled={!pagination.hasNext}
                        onClick={() => setPage(page + 1)}>Next</Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardBody>
        </Card>
      </motion.div>
    </Layout>
  );
}
