import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, BedDouble, Key, UserCheck, Plus, ArrowRight } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const ReceptionistDashboard = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><CalendarCheck size={28} /> Front Desk Receptionist Console</h1>
          <p className="page-subtitle">Live Check-Ins, Check-Outs, Keycard Programming & Walk-in Bookings</p>
        </div>
        <button className="btn-gold" onClick={() => navigate('/bookings')}>
          <Plus size={16} /> New Walk-in Booking
        </button>
      </div>

      <div className="grid-cards">
        <Card title="Today Expected Arrivals" value="18 Guests" icon={UserCheck} isGold={true} subtitle="6 Checked In, 12 Pending" />
        <Card title="Available Ready Rooms" value="14 Suites" icon={BedDouble} isPositive={true} subtitle="Deep cleaned & inspected" />
        <Card title="Keycards Active" value="106 Cards" icon={Key} subtitle="RFID Encoders Ready" />
      </div>

      <div className="glass-card" style={{ padding: '24px', marginTop: '24px' }}>
        <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Front Desk Quick Terminal</h3>
        <button className="btn-gold" onClick={() => navigate('/bookings')}>
          Open Booking Console & Timeline <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};
