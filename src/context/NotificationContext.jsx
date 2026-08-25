import React, { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';

const NotificationContext = createContext();

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'VIP Booking Confirmed',
    message: 'Suite 501 booked by Ambani Family for 4 nights.',
    type: 'booking',
    time: '5 mins ago',
    read: false,
  },
  {
    id: 'n2',
    title: 'High Priority Maintenance',
    message: 'Chiller AC Unit #3 reported leaking in West Wing.',
    type: 'maintenance',
    time: '20 mins ago',
    read: false,
  },
  {
    id: 'n3',
    title: 'Payment Received',
    message: '$4,250.00 received via UPI for Invoice #INV-8842.',
    type: 'payment',
    time: '1 hour ago',
    read: true,
  },
  {
    id: 'n4',
    title: 'Payroll Approval Required',
    message: 'July monthly salary batch ready for Owner approval.',
    type: 'salary',
    time: '3 hours ago',
    read: false,
  },
];

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const addNotification = (title, message, type = 'info') => {
    const newNotif = {
      id: `n_${Date.now()}`,
      title,
      message,
      type,
      time: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
    toast.custom((t) => (
      <div className="glass-card p-3 flex gap-3 items-center border-left-gold">
        <div>
          <strong style={{ color: 'var(--gold-primary)' }}>{title}</strong>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{message}</p>
        </div>
      </div>
    ));
  };

  const clearNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        isDrawerOpen,
        setIsDrawerOpen,
        markAsRead,
        markAllAsRead,
        addNotification,
        clearNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
