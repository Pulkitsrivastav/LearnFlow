import React from 'react';

function Card({
  children,
  className = '',
  hover = false,
  padding = 'p-6',
  onClick,
  ...rest
}) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl
        ${padding}
        transition-all duration-200 ease-out
        ${hover ? 'hover:border-[var(--lf-primary)] hover:shadow-[var(--lf-shadow)] cursor-pointer' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Card;
