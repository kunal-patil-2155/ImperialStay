import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, Lock, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const ResetPassword = () => {
  const [passwords, setPasswords] = useState({ password: '', confirmPassword: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwords.password !== passwords.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    toast.success('Security Password Updated! Please sign in.');
    navigate('/login');
  };

  return (
    <div className="flex-center" style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '20px' }}>
      <div className="glass-modal animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '36px' }}>
        <div className="flex-center" style={{ flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
          <div style={{ color: 'var(--gold-primary)', background: 'rgba(212, 175, 55, 0.15)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
            <Lock size={36} />
          </div>
          <h2 className="gold-text-gradient" style={{ fontSize: '1.6rem', fontFamily: 'var(--font-luxury)' }}>
            NEW SECURITY PASSWORD
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Set a strong enterprise access key.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              type="password"
              className="form-input"
              required
              value={passwords.password}
              onChange={(e) => setPasswords({ ...passwords, password: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input
              type="password"
              className="form-input"
              required
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
            />
          </div>

          <button type="submit" className="btn-gold" style={{ width: '100%', padding: '12px', marginTop: '12px' }}>
            Update Password <CheckCircle size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};
