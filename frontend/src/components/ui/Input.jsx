import { forwardRef, useState } from 'react';

const Input = forwardRef(function Input(
  {
    label,
    error,
    className = '',
    id,
    type = 'text',
    onFocus,
    onBlur,
    ...props
  },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  const [focused, setFocused] = useState(false);
  const hasValue = props.value !== undefined && props.value !== '';

  return (
    <div className={`relative ${className}`}>
      <input
        ref={ref}
        id={inputId}
        type={type}
        placeholder=" "
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        className={`
          peer w-full px-4 pt-6 pb-2 rounded-xl
          bg-[var(--color-bg-secondary)] border border-[var(--color-border)]
          text-[var(--color-text)] font-body text-sm
          focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal/50
          transition-all duration-150
          ${error ? 'border-coral/50 focus:ring-coral/30' : ''}
        `}
        {...props}
      />
      {label && (
        <label
          htmlFor={inputId}
          className={`
            absolute left-4 transition-all duration-150 pointer-events-none
            text-[var(--color-text-muted)]
            ${focused || hasValue || props.defaultValue
              ? 'top-2 text-xs font-medium'
              : 'top-1/2 -translate-y-1/2 text-sm'}
          `}
        >
          {label}
        </label>
      )}
      {error && (
        <p className="mt-1.5 text-xs text-coral font-medium">{error}</p>
      )}
    </div>
  );
});

export default Input;

export const Select = forwardRef(function Select(
  { label, error, className = '', id, children, ...props },
  ref
) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={`relative ${className}`}>
      {label && (
        <label htmlFor={selectId} className="block text-xs font-medium text-[var(--color-text-muted)] mb-1.5">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        className={`
          w-full px-4 py-3 rounded-xl
          bg-[var(--color-bg-secondary)] border border-[var(--color-border)]
          text-[var(--color-text)] font-body text-sm
          focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal/50
          transition-all duration-150 appearance-none
          ${error ? 'border-coral/50' : ''}
        `}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p className="mt-1.5 text-xs text-coral font-medium">{error}</p>
      )}
    </div>
  );
});

export const Textarea = forwardRef(function Textarea(
  { label, error, className = '', id, ...props },
  ref
) {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={className}>
      {label && (
        <label htmlFor={textareaId} className="block text-xs font-medium text-[var(--color-text-muted)] mb-1.5">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        className={`
          w-full px-4 py-3 rounded-xl min-h-[100px]
          bg-[var(--color-bg-secondary)] border border-[var(--color-border)]
          text-[var(--color-text)] font-body text-sm resize-y
          focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal/50
          transition-all duration-150
          ${error ? 'border-coral/50' : ''}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-xs text-coral font-medium">{error}</p>
      )}
    </div>
  );
});
