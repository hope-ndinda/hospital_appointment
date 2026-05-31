import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Layout, PageHeader, CommandSearch } from '../components/layout/Layout';
import { Card, CardBody } from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import Modal from '../components/ui/Modal';
import Input, { Select } from '../components/ui/Input';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { showToast } from '../components/ui/Toaster';
import { DAYS_MAP } from '../utils/helpers';

const DAY_OPTIONS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedDays, setSelectedDays] = useState([]);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    fetchDoctors();
  }, [search]);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/doctors', { params: { search, limit: 50 } });
      setDoctors(data.data);
    } catch (err) {
      showToast(toast, 'error', 'Error', 'Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const onSubmit = async (formData) => {
    if (selectedDays.length === 0) {
      showToast(toast, 'error', 'Validation', 'Select at least one available day');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/doctors', {
        ...formData,
        availableDays: selectedDays.join(','),
      });
      showToast(toast, 'success', 'Doctor added', `${formData.firstName} ${formData.lastName} registered`);
      reset();
      setSelectedDays([]);
      setModalOpen(false);
      fetchDoctors();
    } catch (err) {
      showToast(toast, 'error', 'Error', err.response?.data?.message || 'Failed to add doctor');
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Doctor',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal/10 text-teal font-display font-bold text-sm flex items-center justify-center">
            {row.firstName[0]}{row.lastName[0]}
          </div>
          <div>
            <p className="font-medium">Dr. {row.firstName} {row.lastName}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'specialization',
      label: 'Specialization',
      render: (row) => (
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-coral/10 text-coral">
          {row.specialization}
        </span>
      ),
    },
    {
      key: 'availableDays',
      label: 'Available',
      render: (row) => (
        <div className="flex flex-wrap gap-1">
          {row.availableDays.split(',').map((d) => (
            <span key={d} className="text-xs font-mono px-1.5 py-0.5 rounded bg-teal/5 text-teal">
              {d}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: 'appointments',
      label: 'Appointments',
      render: (row) => (
        <span className="font-mono text-sm">{row._count?.appointments || 0}</span>
      ),
    },
  ];

  return (
    <Layout>
      <PageHeader
        title="Doctors"
        subtitle={`${doctors.length} specialists on staff`}
        action={<Button variant="primary" onClick={() => setModalOpen(true)}>Add doctor</Button>}
      />

      <div className="mb-6">
        <CommandSearch value={search} onChange={setSearch} placeholder="Search doctors..." />
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardBody>
            {!loading && doctors.length === 0 ? (
              <EmptyState
                title="No doctors yet"
                description="Register your first doctor to start booking appointments."
                actionLabel="Add doctor"
                onAction={() => setModalOpen(true)}
              />
            ) : (
              <DataTable columns={columns} data={doctors} loading={loading} />
            )}
          </CardBody>
        </Card>
      </motion.div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Register Doctor"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={submitting} onClick={handleSubmit(onSubmit)}>Save doctor</Button>
          </>
        }
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="First name" error={errors.firstName?.message}
              {...register('firstName', { required: 'Required' })} />
            <Input label="Last name" error={errors.lastName?.message}
              {...register('lastName', { required: 'Required' })} />
          </div>
          <Input label="Specialization" error={errors.specialization?.message}
            {...register('specialization', { required: 'Required' })} />
          <Input label="Email" type="email" error={errors.email?.message}
            {...register('email', { required: 'Required' })} />
          <div>
            <p className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Available days</p>
            <div className="flex flex-wrap gap-2">
              {DAY_OPTIONS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 active:scale-[0.98] ${
                    selectedDays.includes(day)
                      ? 'bg-teal text-white'
                      : 'bg-teal/5 text-teal hover:bg-teal/10'
                  }`}
                >
                  {DAYS_MAP[day]?.slice(0, 3) || day}
                </button>
              ))}
            </div>
          </div>
        </form>
      </Modal>
    </Layout>
  );
}
