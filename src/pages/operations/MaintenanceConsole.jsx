import React, { useState, useEffect } from 'react';
import { Wrench, CheckCircle2, AlertCircle } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { formatCurrency } from '../../utils/formatters';
import api from '../../services/api';
import toast from 'react-hot-toast';

export const MaintenanceConsole = () => {
  const [tickets, setTickets] = useState([]);

  const fetchTickets = async () => {
    try {
      const res = await api.get('/operations/maintenance');
      setTickets(res.data || []);
    } catch (err) {}
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleResolveTicket = async (ticket) => {
    try {
      await api.put(`/operations/maintenance/${ticket._id}`, { status: 'Resolved', repairCost: 150 });
      toast.success(`Work Order for ${ticket.equipment} Resolved!`);
      fetchTickets();
    } catch (err) {
      toast.error('Failed to resolve ticket');
    }
  };

  const columns = [
    { key: 'ticketNumber', label: 'Ticket #' },
    { key: 'equipment', label: 'Asset Equipment' },
    { key: 'roomNumber', label: 'Suite #', render: (val) => val ? `Suite ${val}` : 'Resort Facility' },
    { key: 'issue', label: 'Issue Description' },
    { key: 'priority', label: 'Urgency', render: (val) => <span className={`badge ${val === 'Urgent' ? 'badge-danger' : 'badge-warning'}`}>{val}</span> },
    { key: 'assignedTechnician', label: 'Assigned Technician' },
    { key: 'status', label: 'Ticket Status', isStatus: true },
    {
      key: 'actions',
      label: 'Resolution Workflow',
      render: (val, row) => (
        row.status !== 'Resolved' && (
          <button className="btn-gold" style={{ padding: '4px 8px', fontSize: '0.72rem' }} onClick={() => handleResolveTicket(row)}>
            <CheckCircle2 size={12} /> Mark Repaired
          </button>
        )
      ),
    },
  ];

  return (
    <div>
      <DataTable title="Maintenance Assets & Work Orders Queue" columns={columns} data={tickets} exportFilename="maintenance-tickets.csv" />
    </div>
  );
};
