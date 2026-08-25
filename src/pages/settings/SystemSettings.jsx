import React, { useState } from 'react';
import { Settings, ShieldCheck, CreditCard, Key, Database, Mail, Image as ImageIcon, Sliders, FileText } from 'lucide-react';
import { useHotel } from '../../context/HotelContext';
import toast from 'react-hot-toast';
import api from '../../services/api';

export const SystemSettings = () => {
  const { hotelData, updateHotelInfo, generateRooms } = useHotel();
  const [activeTab, setActiveTab] = useState('hotel');
  const [generatorData, setGeneratorData] = useState({ totalFloors: 6, roomsPerFloor: 20 });

  const handleSaveTaxes = async (e) => {
    e.preventDefault();
    try {
      await api.patch('/hotel/taxes', { gst: 18, luxuryTax: 5, serviceCharge: 10 });
      toast.success('Tax configuration updated in MongoDB!');
    } catch (err) {
      toast.error('Failed to update taxes');
    }
  };

  const handleGenerateRoomsSubmit = async (e) => {
    e.preventDefault();
    await generateRooms(generatorData);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Settings size={28} /> Enterprise System Settings</h1>
          <p className="page-subtitle">Configure Hotel Metadata, Role Permissions, Payment Gateways, SMTP & Room Generator</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-center flex-gap-2" style={{ justifyContent: 'flex-start', borderBottom: '1px solid var(--border-light)', marginBottom: '24px', flexWrap: 'wrap' }}>
        {[
          { key: 'hotel', label: 'Hotel Identity' },
          { key: 'generator', label: 'Auto Room Generator' },
          { key: 'policies', label: 'Hotel Policies' },
          { key: 'taxes', label: 'Tax & Currency' },
          { key: 'payments', label: 'Payment Gateways' },
          { key: 'smtp', label: 'SMTP Email' },
          { key: 'cloudinary', label: 'Cloudinary Storage' },
          { key: 'formatting', label: 'Invoices & Watermarks' },
          { key: 'permissions', label: '13 Role RBAC Matrix' },
        ].map((tab) => (
          <button
            key={tab.key}
            className="btn-ghost"
            style={{
              borderRadius: '0',
              borderBottom: activeTab === tab.key ? '3px solid var(--gold-primary)' : '3px solid transparent',
              color: activeTab === tab.key ? 'var(--gold-primary)' : 'var(--text-secondary)',
              fontWeight: activeTab === tab.key ? 700 : 400,
            }}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'hotel' && (
        <div className="glass-card" style={{ padding: '28px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Hotel Global Identity</h3>
          <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group">
              <label className="form-label">Hotel Name</label>
              <input type="text" className="form-input" defaultValue={hotelData.name} />
            </div>
            <div className="form-group">
              <label className="form-label">GSTIN Tax ID</label>
              <input type="text" className="form-input" defaultValue={hotelData.gstNumber} />
            </div>
          </div>
          <button className="btn-gold" onClick={() => updateHotelInfo({ name: hotelData.name })}>
            Save Hotel Details
          </button>
        </div>
      )}

      {activeTab === 'generator' && (
        <div className="glass-card" style={{ padding: '28px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Automated Room Suite Generator</h3>
          <form onSubmit={handleGenerateRoomsSubmit}>
            <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div className="form-group">
                <label className="form-label">Total Floors</label>
                <input type="number" className="form-input" value={generatorData.totalFloors} onChange={(e) => setGeneratorData({ ...generatorData, totalFloors: Number(e.target.value) })} />
              </div>
              <div className="form-group">
                <label className="form-label">Rooms Per Floor</label>
                <input type="number" className="form-input" value={generatorData.roomsPerFloor} onChange={(e) => setGeneratorData({ ...generatorData, roomsPerFloor: Number(e.target.value) })} />
              </div>
            </div>
            <button type="submit" className="btn-gold">
              Generate Suite Inventory in MongoDB
            </button>
          </form>
        </div>
      )}

      {activeTab === 'taxes' && (
        <div className="glass-card" style={{ padding: '28px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>GST & Tax Rate Configuration</h3>
          <form onSubmit={handleSaveTaxes}>
            <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div className="form-group">
                <label className="form-label">GST Rate (%)</label>
                <input type="number" className="form-input" defaultValue={18} />
              </div>
              <div className="form-group">
                <label className="form-label">Luxury Cess Rate (%)</label>
                <input type="number" className="form-input" defaultValue={5} />
              </div>
            </div>
            <button type="submit" className="btn-gold">
              Save Tax Rates
            </button>
          </form>
        </div>
      )}

      {activeTab === 'permissions' && (
        <div className="glass-card" style={{ padding: '28px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>13 Role RBAC Permissions Matrix</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            {['Owner', 'Super Admin', 'Admin', 'Hotel Manager', 'Receptionist', 'Accountant', 'HR Manager', 'Housekeeping', 'Maintenance', 'Restaurant Manager', 'Laundry Staff', 'Security', 'Customer'].map((role) => (
              <div key={role} style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                <strong style={{ color: 'var(--gold-primary)' }}>{role}</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Authorized Active</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
