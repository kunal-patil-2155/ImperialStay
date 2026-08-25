import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Modal } from './Modal';
import { Download, Printer } from 'lucide-react';
import { triggerPrint } from '../../utils/exportUtils';

export const QRCodeModal = ({ isOpen, onClose, value, title = 'Digital Keycard QR Code' }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="400px">
      <div className="flex-center" style={{ flexDirection: 'column', gap: '20px', padding: '16px 0' }}>
        <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-gold)' }}>
          <QRCodeSVG value={value || 'GRAND-ROYAL-KEY-000'} size={200} fgColor="#0F172A" />
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
          Scan with mobile guest application or room door reader to unlock.
        </p>
        <div className="flex-center flex-gap-4">
          <button className="btn-gold" onClick={triggerPrint}>
            <Printer size={16} /> Print Keycard
          </button>
        </div>
      </div>
    </Modal>
  );
};
