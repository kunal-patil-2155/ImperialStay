import React, { useState, useEffect } from 'react';
import { Users, Plus, Eye, Edit2 } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { CustomerDetailModal } from './CustomerDetailModal';
import { ComplaintsManager } from './ComplaintsManager';
import { CustomerFormModal } from './CustomerFormModal';
import { formatCurrency } from '../../utils/formatters';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';

export const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'support'

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/customers');
      setCustomers(res.data || []);
    } catch (err) {
      console.error('[Customer Error] Error fetching customers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();

    // Socket.IO WebSockets Live Event Stream
    const socket = io('http://localhost:5000');
    socket.on('customer:created', () => fetchCustomers());
    socket.on('customer:updated', () => fetchCustomers());
    socket.on('customer:vip', () => fetchCustomers());

    return () => socket.disconnect();
  }, []);

  const handleSaveCustomer = async (payload, customerId) => {
    try {
      if (customerId) {
        await api.put(`/customers/${customerId}`, payload);
        toast.success('Patron CRM profile updated successfully', { id: 'cust-update-success' });
      } else {
        await api.post('/customers', payload);
        toast.success('Guest patron profile added to CRM', { id: 'cust-create-success' });
      }
      fetchCustomers();
      setIsFormOpen(false);
      setEditingCustomer(null);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Operation failed';
      toast.error(msg, { id: 'cust-op-error' });
    }
  };

  const handleOpenEdit = (customer) => {
    setEditingCustomer(customer);
    setIsFormOpen(true);
  };

  const handleOpenCreate = () => {
    setEditingCustomer(null);
    setIsFormOpen(true);
  };

  const columns = [
    {
      key: 'name',
      label: 'Guest Patron Name',
      render: (val, row) => (
        <div className="flex-center" style={{ gap: '10px', justifyContent: 'flex-start' }}>
          <img
            src={row.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
            alt={val}
            style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--gold-primary)' }}
          />
          <div>
            <strong style={{ color: 'var(--gold-primary)', fontSize: '0.92rem' }}>{val}</strong>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>{row.email}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'membershipTier',
      label: 'Loyalty Tier',
      render: (val) => <span className="gold-badge">{val || 'Gold VIP'}</span>,
    },
    {
      key: 'loyaltyPoints',
      label: 'Reward Points',
      render: (val) => <strong>{(val || 12500).toLocaleString()} PTS</strong>,
    },
    {
      key: 'lifetimeSpending',
      label: 'Lifetime Spent',
      render: (val, row) => formatCurrency(row.stayMetrics?.lifetimeSpending || val || 48500),
    },
    {
      key: 'phone',
      label: 'Phone Contact',
    },
    {
      key: 'actions',
      label: 'CRM Actions',
      render: (val, row) => (
        <div className="flex-center" style={{ gap: '6px', justifyContent: 'flex-start' }}>
          <button
            className="btn-gold"
            style={{ padding: '4px 10px', fontSize: '0.75rem', gap: '4px' }}
            onClick={() => setSelectedCustomerId(row._id)}
            title="View full CRM profile"
          >
            <Eye size={12} /> Profile
          </button>
          <button
            className="btn-ghost"
            style={{ padding: '4px 8px', fontSize: '0.75rem', gap: '4px', border: '1px solid var(--border-light)' }}
            onClick={() => handleOpenEdit(row)}
            title="Edit customer details"
          >
            <Edit2 size={12} /> Edit
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Users size={28} /> Enterprise Customer CRM & Patron Directory</h1>
          <p className="page-subtitle">Salesforce Hospitality CRM, Marriott Bonvoy Loyalty Tiers & VIP Guest Preferences</p>
        </div>
        <button className="btn-gold" onClick={handleOpenCreate}>
          <Plus size={16} /> Register VIP Patron
        </button>
      </div>

      {/* Tabs */}
      <div className="flex-center flex-gap-2" style={{ justifyContent: 'flex-start', borderBottom: '1px solid var(--border-light)', marginBottom: '20px' }}>
        <button
          className="btn-ghost"
          style={{ borderBottom: activeTab === 'directory' ? '3px solid var(--gold-primary)' : '3px solid transparent', color: activeTab === 'directory' ? 'var(--gold-primary)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('directory')}
        >
          Patrons Directory
        </button>
        <button
          className="btn-ghost"
          style={{ borderBottom: activeTab === 'support' ? '3px solid var(--gold-primary)' : '3px solid transparent', color: activeTab === 'support' ? 'var(--gold-primary)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('support')}
        >
          Support Tickets Queue
        </button>
      </div>

      {activeTab === 'directory' ? (
        <DataTable
          title="Guest CRM Directory"
          columns={columns}
          data={customers}
          onAdd={handleOpenCreate}
          onEdit={(row) => handleOpenEdit(row)}
          exportFilename="imperialstay-customers.csv"
        />
      ) : (
        <ComplaintsManager />
      )}

      {selectedCustomerId && (
        <CustomerDetailModal
          isOpen={!!selectedCustomerId}
          onClose={() => setSelectedCustomerId(null)}
          customerId={selectedCustomerId}
          onEditRequested={(customer) => {
            setSelectedCustomerId(null);
            handleOpenEdit(customer);
          }}
        />
      )}

      <CustomerFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCustomer(null);
        }}
        onSave={handleSaveCustomer}
        initialData={editingCustomer}
      />
    </div>
  );
};
