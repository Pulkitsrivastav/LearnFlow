import React from 'react';

const colorMap = {
  primary: 'bg-[var(--lf-primary)]',
  success: 'bg-[var(--lf-success)]',
  warning: 'bg-[var(--lf-warning)]',
  danger: 'bg-[var(--lf-danger)]',
};

const trackSizes = {
  sm: 'h-1.5',
  md: 'h-2.5',
};

function ProgressBar({
  value = 0,
  color = 'primary',
  size = 'md',
  showLabel = false,
  animated = false,
  className = '',
}) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[var(--lf-text-secondary)]">Progress</span>
          <span className="text-xs font-semibold text-[var(--lf-text)]">
            {Math.round(clamped)}%
          </span>
        </div>
      )}
      <div
        className={`
          w-full ${trackSizes[size] || trackSizes.md}
          bg-[var(--lf-hover)] rounded-full overflow-hidden
        `.trim()}
      >
        <div
          className={`
            h-full rounded-full
            ${colorMap[color] || colorMap.primary}
            transition-all duration-500 ease-out
            ${animated ? 'animate-pulse' : ''}
          `.trim()}
          style={{ width: `${clamped}%` }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
