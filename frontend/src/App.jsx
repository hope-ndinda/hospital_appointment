import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import AppToaster from './components/ui/Toaster';
import ProtectedRoute, { PublicRoute } from './components/layout/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Doctors from './pages/Doctors';
import Patients from './pages/Patients';
import BookAppointment from './pages/BookAppointment';
import Appointments from './pages/Appointments';
import AppointmentDetail from './pages/AppointmentDetail';
import Reports from './pages/Reports';

function AnimatedPage({ children }) {
  const location = useLocation();
  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <>
      <AppToaster />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/login" element={
            <PublicRoute><AnimatedPage><Login /></AnimatedPage></PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute><AnimatedPage><Register /></AnimatedPage></PublicRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute><AnimatedPage><Dashboard /></AnimatedPage></ProtectedRoute>
          } />
          <Route path="/doctors" element={
            <ProtectedRoute><AnimatedPage><Doctors /></AnimatedPage></ProtectedRoute>
          } />
          <Route path="/patients" element={
            <ProtectedRoute><AnimatedPage><Patients /></AnimatedPage></ProtectedRoute>
          } />
          <Route path="/book" element={
            <ProtectedRoute><AnimatedPage><BookAppointment /></AnimatedPage></ProtectedRoute>
          } />
          <Route path="/appointments" element={
            <ProtectedRoute><AnimatedPage><Appointments /></AnimatedPage></ProtectedRoute>
          } />
          <Route path="/appointments/:id" element={
            <ProtectedRoute><AnimatedPage><AppointmentDetail /></AnimatedPage></ProtectedRoute>
          } />
          <Route path="/reports" element={
            <ProtectedRoute><AnimatedPage><Reports /></AnimatedPage></ProtectedRoute>
          } />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}
