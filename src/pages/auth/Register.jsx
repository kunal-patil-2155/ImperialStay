import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Crown, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    toast.success('Registration successful! OTP Sent to your mobile.');
    navigate('/verify-otp');
  };

  return (
    <div className="flex-center" style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '20px' }}>
      <div className="glass-modal animate-fade-in" style={{ width: '100%', maxWidth: '480px', padding: '36px' }}>
        <div className="flex-center" style={{ flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
          <div style={{ color: 'var(--gold-primary)', background: 'rgba(212, 175, 55, 0.15)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
            <Crown size={36} />
          </div>
          <h2 className="gold-text-gradient" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-luxury)' }}>
            VIP PATRON REGISTRATION
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Join Grand Royal Luxury Privileges</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              className="form-input"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              className="form-input"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Phone *</label>
            <input
              type="tel"
              className="form-input"
              required
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '0' }}>
            <div className="form-group">
              <label className="form-label">Password *</label>
              <input
                type="password"
                className="form-input"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm *</label>
              <input
                type="password"
                className="form-input"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="btn-gold" style={{ width: '100%', padding: '12px', marginTop: '16px' }}>
            Proceed to Verification <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Already registered? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
