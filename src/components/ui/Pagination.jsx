import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function getPageNumbers(current, total) {
  const pages = [];
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
    return pages;
  }
  // Always show first, last, current, and neighbors
  pages.push(1);
  if (current > 3) pages.push('...');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
}

function Pagination({ currentPage, totalPages, onPageChange, className = '' }) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  const baseBtn = `
    inline-flex items-center justify-center
    w-9 h-9 text-sm font-medium rounded-lg
    transition-all duration-150
    select-none cursor-pointer
  `.trim();

  return (
    <nav
      className={`flex items-center gap-1 ${className}`}
      aria-label="Pagination"
    >
      <button
        onClick={() => onPageChange?.(currentPage - 1)}
        disabled={currentPage <= 1}
        className={`${baseBtn} text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] disabled:opacity-30 disabled:cursor-not-allowed`}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((page, idx) =>
        page === '...' ? (
          <span
            key={`ellipsis-${idx}`}
            className="w-9 h-9 inline-flex items-center justify-center text-sm text-[var(--lf-text-tertiary)] select-none"
          >
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange?.(page)}
            aria-current={page === currentPage ? 'page' : undefined}
            className={`
              ${baseBtn}
              ${
                page === currentPage
                  ? 'bg-[var(--lf-primary)] text-white'
                  : 'text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)]'
              }
            `.trim()}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange?.(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={`${baseBtn} text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] disabled:opacity-30 disabled:cursor-not-allowed`}
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}

export default Pagination;
