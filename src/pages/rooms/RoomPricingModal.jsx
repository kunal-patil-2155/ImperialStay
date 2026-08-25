import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { FormInput } from '../../components/common/FormInput';
import { formatCurrency } from '../../utils/formatters';
import toast from 'react-hot-toast';
import api from '../../services/api';

export const RoomPricingModal = ({ isOpen, onClose, room }) => {
  const [rates, setRates] = useState({
    basePrice: room?.pricing?.basePrice || room?.price || 350,
    weekendPrice: room?.pricing?.weekendPrice || 450,
    holidayPrice: room?.pricing?.holidayPrice || 550,
    festivalPrice: room?.pricing?.festivalPrice || 650,
    corporateRate: room?.pricing?.corporateRate || 300,
    vipRate: room?.pricing?.vipRate || 280,
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.patch(`/rooms/${room._id}/pricing`, rates);
      toast.success(`Dynamic pricing rules saved for Suite ${room.number}`);
      onClose();
    } catch (err) {
      toast.error('Failed to update pricing');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Dynamic Rate Rules - Suite ${room?.number}`}>
      <form onSubmit={handleSubmit}>
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div className="form-group">
            <label className="form-label">Base Rate ($ / Night)</label>
            <input type="number" className="form-input" value={rates.basePrice} onChange={(e) => setRates({ ...rates, basePrice: Number(e.target.value) })} />
          </div>
          <div className="form-group">
            <label className="form-label">Weekend Surcharge Rate ($)</label>
            <input type="number" className="form-input" value={rates.weekendPrice} onChange={(e) => setRates({ ...rates, weekendPrice: Number(e.target.value) })} />
          </div>
          <div className="form-group">
            <label className="form-label">Holiday Peak Rate ($)</label>
            <input type="number" className="form-input" value={rates.holidayPrice} onChange={(e) => setRates({ ...rates, holidayPrice: Number(e.target.value) })} />
          </div>
          <div className="form-group">
            <label className="form-label">Festival Event Rate ($)</label>
            <input type="number" className="form-input" value={rates.festivalPrice} onChange={(e) => setRates({ ...rates, festivalPrice: Number(e.target.value) })} />
          </div>
          <div className="form-group">
            <label className="form-label">Corporate Rate ($)</label>
            <input type="number" className="form-input" value={rates.corporateRate} onChange={(e) => setRates({ ...rates, corporateRate: Number(e.target.value) })} />
          </div>
          <div className="form-group">
            <label className="form-label">VIP Platinum Rate ($)</label>
            <input type="number" className="form-input" value={rates.vipRate} onChange={(e) => setRates({ ...rates, vipRate: Number(e.target.value) })} />
          </div>
        </div>

        <div className="flex-between" style={{ marginTop: '20px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-gold" disabled={saving}>
            {saving ? 'Updating Rates...' : 'Save Pricing Matrix'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
