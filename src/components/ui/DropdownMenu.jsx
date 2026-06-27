import React, { useState, useRef, useEffect, useCallback } from 'react';

function DropdownMenu({ trigger, items = [], align = 'right', className = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        close();
      }
    }
    function handleEscape(e) {
      if (e.key === 'Escape') close();
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, close]);

  return (
    <div ref={containerRef} className={`relative inline-flex ${className}`}>
      {/* Trigger */}
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>

      {/* Menu */}
      {isOpen && (
        <div
          className={`
            absolute top-full mt-2
            ${align === 'right' ? 'right-0' : 'left-0'}
            min-w-[200px] py-1.5
            bg-[var(--lf-card)] border border-[var(--lf-border)]
            rounded-xl shadow-[var(--lf-shadow-lg)]
            z-50
            animate-scale-in
            origin-top
          `.trim()}
          role="menu"
        >
          {items.map((item, idx) => {
            if (item.divider) {
              return (
                <div
                  key={`divider-${idx}`}
                  className="my-1.5 border-t border-[var(--lf-border)]"
                />
              );
            }

            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => {
                  item.onClick?.();
                  close();
                }}
                role="menuitem"
                className={`
                  w-full flex items-center gap-3
                  px-3.5 py-2 text-sm
                  transition-colors duration-100
                  cursor-pointer text-left
                  ${
                    item.danger
                      ? 'text-[var(--lf-danger)] hover:bg-[var(--lf-danger)]/8'
                      : 'text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] hover:text-[var(--lf-text)]'
                  }
                `.trim()}
              >
                {Icon && <Icon size={16} className="shrink-0" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default DropdownMenu;
