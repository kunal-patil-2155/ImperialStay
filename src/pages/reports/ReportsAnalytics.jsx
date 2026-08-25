import React, { useState } from 'react';
import { FileBarChart, Download, Printer, TrendingUp, DollarSign, Users, Percent } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { exportToCSV, triggerPrint } from '../../utils/exportUtils';
import { formatCurrency } from '../../utils/formatters';

export const ReportsAnalytics = () => {
  const [reportType, setReportType] = useState('Revenue');

  const reportData = [
    { period: 'Q1 2026', grossRevenue: 480000, occupancyRate: '85.2%', gstTaxPaid: 86400, netProfit: 210000 },
    { period: 'Q2 2026', grossRevenue: 540000, occupancyRate: '89.6%', gstTaxPaid: 97200, netProfit: 245000 },
    { period: 'Jul 2026', grossRevenue: 210000, occupancyRate: '91.0%', gstTaxPaid: 37800, netProfit: 95000 },
    { period: 'Aug 2026 (Est.)', grossRevenue: 245000, occupancyRate: '88.4%', gstTaxPaid: 44100, netProfit: 112000 },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><FileBarChart size={28} /> Analytical Reports & Financial Audits</h1>
          <p className="page-subtitle">Custom Reports for Revenue, Occupancy, GST Taxes, HR Payroll & Profitability</p>
        </div>
        <div className="flex-center flex-gap-4">
          <button className="btn-ghost" onClick={() => exportToCSV(reportData, 'financial-reports.csv')}>
            <Download size={16} /> Export CSV
          </button>
          <button className="btn-gold" onClick={triggerPrint}>
            <Printer size={16} /> Print Report
          </button>
        </div>
      </div>

      <div className="grid-cards">
        <Card title="YTD Total Revenue" value={formatCurrency(1475000)} icon={DollarSign} isGold={true} />
        <Card title="Average Annual Occupancy" value="88.55%" icon={Percent} isPositive={true} />
        <Card title="Cumulative GST Filings" value={formatCurrency(265500)} icon={TrendingUp} />
      </div>

      <div className="glass-card" style={{ padding: '24px', marginTop: '24px' }}>
        <div className="flex-between" style={{ marginBottom: '20px' }}>
          <h3 style={{ color: 'var(--gold-primary)' }}>Quarterly Executive Financial Audit</h3>
          <select className="form-select" style={{ width: 'auto' }} value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="Revenue">Revenue & Profit Audit</option>
            <option value="Tax">GST Tax Compliance Audit</option>
            <option value="Occupancy">Occupancy Audit</option>
          </select>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Fiscal Period</th>
              <th>Gross Revenue ($)</th>
              <th>Occupancy %</th>
              <th>GST Tax Paid ($)</th>
              <th>Net Profit ($)</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((row, idx) => (
              <tr key={idx}>
                <td><strong>{row.period}</strong></td>
                <td>{formatCurrency(row.grossRevenue)}</td>
                <td><span className="badge badge-success">{row.occupancyRate}</span></td>
                <td>{formatCurrency(row.gstTaxPaid)}</td>
                <td><strong style={{ color: 'var(--gold-primary)' }}>{formatCurrency(row.netProfit)}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
