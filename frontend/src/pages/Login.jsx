import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { showToast } from '../components/ui/Toaster';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { email: 'admin@ubuzima.rw', password: 'admin123' },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      showToast(toast, 'success', 'Welcome back', 'Signed in to UBUZIMA HEALTH');
      navigate('/dashboard');
    } catch (err) {
      showToast(toast, 'error', 'Login failed', err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-[var(--color-bg)]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-8">
            <div className="w-12 h-12 rounded-2xl bg-teal flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-bone" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v12M8 10h8" />
              </svg>
            </div>
            <h1 className="font-display font-bold text-3xl text-[var(--color-text)]">Sign in</h1>
            <p className="text-[var(--color-text-muted)] mt-2">
              UBUZIMA HEALTH LTD · Kigali, Rwanda
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              error={errors.email?.message}
              {...register('email', { required: 'Email is required' })}
            />
            <Input
              label="Password"
              type="password"
              error={errors.password?.message}
              {...register('password', { required: 'Password is required' })}
            />
            <Button type="submit" loading={loading} className="w-full" size="lg">
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-sm text-[var(--color-text-muted)] text-center">
            No account?{' '}
            <Link to="/register" className="text-teal font-medium hover:underline">
              Create one
            </Link>
          </p>

          <div className="mt-8 p-4 rounded-2xl bg-teal/5 border border-teal/10">
            <p className="text-xs font-medium text-teal mb-2">Demo credentials</p>
            <p className="text-xs text-[var(--color-text-muted)] font-mono">admin@ubuzima.rw / admin123</p>
            <p className="text-xs text-[var(--color-text-muted)] font-mono">reception@ubuzima.rw / reception123</p>
          </div>
        </motion.div>
      </div>

      {/* Right: Domain illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-teal">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 800 800">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="#F9F6F0" />
            </pattern>
            <rect width="800" height="800" fill="url(#grid)" />
          </svg>
        </div>
        <div className="relative z-10 flex flex-col justify-center p-16 text-bone">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <p className="text-coral font-medium text-sm uppercase tracking-widest mb-4">Healthcare Excellence</p>
            <h2 className="font-display font-bold text-5xl leading-tight mb-6">
              Care that<br />starts with<br />a calendar
            </h2>
            <p className="text-teal-100 text-lg max-w-md leading-relaxed">
              Manage appointments, doctors, and patients — all from one timeline-first interface built for Kigali's leading health facility.
            </p>
          </motion.div>

          {/* Timeline preview */}
          <div className="mt-12 space-y-3">
            {[
              { time: '09:00', patient: 'Eric M.', status: 'Confirmed' },
              { time: '10:30', patient: 'Marie C.', status: 'Pending' },
              { time: '14:00', patient: 'David N.', status: 'Confirmed' },
            ].map((apt, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
              >
                <span className="font-mono text-sm text-coral">{apt.time}</span>
                <span className="flex-1 text-sm">{apt.patient}</span>
                <span className="text-xs px-2 py-1 rounded-full bg-white/10">{apt.status}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
