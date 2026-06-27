import React from 'react';

function Tabs({ tabs = [], activeTab, onChange, className = '' }) {
  return (
    <div
      className={`flex items-center gap-1 border-b border-[var(--lf-border)] ${className}`}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange?.(tab.id)}
            className={`
              relative flex items-center gap-2
              px-4 py-2.5
              text-sm font-medium
              transition-colors duration-200
              cursor-pointer select-none
              -mb-px
              ${
                isActive
                  ? 'text-[var(--lf-primary)]'
                  : 'text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text-secondary)]'
              }
            `.trim()}
          >
            {Icon && <Icon size={16} className="shrink-0" />}
            <span>{tab.label}</span>
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--lf-primary)] rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
