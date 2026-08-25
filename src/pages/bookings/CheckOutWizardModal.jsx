import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { formatCurrency } from '../../utils/formatters';
import { LogOut, Receipt, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export const CheckOutWizardModal = ({ isOpen, onClose, booking, onSuccess }) => {
  const [folio, setFolio] = useState({
    miniBar: 45,
    restaurant: 180,
    laundry: 50,
    spa: 120,
    damage: 0,
    parking: 25,
  });
  const [loading, setLoading] = useState(false);

  const roomCharges = booking?.pricing?.totalAmount || 1200;
  const extraCharges = Number(folio.miniBar) + Number(folio.restaurant) + Number(folio.laundry) + Number(folio.spa) + Number(folio.damage) + Number(folio.parking);
  const grandTotalFolio = roomCharges + extraCharges;

  const handleCheckOut = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.put(`/bookings/${booking._id}/check-out`, folio);
      toast.success(`Folio Settled ($${grandTotalFolio}). Guest ${booking.customerName} Checked-Out & Room Released to Housekeeping!`);
      onSuccess();
      onClose();
    } catch (err) {
      toast.error('Check-out failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Folio Settlement & Check-Out - ${booking?.customerName}`}>
      <form onSubmit={handleCheckOut}>
        <div style={{ padding: '16px', background: 'rgba(212, 175, 55, 0.08)', borderRadius: 'var(--radius-sm)', marginBottom: '20px', border: '1px solid var(--border-gold)' }}>
          <h4 style={{ color: 'var(--gold-primary)' }}>Folio #: {booking?.bookingNumber}</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Suite #: <strong>Suite {booking?.roomNumber}</strong> | Base Stay: <strong>{formatCurrency(roomCharges)}</strong></p>
        </div>

        <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Incidentals & In-Room Services Folio</h4>
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div className="form-group">
            <label className="form-label">Mini-Bar Charges ($)</label>
            <input type="number" className="form-input" value={folio.miniBar} onChange={(e) => setFolio({ ...folio, miniBar: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">In-Room Dining POS ($)</label>
            <input type="number" className="form-input" value={folio.restaurant} onChange={(e) => setFolio({ ...folio, restaurant: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Valet Laundry ($)</label>
            <input type="number" className="form-input" value={folio.laundry} onChange={(e) => setFolio({ ...folio, laundry: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Spa & Wellness ($)</label>
            <input type="number" className="form-input" value={folio.spa} onChange={(e) => setFolio({ ...folio, spa: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Valet Parking ($)</label>
            <input type="number" className="form-input" value={folio.parking} onChange={(e) => setFolio({ ...folio, parking: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Damage / Repair Fee ($)</label>
            <input type="number" className="form-input" value={folio.damage} onChange={(e) => setFolio({ ...folio, damage: e.target.value })} />
          </div>
        </div>

        <div className="flex-between" style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', margin: '16px 0' }}>
          <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>Grand Total Settled Folio:</span>
          <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold-primary)' }}>{formatCurrency(grandTotalFolio)}</span>
        </div>

        <div className="flex-between" style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-gold" disabled={loading}>
            {loading ? 'Finalizing...' : 'Settle Folio & Check-Out'} <LogOut size={16} />
          </button>
        </div>
      </form>
    </Modal>
  );
};
