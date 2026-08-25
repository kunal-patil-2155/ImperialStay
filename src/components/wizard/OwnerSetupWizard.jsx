import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Crown,
  Building2,
  Image as ImageIcon,
  UserCheck,
  MapPin,
  CreditCard,
  BedDouble,
  Clock,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import { useHotel } from '../../context/HotelContext';
import toast from 'react-hot-toast';

export const OwnerSetupWizard = () => {
  const { hotelData, completeSetup, generateRooms } = useHotel();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: hotelData?.name || 'ImperialStay Luxury Resort & Spa',
    brand: hotelData?.brand || 'ImperialStay Hotels & Resorts Group',
    hotelType: hotelData?.hotelType || 'Luxury Resort & Spa',
    starRating: hotelData?.starRating || '5-Star Luxury Heritage',
    regNumber: hotelData?.regNumber || 'REG-LUX-2026-9900',
    gstNumber: hotelData?.gstNumber || '22AAAAA0000A1Z5',
    email: hotelData?.email || 'concierge@imperialstay.com',
    phone: hotelData?.phone || '+1 (800) 555-ROYAL',
    emergencyPhone: '+1 (310) 999-9999',
    website: 'https://www.imperialstay.com',
    address: {
      street: hotelData?.address?.street || '77 Royal Palms Ocean Drive',
      city: hotelData?.address?.city || 'Beverly Hills',
      state: hotelData?.address?.state || 'California',
      country: hotelData?.address?.country || 'United States',
      postalCode: '90210',
    },
    owner: {
      name: hotelData?.ownerDetails?.name || 'Sir Alexander Montgomery',
      email: hotelData?.ownerDetails?.email || 'alexander@montgomerygroup.com',
      phone: '+1 (310) 999-7700',
    },
    manager: {
      name: hotelData?.managerDetails?.name || 'Victoria Vance',
      email: hotelData?.managerDetails?.email || 'v.vance@imperialstay.com',
      phone: '+1 (310) 999-7701',
    },
    currency: { code: 'USD', symbol: '$' },
    taxes: { gst: 18, luxuryTax: 5, serviceCharge: 10 },
    policies: {
      checkInTime: '14:00',
      checkOutTime: '11:00',
      cancellationPolicy: 'Free cancellation up to 48 hours prior to arrival date.',
    },
    roomGeneratorSettings: { totalFloors: 6, roomsPerFloor: 20 },
    logo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200',
  });

  const handleChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleFinish = async () => {
    try {
      setIsSubmitting(true);
      await completeSetup(formData);
      await generateRooms(formData.roomGeneratorSettings);
      toast.success('ImperialStay Setup Completed & Rooms Generated in MongoDB!');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Error finalizing setup');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { num: 1, label: 'Hotel Identity', icon: Building2 },
    { num: 2, label: 'Branding & Logo', icon: ImageIcon },
    { num: 3, label: 'Executives', icon: UserCheck },
    { num: 4, label: 'Location', icon: MapPin },
    { num: 5, label: 'Taxes & Currency', icon: CreditCard },
    { num: 6, label: 'Auto Room Gen', icon: BedDouble },
    { num: 7, label: 'Timings & Rules', icon: Clock },
    { num: 8, label: 'Finalize DB', icon: CheckCircle },
  ];

  const progressPercent = Math.round((currentStep / steps.length) * 100);

  return (
    <div className="flex-center" style={{ minHeight: '100vh', padding: '40px 20px', background: 'var(--bg-primary)' }}>
      <div className="glass-modal animate-fade-in" style={{ width: '100%', maxWidth: '880px', padding: '36px' }}>
        {/* Header */}
        <div className="flex-between" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '20px', marginBottom: '20px' }}>
          <div className="flex-center" style={{ gap: '12px' }}>
            <div style={{ color: 'var(--gold-primary)', background: 'rgba(212, 175, 55, 0.15)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
              <Crown size={32} />
            </div>
            <div>
              <h2 className="gold-text-gradient" style={{ fontSize: '1.6rem', fontFamily: 'var(--font-luxury)' }}>
                IMPERIALSTAY ERP INITIALIZATION
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>First-Time Owner Luxury Hotel Setup Wizard</p>
            </div>
          </div>
          <span className="gold-badge">Step {currentStep} of {steps.length} ({progressPercent}%)</span>
        </div>

        {/* Progress Bar */}
        <div style={{ width: '100%', height: '6px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-full)', marginBottom: '28px', overflow: 'hidden' }}>
          <div style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--gold-gradient)', transition: 'width 0.4s ease' }} />
        </div>

        {/* Dynamic Step Panels */}
        <div style={{ minHeight: '320px', marginBottom: '28px' }}>
          {currentStep === 1 && (
            <div className="animate-fade-in">
              <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Hotel Identity & Commercial Reg</h3>
              <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label className="form-label">Hotel Trade Name *</label>
                  <input type="text" className="form-input" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Brand Name</label>
                  <input type="text" className="form-input" value={formData.brand} onChange={(e) => handleChange('brand', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">GSTIN / Corporate Tax ID *</label>
                  <input type="text" className="form-input" value={formData.gstNumber} onChange={(e) => handleChange('gstNumber', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Registration Number</label>
                  <input type="text" className="form-input" value={formData.regNumber} onChange={(e) => handleChange('regNumber', e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="animate-fade-in">
              <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Branding & Digital Logo Assets</h3>
              <div className="form-group">
                <label className="form-label">Hotel Logo Image URL</label>
                <input type="text" className="form-input" value={formData.logo} onChange={(e) => handleChange('logo', e.target.value)} />
              </div>
              <div className="flex-center" style={{ padding: '20px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                <img src={formData.logo} alt="Logo Preview" style={{ maxHeight: '80px', objectFit: 'contain' }} />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="animate-fade-in">
              <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Executive Leadership Contacts</h3>
              <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label className="form-label">Owner Full Name</label>
                  <input type="text" className="form-input" value={formData.owner.name} onChange={(e) => setFormData({ ...formData, owner: { ...formData.owner, name: e.target.value } })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Owner Direct Email</label>
                  <input type="email" className="form-input" value={formData.owner.email} onChange={(e) => setFormData({ ...formData, owner: { ...formData.owner, email: e.target.value } })} />
                </div>
                <div className="form-group">
                  <label className="form-label">General Manager Name</label>
                  <input type="text" className="form-input" value={formData.manager.name} onChange={(e) => setFormData({ ...formData, manager: { ...formData.manager, name: e.target.value } })} />
                </div>
                <div className="form-group">
                  <label className="form-label">General Manager Email</label>
                  <input type="email" className="form-input" value={formData.manager.email} onChange={(e) => setFormData({ ...formData, manager: { ...formData.manager, email: e.target.value } })} />
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="animate-fade-in">
              <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Location & Postal Address</h3>
              <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Street Address</label>
                  <input type="text" className="form-input" value={formData.address.street} onChange={(e) => setFormData({ ...formData, address: { ...formData.address, street: e.target.value } })} />
                </div>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input type="text" className="form-input" value={formData.address.city} onChange={(e) => setFormData({ ...formData, address: { ...formData.address, city: e.target.value } })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Country</label>
                  <input type="text" className="form-input" value={formData.address.country} onChange={(e) => setFormData({ ...formData, address: { ...formData.address, country: e.target.value } })} />
                </div>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="animate-fade-in">
              <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Taxes & Currency Setup</h3>
              <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label className="form-label">GST Tax Rate (%)</label>
                  <input type="number" className="form-input" value={formData.taxes.gst} onChange={(e) => setFormData({ ...formData, taxes: { ...formData.taxes, gst: Number(e.target.value) } })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Luxury Cess Tax (%)</label>
                  <input type="number" className="form-input" value={formData.taxes.luxuryTax} onChange={(e) => setFormData({ ...formData, taxes: { ...formData.taxes, luxuryTax: Number(e.target.value) } })} />
                </div>
              </div>
            </div>
          )}

          {currentStep === 6 && (
            <div className="animate-fade-in">
              <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Automated Room Generator</h3>
              <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label className="form-label">Total Hotel Floors</label>
                  <input type="number" className="form-input" value={formData.roomGeneratorSettings.totalFloors} onChange={(e) => setFormData({ ...formData, roomGeneratorSettings: { ...formData.roomGeneratorSettings, totalFloors: Number(e.target.value) } })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Rooms Per Floor</label>
                  <input type="number" className="form-input" value={formData.roomGeneratorSettings.roomsPerFloor} onChange={(e) => setFormData({ ...formData, roomGeneratorSettings: { ...formData.roomGeneratorSettings, roomsPerFloor: Number(e.target.value) } })} />
                </div>
              </div>
              <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.12)', borderRadius: 'var(--radius-sm)', color: 'var(--color-success)' }}>
                ✔ Will auto-generate {formData.roomGeneratorSettings.totalFloors * formData.roomGeneratorSettings.roomsPerFloor} luxury suites in MongoDB!
              </div>
            </div>
          )}

          {currentStep === 7 && (
            <div className="animate-fade-in">
              <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>Check-In Timings & Policy Rules</h3>
              <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label className="form-label">Check-In Time</label>
                  <input type="time" className="form-input" value={formData.policies.checkInTime} onChange={(e) => setFormData({ ...formData, policies: { ...formData.policies, checkInTime: e.target.value } })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Check-Out Time</label>
                  <input type="time" className="form-input" value={formData.policies.checkOutTime} onChange={(e) => setFormData({ ...formData, policies: { ...formData.policies, checkOutTime: e.target.value } })} />
                </div>
              </div>
            </div>
          )}

          {currentStep === 8 && (
            <div className="animate-fade-in text-center" style={{ padding: '24px 0' }}>
              <div style={{ color: 'var(--gold-primary)', display: 'inline-block', marginBottom: '16px' }}>
                <Sparkles size={54} />
              </div>
              <h2 className="gold-text-gradient" style={{ fontSize: '1.8rem' }}>Ready to Save Setup to MongoDB!</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', margin: '12px auto' }}>
                Click finish below to lock hotel settings and launch your Executive Dashboard.
              </p>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="flex-between" style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
          <button className="btn-ghost" disabled={currentStep === 1} onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}>
            <ArrowLeft size={16} /> Back
          </button>

          {currentStep < steps.length ? (
            <button className="btn-gold" onClick={() => setCurrentStep((prev) => prev + 1)}>
              Next Step <ArrowRight size={16} />
            </button>
          ) : (
            <button className="btn-gold" disabled={isSubmitting} onClick={handleFinish}>
              {isSubmitting ? 'Saving MongoDB...' : 'Finish & Launch Dashboard'} <CheckCircle size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
