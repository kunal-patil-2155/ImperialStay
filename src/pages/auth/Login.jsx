import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Crown, Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('owner@imperialstay.com');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || !email.trim() || !password) return;

    try {
      setIsSubmitting(true);
      await login(email.trim(), password);
      navigate('/dashboard');
    } catch (err) {
      console.error('[Login Error]:', err?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-center" style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '20px' }}>
      <div className="glass-modal animate-fade-in" style={{ width: '100%', maxWidth: '440px', padding: '36px' }}>
        {/* Brand Header */}
        <div className="flex-center" style={{ flexDirection: 'column', gap: '8px', marginBottom: '28px' }}>
          <div style={{ color: 'var(--gold-primary)', background: 'rgba(212, 175, 55, 0.15)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
            <Crown size={36} />
          </div>
          <h2 className="gold-text-gradient" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-luxury)', letterSpacing: '1px' }}>
            IMPERIALSTAY
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Enterprise Luxury Hotel ERP Portal</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                className="form-input"
                style={{ paddingLeft: '38px' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@imperialstay.com"
                required
              />
              <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Security Password *</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                className="form-input"
                style={{ paddingLeft: '38px' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
              <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div className="flex-between" style={{ margin: '16px 0 24px 0' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
              Remember me
            </label>
            <Link to="/forgot-password" style={{ fontSize: '0.85rem' }}>
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="btn-gold" style={{ width: '100%', padding: '12px' }} disabled={isSubmitting}>
            {isSubmitting ? (
              <span className="flex-center" style={{ gap: '8px' }}>
                <Loader2 size={16} className="animate-spin" /> Authenticating...
              </span>
            ) : (
              <span className="flex-center" style={{ gap: '8px' }}>
                Sign In to Enterprise Portal <ArrowRight size={16} />
              </span>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-light)' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            New VIP Patron? <Link to="/register">Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
