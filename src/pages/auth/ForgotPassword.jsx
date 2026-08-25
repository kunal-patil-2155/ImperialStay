import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Crown, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Password reset link & OTP sent to ' + email);
    navigate('/verify-otp');
  };

  return (
    <div className="flex-center" style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '20px' }}>
      <div className="glass-modal animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '36px' }}>
        <div className="flex-center" style={{ flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
          <div style={{ color: 'var(--gold-primary)', background: 'rgba(212, 175, 55, 0.15)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
            <Crown size={36} />
          </div>
          <h2 className="gold-text-gradient" style={{ fontSize: '1.6rem', fontFamily: 'var(--font-luxury)' }}>
            RECOVER ACCESS
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
            Enter your email to receive security verification pin.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Registered Email</label>
            <input
              type="email"
              className="form-input"
              required
              placeholder="user@grandroyal.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-gold" style={{ width: '100%', padding: '12px', marginTop: '12px' }}>
            Send Recovery Code <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
            <ArrowLeft size={14} /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
