import React from 'react';
import { Loader2 } from 'lucide-react';

const variants = {
  primary:
    'bg-[var(--lf-primary)] text-white hover:bg-[var(--lf-primary-hover)] focus-visible:ring-[var(--lf-primary)]',
  secondary:
    'bg-[var(--lf-input-bg)] text-[var(--lf-text)] border border-[var(--lf-border)] hover:border-[var(--lf-primary)] hover:bg-[var(--lf-hover)] focus-visible:ring-[var(--lf-primary)]',
  ghost:
    'bg-transparent text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] hover:text-[var(--lf-text)] focus-visible:ring-[var(--lf-primary)]',
  danger:
    'bg-[var(--lf-danger)] text-white hover:opacity-90 focus-visible:ring-[var(--lf-danger)]',
  success:
    'bg-[var(--lf-success)] text-white hover:opacity-90 focus-visible:ring-[var(--lf-success)]',
};

const sizes = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-xl',
};

const iconSizes = {
  sm: 14,
  md: 16,
  lg: 18,
};

function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loading = false,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`
        inline-flex items-center justify-center font-medium
        transition-all duration-200 ease-out
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
        focus-visible:ring-offset-[var(--lf-bg)]
        select-none whitespace-nowrap
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${isDisabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer active:scale-[0.97]'}
        ${className}
      `.trim()}
      {...rest}
    >
      {loading ? (
        <Loader2 size={iconSizes[size]} className="animate-spin shrink-0" />
      ) : Icon ? (
        <Icon size={iconSizes[size]} className="shrink-0" />
      ) : null}
      {children && <span>{children}</span>}
    </button>
  );
}

export default Button;
