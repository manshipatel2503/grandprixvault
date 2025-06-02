import { ChevronsDown, ChevronsUp, ChevronsUpDown } from 'lucide-react';
import React, { useState } from 'react';

type SortDirection = 'asc' | 'desc' | null;

export interface TableColumn<T, K extends keyof T = keyof T> {
  key: K;
  label: string;
  sortable?: boolean;
  render?: (value: T[K], row: T) => React.ReactNode;
  sortBy?: (row: T) => string | number | boolean | null | undefined;
}

interface DataTableProps<T> {
  data: T[];
  columns: TableColumn<T, keyof T>[];
  keyField: keyof T;
  isLoading?: boolean;
  error?: Error | null;
  rowClassName?: (row: T) => string;
}

/**
 * DataTable component renders sortable tabular data with customizable columns and row rendering.
 * Supports loading, error, and empty states with keyboard and screen reader accessible sorting controls.
 *
 * @template T - Generic type for row data
 * @param {T[]} data - Array of row data
 * @param {TableColumn<T>[]} columns - Column definitions with optional sorting and custom cell rendering
 * @param {keyof T} keyField - Unique key field in data rows for stable React keys
 * @param {boolean} [isLoading] - Shows loading state when true
 * @param {Error | null} [error] - Shows error message if present
 * @param {(row: T) => string} [rowClassName] - Optional function to add custom class names to rows
 * @returns JSX.Element
 */
export const DataTable = <T extends object>({
  data,
  columns,
  keyField,
  isLoading,
  error,
  rowClassName,
}: DataTableProps<T>) => {
  const [sortField, setSortField] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  const handleSort = (field: keyof T) => {
    if (sortField === field) {
      if (sortDirection === 'asc') setSortDirection('desc');
      else if (sortDirection === 'desc') {
        setSortDirection(null);
        setSortField(null);
      } else setSortDirection('asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortField || !sortDirection) return data;

    const column = columns.find((c) => c.key === sortField);
    if (!column) return data;

    return [...data].sort((a, b) => {
      const aValue = column.sortBy ? column.sortBy(a) : a[sortField];
      const bValue = column.sortBy ? column.sortBy(b) : b[sortField];

      if (aValue == null) return sortDirection === 'asc' ? -1 : 1;
      if (bValue == null) return sortDirection === 'asc' ? 1 : -1;

      if (typeof aValue === 'object' || typeof bValue === 'object') return 0;

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortField, sortDirection, columns]);

  if (isLoading)
    return (
      <div className="p-4 border rounded text-center text-muted-foreground min-h-[200px] flex items-center justify-center">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="p-4 border rounded text-center text-destructive min-h-[200px] flex items-center justify-center">
        Error: {error.message}
      </div>
    );

  if (!data.length)
    return (
      <div className="p-4 border rounded text-center text-muted-foreground min-h-[200px] flex items-center justify-center">
        No data available
      </div>
    );

  return (
    <div className="overflow-auto border rounded-lg shadow-sm min-h-[200px]">
      <table className="min-w-full divide-y divide-border">
        <thead className="bg-muted sticky top-0">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={`px-6 py-3 text-left text-xs font-dark text-muted-foreground uppercase tracking-wider border-b border-border ${
                  col.sortable ? 'cursor-pointer hover:bg-muted/80' : ''
                }`}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
                role={col.sortable ? 'button' : undefined}
                tabIndex={col.sortable ? 0 : undefined}
                aria-sort={
                  sortField === col.key
                    ? sortDirection === 'asc'
                      ? 'ascending'
                      : sortDirection === 'desc'
                      ? 'descending'
                      : 'none'
                    : undefined
                }
              >
                <div className="flex items-center space-x-1">
                  <span>{col.label}</span>
                  {col.sortable && (
                    <>
                      {sortField !== col.key && (
                        <span className="text-muted-foreground">
                          <ChevronsUpDown className="h-4 w-4 text-primary" />
                        </span>
                      )}
                      {sortField === col.key && sortDirection === 'asc' && (
                        <ChevronsUp className="h-4 w-4 text-primary" />
                      )}
                      {sortField === col.key && sortDirection === 'desc' && (
                        <ChevronsDown className="h-4 w-4 text-primary" />
                      )}
                    </>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-card">
          {sortedData.map((row) => (
            <tr
              key={String(row[keyField])}
              className={`hover:bg-muted/50 transition-colors duration-150 border-b border-border ${
                rowClassName ? rowClassName(row) : ''
              }`}
            >
              {columns.map((col) => (
                <td key={String(col.key)} className="px-6 py-4 whitespace-nowrap text-sm">
                  {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
