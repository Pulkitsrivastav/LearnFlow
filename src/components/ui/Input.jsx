import React, { useId } from 'react';

function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  disabled = false,
  className = '',
  ...rest
}) {
  const id = useId();

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-[var(--lf-text-secondary)]"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--lf-text-tertiary)] pointer-events-none">
            <Icon size={18} />
          </div>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`
            w-full h-10 px-3 text-sm
            bg-[var(--lf-input-bg)] text-[var(--lf-text)]
            placeholder:text-[var(--lf-text-tertiary)]
            border rounded-xl
            transition-all duration-200 ease-out
            focus:outline-none focus:ring-2 focus:ring-offset-0
            ${Icon ? 'pl-10' : ''}
            ${
              error
                ? 'border-[var(--lf-danger)] focus:ring-[var(--lf-danger)]/20 focus:border-[var(--lf-danger)]'
                : 'border-[var(--lf-border)] focus:ring-[var(--lf-primary)]/20 focus:border-[var(--lf-primary)]'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `.trim()}
          {...rest}
        />
      </div>
      {error && (
        <p className="text-xs text-[var(--lf-danger)] mt-0.5 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
