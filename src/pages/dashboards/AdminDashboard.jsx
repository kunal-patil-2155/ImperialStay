import React from 'react';
import { ShieldCheck, Users, Database, Key, Server, Activity } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const AdminDashboard = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><ShieldCheck size={28} /> System Administrator Console</h1>
          <p className="page-subtitle">Security, User Roles, Permissions & Database Infrastructure</p>
        </div>
      </div>

      <div className="grid-cards">
        <Card title="Active System Users" value="48 Users" icon={Users} isGold={true} subtitle="12 Role Permissions Active" />
        <Card title="API Health Status" value="99.98% Uptime" icon={Server} isPositive={true} subtitle="REST Services Operational" />
        <Card title="Security Audit Events" value="0 Critical" icon={ShieldCheck} isPositive={true} subtitle="Last scan 2 mins ago" />
        <Card title="Database Storage" value="1.2 GB / 50 GB" icon={Database} subtitle="Automated Nightly Backup" />
      </div>

      <div className="glass-card" style={{ padding: '24px', marginTop: '24px' }}>
        <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px' }}>System Security & Role Management</h3>
        <p style={{ color: 'var(--text-secondary)' }}>All 12 system user roles are enforced with JWT Token Authorization.</p>
      </div>
    </div>
  );
};
