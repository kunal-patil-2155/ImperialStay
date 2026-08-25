import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';

export const InvoiceFormModal = ({ isOpen, onClose, onSave, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    customerName: initialData?.customerName || '',
    customerEmail: initialData?.customerEmail || '',
    bookingNumber: initialData?.bookingNumber || '',
    roomNumber: initialData?.roomNumber || '101',
    invoiceDate: initialData?.invoiceDate || new Date().toISOString().split('T')[0],
    itemDescription: 'Executive Suite Nightly Stay & Dining',
    itemQuantity: 1,
    itemPrice: 1200,
    paymentMethod: initialData?.paymentMethod || 'Credit Card',
    notes: initialData?.notes || '',
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    const invoicePayload = {
      customerName: formData.customerName,
      customerEmail: formData.customerEmail,
      bookingNumber: formData.bookingNumber,
      roomNumber: formData.roomNumber,
      invoiceDate: formData.invoiceDate,
      paymentMethod: formData.paymentMethod,
      items: [
        {
          description: formData.itemDescription,
          quantity: Number(formData.itemQuantity),
          unitPrice: Number(formData.itemPrice),
          amount: Number(formData.itemQuantity) * Number(formData.itemPrice),
        },
      ],
      notes: formData.notes,
    };

    if (onSave) onSave(invoicePayload);
    if (onSubmit) onSubmit(invoicePayload);
    setSaving(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Generate GST Tax Invoice">
      <form onSubmit={handleSubmit}>
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div className="form-group">
            <label className="form-label">Customer Name *</label>
            <input
              type="text"
              className="form-input"
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              placeholder="e.g. Sir Alexander Montgomery"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Customer Email *</label>
            <input
              type="email"
              className="form-input"
              value={formData.customerEmail}
              onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
              placeholder="e.g. alexander@montgomery.com"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Booking Folio #</label>
            <input
              type="text"
              className="form-input"
              value={formData.bookingNumber}
              onChange={(e) => setFormData({ ...formData, bookingNumber: e.target.value })}
              placeholder="GR-2026-9900"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Suite #</label>
            <input
              type="text"
              className="form-input"
              value={formData.roomNumber}
              onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
              placeholder="501"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Invoice Date</label>
            <input
              type="date"
              className="form-input"
              value={formData.invoiceDate}
              onChange={(e) => setFormData({ ...formData, invoiceDate: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Payment Method</label>
            <select
              className="form-select"
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
            >
              <option value="Credit Card">Credit Card</option>
              <option value="UPI">UPI</option>
              <option value="Net Banking">Net Banking</option>
              <option value="Cash">Cash</option>
              <option value="Razorpay">Razorpay</option>
              <option value="Stripe">Stripe</option>
            </select>
          </div>

          <div className="form-group" style={{ gridColumn: 'span 2' }}>
            <label className="form-label">Item Description</label>
            <input
              type="text"
              className="form-input"
              value={formData.itemDescription}
              onChange={(e) => setFormData({ ...formData, itemDescription: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Unit Price ($)</label>
            <input
              type="number"
              className="form-input"
              value={formData.itemPrice}
              onChange={(e) => setFormData({ ...formData, itemPrice: Number(e.target.value) })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Tax Rates Applied</label>
            <input
              type="text"
              className="form-input"
              value="18% GST + 5% Luxury Tax"
              disabled
              style={{ opacity: 0.7 }}
            />
          </div>
        </div>

        <div className="flex-between" style={{ marginTop: '20px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-gold" disabled={saving}>
            {saving ? 'Generating...' : 'Generate Invoice'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default InvoiceFormModal;
