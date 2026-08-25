import React from 'react';
import { Shirt, CheckCircle2, Clock } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const LaundryDashboard = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Shirt size={28} /> Valet & Dry Cleaning Services</h1>
          <p className="page-subtitle">Garment Tagging, Express Ironing & Room Delivery Tracker</p>
        </div>
      </div>

      <div className="grid-cards">
        <Card title="Garment Batches Processing" value="14 Suites" icon={Clock} isGold={true} subtitle="Express Dry Cleaning" />
        <Card title="Delivered Today" value="38 Garments" icon={CheckCircle2} isPositive={true} subtitle="Zero Losses" />
      </div>
    </div>
  );
};
