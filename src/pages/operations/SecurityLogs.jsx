import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';

const SEED_SECURITY = [
  { id: 'SEC-801', zone: 'West Wing Elevator', event: 'Keycard RFID Scan OK', cardId: 'QR-RM-501-ROYAL', timestamp: '2026-08-04 14:22:10', status: 'Passed' },
  { id: 'SEC-802', zone: 'Helipad Access Gate', event: 'Security Clearance Verified', cardId: 'VIP-HELIPAD-01', timestamp: '2026-08-04 12:05:44', status: 'Passed' },
];

export const SecurityLogs = () => {
  const columns = [
    { key: 'id', label: 'Log #' },
    { key: 'zone', label: 'Security Perimeter Zone' },
    { key: 'event', label: 'Access Audit Event' },
    { key: 'cardId', label: 'Keycard RFID Code' },
    { key: 'timestamp', label: 'Time Log' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><ShieldCheck size={28} /> Security & Access Logs</h1>
          <p className="page-subtitle">RFID Keycard Access Audit, Visitor Register & Perimeter Logs</p>
        </div>
      </div>
      <DataTable title="Security Audit Logs" columns={columns} data={SEED_SECURITY} exportFilename="security-logs.csv" />
    </div>
  );
};
