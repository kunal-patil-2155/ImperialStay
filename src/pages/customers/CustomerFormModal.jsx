import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/common/Modal';

export const CustomerFormModal = ({ isOpen, onClose, onSave, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    country: '',
    nationality: '',
    passportNumber: '',
    membershipTier: 'Gold VIP',
    guestNotes: '',
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialData && isOpen) {
      setFormData({
        name: initialData.name || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        street: initialData.address?.street || '',
        city: initialData.address?.city || '',
        country: initialData.address?.country || '',
        nationality: initialData.personalDetails?.nationality || '',
        passportNumber: initialData.documents?.passportNumber || '',
        membershipTier: initialData.membershipTier || 'Gold VIP',
        guestNotes: initialData.guestNotes || '',
      });
    } else if (isOpen) {
      setFormData({
        name: '',
        email: '',
        phone: '',
        street: 'Mayfair Square 12',
        city: 'London',
        country: 'United Kingdom',
        nationality: 'British',
        passportNumber: 'GB-99882211',
        membershipTier: 'Gold VIP',
        guestNotes: 'Prefers high floor ocean view suites.',
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;

    setSaving(true);
    const customerPayload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: {
        street: formData.street,
        city: formData.city,
        country: formData.country,
      },
      personalDetails: {
        nationality: formData.nationality,
      },
      documents: {
        passportNumber: formData.passportNumber,
      },
      membershipTier: formData.membershipTier,
      guestNotes: formData.guestNotes,
    };

    try {
      if (onSave) await onSave(customerPayload, initialData?._id);
      if (onSubmit) await onSubmit(customerPayload, initialData?._id);
      onClose();
    } catch (err) {
      console.error('[Customer Form Error]:', err);
    } finally {
      setSaving(false);
    }
  };

  const isEditing = Boolean(initialData?._id);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? `Edit Patron Profile - ${initialData.name}` : "Register VIP Patron Profile"}>
      <form onSubmit={handleSubmit}>
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div className="form-group">
            <label className="form-label">Full Patron Name *</label>
            <input
              type="text"
              className="form-input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Lord Charles Sterling"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              className="form-input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. c.sterling@sterling.uk"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Contact *</label>
            <input
              type="text"
              className="form-input"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+44 20 7946 0912"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Nationality</label>
            <input
              type="text"
              className="form-input"
              value={formData.nationality}
              onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
              placeholder="e.g. British"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Passport / ID Reg #</label>
            <input
              type="text"
              className="form-input"
              value={formData.passportNumber}
              onChange={(e) => setFormData({ ...formData, passportNumber: e.target.value })}
              placeholder="e.g. GB-99882211"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Loyalty Tier</label>
            <select
              className="form-select"
              value={formData.membershipTier}
              onChange={(e) => setFormData({ ...formData, membershipTier: e.target.value })}
            >
              <option value="Bronze">Bronze</option>
              <option value="Silver">Silver</option>
              <option value="Gold VIP">Gold VIP</option>
              <option value="Platinum VIP">Platinum VIP</option>
              <option value="Diamond VIP">Diamond VIP</option>
              <option value="VIP Patron">VIP Patron</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Street Address</label>
            <input
              type="text"
              className="form-input"
              value={formData.street}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              placeholder="Mayfair Square 12"
            />
          </div>

          <div className="form-group">
            <label className="form-label">City & Country</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                className="form-input"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="City (London)"
              />
              <input
                type="text"
                className="form-input"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                placeholder="Country (UK)"
              />
            </div>
          </div>

          <div className="form-group" style={{ gridColumn: 'span 2' }}>
            <label className="form-label">Guest Concierge Notes & Preferences</label>
            <textarea
              className="form-input"
              rows={3}
              value={formData.guestNotes}
              onChange={(e) => setFormData({ ...formData, guestNotes: e.target.value })}
            />
          </div>
        </div>

        <div className="flex-between" style={{ marginTop: '20px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-gold" disabled={saving}>
            {saving ? (isEditing ? 'Updating...' : 'Registering...') : (isEditing ? 'Save Changes' : 'Register VIP Patron')}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CustomerFormModal;
