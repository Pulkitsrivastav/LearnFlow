import React, { useState, useRef, useEffect, useId, useCallback } from 'react';
import { ChevronDown, Check } from 'lucide-react';

function Select({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Select an option',
  error,
  disabled = false,
  className = '',
}) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((o) => o.value === value);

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

  const handleSelect = (option) => {
    onChange?.(option.value);
    close();
  };

  return (
    <div ref={containerRef} className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-[var(--lf-text-secondary)]"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {/* Trigger */}
        <button
          id={id}
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={`
            w-full h-10 px-3 pr-10
            flex items-center
            bg-[var(--lf-input-bg)] text-sm text-left
            border rounded-xl
            transition-all duration-200
            cursor-pointer
            ${
              error
                ? 'border-[var(--lf-danger)]'
                : isOpen
                ? 'border-[var(--lf-primary)] ring-2 ring-[var(--lf-primary)]/20'
                : 'border-[var(--lf-border)]'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `.trim()}
        >
          <span
            className={
              selectedOption
                ? 'text-[var(--lf-text)]'
                : 'text-[var(--lf-text-tertiary)]'
            }
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown
            size={16}
            className={`
              absolute right-3 top-1/2 -translate-y-1/2
              text-[var(--lf-text-tertiary)]
              transition-transform duration-200
              ${isOpen ? 'rotate-180' : ''}
            `.trim()}
          />
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div
            className="
              absolute z-50 top-full mt-1.5 left-0 right-0
              max-h-60 overflow-y-auto
              bg-[var(--lf-card)] border border-[var(--lf-border)]
              rounded-xl shadow-[var(--lf-shadow-lg)]
              py-1.5
              animate-scale-in origin-top
            "
          >
            {options.length === 0 ? (
              <div className="px-3 py-4 text-sm text-[var(--lf-text-tertiary)] text-center">
                No options available
              </div>
            ) : (
              options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option)}
                    className={`
                      w-full flex items-center justify-between
                      px-3 py-2 text-sm text-left
                      transition-colors duration-100
                      cursor-pointer
                      ${
                        isSelected
                          ? 'text-[var(--lf-primary)] bg-[var(--lf-primary)]/5'
                          : 'text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] hover:text-[var(--lf-text)]'
                      }
                    `.trim()}
                  >
                    <span>{option.label}</span>
                    {isSelected && <Check size={14} className="shrink-0" />}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-[var(--lf-danger)] mt-0.5 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
}

export default Select;
