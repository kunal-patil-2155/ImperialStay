import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const Card = ({ title, value, change, isPositive, icon: Icon, subtitle, isGold = false }) => {
  return (
    <div className={`glass-card ${isGold ? 'glass-card-gold pulse-gold' : ''}`} style={{ padding: '20px' }}>
      <div className="flex-between" style={{ marginBottom: '12px' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{title}</span>
        {Icon && (
          <div
            style={{
              background: 'rgba(212, 175, 55, 0.12)',
              color: 'var(--gold-primary)',
              padding: '10px',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon size={20} />
          </div>
        )}
      </div>

      <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
        {value}
      </div>

      <div className="flex-between">
        {change && (
          <div
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              color: isPositive ? 'var(--color-success)' : 'var(--color-danger)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{change} vs last month</span>
          </div>
        )}
        {subtitle && <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{subtitle}</span>}
      </div>
    </div>
  );
};
