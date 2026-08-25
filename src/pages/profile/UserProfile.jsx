import React, { useState } from 'react';
import { User, KeyRound, Shield, Smartphone, Lock, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';

export const UserProfile = () => {
  const { user } = useAuth();
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);

  const handleToggle2FA = () => {
    setIs2FAEnabled(!is2FAEnabled);
    toast.success(`2FA Authentication ${!is2FAEnabled ? 'Enabled' : 'Disabled'}`);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><User size={28} /> User Security Profile & 2FA</h1>
          <p className="page-subtitle">Personal Details, Password Security, Active Devices & Multi-Factor Security</p>
        </div>
      </div>

      <div className="grid-split-2">
        <div className="glass-card" style={{ padding: '28px' }}>
          <div className="flex-center" style={{ gap: '16px', marginBottom: '24px', justifyContent: 'flex-start' }}>
            <img
              src={user?.avatar}
              alt={user?.name}
              style={{ width: '70px', height: '70px', borderRadius: '50%', border: '2px solid var(--gold-primary)', objectFit: 'cover' }}
            />
            <div>
              <h2 style={{ color: 'var(--gold-primary)' }}>{user?.name}</h2>
              <span className="gold-badge">{user?.role}</span>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>{user?.email}</p>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" defaultValue={user?.name} />
          </div>
          <div className="form-group">
            <label className="form-label">Department / Branch</label>
            <input type="text" className="form-input" defaultValue={user?.department || 'Executive Board'} disabled />
          </div>
          <div className="form-group">
            <label className="form-label">Direct Phone</label>
            <input type="text" className="form-input" defaultValue={user?.phone || '+1 (310) 999-7700'} />
          </div>

          <button className="btn-gold" style={{ marginTop: '12px' }} onClick={() => toast.success('Profile preferences updated!')}>
            Update Personal Profile
          </button>
        </div>

        <div className="glass-card" style={{ padding: '28px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
            Two-Factor Authenticator (2FA)
          </h3>
          <div className="flex-between" style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', marginBottom: '20px' }}>
            <div>
              <strong>Authenticator App (TOTP)</strong>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Require 6-digit PIN on login</p>
            </div>
            <button className={is2FAEnabled ? 'btn-gold' : 'btn-ghost'} onClick={handleToggle2FA}>
              {is2FAEnabled ? 'Enabled' : 'Enable 2FA'}
            </button>
          </div>

          {is2FAEnabled && (
            <div style={{ textAlign: 'center', padding: '16px', background: '#ffffff', borderRadius: 'var(--radius-sm)' }}>
              <QRCodeSVG value="otpauth://totp/GrandRoyal:owner@grandroyal.com?secret=JBSWY3DPEHPK3PXP" size={140} fgColor="#0F172A" />
              <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '8px' }}>Scan with Google Authenticator</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
