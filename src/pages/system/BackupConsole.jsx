import React from 'react';
import { Database, Download, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

export const BackupConsole = () => {
  const handleDownloadBackup = () => {
    window.open('http://localhost:5000/api/v1/system/backup-export', '_blank');
    toast.success('Downloading complete MongoDB Database JSON Backup Dump...');
  };

  return (
    <div className="glass-card" style={{ padding: '24px', marginTop: '24px' }}>
      <div className="flex-between">
        <div>
          <h3 style={{ color: 'var(--gold-primary)', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={20} /> Automated MongoDB Backup & JSON Export Console
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Instantly dump all Users, Rooms, Bookings, Customers, Invoices, and Employee collections into a encrypted JSON backup.
          </p>
        </div>
        <button className="btn-gold" onClick={handleDownloadBackup}>
          <Download size={16} /> Export DB JSON Backup
        </button>
      </div>
    </div>
  );
};
