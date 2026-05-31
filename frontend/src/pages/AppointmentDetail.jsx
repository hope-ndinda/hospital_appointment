import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Layout, PageHeader } from '../components/layout/Layout';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Select } from '../components/ui/Input';
import { showToast } from '../components/ui/Toaster';
import { formatDate, formatTime } from '../utils/helpers';

export default function AppointmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [appointment, setAppointment] = useState(null);
  const [slip, setSlip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  const canUpdateStatus = user?.role === 'ADMIN' || user?.role === 'DOCTOR';

  useEffect(() => {
    fetchAppointment();
  }, [id]);

  const fetchAppointment = async () => {
    try {
      const [aptRes, slipRes] = await Promise.all([
        api.get(`/appointments/${id}`),
        api.get(`/appointments/${id}/slip`),
      ]);
      setAppointment(aptRes.data);
      setSlip(slipRes.data);
      setNewStatus(aptRes.data.status);
    } catch (err) {
      showToast(toast, 'error', 'Not found', 'Appointment could not be loaded');
      navigate('/appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    setUpdating(true);
    try {
      const { data } = await api.put(`/appointments/${id}/status`, { status: newStatus });
      setAppointment(data.appointment);
      showToast(toast, 'success', 'Status updated', `Appointment is now ${newStatus.toLowerCase()}`);
    } catch (err) {
      showToast(toast, 'error', 'Update failed', err.response?.data?.message);
    } finally {
      setUpdating(false);
    }
  };

  const handlePrint = () => window.print();

  if (loading) {
    return (
      <Layout>
        <div className="space-y-4">
          <div className="skeleton h-8 w-64 rounded-xl" />
          <div className="skeleton h-96 rounded-2xl" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHeader
        title="Appointment Detail"
        subtitle={`Ref: ${appointment.id.slice(0, 8).toUpperCase()}`}
        action={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => navigate('/appointments')}>Back</Button>
            <Button variant="primary" onClick={handlePrint}>Print slip</Button>
          </div>
        }
      />

      <div className="grid lg:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-3 space-y-6"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg">Visit Information</h2>
                <Badge status={appointment.status} />
              </div>
            </CardHeader>
            <CardBody className="grid sm:grid-cols-2 gap-6">
              <InfoBlock label="Date" value={formatDate(appointment.appointmentDate)} mono />
              <InfoBlock label="Time" value={formatTime(appointment.appointmentTime)} mono accent />
              <InfoBlock label="Patient" value={`${appointment.patient.firstName} ${appointment.patient.lastName}`} />
              <InfoBlock label="Phone" value={appointment.patient.phone} mono />
              <InfoBlock label="Doctor" value={`Dr. ${appointment.doctor.firstName} ${appointment.doctor.lastName}`} />
              <InfoBlock label="Specialization" value={appointment.doctor.specialization} />
              {appointment.notes && (
                <div className="sm:col-span-2">
                  <InfoBlock label="Notes" value={appointment.notes} />
                </div>
              )}
            </CardBody>
          </Card>

          {canUpdateStatus && (
            <Card>
              <CardHeader>
                <h2 className="font-display font-bold text-lg">Update Status</h2>
              </CardHeader>
              <CardBody>
                <div className="flex gap-3">
                  <Select label="Status" value={newStatus} onChange={(e) => setNewStatus(e.target.value)} className="flex-1">
                    <option value="PENDING">Pending</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="CANCELLED">Cancelled</option>
                    <option value="COMPLETED">Completed</option>
                  </Select>
                  <div className="flex items-end">
                    <Button
                      variant="primary"
                      loading={updating}
                      disabled={newStatus === appointment.status}
                      onClick={handleStatusUpdate}
                    >
                      Update
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          )}
        </motion.div>

        {/* Appointment Slip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <Card className="print-slip">
            <CardHeader className="border-b-2 border-teal">
              <div className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-teal mx-auto mb-3 flex items-center justify-center">
                  <svg className="w-7 h-7 text-bone" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v12M8 10h8" />
                  </svg>
                </div>
                <h2 className="font-display font-bold text-teal text-lg">{slip?.hospital}</h2>
                <p className="text-xs text-[var(--color-text-muted)]">{slip?.location}</p>
              </div>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="text-center py-3 border-y border-dashed border-[var(--color-border)]">
                <p className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">Slip Number</p>
                <p className="font-mono text-2xl font-bold text-coral mt-1">{slip?.slipNumber}</p>
              </div>

              <SlipRow label="Patient" value={slip?.patientName} />
              <SlipRow label="Email" value={slip?.patientEmail} />
              <SlipRow label="Phone" value={slip?.patientPhone} />
              <SlipRow label="Doctor" value={slip?.doctorName} />
              <SlipRow label="Department" value={slip?.specialization} />
              <SlipRow label="Date" value={formatDate(slip?.appointmentDate)} />
              <SlipRow label="Time" value={slip?.appointmentTime} accent />

              <div className="flex justify-center pt-2">
                <Badge status={slip?.status} />
              </div>

              <p className="text-[10px] text-center text-[var(--color-text-muted)] pt-4">
                Please arrive 15 minutes early. Bring this slip and a valid ID.
              </p>
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}

function InfoBlock({ label, value, mono, accent }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1">{label}</p>
      <p className={`text-sm font-medium ${mono ? 'font-mono' : ''} ${accent ? 'text-coral' : 'text-[var(--color-text)]'}`}>
        {value}
      </p>
    </div>
  );
}

function SlipRow({ label, value, accent }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-[var(--color-text-muted)]">{label}</span>
      <span className={`text-sm font-medium ${accent ? 'font-mono text-coral' : ''}`}>{value}</span>
    </div>
  );
}
