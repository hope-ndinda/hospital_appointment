export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`
        bg-[var(--color-card)] rounded-2xl border border-[var(--color-border)]
        shadow-soft transition-all duration-200
        ${hover ? 'hover:-translate-y-0.5 hover:shadow-lift cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-6 pt-6 pb-2 ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return <div className={`px-6 py-4 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-6 pb-6 pt-2 border-t border-[var(--color-border)] ${className}`}>
      {children}
    </div>
  );
}
