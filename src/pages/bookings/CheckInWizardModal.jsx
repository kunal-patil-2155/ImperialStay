import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { FormInput } from '../../components/common/FormInput';
import { UserCheck, Key, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export const CheckInWizardModal = ({ isOpen, onClose, booking, onSuccess }) => {
  const [details, setDetails] = useState({
    idType: 'Passport',
    idNumber: 'GB-99882211',
    keyCardIssued: true,
  });
  const [loading, setLoading] = useState(false);

  const handleCheckIn = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.put(`/bookings/${booking._id}/check-in`, details);
      toast.success(`Guest ${booking.customerName} Checked-In! Keycard RFID programmed.`);
      onSuccess();
      onClose();
    } catch (err) {
      toast.error('Check-in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Digital Check-In - ${booking?.customerName}`}>
      <form onSubmit={handleCheckIn}>
        <div style={{ padding: '16px', background: 'rgba(212, 175, 55, 0.08)', borderRadius: 'var(--radius-sm)', marginBottom: '20px', border: '1px solid var(--border-gold)' }}>
          <h4 style={{ color: 'var(--gold-primary)' }}>Folio #: {booking?.bookingNumber}</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Allocated Suite: <strong>Suite {booking?.roomNumber} ({booking?.roomCategory})</strong></p>
        </div>

        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div className="form-group">
            <label className="form-label">Identity Document Type</label>
            <select className="form-select" value={details.idType} onChange={(e) => setDetails({ ...details, idType: e.target.value })}>
              <option value="Passport">Passport</option>
              <option value="Aadhaar / SSN">Aadhaar / SSN</option>
              <option value="Driver License">Driver License</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Document Registration Number</label>
            <input type="text" className="form-input" value={details.idNumber} onChange={(e) => setDetails({ ...details, idNumber: e.target.value })} required />
          </div>
        </div>

        <div style={{ padding: '14px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', marginBottom: '20px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input type="checkbox" checked={details.keyCardIssued} onChange={(e) => setDetails({ ...details, keyCardIssued: e.target.checked })} />
            <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>Issue Digital Keycard QR & RFID License</span>
          </label>
        </div>

        <div className="flex-between" style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-gold" disabled={loading}>
            {loading ? 'Processing...' : 'Complete Check-In & Issue Keycard'} <CheckCircle2 size={16} />
          </button>
        </div>
      </form>
    </Modal>
  );
};
