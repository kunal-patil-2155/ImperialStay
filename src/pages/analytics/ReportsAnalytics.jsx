import React, { useState } from 'react';
import { BarChart2, Moon, Database, Download } from 'lucide-react';
import { ExecutiveDashboard } from '../dashboards/ExecutiveDashboard';
import { NightAuditConsole } from '../system/NightAuditConsole';
import { BackupConsole } from '../system/BackupConsole';

export const ReportsAnalytics = () => {
  const [activeTab, setActiveTab] = useState('executive'); // 'executive' | 'nightaudit' | 'backup'

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><BarChart2 size={28} /> Executive Reports, Night Audit & Backup Console</h1>
          <p className="page-subtitle">Oracle OPERA Cloud Analytics, Power BI Business Intelligence, Night Audit EOD Closing & DB Backup</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-center flex-gap-2" style={{ justifyContent: 'flex-start', borderBottom: '1px solid var(--border-light)', marginBottom: '20px' }}>
        <button
          className="btn-ghost"
          style={{ borderBottom: activeTab === 'executive' ? '3px solid var(--gold-primary)' : '3px solid transparent', color: activeTab === 'executive' ? 'var(--gold-primary)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('executive')}
        >
          Executive Power BI Intelligence
        </button>
        <button
          className="btn-ghost"
          style={{ borderBottom: activeTab === 'nightaudit' ? '3px solid var(--gold-primary)' : '3px solid transparent', color: activeTab === 'nightaudit' ? 'var(--gold-primary)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('nightaudit')}
        >
          Night Audit EOD Closing
        </button>
        <button
          className="btn-ghost"
          style={{ borderBottom: activeTab === 'backup' ? '3px solid var(--gold-primary)' : '3px solid transparent', color: activeTab === 'backup' ? 'var(--gold-primary)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('backup')}
        >
          Database JSON Backup
        </button>
      </div>

      {activeTab === 'executive' && <ExecutiveDashboard />}
      {activeTab === 'nightaudit' && <NightAuditConsole />}
      {activeTab === 'backup' && <BackupConsole />}
    </div>
  );
};
