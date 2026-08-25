import React from 'react';
import { DollarSign, Receipt, CreditCard, FileBarChart } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { formatCurrency } from '../../utils/formatters';

export const AccountantDashboard = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Receipt size={28} /> Finance & Accountant Portal</h1>
          <p className="page-subtitle">RevPAR, GST Ledger, Invoices, Accounts Payable & Tax Compliance</p>
        </div>
      </div>

      <div className="grid-cards">
        <Card title="Monthly Gross Revenue" value={formatCurrency(245000)} icon={DollarSign} isGold={true} />
        <Card title="GST Output Tax Collected" value={formatCurrency(44100)} icon={CreditCard} subtitle="18% GST Tier" />
        <Card title="Pending Invoices" value={formatCurrency(14200)} icon={Receipt} isPositive={false} subtitle="12 Unpaid Folios" />
        <Card title="RevPAR Index" value="$204.16" icon={FileBarChart} isPositive={true} subtitle="Revenue per Available Room" />
      </div>
    </div>
  );
};
