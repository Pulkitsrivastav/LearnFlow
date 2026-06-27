import React from 'react';
import Button from './Button';

function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className = '',
}) {
  return (
    <div
      className={`
        flex flex-col items-center justify-center
        py-16 px-8 text-center
        animate-fade-in
        ${className}
      `.trim()}
    >
      {Icon && (
        <div className="mb-4 p-4 rounded-2xl bg-[var(--lf-hover)]">
          <Icon size={40} className="text-[var(--lf-text-tertiary)]" strokeWidth={1.5} />
        </div>
      )}
      {title && (
        <h3 className="text-lg font-semibold text-[var(--lf-text)] mb-2">{title}</h3>
      )}
      {description && (
        <p className="text-sm text-[var(--lf-text-secondary)] max-w-sm leading-relaxed mb-6">
          {description}
        </p>
      )}
      {action && (
        <Button variant="primary" size="md" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;
