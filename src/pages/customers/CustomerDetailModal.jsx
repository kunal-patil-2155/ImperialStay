import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/common/Modal';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Gift, Heart, FileText, Edit2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export const CustomerDetailModal = ({ isOpen, onClose, customerId, onEditRequested }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (customerId && isOpen) {
      setLoading(true);
      api.get(`/customers/${customerId}`)
        .then((res) => {
          setData(res.data);
        })
        .catch((err) => {
          console.error('[CustomerDetail error]:', err);
        })
        .finally(() => setLoading(false));
    }
  }, [customerId, isOpen]);

  if (!isOpen || !data) return null;
  const { customer, history } = data;

  const handleRedeem = async () => {
    try {
      await api.post(`/customers/${customer._id}/redeem-points`, { pointsToRedeem: 2500, rewardDescription: 'VIP Spa Treatment' });
      toast.success('2,500 Reward Points redeemed for VIP Spa Treatment!', { id: 'redeem-success' });
      onClose();
    } catch (err) {
      toast.error('Redemption failed', { id: 'redeem-error' });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Marriott Bonvoy CRM Profile - ${customer.name}`} maxWidth="850px">
      <div style={{ padding: '8px' }}>
        {/* Digital Membership Header Card */}
        <div
          className="glass-card-gold"
          style={{
            padding: '24px',
            marginBottom: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.25) 0%, rgba(15, 23, 42, 0.9) 100%)',
          }}
        >
          <div className="flex-center" style={{ gap: '16px', justifyContent: 'flex-start' }}>
            <img
              src={customer.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
              alt={customer.name}
              style={{ width: '70px', height: '70px', borderRadius: '50%', border: '2px solid var(--gold-primary)', objectFit: 'cover' }}
            />
            <div>
              <h2 style={{ color: 'var(--gold-primary)', fontFamily: 'var(--font-heading)', margin: 0 }}>{customer.name}</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Membership #: <strong>{customer.membershipNumber || 'MB-88001'}</strong></p>
              <div className="flex-center" style={{ gap: '8px', marginTop: '6px', justifyContent: 'flex-start' }}>
                <span className="gold-badge">{customer.membershipTier || 'Gold VIP'}</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--color-success)', fontWeight: 600 }}>
                  {customer.stayMetrics?.visitCount || 14} Stayed Visits
                </span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--gold-primary)' }}>
              {(customer.loyaltyPoints || 12500).toLocaleString()} PTS
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Wallet Balance: {formatCurrency(customer.walletBalance || 500)}</span>
            <div className="flex-center" style={{ gap: '8px', marginTop: '8px', justifyContent: 'flex-end' }}>
              <button className="btn-gold" style={{ padding: '6px 12px', fontSize: '0.78rem' }} onClick={handleRedeem}>
                <Gift size={14} /> Redeem 2.5K Pts
              </button>
              {onEditRequested && (
                <button
                  className="btn-ghost"
                  style={{ padding: '6px 12px', fontSize: '0.78rem', border: '1px solid var(--border-light)' }}
                  onClick={() => onEditRequested(customer)}
                >
                  <Edit2 size={14} /> Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Preferences & Notes Row */}
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '24px' }}>
          <div className="glass-card" style={{ padding: '16px' }}>
            <h4 style={{ color: 'var(--gold-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Heart size={16} /> Patron Preferences
            </h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}><strong>Diet:</strong> {customer.preferences?.dietPreference || 'Gluten-Free'}</p>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}><strong>Allergies:</strong> {customer.preferences?.allergies || 'Peanuts'}</p>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}><strong>Favorite Suite:</strong> {customer.preferences?.favoriteRoomCategory || 'Presidential'}</p>
          </div>

          <div className="glass-card" style={{ padding: '16px' }}>
            <h4 style={{ color: 'var(--gold-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FileText size={16} /> Guest Concierge Notes
            </h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
              "{customer.guestNotes || 'Prefers high floor ocean view suites. Chilled Dom Pérignon upon arrival.'}"
            </p>
          </div>
        </div>

        {/* Stay History Table */}
        <h4 style={{ color: 'var(--gold-primary)', marginBottom: '10px' }}>Previous Reservations & Folio History</h4>
        <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Folio Ref #</th>
                <th>Suite #</th>
                <th>Check-In Date</th>
                <th>Total Folio</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {history?.bookings?.length ? (
                history.bookings.map((b) => (
                  <tr key={b._id}>
                    <td><strong>{b.bookingNumber}</strong></td>
                    <td>Suite {b.roomNumber}</td>
                    <td>{formatDate(b.checkIn)}</td>
                    <td>{formatCurrency(b.pricing?.totalAmount || b.totalAmount)}</td>
                    <td><span className="badge badge-success">{b.bookingStatus}</span></td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No stay history recorded</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Modal>
  );
};
