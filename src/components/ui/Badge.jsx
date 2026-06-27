import React from 'react';

const variantStyles = {
  default:
    'bg-[var(--lf-hover)] text-[var(--lf-text-secondary)]',
  success:
    'bg-[var(--lf-success)]/10 text-[var(--lf-success)]',
  warning:
    'bg-[var(--lf-warning)]/10 text-[var(--lf-warning)]',
  danger:
    'bg-[var(--lf-danger)]/10 text-[var(--lf-danger)]',
  info:
    'bg-[var(--lf-primary)]/10 text-[var(--lf-primary)]',
  accent:
    'bg-[var(--lf-accent)]/10 text-[var(--lf-accent)]',
};

function Badge({ children, variant = 'default', className = '', ...rest }) {
  return (
    <span
      className={`
        inline-flex items-center
        px-2.5 py-0.5
        text-xs font-medium leading-5
        rounded-full whitespace-nowrap
        ${variantStyles[variant] || variantStyles.default}
        ${className}
      `.trim()}
      {...rest}
    >
      {children}
    </span>
  );
}

export default Badge;
