import React, { useState, useEffect } from 'react';
import { UserCheck, LogOut, Key, Users } from 'lucide-react';
import api from '../../services/api';

export const FrontDeskDashboard = () => {
  const [stats, setStats] = useState({
    arrivalsToday: 0,
    departuresToday: 0,
    currentCheckedIn: 0,
    totalReservations: 0,
  });

  useEffect(() => {
    api.get('/bookings/stats/front-desk')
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
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Today Expected Arrivals</span>
            <UserCheck size={20} style={{ color: 'var(--gold-primary)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
            {stats.arrivalsToday} Guests
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-warning)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Today Expected Departures</span>
            <LogOut size={20} style={{ color: 'var(--color-warning)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
            {stats.departuresToday} Guests
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-success)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Current Checked-In Guests</span>
            <Users size={20} style={{ color: 'var(--color-success)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-success)', marginTop: '8px' }}>
            {stats.currentCheckedIn} Patrons
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-info)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Total System Reservations</span>
            <Key size={20} style={{ color: 'var(--color-info)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
            {stats.totalReservations} Reservations
          </div>
        </div>
      </div>
    </div>
  );
};
