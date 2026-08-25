import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/common/Modal';

export const EmployeeFormModal = ({ isOpen, onClose, onSave, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    department: 'Front Office & Reception',
    designation: 'Guest Relations Officer',
    baseSalary: 4500,
    joiningDate: new Date().toISOString().split('T')[0],
    status: 'Pending Approval',
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialData && isOpen) {
      const formattedDate = initialData.joiningDate
        ? new Date(initialData.joiningDate).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0];

      setFormData({
        fullName: initialData.fullName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        department: initialData.department || 'Front Office & Reception',
        designation: initialData.designation || 'Guest Relations Officer',
        baseSalary: initialData.baseSalary || initialData.salaryStructure?.baseSalary || 4500,
        joiningDate: formattedDate,
        status: initialData.status || 'Pending Approval',
      });
    } else if (isOpen) {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        department: 'Front Office & Reception',
        designation: 'Guest Relations Officer',
        baseSalary: 4500,
        joiningDate: new Date().toISOString().split('T')[0],
        status: 'Pending Approval',
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;

    setSaving(true);
    const empPayload = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      department: formData.department,
      designation: formData.designation,
      baseSalary: Number(formData.baseSalary),
      joiningDate: formData.joiningDate,
      status: formData.status,
    };

    try {
      if (onSave) await onSave(empPayload, initialData?._id);
      if (onSubmit) await onSubmit(empPayload, initialData?._id);
      onClose();
    } catch (err) {
      console.error('[Employee Form Error]:', err);
    } finally {
      setSaving(false);
    }
  };

  const isEditing = Boolean(initialData?._id);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? `Edit Staff Member - ${initialData.fullName}` : "Onboard New Employee"}>
      <form onSubmit={handleSubmit}>
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              className="form-input"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="e.g. Victoria Vance"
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
              placeholder="e.g. v.vance@imperialstay.com"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number *</label>
            <input
              type="text"
              className="form-input"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+1 (310) 999-7701"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Department *</label>
            <select
              className="form-select"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            >
              <option value="Front Office & Reception">Front Office & Reception</option>
              <option value="Executive Management">Executive Management</option>
              <option value="Housekeeping & Maintenance">Housekeeping & Maintenance</option>
              <option value="Food & Beverage (Dining)">Food & Beverage (Dining)</option>
              <option value="Accounts & Finance">Accounts & Finance</option>
              <option value="Security & Operations">Security & Operations</option>
              <option value="Human Resources">Human Resources</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Designation</label>
            <input
              type="text"
              className="form-input"
              value={formData.designation}
              onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
              placeholder="Guest Relations Lead"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Base Monthly Salary ($)</label>
            <input
              type="number"
              className="form-input"
              value={formData.baseSalary}
              onChange={(e) => setFormData({ ...formData, baseSalary: Number(e.target.value) })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Joining Date</label>
            <input
              type="date"
              className="form-input"
              value={formData.joiningDate}
              onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Approval Status</label>
            <select
              className="form-select"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="Pending Approval">Pending Approval</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="flex-between" style={{ marginTop: '20px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-gold" disabled={saving}>
            {saving ? (isEditing ? 'Saving...' : 'Onboarding...') : (isEditing ? 'Save Changes' : 'Onboard Employee')}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EmployeeFormModal;
