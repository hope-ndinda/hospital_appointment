export const formatDate = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-RW', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatTime = (time) => time || '—';

export const formatDateInput = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

export const getTodayString = () => new Date().toISOString().split('T')[0];

export const getInitials = (firstName, lastName) => {
  return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
};

export const STATUS_CONFIG = {
  PENDING: { label: 'Pending', color: 'amber', dot: 'bg-amber-400' },
  CONFIRMED: { label: 'Confirmed', color: 'teal', dot: 'bg-teal-400' },
  CANCELLED: { label: 'Cancelled', color: 'coral', dot: 'bg-coral-400' },
  COMPLETED: { label: 'Completed', color: 'emerald', dot: 'bg-emerald-400' },
};

export const DAYS_MAP = {
  MON: 'Monday',
  TUE: 'Tuesday',
  WED: 'Wednesday',
  THU: 'Thursday',
  FRI: 'Friday',
  SAT: 'Saturday',
  SUN: 'Sunday',
};

export const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
];
