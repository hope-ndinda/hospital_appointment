import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import api from '../services/api';
import { Layout, PageHeader } from '../components/layout/Layout';
import StatCard, { StatCardSkeleton } from '../components/ui/StatCard';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { formatDate, formatTime, getTodayString } from '../utils/helpers';
import AppointmentTimeline from '../components/dashboard/AppointmentTimeline';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [stats, setStats] = useState({ pending: 0, confirmed: 0, total: 0, completed: 0 });
  const [monthlyData, setMonthlyData] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const today = getTodayString();
      const year = new Date().getFullYear();

      const [todayRes, pendingRes, confirmedRes, completedRes, monthlyRes] = await Promise.all([
        api.get('/appointments', { params: { date: today, limit: 20 } }),
        api.get('/appointments', { params: { status: 'PENDING', limit: 1 } }),
        api.get('/appointments', { params: { status: 'CONFIRMED', limit: 1 } }),
        api.get('/appointments', { params: { status: 'COMPLETED', limit: 1 } }),
        api.get('/reports/monthly-count', { params: { year } }),
      ]);

      setTodayAppointments(todayRes.data.data);
      setStats({
        pending: pendingRes.data.pagination.total,
        confirmed: confirmedRes.data.pagination.total,
        completed: completedRes.data.pagination.total,
        total: todayRes.data.pagination.total,
      });
      setMonthlyData(monthlyRes.data.monthlyData.slice(0, 6));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <PageHeader
        title="Today's Schedule"
        subtitle={formatDate(new Date())}
        action={
          <Link to="/book">
            <Button variant="coral">Book appointment</Button>
          </Link>
        }
      />

      {/* Bento KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {loading ? (
          [...Array(4)].map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard label="Today" value={stats.total} delay={0} className="col-span-1"
              icon={<CalendarMini />} />
            <StatCard label="Pending" value={stats.pending} delay={0.05} trend={12} trendUp={false}
              icon={<PendingMini />} />
            <StatCard label="Confirmed" value={stats.confirmed} delay={0.1} trend={8} trendUp
              icon={<ConfirmedMini />} />
            <StatCard label="Completed" value={stats.completed} delay={0.15}
              icon={<CompletedMini />} />
          </>
        )}
      </div>

      {/* Asymmetric bento layout */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Timeline - larger */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg">Appointment Timeline</h2>
                <Link to="/appointments" className="text-sm text-teal hover:underline">View all</Link>
              </div>
            </CardHeader>
            <CardBody>
              <AppointmentTimeline appointments={todayAppointments} loading={loading} />
            </CardBody>
          </Card>
        </motion.div>

        {/* Chart - smaller */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card className="h-full">
            <CardHeader>
              <h2 className="font-display font-bold text-lg">Monthly Volume</h2>
            </CardHeader>
            <CardBody>
              {loading ? (
                <div className="skeleton h-48 rounded-xl" />
              ) : (
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0D5C63" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#0D5C63" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{
                        background: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                    />
                    <Area type="monotone" dataKey="total" stroke="#0D5C63" fill="url(#tealGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardBody>
          </Card>
        </motion.div>
      </div>

      {/* Quick list */}
      {!loading && todayAppointments.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6"
        >
          <Card>
            <CardHeader>
              <h2 className="font-display font-bold text-lg">Up Next</h2>
            </CardHeader>
            <CardBody className="space-y-2">
              {todayAppointments.slice(0, 3).map((apt) => (
                <Link
                  key={apt.id}
                  to={`/appointments/${apt.id}`}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-teal/5 transition-colors"
                >
                  <span className="font-mono text-sm text-coral w-14">{formatTime(apt.appointmentTime)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {apt.patient.firstName} {apt.patient.lastName}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Dr. {apt.doctor.lastName} · {apt.doctor.specialization}
                    </p>
                  </div>
                  <Badge status={apt.status} />
                </Link>
              ))}
            </CardBody>
          </Card>
        </motion.div>
      )}
    </Layout>
  );
}

function CalendarMini() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function PendingMini() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ConfirmedMini() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CompletedMini() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
