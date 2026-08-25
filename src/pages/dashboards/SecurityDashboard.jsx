import React from 'react';
import { ShieldCheck, Key, Eye, UserCheck } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const SecurityDashboard = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><ShieldCheck size={28} /> Security & Perimeter Control</h1>
          <p className="page-subtitle">RFID Keycard Access Audit, Visitor Register & Surveillance</p>
        </div>
      </div>

      <div className="grid-cards">
        <Card title="Active RFID Keycards" value="106 Keys" icon={Key} isGold={true} subtitle="Encrypted RFID Protocol" />
        <Card title="Registered Visitors Today" value="24 Visitors" icon={UserCheck} subtitle="ID Verified at Security Desk" />
        <Card title="Security Status" value="LEVEL ALPHA" icon={Eye} isPositive={true} subtitle="All Zones Secure" />
      </div>
    </div>
  );
};
