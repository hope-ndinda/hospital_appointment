import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Input, { Select } from '../components/ui/Input';
import Button from '../components/ui/Button';
import { showToast } from '../components/ui/Toaster';

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await registerUser(data);
      showToast(toast, 'success', 'Account created', 'Welcome to UBUZIMA HEALTH');
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed';
      showToast(toast, 'error', 'Registration failed', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-teal-700 to-teal-900">
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <svg className="w-96 h-96" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="80" stroke="#FF6B6B" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="60" stroke="#F9F6F0" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="40" stroke="#FF6B6B" strokeWidth="0.5" />
            <path d="M100 20v160M20 100h160" stroke="#F9F6F0" strokeWidth="0.5" />
          </svg>
        </div>
        <div className="relative z-10 flex flex-col justify-center p-16 text-bone">
          <h2 className="font-display font-bold text-4xl mb-4">Join the team</h2>
          <p className="text-teal-100 text-lg max-w-md">
            Register as staff to manage appointments, patients, and reports at UBUZIMA HEALTH LTD.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-[var(--color-bg)]">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-8">
            <h1 className="font-display font-bold text-3xl text-[var(--color-text)]">Create account</h1>
            <p className="text-[var(--color-text-muted)] mt-2">Staff registration for UBUZIMA HEALTH</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="First name" error={errors.firstName?.message}
                {...register('firstName', { required: 'Required' })} />
              <Input label="Last name" error={errors.lastName?.message}
                {...register('lastName', { required: 'Required' })} />
            </div>
            <Input label="Email address" type="email" error={errors.email?.message}
              {...register('email', { required: 'Required' })} />
            <Input label="Password" type="password" error={errors.password?.message}
              {...register('password', { required: 'Required', minLength: { value: 6, message: 'Min 6 characters' } })} />
            <Select label="Role" error={errors.role?.message}
              {...register('role', { required: 'Required' })}>
              <option value="RECEPTIONIST">Receptionist</option>
              <option value="DOCTOR">Doctor</option>
              <option value="ADMIN">Admin</option>
            </Select>
            <Button type="submit" loading={loading} className="w-full" size="lg">
              Create account
            </Button>
          </form>

          <p className="mt-6 text-sm text-[var(--color-text-muted)] text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-teal font-medium hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
