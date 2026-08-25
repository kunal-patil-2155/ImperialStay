import React, { useState } from 'react';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export const AttendanceConsole = ({ employees = [] }) => {
  const [selectedEmp, setSelectedEmp] = useState('');
  const [clocking, setClocking] = useState(false);

  const handleClockIn = async (e) => {
    e.preventDefault();
    if (!selectedEmp) return toast.error('Please select an employee');

    try {
      setClocking(true);
      await api.post('/hr/attendance/clock-in', { employeeId: selectedEmp });
      toast.success('Digital Punch Clock-In Recorded!');
    } catch (err) {
      toast.error('Clock-in failed');
    } finally {
      setClocking(false);
    }
  };

  return (
    <div className="glass-card" style={{ padding: '24px', marginTop: '24px' }}>
      <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Clock size={20} /> Live Digital Punch Clock & Attendance Terminal
      </h3>

      <form onSubmit={handleClockIn} className="flex-center flex-gap-2" style={{ justifyContent: 'flex-start' }}>
        <select className="form-select" style={{ maxWidth: '320px' }} value={selectedEmp} onChange={(e) => setSelectedEmp(e.target.value)}>
          <option value="">-- Select Staff Member for Punch Clock --</option>
          {employees.map((emp) => (
            <option key={emp._id} value={emp._id}>
              {emp.fullName} ({emp.department} - {emp.employeeId})
            </option>
          ))}
        </select>

        <button type="submit" className="btn-gold" disabled={clocking}>
          {clocking ? 'Recording Punch...' : 'Record Clock-In'} <CheckCircle2 size={16} />
        </button>
      </form>
    </div>
  );
};
