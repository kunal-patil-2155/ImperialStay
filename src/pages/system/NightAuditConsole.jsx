import React, { useState } from 'react';
import { Moon, CheckCircle2, ShieldCheck, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export const NightAuditConsole = () => {
  const [running, setRunning] = useState(false);
  const [auditResult, setAuditResult] = useState(null);

  const handleRunNightAudit = async () => {
    try {
      setRunning(true);
      const res = await api.post('/system/night-audit');
      setAuditResult(res.data);
      toast.success('End-Of-Day Night Audit Executed & Reconciled!');
    } catch (err) {
      toast.error('Night audit failed');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="glass-card" style={{ padding: '24px', marginTop: '24px' }}>
      <div className="flex-between" style={{ marginBottom: '16px' }}>
        <div>
          <h3 style={{ color: 'var(--gold-primary)', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Moon size={20} /> End-Of-Day (EOD) Night Audit & Reconciliation Console
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Oracle OPERA PMS Night Audit Process: Locks daily ledgers, verifies room charges, and reconciles cash accounts.
          </p>
        </div>
        <button className="btn-gold" disabled={running} onClick={handleRunNightAudit}>
          {running ? 'Reconciling Ledger...' : 'Run EOD Night Audit'} <Lock size={16} />
        </button>
      </div>

      {auditResult && (
        <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.12)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-success)' }}>
          <h4 style={{ color: 'var(--color-success)' }}>✔ Night Audit Status: {auditResult.status}</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>Audited Date: <strong>{auditResult.auditDate}</strong> at {auditResult.auditTime} by {auditResult.auditedBy}</p>
          <span className="badge badge-success">Reconciliation: {auditResult.metrics?.reconciliationStatus}</span>
        </div>
      )}
    </div>
  );
};
