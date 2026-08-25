import React, { useState, useEffect } from 'react';
import { DollarSign, Plus, FileSpreadsheet, Tag } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { formatCurrency, formatDate } from '../../utils/formatters';
import api from '../../services/api';
import toast from 'react-hot-toast';

export const ExpenseManager = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/billing/expenses/ledger');
      setExpenses(res.data || []);
    } catch (err) {} finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const columns = [
    { key: 'expenseNumber', label: 'Ref #' },
    { key: 'title', label: 'Expense Item Description' },
    { key: 'category', label: 'Category' },
    {
      key: 'amount',
      label: 'Amount Paid',
      render: (val) => <strong style={{ color: 'var(--color-danger)' }}>{formatCurrency(val)}</strong>,
    },
    { key: 'paymentMethod', label: 'Payment Method' },
    {
      key: 'paidDate',
      label: 'Paid Date',
      render: (val) => formatDate(val),
    },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  return (
    <div className="glass-card" style={{ padding: '24px', marginTop: '24px' }}>
      <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <DollarSign size={20} /> Operating Expenses & Vendor Outflow Ledger
      </h3>
      <DataTable title="Operating Expenses Ledger" columns={columns} data={expenses} exportFilename="expenses-ledger.csv" />
    </div>
  );
};
