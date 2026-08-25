import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Crown,
  LayoutDashboard,
  BedDouble,
  CalendarCheck,
  Users,
  UserCheck,
  Sparkles,
  Wrench,
  UtensilsCrossed,
  Shirt,
  ShieldCheck,
  Receipt,
  FileBarChart,
  Settings,
  ChevronLeft,
  ChevronRight,
  UserCircle,
} from 'lucide-react';
import { useAuth, USER_ROLES } from '../../context/AuthContext';
import { useHotel } from '../../context/HotelContext';

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user, availableRoles, switchRole } = useAuth();
  const { hotelData } = useHotel();

  // Navigation Items per Role
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: Object.values(USER_ROLES) },
    { label: 'Rooms Management', path: '/rooms', icon: BedDouble, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.RECEPTIONIST, USER_ROLES.HOTEL_MANAGER, USER_ROLES.HOUSEKEEPING] },
    { label: 'Bookings & Check-In', path: '/bookings', icon: CalendarCheck, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.RECEPTIONIST, USER_ROLES.HOTEL_MANAGER, USER_ROLES.ACCOUNTANT] },
    { label: 'Customer Directory', path: '/customers', icon: Users, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.RECEPTIONIST, USER_ROLES.HOTEL_MANAGER] },
    { label: 'Employee HR & Staff', path: '/hr', icon: UserCheck, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.HR_MANAGER, USER_ROLES.HOTEL_MANAGER] },
    { label: 'Housekeeping Queue', path: '/housekeeping', icon: Sparkles, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.HOUSEKEEPING, USER_ROLES.HOTEL_MANAGER] },
    { label: 'Maintenance Tickets', path: '/maintenance', icon: Wrench, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.MAINTENANCE, USER_ROLES.HOTEL_MANAGER] },
    { label: 'Restaurant & Dining', path: '/restaurant', icon: UtensilsCrossed, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.RESTAURANT_MANAGER, USER_ROLES.HOTEL_MANAGER] },
    { label: 'Laundry Service', path: '/laundry', icon: Shirt, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.LAUNDRY_STAFF, USER_ROLES.HOTEL_MANAGER] },
    { label: 'Security & Access', path: '/security', icon: ShieldCheck, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.SECURITY, USER_ROLES.HOTEL_MANAGER] },
    { label: 'Billing & Invoices', path: '/billing', icon: Receipt, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.ACCOUNTANT, USER_ROLES.RECEPTIONIST, USER_ROLES.HOTEL_MANAGER] },
    { label: 'Reports & Analytics', path: '/reports', icon: FileBarChart, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.ACCOUNTANT, USER_ROLES.HOTEL_MANAGER, USER_ROLES.HR_MANAGER] },
    { label: 'System Settings', path: '/settings', icon: Settings, roles: [USER_ROLES.OWNER, USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN] },
    { label: 'My Profile & 2FA', path: '/profile', icon: UserCircle, roles: Object.values(USER_ROLES) },
  ];

  const filteredNav = navItems.filter((item) => item.roles.includes(user?.role));

  return (
    <aside
      className="glass-card"
      style={{
        width: isCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
        minHeight: '100vh',
        borderRadius: 0,
        borderTop: 'none',
        borderBottom: 'none',
        borderLeft: 'none',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width var(--transition-smooth)',
        zIndex: 100,
        position: 'sticky',
        top: 0,
      }}
    >
      {/* Brand Header */}
      <div
        className="flex-between"
        style={{
          padding: isCollapsed ? '20px 12px' : '20px 24px',
          borderBottom: '1px solid var(--border-light)',
          minHeight: '76px',
        }}
      >
        {!isCollapsed && (
          <div className="flex-center" style={{ gap: '10px' }}>
            <div style={{ color: 'var(--gold-primary)', background: 'rgba(212, 175, 55, 0.1)', padding: '8px', borderRadius: 'var(--radius-sm)' }}>
              <Crown size={24} />
            </div>
            <div>
              <h2 className="gold-text-gradient" style={{ fontSize: '1.15rem', fontFamily: 'var(--font-luxury)', letterSpacing: '1px' }}>
                IMPERIALSTAY
              </h2>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', whiteSpace: 'nowrap' }}>
                {hotelData?.name || 'Luxury Resort ERP'}
              </span>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div style={{ color: 'var(--gold-primary)', margin: '0 auto' }}>
            <Crown size={28} />
          </div>
        )}
        <button
          className="btn-ghost"
          style={{ padding: '6px', borderRadius: '50%', margin: isCollapsed ? '0 auto' : '0' }}
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {filteredNav.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: isCollapsed ? '12px' : '12px 16px',
                    justifyContent: isCollapsed ? 'center' : 'flex-start',
                    borderRadius: 'var(--radius-sm)',
                    color: isActive ? 'var(--gold-primary)' : 'var(--text-secondary)',
                    background: isActive ? 'rgba(212, 175, 55, 0.12)' : 'transparent',
                    borderLeft: isActive ? '3px solid var(--gold-primary)' : '3px solid transparent',
                    fontWeight: isActive ? 600 : 400,
                    transition: 'all var(--transition-fast)',
                  })}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon size={20} />
                  {!isCollapsed && <span style={{ fontSize: '0.92rem' }}>{item.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Development Role Preview Selector (DEV MODE ONLY) */}
      {!isCollapsed && import.meta.env.DEV && (
        <div style={{ padding: '14px 16px', borderTop: '1px solid var(--border-light)', background: 'var(--bg-secondary)' }}>
          <label style={{ fontSize: '0.7rem', color: 'var(--color-warning)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            [DEV PREVIEW] Role View
          </label>
          <select
            className="form-select"
            style={{ fontSize: '0.8rem', marginTop: '4px', padding: '4px 8px' }}
            value={user?.role}
            onChange={(e) => switchRole(e.target.value)}
          >
            {availableRoles.map((role) => (
              <option key={role} value={role}>
                {role} View
              </option>
            ))}
          </select>
        </div>
      )}
    </aside>
  );
};
