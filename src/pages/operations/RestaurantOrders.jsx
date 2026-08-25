import React from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { formatCurrency } from '../../utils/formatters';

const SEED_ORDERS = [
  { id: 'ORD-901', roomNumber: '501', guestName: 'Lord Henry Cavendish', items: '2x Wagyu Steak, 1x Dom Pérignon', amount: 850, status: 'Delivered' },
  { id: 'ORD-902', roomNumber: '202', guestName: 'Lady Genevieve Rothschild', items: '1x Truffle Pasta, 1x Sparkling Water', amount: 140, status: 'In Kitchen' },
];

export const RestaurantOrders = () => {
  const columns = [
    { key: 'id', label: 'Order #' },
    { key: 'roomNumber', label: 'Suite #' },
    { key: 'guestName', label: 'Patron Guest' },
    { key: 'items', label: 'Menu Order Items' },
    { key: 'amount', label: 'Folio Total', render: (val) => formatCurrency(val) },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><UtensilsCrossed size={28} /> In-Room Dining Orders</h1>
          <p className="page-subtitle">Michelin Dining Kitchen Orders & Direct Room Billing Sync</p>
        </div>
      </div>
      <DataTable title="In-Room Fine Dining Queue" columns={columns} data={SEED_ORDERS} exportFilename="restaurant-orders.csv" />
    </div>
  );
};
