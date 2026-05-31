import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Layout, PageHeader, CommandSearch } from '../components/layout/Layout';
import { Card, CardBody } from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { showToast } from '../components/ui/Toaster';
import { formatDate } from '../utils/helpers';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    fetchPatients();
  }, [search]);

  const fetchPatients = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/patients', { params: { search, limit: 50 } });
      setPatients(data.data);
    } catch (err) {
      showToast(toast, 'error', 'Error', 'Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (formData) => {
    setSubmitting(true);
    try {
      await api.post('/patients', formData);
      showToast(toast, 'success', 'Patient registered', `${formData.firstName} ${formData.lastName} added`);
      reset();
      setModalOpen(false);
      fetchPatients();
    } catch (err) {
      showToast(toast, 'error', 'Error', err.response?.data?.message || 'Failed to register patient');
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Patient',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-coral/10 text-coral font-display font-bold text-sm flex items-center justify-center">
            {row.firstName[0]}{row.lastName[0]}
          </div>
          <div>
            <p className="font-medium">{row.firstName} {row.lastName}</p>
            <p className="text-xs text-[var(--color-text-muted)] font-mono">{row.phone}</p>
          </div>
        </div>
      ),
    },
    { key: 'email', label: 'Email' },
    {
      key: 'dateOfBirth',
      label: 'Date of Birth',
      render: (row) => <span className="font-mono text-sm">{formatDate(row.dateOfBirth)}</span>,
    },
    {
      key: 'appointments',
      label: 'Visits',
      render: (row) => (
        <span className="font-mono text-sm">{row._count?.appointments || 0}</span>
      ),
    },
  ];

  return (
    <Layout>
      <PageHeader
        title="Patients"
        subtitle={`${patients.length} registered patients`}
        action={<Button variant="primary" onClick={() => setModalOpen(true)}>Register patient</Button>}
      />

      <div className="mb-6">
        <CommandSearch value={search} onChange={setSearch} placeholder="Search patients..." />
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardBody>
            {!loading && patients.length === 0 ? (
              <EmptyState
                title="No patients yet"
                description="Register your first patient to begin booking appointments."
                actionLabel="Register patient"
                onAction={() => setModalOpen(true)}
              />
            ) : (
              <DataTable columns={columns} data={patients} loading={loading} />
            )}
          </CardBody>
        </Card>
      </motion.div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Register Patient"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={submitting} onClick={handleSubmit(onSubmit)}>Save patient</Button>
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
          <Input label="Email" type="email" error={errors.email?.message}
            {...register('email', { required: 'Required' })} />
          <Input label="Phone" error={errors.phone?.message}
            {...register('phone', { required: 'Required' })} />
          <Input label="Date of birth" type="date" error={errors.dateOfBirth?.message}
            {...register('dateOfBirth', { required: 'Required' })} />
        </form>
      </Modal>
    </Layout>
  );
}
