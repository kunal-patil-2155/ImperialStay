import React, { useState, useEffect } from 'react';
import { Crown, Sparkles } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import api from '../../services/api';
import { io } from 'socket.io-client';

export const ExecutiveDashboard = () => {
  const [data, setData] = useState({
    kpis: {
      totalRevenue: 0,
      netProfit: 0,
      occupancyPercent: '0%',
      adr: '$0.00',
      revpar: '$0.00',
      activeSuites: 0,
      occupiedSuites: 0,
    },
    revenueByDepartment: {
      roomSuites: 0,
      inRoomDining: 0,
      spaWellness: 0,
      valetLaundry: 0,
    },
  });

  useEffect(() => {
    api.get('/reports/analytics')
      .then((res) => {
        if (res.data) setData(res.data);
      })
      .catch(() => {});

    // WebSockets Live Updates
    const socket = io('http://localhost:5000');
    socket.on('booking:created', () => api.get('/reports/analytics').then(r => r.data && setData(r.data)));
    socket.on('invoice:paid', () => api.get('/reports/analytics').then(r => r.data && setData(r.data)));

    return () => socket.disconnect();
  }, []);

  const { kpis, revenueByDepartment } = data;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Crown size={28} /> Executive Boardroom KPI Dashboard</h1>
          <p className="page-subtitle">Oracle OPERA Cloud Analytics, RevPAR, ADR, Gross Revenue & Department Performance</p>
        </div>
        <span className="gold-badge" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
          <Sparkles size={14} /> Power BI Analytics Live Stream
        </span>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '24px' }}>
        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--gold-primary)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Gross Operating Revenue</span>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--gold-primary)', marginTop: '6px' }}>
            {formatCurrency(kpis.totalRevenue)}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-success)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>RevPAR (Rev Per Available Room)</span>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-success)', marginTop: '6px' }}>
            {kpis.revpar}
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ADR: {kpis.adr}</span>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-info)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Resort Occupancy Rate</span>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '6px' }}>
            {kpis.occupancyPercent}
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{kpis.occupiedSuites} of {kpis.activeSuites} Suites Occupied</span>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-purple)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Net Operating EBITDA Profit</span>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-purple)', marginTop: '6px' }}>
            {formatCurrency(kpis.netProfit)}
          </div>
        </div>
      </div>

      {/* Department Revenue Share Breakdown */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
          Departmental Revenue Yield Breakdown
        </h3>

        <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Room Suites</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold-primary)' }}>{formatCurrency(revenueByDepartment.roomSuites)}</div>
          </div>
          <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>In-Room Dining POS</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>{formatCurrency(revenueByDepartment.inRoomDining)}</div>
          </div>
          <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Spa & Wellness</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>{formatCurrency(revenueByDepartment.spaWellness)}</div>
          </div>
          <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Valet Laundry</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>{formatCurrency(revenueByDepartment.valetLaundry)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
