import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Wrench, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const MaintenanceDashboard = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Wrench size={28} /> Maintenance & Engineering Console</h1>
          <p className="page-subtitle">Work Orders, HVAC Equipment Diagnostics & Technicians</p>
        </div>
        <button className="btn-gold" onClick={() => navigate('/maintenance')}>
          Open Work Orders <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid-cards">
        <Card title="Open Repair Tickets" value="2 Tickets" icon={AlertTriangle} isPositive={false} subtitle="1 Urgent AC Sensor" />
        <Card title="Under Maintenance" value="1 Suite (#405)" icon={Wrench} isGold={true} subtitle="Penthouse Elevator Sync" />
        <Card title="Operational Assets" value="99.2%" icon={CheckCircle2} isPositive={true} subtitle="Boilers & Generators Healthy" />
      </div>
    </div>
  );
};
