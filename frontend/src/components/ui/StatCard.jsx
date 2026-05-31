import { motion } from 'framer-motion';

export default function StatCard({ label, value, trend, trendUp, icon, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className={`
        relative overflow-hidden rounded-2xl border border-[var(--color-border)]
        bg-[var(--color-card)] p-6 shadow-soft
        hover:-translate-y-0.5 hover:shadow-lift transition-all duration-200
        ${className}
      `}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
            {label}
          </p>
          <p className="font-mono text-4xl font-medium text-[var(--color-text)] tracking-tight">
            {value}
          </p>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trendUp ? 'text-emerald-600' : 'text-coral'}`}>
              <svg className={`w-3 h-3 ${trendUp ? '' : 'rotate-180'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              {trend}%
            </div>
          )}
        </div>
        {icon && (
          <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function StatCardSkeleton() {
  return <div className="skeleton h-32 rounded-2xl" />;
}
