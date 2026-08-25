import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, KeyRound, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const OtpVerification = () => {
  const [otp, setOtp] = useState(['8', '8', '9', '0', '1', '2']);
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    toast.success('Identity Verified Successfully!');
    navigate('/reset-password');
  };

  return (
    <div className="flex-center" style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '20px' }}>
      <div className="glass-modal animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '36px' }}>
        <div className="flex-center" style={{ flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
          <div style={{ color: 'var(--gold-primary)', background: 'rgba(212, 175, 55, 0.15)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
            <KeyRound size={36} />
          </div>
          <h2 className="gold-text-gradient" style={{ fontSize: '1.6rem', fontFamily: 'var(--font-luxury)' }}>
            2FA SECURITY OTP
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
            6-Digit verification code dispatched to registered device.
          </p>
        </div>

        <form onSubmit={handleVerify}>
          <div className="flex-center flex-gap-2" style={{ marginBottom: '24px' }}>
            {otp.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                maxLength="1"
                className="form-input"
                style={{ width: '45px', height: '50px', textAlign: 'center', fontSize: '1.4rem', fontWeight: 700, color: 'var(--gold-primary)' }}
                value={digit}
                onChange={(e) => {
                  const newOtp = [...otp];
                  newOtp[idx] = e.target.value;
                  setOtp(newOtp);
                }}
              />
            ))}
          </div>

          <button type="submit" className="btn-gold" style={{ width: '100%', padding: '12px' }}>
            Verify Security OTP <CheckCircle2 size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};
