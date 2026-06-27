import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

function Table({
  columns = [],
  data = [],
  onSort,
  sortKey,
  sortDirection,
  striped = false,
  className = '',
}) {
  const handleSort = (column) => {
    if (!column.sortable || !onSort) return;
    onSort(column.key);
  };

  const getSortIcon = (column) => {
    if (!column.sortable) return null;
    if (sortKey === column.key) {
      return sortDirection === 'asc' ? (
        <ArrowUp size={14} className="shrink-0" />
      ) : (
        <ArrowDown size={14} className="shrink-0" />
      );
    }
    return <ArrowUpDown size={14} className="shrink-0 opacity-40" />;
  };

  return (
    <div className={`w-full overflow-x-auto rounded-xl border border-[var(--lf-border)] ${className}`}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[var(--lf-border)]">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => handleSort(col)}
                className={`
                  px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider
                  text-[var(--lf-text-tertiary)]
                  bg-[var(--lf-bg)]
                  ${col.sortable ? 'cursor-pointer select-none hover:text-[var(--lf-text-secondary)]' : ''}
                  transition-colors duration-150
                `.trim()}
              >
                <div className="flex items-center gap-1.5">
                  <span>{col.label}</span>
                  {getSortIcon(col)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-12 text-center text-[var(--lf-text-tertiary)]"
              >
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => (
              <tr
                key={row.id ?? rowIdx}
                className={`
                  border-b border-[var(--lf-border-subtle)] last:border-b-0
                  hover:bg-[var(--lf-hover)]
                  transition-colors duration-100
                  ${striped && rowIdx % 2 === 1 ? 'bg-[var(--lf-bg)]' : 'bg-[var(--lf-card)]'}
                `.trim()}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-4 py-3 text-[var(--lf-text)] whitespace-nowrap"
                  >
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
