import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, BedDouble, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const HousekeepingDashboard = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Sparkles size={28} /> Housekeeping & Sanitation Console</h1>
          <p className="page-subtitle">Live Room Cleaning Queue, Deep Sanitize Status & Inspection</p>
        </div>
        <button className="btn-gold" onClick={() => navigate('/housekeeping')}>
          Open Cleaning Queue <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid-cards">
        <Card title="Dirty Suites Queue" value="6 Rooms" icon={BedDouble} isPositive={false} subtitle="Requires turn-down" />
        <Card title="Cleaning In Progress" value="4 Rooms" icon={Sparkles} isGold={true} subtitle="Assigned to Staff" />
        <Card title="Clean & Inspected" value="110 Rooms" icon={CheckCircle2} isPositive={true} subtitle="Ready for Guests" />
      </div>
    </div>
  );
};
