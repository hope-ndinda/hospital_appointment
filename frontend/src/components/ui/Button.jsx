const variants = {
  primary:
    'bg-teal text-white hover:bg-teal-600 active:scale-[0.98] shadow-soft hover:shadow-lift focus:ring-2 focus:ring-teal/40 focus:ring-offset-2',
  secondary:
    'border border-teal/30 text-teal dark:text-teal-300 bg-transparent hover:bg-teal/5 active:scale-[0.98] focus:ring-2 focus:ring-teal/30',
  ghost:
    'text-teal dark:text-teal-300 hover:bg-teal/10 active:scale-[0.98] focus:ring-2 focus:ring-teal/20',
  coral:
    'bg-coral text-white hover:bg-coral-500 active:scale-[0.98] shadow-soft focus:ring-2 focus:ring-coral/40',
  danger:
    'bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 active:scale-[0.98]',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-xl min-h-[36px]',
  md: 'px-5 py-2.5 text-sm font-medium rounded-xl min-h-[44px]',
  lg: 'px-6 py-3 text-base font-medium rounded-2xl min-h-[48px]',
  icon: 'p-2.5 rounded-xl min-h-[44px] min-w-[44px] flex items-center justify-center',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        transition-all duration-150 ease-out
        disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
