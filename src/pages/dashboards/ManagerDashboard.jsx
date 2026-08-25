import React from 'react';
import { Briefcase, Star, Users, CheckCircle } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const ManagerDashboard = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Briefcase size={28} /> General Manager Dashboard</h1>
          <p className="page-subtitle">Hotel Operational Performance, Guest Satisfaction & SLAs</p>
        </div>
      </div>

      <div className="grid-cards">
        <Card title="Guest Rating Score" value="4.96 / 5.0" icon={Star} isGold={true} subtitle="Based on 482 Reviews" />
        <Card title="Operational SLA" value="98.5%" icon={CheckCircle} isPositive={true} subtitle="Task Resolution Speed" />
        <Card title="Staff Active Shift" value="28 Staff" icon={Users} subtitle="Morning & Afternoon Shift" />
      </div>
    </div>
  );
};
