import { STATUS_CONFIG } from '../../utils/helpers';

const colorClasses = {
  teal: 'bg-teal/10 text-teal dark:text-teal-300',
  coral: 'bg-coral/10 text-coral dark:text-coral-300',
  amber: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  emerald: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  gray: 'bg-gray-500/10 text-gray-600 dark:text-gray-400',
};

export default function Badge({ status, label, color, className = '' }) {
  const config = status ? STATUS_CONFIG[status] : null;
  const displayLabel = label || config?.label || status;
  const badgeColor = color || config?.color || 'gray';
  const dotColor = config?.dot || 'bg-gray-400';

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium
        ${colorClasses[badgeColor]} ${className}
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      {displayLabel}
    </span>
  );
}
