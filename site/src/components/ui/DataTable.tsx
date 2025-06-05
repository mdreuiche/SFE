import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';

interface DataTableProps<T> {
  columns: {
    key: keyof T;
    header: string;
    render?: (row: T) => React.ReactNode;
    width?: string;
  }[];
  data: T[];
  onRowClick?: (row: T) => void;
  keyExtractor: (row: T) => string | number;
  actions?: React.ReactNode;
  pagination?: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
}

function DataTable<T>({
  columns,
  data,
  onRowClick,
  keyExtractor,
  actions,
  pagination,
}: DataTableProps<T>) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-surface-200 bg-surface-50 p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            className="btn btn-ghost p-2"
            onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          >
            <Filter className="h-4 w-4" />
            <span className="ml-2">Filters</span>
          </button>
        </div>
        {actions && <div>{actions}</div>}
      </div>
      
      {isFiltersOpen && (
        <div className="border-b border-surface-200 bg-white p-4 animate-fade-in">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Status</label>
              <select className="select">
                <option value="">All</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Date Range</label>
              <select className="select">
                <option value="">All time</option>
                <option value="today">Today</option>
                <option value="week">This week</option>
                <option value="month">This month</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Category</label>
              <select className="select">
                <option value="">All</option>
                <option value="announcements">Announcements</option>
                <option value="reports">Reports</option>
                <option value="abuse">Abuse</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex justify-end space-x-3">
            <button className="btn btn-ghost">Reset</button>
            <button className="btn btn-primary">Apply Filters</button>
          </div>
        </div>
      )}
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-surface-200">
          <thead className="bg-surface-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key.toString()}
                  scope="col"
                  className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-surface-500 ${
                    column.width ? column.width : ''
                  }`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-200 bg-white">
            {data.length > 0 ? (
              data.map((row) => (
                <tr
                  key={keyExtractor(row)}
                  className={onRowClick ? 'cursor-pointer hover:bg-surface-50' : ''}
                  onClick={() => onRowClick && onRowClick(row)}
                >
                  {columns.map((column) => (
                    <td
                      key={`${keyExtractor(row)}-${column.key.toString()}`}
                      className="whitespace-nowrap px-6 py-4 text-sm text-surface-900"
                    >
                      {column.render ? column.render(row) : row[column.key] as React.ReactNode}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-8 text-center text-sm text-surface-500"
                >
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {pagination && (
        <div className="border-t border-surface-200 px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="hidden sm:block">
              <p className="text-sm text-surface-700">
                Showing page <span className="font-medium">{pagination.currentPage}</span>{' '}
                of <span className="font-medium">{pagination.totalPages}</span>
              </p>
            </div>
            <div className="flex space-x-2">
              <button
                className="btn btn-outline py-1 px-2"
                onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage <= 1}
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only">Previous</span>
              </button>
              <button
                className="btn btn-outline py-1 px-2"
                onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage >= pagination.totalPages}
              >
                <ChevronRight className="h-4 w-4" />
                <span className="sr-only">Next</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataTable;