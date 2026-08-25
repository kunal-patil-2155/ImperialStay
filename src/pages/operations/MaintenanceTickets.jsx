import React, { useState, useEffect } from 'react';
import { Wrench, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { mockBackendAPI } from '../../services/mockBackendEngine';
import toast from 'react-hot-toast';

export const MaintenanceTickets = () => {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    mockBackendAPI.getCollection(mockBackendAPI.STORAGE_KEYS.MAINTENANCE).then(setTickets);
  }, []);

  const handleResolve = async (ticket) => {
    const updated = { ...ticket, status: 'Resolved' };
    await mockBackendAPI.saveItem(mockBackendAPI.STORAGE_KEYS.MAINTENANCE, updated);
    toast.success(`Ticket ${ticket.id} marked as Resolved!`);
    mockBackendAPI.getCollection(mockBackendAPI.STORAGE_KEYS.MAINTENANCE).then(setTickets);
  };

  const columns = [
    { key: 'id', label: 'Ticket #' },
    { key: 'equipment', label: 'Asset / Equipment' },
    { key: 'roomNumber', label: 'Suite #' },
    { key: 'issue', label: 'Issue Description' },
    {
      key: 'priority',
      label: 'Urgency',
      render: (val) => <span className={`badge ${val === 'Urgent' ? 'badge-danger' : 'badge-warning'}`}>{val}</span>,
    },
    { key: 'status', label: 'Status', isStatus: true },
    {
      key: 'actions',
      label: 'Action',
      render: (val, row) => (
        row.status !== 'Resolved' && (
          <button className="btn-gold" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => handleResolve(row)}>
            <CheckCircle2 size={12} /> Resolve Ticket
          </button>
        )
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Wrench size={28} /> Engineering & Repairs Queue</h1>
          <p className="page-subtitle">Track Equipment Work Orders, Refrigeration & HVAC Repairs</p>
        </div>
      </div>

      <DataTable title="Work Order Tickets" columns={columns} data={tickets} exportFilename="maintenance-tickets.csv" />
    </div>
  );
};
