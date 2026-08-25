import React, { useState, useEffect } from 'react';
import { Sparkles, BedDouble, CheckCircle2, Clock } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { mockBackendAPI } from '../../services/mockBackendEngine';
import toast from 'react-hot-toast';

export const HousekeepingTasks = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const data = await mockBackendAPI.getCollection(mockBackendAPI.STORAGE_KEYS.HOUSEKEEPING);
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleUpdateStatus = async (task, newStatus) => {
    const updated = { ...task, status: newStatus };
    await mockBackendAPI.saveItem(mockBackendAPI.STORAGE_KEYS.HOUSEKEEPING, updated);
    toast.success(`Suite ${task.roomNumber} status updated to ${newStatus}`);
    fetchTasks();
  };

  const columns = [
    {
      key: 'roomNumber',
      label: 'Suite Number',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--gold-primary)' }}>Suite {val}</strong>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>{row.floor}</span>
        </div>
      ),
    },
    { key: 'taskType', label: 'Cleaning Task' },
    { key: 'assignedStaff', label: 'Assigned Staff' },
    {
      key: 'priority',
      label: 'Priority',
      render: (val) => <span className={`badge ${val === 'High' ? 'badge-danger' : 'badge-warning'}`}>{val}</span>,
    },
    { key: 'status', label: 'Status', isStatus: true },
    {
      key: 'actions',
      label: 'Advance Status',
      render: (val, row) => (
        <div className="flex-center" style={{ gap: '6px' }}>
          {row.status === 'Pending' && (
            <button className="btn-gold" style={{ padding: '4px 8px', fontSize: '0.75rem' }} onClick={() => handleUpdateStatus(row, 'In Progress')}>
              Start Cleaning
            </button>
          )}
          {row.status === 'In Progress' && (
            <button className="btn-ghost" style={{ padding: '4px 8px', fontSize: '0.75rem' }} onClick={() => handleUpdateStatus(row, 'Inspected')}>
              Mark Inspected
            </button>
          )}
          {row.status === 'Inspected' && (
            <button className="btn-gold" style={{ padding: '4px 8px', fontSize: '0.75rem' }} onClick={() => handleUpdateStatus(row, 'Completed')}>
              Mark Ready
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Sparkles size={28} /> Housekeeping & Suite Sanitation</h1>
          <p className="page-subtitle">Real-time Suite Turnover Queue, Staff Task Delegation & Inspections</p>
        </div>
      </div>

      <DataTable title="Housekeeping Tasks Queue" columns={columns} data={tasks} exportFilename="housekeeping-tasks.csv" />
    </div>
  );
};
