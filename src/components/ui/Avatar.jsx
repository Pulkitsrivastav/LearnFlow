import React, { useState } from 'react';

const sizeMap = {
  sm: { container: 'w-8 h-8', text: 'text-xs', dot: 'w-2 h-2 border' },
  md: { container: 'w-10 h-10', text: 'text-sm', dot: 'w-2.5 h-2.5 border-2' },
  lg: { container: 'w-12 h-12', text: 'text-base', dot: 'w-3 h-3 border-2' },
  xl: { container: 'w-16 h-16', text: 'text-lg', dot: 'w-3.5 h-3.5 border-2' },
};

const statusColors = {
  online: 'bg-[var(--lf-success)]',
  offline: 'bg-[var(--lf-text-tertiary)]',
  away: 'bg-[var(--lf-warning)]',
};

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

// Deterministic color from name string
function getColor(name) {
  const colors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e',
    '#f97316', '#eab308', '#22c55e', '#14b8a6',
    '#06b6d4', '#3b82f6',
  ];
  if (!name) return colors[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function Avatar({ src, name, size = 'md', status, className = '', ...rest }) {
  const [imgError, setImgError] = useState(false);
  const s = sizeMap[size] || sizeMap.md;
  const showImage = src && !imgError;

  return (
    <div className={`relative inline-flex shrink-0 ${className}`} {...rest}>
      <div
        className={`
          ${s.container} rounded-full overflow-hidden
          flex items-center justify-center font-semibold
          select-none
        `.trim()}
        style={!showImage ? { backgroundColor: getColor(name), color: '#fff' } : undefined}
      >
        {showImage ? (
          <img
            src={src}
            alt={name || 'Avatar'}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className={s.text}>{getInitials(name)}</span>
        )}
      </div>
      {status && (
        <span
          className={`
            absolute bottom-0 right-0
            ${s.dot} rounded-full
            border-[var(--lf-card)]
            ${statusColors[status] || statusColors.offline}
          `.trim()}
        />
      )}
    </div>
  );
}

export default Avatar;
