import React, { useState, useMemo } from 'react';
import {
  Search,
  ChevronDown,
  ChevronUp,
  Download,
  Printer,
  Plus,
  Edit2,
  Trash2,
  Eye,
  FileSpreadsheet,
  FileText,
} from 'lucide-react';
import { exportToCSV, exportElementToPDF, triggerPrint } from '../../utils/exportUtils';
import { getStatusBadgeClass } from '../../utils/formatters';

export const DataTable = ({
  title,
  columns,
  data = [],
  onAdd,
  onEdit,
  onDelete,
  onView,
  searchPlaceholder = 'Search records...',
  filterOptions = [],
  selectedFilter = 'all',
  onFilterChange,
  exportFilename = 'hotel-data.csv',
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Search Filter
  const filteredData = useMemo(() => {
    return data.filter((row) => {
      // Check search term
      const matchesSearch = Object.values(row).some((value) =>
        String(value || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
      return matchesSearch;
    });
  }, [data, searchTerm]);

  // Sorting
  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortColumn, sortDirection]);

  // Pagination calculation
  const totalPages = Math.ceil(sortedData.length / rowsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, currentPage, rowsPerPage]);

  const handleSort = (key) => {
    if (sortColumn === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(key);
      setSortDirection('asc');
    }
  };

  return (
    <div className="table-container glass-card">
      {/* Table Toolbar */}
      <div className="table-toolbar">
        <div className="flex-center flex-gap-4">
          {title && <h3 style={{ color: 'var(--gold-primary)', fontFamily: 'var(--font-heading)' }}>{title}</h3>}
          <div className="table-search">
            <Search size={16} />
            <input
              type="text"
              className="form-input"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          {filterOptions.length > 0 && (
            <select
              className="form-select"
              style={{ width: 'auto' }}
              value={selectedFilter}
              onChange={(e) => onFilterChange && onFilterChange(e.target.value)}
            >
              <option value="all">All Statuses</option>
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="table-actions">
          {onAdd && (
            <button className="btn-gold" onClick={onAdd}>
              <Plus size={16} /> Add New
            </button>
          )}
          <button
            className="btn-ghost"
            title="Export CSV"
            onClick={() => exportToCSV(sortedData, exportFilename)}
          >
            <FileSpreadsheet size={16} /> CSV
          </button>
          <button
            className="btn-ghost"
            title="Print View"
            onClick={triggerPrint}
          >
            <Printer size={16} /> Print
          </button>
        </div>
      </div>

      {/* Table Element */}
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table" id="exportable-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} onClick={() => col.sortable !== false && handleSort(col.key)}>
                  <div className="flex-between">
                    <span>{col.label}</span>
                    {sortColumn === col.key && (
                      sortDirection === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                    )}
                  </div>
                </th>
              ))}
              {(onView || onEdit || onDelete) && <th style={{ textAlign: 'right' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                  No matching records found.
                </td>
              </tr>
            ) : (
              paginatedData.map((row, idx) => (
                <tr key={row.id || idx}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.render ? (
                        col.render(row[col.key], row)
                      ) : col.isStatus ? (
                        <span className={`badge ${getStatusBadgeClass(row[col.key])}`}>
                          {row[col.key]}
                        </span>
                      ) : (
                        row[col.key]
                      )}
                    </td>
                  ))}
                  {(onView || onEdit || onDelete) && (
                    <td style={{ textAlign: 'right' }}>
                      <div className="flex-center" style={{ justifyContent: 'flex-end', gap: '6px' }}>
                        {onView && (
                          <button className="btn-ghost" style={{ padding: '6px' }} onClick={() => onView(row)} title="View Details">
                            <Eye size={14} />
                          </button>
                        )}
                        {onEdit && (
                          <button className="btn-ghost" style={{ padding: '6px' }} onClick={() => onEdit(row)} title="Edit Record">
                            <Edit2 size={14} />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            className="btn-ghost"
                            style={{ padding: '6px', color: 'var(--color-danger)' }}
                            onClick={() => onDelete(row)}
                            title="Delete Record"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="pagination">
        <div>
          Showing {paginatedData.length ? (currentPage - 1) * rowsPerPage + 1 : 0} to{' '}
          {Math.min(currentPage * rowsPerPage, sortedData.length)} of {sortedData.length} entries
        </div>

        <div className="pagination-controls">
          <label style={{ fontSize: '0.8rem', marginRight: '8px' }}>Rows per page:</label>
          <select
            className="form-select"
            style={{ width: 'auto', padding: '4px 8px' }}
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>

          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            Prev
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="pagination-btn"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
