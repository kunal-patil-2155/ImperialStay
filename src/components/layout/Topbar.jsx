import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Sun,
  Moon,
  Search,
  User,
  LogOut,
  Settings,
  ChevronDown,
  X,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../context/NotificationContext';

export const Topbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const {
    notifications,
    unreadCount,
    isDrawerOpen,
    setIsDrawerOpen,
    markAsRead,
    markAllAsRead,
  } = useNotifications();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();

  return (
    <header
      className="glass-nav flex-between"
      style={{
        height: 'var(--topbar-height)',
        padding: '0 28px',
        position: 'sticky',
        top: 0,
        zIndex: 99,
      }}
    >
      {/* Global Quick Search */}
      <div className="table-search" style={{ width: '320px' }}>
        <Search size={16} />
        <input
          type="text"
          className="form-input"
          placeholder="Quick search suites, guests, bookings..."
        />
      </div>

      {/* Right Controls */}
      <div className="flex-center flex-gap-4">
        {/* Role Badge */}
        <span className="gold-badge">{user?.role}</span>

        {/* Theme Toggle */}
        <button className="btn-ghost" style={{ padding: '10px', borderRadius: '50%' }} onClick={toggleTheme} title="Toggle Dark/Light Theme">
          {theme === 'dark' ? <Sun size={18} style={{ color: 'var(--gold-primary)' }} /> : <Moon size={18} />}
        </button>

        {/* Notification Bell */}
        <div style={{ position: 'relative' }}>
          <button
            className="btn-ghost"
            style={{ padding: '10px', borderRadius: '50%', position: 'relative' }}
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            title="Real-time Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  background: 'var(--color-danger)',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Drawer Dropdown */}
          {isDrawerOpen && (
            <div
              className="glass-modal animate-fade-in"
              style={{
                position: 'absolute',
                right: 0,
                top: '50px',
                width: '360px',
                padding: '16px',
                zIndex: 200,
              }}
            >
              <div className="flex-between" style={{ marginBottom: '12px', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                <span style={{ fontWeight: 700, color: 'var(--gold-primary)' }}>Notifications ({unreadCount} new)</span>
                <button className="btn-ghost" style={{ padding: '4px 8px', fontSize: '0.75rem' }} onClick={markAllAsRead}>
                  Mark all read
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '320px', overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No notifications</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      style={{
                        padding: '10px',
                        borderRadius: 'var(--radius-xs)',
                        background: n.read ? 'transparent' : 'rgba(212, 175, 55, 0.08)',
                        borderLeft: n.read ? '3px solid transparent' : '3px solid var(--gold-primary)',
                        cursor: 'pointer',
                      }}
                      onClick={() => markAsRead(n.id)}
                    >
                      <div className="flex-between">
                        <strong style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{n.title}</strong>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{n.time}</span>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Pill & Dropdown */}
        <div style={{ position: 'relative' }}>
          <div
            className="flex-center flex-gap-2"
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              cursor: 'pointer',
            }}
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
              alt={user?.name}
              style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              {user?.name?.split(' ')[0]}
            </span>
            <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
          </div>

          {/* Profile Menu Popup */}
          {showProfileMenu && (
            <div
              className="glass-modal animate-fade-in"
              style={{
                position: 'absolute',
                right: 0,
                top: '50px',
                width: '220px',
                padding: '8px',
                zIndex: 200,
              }}
            >
              <div style={{ padding: '12px', borderBottom: '1px solid var(--border-light)' }}>
                <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{user?.name}</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{user?.email}</p>
              </div>
              <button
                className="btn-ghost"
                style={{ width: '100%', justifyContent: 'flex-start', border: 'none', padding: '10px 12px' }}
                onClick={() => {
                  setShowProfileMenu(false);
                  navigate('/profile');
                }}
              >
                <User size={16} /> My Profile & 2FA
              </button>
              <button
                className="btn-ghost"
                style={{ width: '100%', justifyContent: 'flex-start', border: 'none', padding: '10px 12px' }}
                onClick={() => {
                  setShowProfileMenu(false);
                  navigate('/settings');
                }}
              >
                <Settings size={16} /> Hotel Settings
              </button>
              <div style={{ borderTop: '1px solid var(--border-light)', marginTop: '4px', paddingTop: '4px' }}>
                <button
                  className="btn-ghost"
                  style={{ width: '100%', justifyContent: 'flex-start', border: 'none', padding: '10px 12px', color: 'var(--color-danger)' }}
                  onClick={() => {
                    setShowProfileMenu(false);
                    logout();
                    navigate('/login');
                  }}
                >
                  <LogOut size={16} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
