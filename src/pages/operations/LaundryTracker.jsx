import React from 'react';
import { Shirt } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';

const SEED_LAUNDRY = [
  { id: 'LND-101', roomNumber: '501', guestName: 'Lord Henry Cavendish', items: '3x Tuxedo Suits, 4x Silk Shirts', serviceType: 'Express Dry Clean', status: 'In Process' },
  { id: 'LND-102', roomNumber: '202', guestName: 'Lady Genevieve Rothschild', items: '2x Evening Gowns', serviceType: 'Steam Iron', status: 'Delivered' },
];

export const LaundryTracker = () => {
  const columns = [
    { key: 'id', label: 'Batch #' },
    { key: 'roomNumber', label: 'Suite #' },
    { key: 'guestName', label: 'Guest Patron' },
    { key: 'items', label: 'Garment Inventory' },
    { key: 'serviceType', label: 'Service Class' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Shirt size={28} /> Valet & Laundry Services</h1>
          <p className="page-subtitle">Garment Dry Cleaning Tracker & Room Delivery Logistics</p>
        </div>
      </div>
      <DataTable title="Laundry Garment Log" columns={columns} data={SEED_LAUNDRY} exportFilename="laundry-log.csv" />
    </div>
  );
};
