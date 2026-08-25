import React, { useState } from 'react';
import { Crown, Key, UtensilsCrossed, Receipt, Award, BedDouble, Calendar, Sparkles, Coffee } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { QRCodeModal } from '../../components/common/QRCodeModal';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/formatters';

export const CustomerDashboard = () => {
  const { user } = useAuth();
  const [showQR, setShowQR] = useState(false);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Crown size={28} /> Welcome back, {user?.name}
          </h1>
          <p className="page-subtitle">Grand Royal Platinum VIP Guest Concierge Portal</p>
        </div>
        <button className="btn-gold" onClick={() => setShowQR(true)}>
          <Key size={16} /> Digital Room Keycard
        </button>
      </div>

      <div className="grid-cards">
        <Card title="Current Stay Suite" value="Suite 501" icon={BedDouble} isGold={true} subtitle="Royal Presidential Suite" />
        <Card title="Membership Tier" value="Platinum VIP" icon={Crown} isPositive={true} subtitle="12,500 Reward Points" />
        <Card title="Check-Out Date" value="Aug 07, 2026" icon={Calendar} subtitle="Standard 11:00 AM" />
        <Card title="Folio Amount" value={formatCurrency(13153)} icon={Receipt} subtitle="Paid via Corporate Wire" />
      </div>

      <div className="grid-split-2" style={{ marginTop: '24px' }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
            VIP Guest Privileges & Quick Requests
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
              <UtensilsCrossed size={24} style={{ color: 'var(--gold-primary)', marginBottom: '8px' }} />
              <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>In-Room Fine Dining</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Order gourmet Michelin-star meals directly to Suite 501.</p>
            </div>
            <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
              <Sparkles size={24} style={{ color: 'var(--gold-primary)', marginBottom: '8px' }} />
              <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Housekeeping & Butler</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Request extra silk pillows, turn-down service, or butler.</p>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
            Loyalty Rewards Status
          </h3>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--gold-primary)', fontFamily: 'var(--font-luxury)' }}>
              12,500
            </div>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Royal Reward Points Available</span>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '12px' }}>
              Redeem for complimentary spa treatment or helicopter airport transfer.
            </p>
          </div>
        </div>
      </div>

      <QRCodeModal isOpen={showQR} onClose={() => setShowQR(false)} value="QR-RM-501-VIP-ROYAL" title="Suite 501 Digital Keycard" />
    </div>
  );
};
