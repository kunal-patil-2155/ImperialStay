import React, { useState } from 'react';
import { Sliders, Sparkles, Wrench, Utensils, Shirt, ShieldCheck, Car, Calendar } from 'lucide-react';
import { HousekeepingQueue } from './HousekeepingQueue';
import { MaintenanceConsole } from './MaintenanceConsole';
import { InventoryList } from '../inventory/InventoryList';
import { RestaurantPOS } from '../pos/RestaurantPOS';

export const OperationsHub = () => {
  const [activeTab, setActiveTab] = useState('housekeeping'); // 'housekeeping' | 'maintenance' | 'inventory' | 'pos'

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Sliders size={28} /> Enterprise Operations ERP Console</h1>
          <p className="page-subtitle">Oracle MICROS, OPERA PMS & Infor HMS Housekeeping, Maintenance, Inventory & POS Dining</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-center flex-gap-2" style={{ justifyContent: 'flex-start', borderBottom: '1px solid var(--border-light)', marginBottom: '20px', flexWrap: 'wrap' }}>
        {[
          { key: 'housekeeping', label: 'Housekeeping Queue', icon: Sparkles },
          { key: 'maintenance', label: 'Maintenance & Repairs', icon: Wrench },
          { key: 'inventory', label: 'Stock & Inventory', icon: Sliders },
          { key: 'pos', label: 'In-Room Dining POS', icon: Utensils },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              className="btn-ghost"
              style={{
                borderBottom: activeTab === tab.key ? '3px solid var(--gold-primary)' : '3px solid transparent',
                color: activeTab === tab.key ? 'var(--gold-primary)' : 'var(--text-secondary)',
                gap: '6px',
              }}
              onClick={() => setActiveTab(tab.key)}
            >
              <Icon size={14} /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Dynamic Module Panels */}
      {activeTab === 'housekeeping' && <HousekeepingQueue />}
      {activeTab === 'maintenance' && <MaintenanceConsole />}
      {activeTab === 'inventory' && <InventoryList />}
      {activeTab === 'pos' && <RestaurantPOS />}
    </div>
  );
};
