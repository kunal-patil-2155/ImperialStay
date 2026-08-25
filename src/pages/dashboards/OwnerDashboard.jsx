import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DollarSign,
  BedDouble,
  Users,
  CalendarCheck,
  CreditCard,
  Percent,
  Clock,
  Briefcase,
  TrendingUp,
  Sparkles,
  Sliders,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  Crown,
} from 'lucide-react';
import { Card } from '../../components/common/Card';
import { useHotel } from '../../context/HotelContext';
import { formatCurrency } from '../../utils/formatters';

// Chart.js imports
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

export const OwnerDashboard = () => {
  const { hotelData } = useHotel();
  const navigate = useNavigate();

  // Chart Data Configurations
  const revenueChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [
      {
        label: 'Gross Revenue ($)',
        data: [120000, 135000, 142000, 158000, 175000, 189000, 210000, 245000],
        borderColor: '#D4AF37',
        backgroundColor: 'rgba(212, 175, 55, 0.15)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Net Profit ($)',
        data: [45000, 52000, 58000, 64000, 72000, 81000, 95000, 112000],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const occupancyChartData = {
    labels: ['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4', 'Floor 5 (VIP)', 'Penthouse'],
    datasets: [
      {
        label: 'Occupied Suites',
        data: [18, 19, 17, 16, 10, 4],
        backgroundColor: 'rgba(212, 175, 55, 0.85)',
      },
      {
        label: 'Available Suites',
        data: [2, 1, 3, 4, 2, 1],
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
      },
    ],
  };

  return (
    <div>
      {/* Executive Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Crown size={28} /> Executive Owner Dashboard
          </h1>
          <p className="page-subtitle">
            Operational Overview & Financial Intelligence for <strong>{hotelData.name}</strong>
          </p>
        </div>
        <div className="flex-center flex-gap-4">
          <button className="btn-ghost" onClick={() => navigate('/setup-wizard')}>
            <Sliders size={16} /> Re-run Setup Wizard
          </button>
          <button className="btn-gold" onClick={() => navigate('/reports')}>
            <TrendingUp size={16} /> Executive Analytics
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid-cards">
        <Card title="Monthly Revenue" value={formatCurrency(245000)} change="+14.2%" isPositive={true} icon={DollarSign} isGold={true} />
        <Card title="Occupancy Rate" value="88.4%" change="+3.8%" isPositive={true} icon={Percent} subtitle="106 / 120 Suites Occupied" />
        <Card title="Today's Check-Ins" value="18 Guests" change="+2" isPositive={true} icon={CalendarCheck} subtitle="14 Online, 4 Walk-ins" />
        <Card title="Today's Check-Outs" value="12 Guests" change="-1" isPositive={true} icon={Clock} subtitle="10 Express Check-outs" />
        <Card title="Total Active Guests" value="214 Guests" change="+12" isPositive={true} icon={Users} subtitle="24 VIP Platinum Patrons" />
        <Card title="Net Monthly Profit" value={formatCurrency(112000)} change="+18.5%" isPositive={true} icon={TrendingUp} />
        <Card title="Pending Staff Payroll" value={formatCurrency(38500)} change="Due Aug 10" isPositive={false} icon={Briefcase} subtitle="42 Staff Members" />
        <Card title="Est. GST Liability" value={formatCurrency(22450)} change="Q3 Filing" isPositive={true} icon={CreditCard} subtitle="18% Tax Tier" />
      </div>

      {/* Analytics Charts Split */}
      <div className="grid-split-2" style={{ marginBottom: '28px' }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
            Financial Performance & Profit Growth
          </h3>
          <div style={{ height: '300px' }}>
            <Line data={revenueChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
            Floor Suite Occupancy Distribution
          </h3>
          <div style={{ height: '300px' }}>
            <Bar data={occupancyChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Recent Activities & Quick Operational Actions */}
      <div className="grid-split-2">
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
            Live Real-Time Activity Feed
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="flex-between" style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-light)' }}>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Presidential Suite 501 Check-In</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Lord Henry Cavendish checked in via VIP Concierge.</p>
              </div>
              <span className="badge badge-success">Just Now</span>
            </div>
            <div className="flex-between" style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-light)' }}>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Invoice #INV-8842 Paid</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>$13,153.00 received via Corporate Wire Transfer.</p>
              </div>
              <span className="badge badge-info">10 mins ago</span>
            </div>
            <div className="flex-between" style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-light)' }}>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Deep Cleaning Completed</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Garden Villa #304 verified clean by Maria Santos.</p>
              </div>
              <span className="badge badge-purple">45 mins ago</span>
            </div>
          </div>
        </div>

        {/* Executive Quick Actions */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--gold-primary)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
            Executive Controls
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="btn-gold" style={{ width: '100%', justifyContent: 'space-between' }} onClick={() => navigate('/bookings')}>
              <span>Manage Bookings Console</span> <ChevronRight size={16} />
            </button>
            <button className="btn-ghost" style={{ width: '100%', justifyContent: 'space-between' }} onClick={() => navigate('/hr')}>
              <span>Review HR & Payroll Batch</span> <ChevronRight size={16} />
            </button>
            <button className="btn-ghost" style={{ width: '100%', justifyContent: 'space-between' }} onClick={() => navigate('/billing')}>
              <span>Generate GST Invoices</span> <ChevronRight size={16} />
            </button>
            <button className="btn-ghost" style={{ width: '100%', justifyContent: 'space-between' }} onClick={() => navigate('/settings')}>
              <span>Configure Hotel Settings</span> <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
