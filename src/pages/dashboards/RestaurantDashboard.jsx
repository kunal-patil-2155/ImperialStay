import React from 'react';
import { UtensilsCrossed, ShoppingBag, Coffee, ArrowRight } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const RestaurantDashboard = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><UtensilsCrossed size={28} /> Food & Beverage Dining Console</h1>
          <p className="page-subtitle">In-Room Dining Orders, Gourmet Kitchen Queue & Folio Billing</p>
        </div>
      </div>

      <div className="grid-cards">
        <Card title="Active In-Room Orders" value="8 Orders" icon={ShoppingBag} isGold={true} subtitle="Dom Pérignon & Caviar" />
        <Card title="Today Dining Revenue" value="$8,450.00" icon={Coffee} isPositive={true} subtitle="Direct Room Charge Sync" />
      </div>
    </div>
  );
};
