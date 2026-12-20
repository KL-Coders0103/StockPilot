import React from 'react';
import EmptyState from './EmptyState';
import SkeletonLoader from './SkeletonLoader';

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

export interface SortState {
  key: string;
  direction: 'asc' | 'desc';
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T) => string;
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  sort?: SortState;
  onSortChange?: (sort: SortState) => void;
  onRowClick?: (row: T) => void;
  className?: string;
  skeletonRows?: number;
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
  loading = false,
  emptyTitle = 'No data',
  emptyDescription,
  emptyAction,
  sort,
  onSortChange,
  onRowClick,
  className = '',
  skeletonRows = 5,
}: DataTableProps<T>) {
  const handleSort = (col: Column<T>) => {
    if (!col.sortable || !onSortChange) return;
    const nextDir: 'asc' | 'desc' =
      sort?.key === col.key && sort.direction === 'asc' ? 'desc' : 'asc';
    onSortChange({ key: col.key, direction: nextDir });
  };

  const tableWrapClass =
    'overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]';
  const thClass =
    'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)] border-b border-[var(--color-border)] bg-[var(--color-surface-2)]';
  const tdClass =
    'px-4 py-3 text-sm text-[var(--color-text)] border-b border-[var(--color-border)]';

  if (loading) {
    return (
      <div className={`${tableWrapClass} ${className}`}>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  className={thClass}
                  style={{ width: c.width, textAlign: c.align }}
                >
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: skeletonRows }).map((_, i) => (
              <tr key={i}>
                {columns.map((c) => (
                  <td key={c.key} className={tdClass}>
                    <SkeletonLoader height="16px" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  return (
    <div className={`${tableWrapClass} ${className}`}>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {columns.map((col) => {
              const isActive = sort?.key === col.key;
              return (
                <th
                  key={col.key}
                  className={thClass}
                  style={{ width: col.width, textAlign: col.align }}
                  aria-sort={
                    isActive
                      ? sort.direction === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : col.sortable
                      ? 'none'
                      : undefined
                  }
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                      onClick={() => handleSort(col)}
                    >
                      {col.header}
                      <span className="text-xs" aria-hidden="true">
                        {isActive ? (sort.direction === 'asc' ? '▲' : '▼') : '↕'}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const key = rowKey(row);
            return (
              <tr
                key={key}
                className={`last:border-b-0 ${
                  onRowClick
                    ? 'cursor-pointer hover:bg-[var(--color-surface-2)] transition-colors'
                    : ''
                }`}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                onKeyDown={
                  onRowClick
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onRowClick(row);
                        }
                      }
                    : undefined
                }
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={tdClass}
                    style={{ textAlign: col.align }}
                  >
                    {col.render
                      ? col.render(row)
                      : String((row as Record<string, unknown>)[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;