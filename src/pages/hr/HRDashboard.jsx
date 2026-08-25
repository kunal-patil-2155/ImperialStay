import React, { useState, useEffect } from 'react';
import { Users, UserCheck, DollarSign, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import api from '../../services/api';

export const HRDashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    pendingApprovals: 0,
    attendanceRate: '0%',
    monthlyPayrollDisbursement: 0,
  });

  useEffect(() => {
    api.get('/hr/dashboard/analytics')
      .then((res) => {
        if (res.data) setStats(res.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div style={{ marginBottom: '24px' }}>
      <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--gold-primary)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Total Resort Headcount</span>
            <Users size={20} style={{ color: 'var(--gold-primary)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
            {stats.totalEmployees} Staff
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-success)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Active Approved Employees</span>
            <UserCheck size={20} style={{ color: 'var(--color-success)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-success)', marginTop: '8px' }}>
            {stats.activeEmployees} Active
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-warning)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Pending Owner Approvals</span>
            <AlertCircle size={20} style={{ color: 'var(--color-warning)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-warning)', marginTop: '8px' }}>
            {stats.pendingApprovals} Pending
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-info)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Monthly Payroll Outflow</span>
            <DollarSign size={20} style={{ color: 'var(--color-info)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
            {formatCurrency(stats.monthlyPayrollDisbursement)}
          </div>
        </div>
      </div>
    </div>
  );
};
