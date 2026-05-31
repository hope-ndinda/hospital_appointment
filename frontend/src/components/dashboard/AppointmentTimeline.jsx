import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import EmptyState from '../ui/EmptyState';
import { formatTime } from '../../utils/helpers';
import { SkeletonTable } from '../ui/Skeleton';

export default function AppointmentTimeline({ appointments, loading }) {
  if (loading) return <SkeletonTable rows={4} />;

  if (!appointments.length) {
    return (
      <EmptyState
        title="Clear schedule"
        description="No appointments scheduled for today. Book one to get started."
        actionLabel="Book appointment"
        onAction={() => window.location.href = '/book'}
        icon={
          <svg className="w-12 h-12 text-teal/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        }
      />
    );
  }

  const sorted = [...appointments].sort((a, b) =>
    a.appointmentTime.localeCompare(b.appointmentTime)
  );

  return (
    <div className="relative pl-8">
      {/* Vertical timeline line */}
      <div className="absolute left-3 top-2 bottom-2 w-px bg-teal/20" />

      <div className="space-y-4">
        {sorted.map((apt, i) => (
          <Link
            key={apt.id}
            to={`/appointments/${apt.id}`}
            className="relative flex gap-4 group"
          >
            {/* Timeline dot */}
            <div className={`
              absolute -left-5 top-3 w-3 h-3 rounded-full border-2 border-[var(--color-card)]
              ${apt.status === 'CONFIRMED' ? 'bg-teal' :
                apt.status === 'PENDING' ? 'bg-amber-400' :
                apt.status === 'COMPLETED' ? 'bg-emerald-400' : 'bg-coral'}
              group-hover:scale-125 transition-transform duration-150
            `} />

            <div className="flex-1 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]
              group-hover:-translate-y-0.5 group-hover:shadow-soft transition-all duration-200">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-sm text-coral font-medium">
                    {formatTime(apt.appointmentTime)}
                  </span>
                  <p className="font-display font-bold text-[var(--color-text)] mt-0.5">
                    {apt.patient.firstName} {apt.patient.lastName}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                    Dr. {apt.doctor.firstName} {apt.doctor.lastName} · {apt.doctor.specialization}
                  </p>
                </div>
                <Badge status={apt.status} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
