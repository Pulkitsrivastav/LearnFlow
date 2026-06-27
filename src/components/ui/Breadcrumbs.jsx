import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';

function Breadcrumbs({ items = [], className = '' }) {
  if (items.length === 0) return null;

  return (
    <nav className={`flex items-center gap-1.5 ${className}`} aria-label="Breadcrumb">
      <ol className="flex items-center gap-1.5 list-none p-0 m-0">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  size={14}
                  className="text-[var(--lf-text-tertiary)] shrink-0"
                />
              )}
              {isLast || !item.href ? (
                <span
                  className={`text-sm ${
                    isLast
                      ? 'font-medium text-[var(--lf-text)]'
                      : 'text-[var(--lf-text-tertiary)]'
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className="text-sm text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text)] transition-colors duration-150"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
