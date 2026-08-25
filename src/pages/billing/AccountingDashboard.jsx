import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Receipt } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import api from '../../services/api';

export const AccountingDashboard = () => {
  const [financials, setFinancials] = useState({
    totalRevenue: 0,
    totalGstCollected: 0,
    totalExpenses: 0,
    netOperatingProfit: 0,
    roomRevenue: 0,
    diningRevenue: 0,
    spaRevenue: 0,
    laundryRevenue: 0,
  });

  useEffect(() => {
    api.get('/billing/analytics/financials')
      .then((res) => {
        if (res.data) setFinancials(res.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div style={{ marginBottom: '24px' }}>
      <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-success)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Gross Operating Revenue</span>
            <TrendingUp size={20} style={{ color: 'var(--color-success)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-success)', marginTop: '8px' }}>
            {formatCurrency(financials.totalRevenue)}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-danger)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Total Operating Expenses</span>
            <TrendingDown size={20} style={{ color: 'var(--color-danger)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-danger)', marginTop: '8px' }}>
            {formatCurrency(financials.totalExpenses)}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--gold-primary)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Net Operating Profit (EBITDA)</span>
            <DollarSign size={20} style={{ color: 'var(--gold-primary)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--gold-primary)', marginTop: '8px' }}>
            {formatCurrency(financials.netOperatingProfit)}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-info)' }}>
          <div className="flex-between">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>GST Tax Ledger Collection</span>
            <Receipt size={20} style={{ color: 'var(--color-info)' }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
            {formatCurrency(financials.totalGstCollected)}
          </div>
        </div>
      </div>
    </div>
  );
};
