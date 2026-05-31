import { Toaster } from 'react-hot-toast';

export default function AppToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: 'var(--color-card)',
          color: 'var(--color-text)',
          border: '1px solid var(--color-border)',
          borderRadius: '16px',
          padding: '16px',
          boxShadow: '0 12px 40px rgb(0 0 0 / 0.08)',
          fontFamily: 'Inter, system-ui, sans-serif',
        },
        success: {
          iconTheme: { primary: '#0D5C63', secondary: '#F9F6F0' },
        },
        error: {
          iconTheme: { primary: '#FF6B6B', secondary: '#FFF0F0' },
        },
      }}
    />
  );
}

export function showToast(toast, type, title, description) {
  toast.custom((t) => (
    <div
      className={`
        ${t.visible ? 'animate-slide-up' : 'opacity-0'}
        max-w-sm w-full rounded-2xl border border-[var(--color-border)]
        bg-[var(--color-card)] shadow-lift p-4 flex gap-3
      `}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
        type === 'success' ? 'bg-teal/10 text-teal' : 'bg-coral/10 text-coral'
      }`}>
        {type === 'success' ? (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
      </div>
      <div className="flex-1">
        <p className="font-display font-bold text-sm text-[var(--color-text)]">{title}</p>
        {description && (
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{description}</p>
        )}
      </div>
      <button onClick={() => toast.dismiss(t.id)} className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  ));
}
