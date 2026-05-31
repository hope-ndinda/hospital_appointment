import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Layout, PageHeader } from '../components/layout/Layout';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Select, Textarea } from '../components/ui/Input';
import Button from '../components/ui/Button';
import { showToast } from '../components/ui/Toaster';
import { TIME_SLOTS, formatDateInput } from '../utils/helpers';

export default function BookAppointment() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: { appointmentDate: formatDateInput(new Date()) },
  });

  const watchDoctorId = watch('doctorId');
  const watchDate = watch('appointmentDate');

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (watchDoctorId) {
      setSelectedDoctor(doctors.find((d) => d.id === watchDoctorId));
    }
  }, [watchDoctorId, doctors]);

  const fetchData = async () => {
    try {
      const [patientsRes, doctorsRes] = await Promise.all([
        api.get('/patients', { params: { limit: 100 } }),
        api.get('/doctors', { params: { limit: 100 } }),
      ]);
      setPatients(patientsRes.data.data);
      setDoctors(doctorsRes.data.data);
    } catch (err) {
      showToast(toast, 'error', 'Error', 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (formData) => {
    setSubmitting(true);
    try {
      const { data } = await api.post('/appointments', formData);
      showToast(toast, 'success', 'Booked!', 'Appointment scheduled successfully');
      navigate(`/appointments/${data.appointment.id}`);
    } catch (err) {
      showToast(toast, 'error', 'Booking failed', err.response?.data?.message || 'Could not book appointment');
    } finally {
      setSubmitting(false);
    }
  };

  const getDayOfWeek = (dateStr) => {
    if (!dateStr) return null;
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    return days[new Date(dateStr).getDay()];
  };

  const selectedDay = getDayOfWeek(watchDate);
  const isDoctorAvailable = selectedDoctor && selectedDay &&
    selectedDoctor.availableDays.split(',').includes(selectedDay);

  return (
    <Layout>
      <PageHeader
        title="Book Appointment"
        subtitle="Schedule a new patient visit"
      />

      <div className="grid lg:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-3"
        >
          <Card>
            <CardHeader>
              <h2 className="font-display font-bold text-lg">Appointment Details</h2>
            </CardHeader>
            <CardBody>
              {loading ? (
                <div className="space-y-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="skeleton h-14 rounded-xl" />
                  ))}
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <Select label="Patient" error={errors.patientId?.message}
                    {...register('patientId', { required: 'Select a patient' })}>
                    <option value="">Choose patient...</option>
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.firstName} {p.lastName} — {p.phone}
                      </option>
                    ))}
                  </Select>

                  <Select label="Doctor" error={errors.doctorId?.message}
                    {...register('doctorId', { required: 'Select a doctor' })}>
                    <option value="">Choose doctor...</option>
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        Dr. {d.firstName} {d.lastName} — {d.specialization}
                      </option>
                    ))}
                  </Select>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1.5">
                        Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-teal/30"
                        {...register('appointmentDate', { required: 'Date is required' })}
                      />
                      {errors.appointmentDate && (
                        <p className="mt-1 text-xs text-coral">{errors.appointmentDate.message}</p>
                      )}
                    </div>

                    <Select label="Time" error={errors.appointmentTime?.message}
                      {...register('appointmentTime', { required: 'Select a time' })}>
                      <option value="">Choose time...</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </Select>
                  </div>

                  {selectedDoctor && selectedDay && !isDoctorAvailable && (
                    <div className="p-3 rounded-xl bg-coral/10 text-coral text-sm">
                      Dr. {selectedDoctor.lastName} is not available on {selectedDay}. Available: {selectedDoctor.availableDays}
                    </div>
                  )}

                  <Textarea label="Notes (optional)" {...register('notes')} />

                  <Button type="submit" loading={submitting} size="lg" className="w-full">
                    Confirm booking
                  </Button>
                </form>
              )}
            </CardBody>
          </Card>
        </motion.div>

        {/* Calendar preview side panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <Card className="sticky top-8">
            <CardHeader>
              <h2 className="font-display font-bold text-lg">Preview</h2>
            </CardHeader>
            <CardBody>
              {selectedDoctor ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-teal/5 border border-teal/10">
                    <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Doctor</p>
                    <p className="font-display font-bold">Dr. {selectedDoctor.firstName} {selectedDoctor.lastName}</p>
                    <p className="text-sm text-coral">{selectedDoctor.specialization}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-2">Available days</p>
                    <div className="grid grid-cols-7 gap-1">
                      {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day) => {
                        const available = selectedDoctor.availableDays.split(',').includes(day);
                        const isSelected = day === selectedDay;
                        return (
                          <div
                            key={day}
                            className={`text-center py-2 rounded-lg text-xs font-mono ${
                              isSelected ? 'bg-teal text-white ring-2 ring-teal/30' :
                              available ? 'bg-teal/10 text-teal' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                            }`}
                          >
                            {day.slice(0, 1)}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[var(--color-text-muted)] text-center py-8">
                  Select a doctor to see availability
                </p>
              )}
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
