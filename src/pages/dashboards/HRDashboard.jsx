import React from 'react';
import { UserCheck, Briefcase, Calendar, Award } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { formatCurrency } from '../../utils/formatters';

export const HRDashboard = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><UserCheck size={28} /> Human Resources Management</h1>
          <p className="page-subtitle">Staff Directory, Attendance Matrix, Leave Approvals & Payroll Processing</p>
        </div>
      </div>

      <div className="grid-cards">
        <Card title="Active Hotel Staff" value="42 Employees" icon={UserCheck} isGold={true} subtitle="11 Departments" />
        <Card title="Today Attendance" value="97.6%" icon={Calendar} isPositive={true} subtitle="41 Present, 1 On Leave" />
        <Card title="Monthly Payroll Queue" value={formatCurrency(38500)} icon={Briefcase} subtitle="Ready for Approval" />
        <Card title="Performance Index" value="4.88 / 5.0" icon={Award} isPositive={true} subtitle="Staff Satisfaction High" />
      </div>
    </div>
  );
};
