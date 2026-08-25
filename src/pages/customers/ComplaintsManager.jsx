import React, { useState, useEffect } from 'react';
import { ShieldAlert, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import api from '../../services/api';
import toast from 'react-hot-toast';

export const ComplaintsManager = () => {
  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {
    try {
      const res = await api.get('/customers/support/complaints');
      setComplaints(res.data || []);
    } catch (err) {}
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleResolve = async (ticket) => {
    try {
      await api.put(`/customers/support/complaints/${ticket._id}`, { status: 'Resolved', resolutionNotes: 'Manager resolved & guest compensated.' });
      toast.success(`Support Ticket ${ticket.ticketNumber} Resolved!`);
      fetchComplaints();
    } catch (err) {
      toast.error('Failed to resolve ticket');
    }
  };

  const columns = [
    { key: 'ticketNumber', label: 'Ticket #' },
    { key: 'customerName', label: 'Guest Patron' },
    { key: 'roomNumber', label: 'Suite #' },
    { key: 'category', label: 'Category' },
    { key: 'subject', label: 'Feedback Issue' },
    {
      key: 'priority',
      label: 'Priority',
      render: (val) => <span className={`badge ${val === 'Urgent' ? 'badge-danger' : 'badge-warning'}`}>{val}</span>,
    },
    { key: 'status', label: 'Status', isStatus: true },
    {
      key: 'actions',
      label: 'Workflow',
      render: (val, row) => (
        row.status !== 'Resolved' && (
          <button className="btn-gold" style={{ padding: '4px 8px', fontSize: '0.75rem' }} onClick={() => handleResolve(row)}>
            <CheckCircle2 size={12} /> Resolve Ticket
          </button>
        )
      ),
    },
  ];

  return (
    <div className="glass-card" style={{ padding: '24px', marginTop: '24px' }}>
      <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <ShieldAlert size={20} /> Guest Complaints & Support Tickets Console
      </h3>
      <DataTable title="Support Tickets Queue" columns={columns} data={complaints} exportFilename="complaints-queue.csv" />
    </div>
  );
};
