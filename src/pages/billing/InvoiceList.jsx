import React, { useState, useEffect } from 'react';
import { CreditCard, Download, Plus, FileText, Printer, CheckCircle2, RefreshCw } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { AccountingDashboard } from './AccountingDashboard';
import { ExpenseManager } from './ExpenseManager';
import { InvoiceFormModal } from './InvoiceFormModal';
import { formatCurrency, formatDate } from '../../utils/formatters';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';

export const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('invoices'); // 'invoices' | 'expenses'

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const res = await api.get('/billing');
      setInvoices(res.data || []);
    } catch (err) {
      console.log('Error fetching invoices');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();

    // Socket.IO WebSockets Live Event Stream
    const socket = io('http://localhost:5000');
    socket.on('invoice:created', () => fetchInvoices());
    socket.on('invoice:paid', () => fetchInvoices());
    socket.on('payment:received', () => fetchInvoices());

    return () => socket.disconnect();
  }, []);

  const handleSaveInvoice = async (newInvoice) => {
    try {
      await api.post('/billing', newInvoice);
      toast.success('GST Tax Invoice generated & PDF ready!');
      fetchInvoices();
    } catch (err) {
      toast.error('Failed to generate invoice');
    }
  };

  const handleDownloadPdf = (id, invNum) => {
    window.open(`http://localhost:5000/api/v1/billing/${id}/pdf`, '_blank');
    toast.success(`Downloading PDF Invoice ${invNum}...`);
  };

  const columns = [
    {
      key: 'invoiceNumber',
      label: 'Invoice #',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--gold-primary)' }}>{val}</strong>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>
            Folio {row.bookingNumber || 'N/A'}
          </span>
        </div>
      ),
    },
    {
      key: 'customerName',
      label: 'Billed Patron',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{val}</strong>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>
            Suite {row.roomNumber || 'N/A'}
          </span>
        </div>
      ),
    },
    {
      key: 'grandTotal',
      label: 'Grand Total',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--color-success)' }}>
            {formatCurrency(row.financials?.grandTotal || val || 1416)}
          </strong>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>
            GST (18%): {formatCurrency(row.financials?.gstAmount || 216)}
          </span>
        </div>
      ),
    },
    {
      key: 'invoiceDate',
      label: 'Issued Date',
      render: (val) => formatDate(val),
    },
    { key: 'status', label: 'Payment Status', isStatus: true },
    {
      key: 'actions',
      label: 'PDFKit Export',
      render: (val, row) => (
        <button
          className="btn-gold"
          style={{ padding: '4px 10px', fontSize: '0.75rem', gap: '4px' }}
          onClick={() => handleDownloadPdf(row._id, row.invoiceNumber)}
        >
          <Download size={12} /> Download PDF
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><CreditCard size={28} /> Enterprise Finance, Billing & Accounting ERP</h1>
          <p className="page-subtitle">SAP Hospitality, Oracle OPERA Financials, 18% GST & Luxury Tax Ledger, PDFKit Invoices</p>
        </div>
        <button className="btn-gold" onClick={() => setIsFormOpen(true)}>
          <Plus size={16} /> Create GST Invoice
        </button>
      </div>

      {/* SAP Accounting Dashboard Header */}
      <AccountingDashboard />

      {/* Tabs */}
      <div className="flex-center flex-gap-2" style={{ justifyContent: 'flex-start', borderBottom: '1px solid var(--border-light)', marginBottom: '20px' }}>
        <button
          className="btn-ghost"
          style={{ borderBottom: activeTab === 'invoices' ? '3px solid var(--gold-primary)' : '3px solid transparent', color: activeTab === 'invoices' ? 'var(--gold-primary)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('invoices')}
        >
          Invoices Ledger
        </button>
        <button
          className="btn-ghost"
          style={{ borderBottom: activeTab === 'expenses' ? '3px solid var(--gold-primary)' : '3px solid transparent', color: activeTab === 'expenses' ? 'var(--gold-primary)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('expenses')}
        >
          Expenses Outflow
        </button>
      </div>

      {activeTab === 'invoices' ? (
        <DataTable
          title="Tax Invoices Ledger"
          columns={columns}
          data={invoices}
          onAdd={() => setIsFormOpen(true)}
          exportFilename="imperialstay-invoices.csv"
        />
      ) : (
        <ExpenseManager />
      )}

      <InvoiceFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveInvoice}
      />
    </div>
  );
};
