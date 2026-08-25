import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, Clock, UserCheck, ShieldAlert } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import api from '../../services/api';
import toast from 'react-hot-toast';

export const HousekeepingQueue = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/operations/housekeeping');
      setTasks(res.data || []);
    } catch (err) {}
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleUpdateStatus = async (task, newStatus) => {
    try {
      await api.put(`/operations/housekeeping/${task._id}`, { status: newStatus });
      toast.success(`Suite ${task.roomNumber} cleaning status updated to ${newStatus}`);
      fetchTasks();
    } catch (err) {
      toast.error('Status update failed');
    }
  };

  const columns = [
    { key: 'roomNumber', label: 'Suite #', render: (val) => <strong style={{ color: 'var(--gold-primary)' }}>Suite {val}</strong> },
    { key: 'taskType', label: 'Turn-Down Cleaning Type' },
    {
      key: 'priority',
      label: 'Priority',
      render: (val) => <span className={`badge ${val === 'High' ? 'badge-danger' : 'badge-warning'}`}>{val}</span>,
    },
    { key: 'assignedStaff', label: 'Assigned Housekeeper', render: (val) => val || 'Unassigned Staff' },
    { key: 'status', label: 'Cleaning Status', isStatus: true },
    {
      key: 'actions',
      label: 'Housekeeping Workflow',
      render: (val, row) => (
        <div className="flex-center" style={{ gap: '4px' }}>
          {row.status === 'Pending' && (
            <button className="btn-gold" style={{ padding: '4px 8px', fontSize: '0.72rem' }} onClick={() => handleUpdateStatus(row, 'In Progress')}>
              Start Cleaning
            </button>
          )}
          {row.status === 'In Progress' && (
            <button className="btn-gold" style={{ padding: '4px 8px', fontSize: '0.72rem' }} onClick={() => handleUpdateStatus(row, 'Inspected')}>
              Mark Inspected
            </button>
          )}
          {row.status === 'Inspected' && (
            <button className="btn-ghost" style={{ padding: '4px 8px', fontSize: '0.72rem', color: 'var(--color-success)' }} onClick={() => handleUpdateStatus(row, 'Completed')}>
              <CheckCircle2 size={12} /> Ready for Guest
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <DataTable title="Housekeeping Turn-Down Queue" columns={columns} data={tasks} exportFilename="housekeeping-queue.csv" />
    </div>
  );
};
