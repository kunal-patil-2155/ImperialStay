import React, { useState, useEffect } from 'react';
import { CalendarCheck, UserCheck, LogOut, FileText, Plus, CheckCircle2, Sliders, RefreshCw } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { FrontDeskDashboard } from './FrontDeskDashboard';
import { NewBookingModal } from './NewBookingModal';
import { CheckInWizardModal } from './CheckInWizardModal';
import { CheckOutWizardModal } from './CheckOutWizardModal';
import { formatCurrency, formatDate } from '../../utils/formatters';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';

export const BookingList = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [checkInBooking, setCheckInBooking] = useState(null);
  const [checkOutBooking, setCheckOutBooking] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await api.get('/bookings');
      setBookings(res.data || []);
    } catch (err) {
      console.log('Error fetching bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();

    // Socket.IO WebSockets Live Event Stream
    const socket = io('http://localhost:5000');
    socket.on('booking:created', () => fetchBookings());
    socket.on('booking:updated', () => fetchBookings());
    socket.on('booking:checkedin', () => fetchBookings());
    socket.on('booking:checkedout', () => fetchBookings());
    socket.on('booking:cancelled', () => fetchBookings());

    return () => socket.disconnect();
  }, []);

  const handleSaveBooking = async (newBooking) => {
    try {
      await api.post('/bookings', newBooking);
      toast.success('Reservation saved to MongoDB!');
      fetchBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create booking');
    }
  };

  const handleCancel = async (booking) => {
    if (window.confirm(`Are you sure you want to cancel booking ${booking.bookingNumber}?`)) {
      try {
        await api.put(`/bookings/${booking._id}/cancel`);
        toast.success(`Booking ${booking.bookingNumber} Cancelled`);
        fetchBookings();
      } catch (err) {
        toast.error('Cancellation failed');
      }
    }
  };

  const columns = [
    {
      key: 'bookingNumber',
      label: 'Folio Ref #',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--gold-primary)' }}>{val}</strong>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>
            {row.reservationSource || 'Walk-in'} Channel
          </span>
        </div>
      ),
    },
    {
      key: 'customerName',
      label: 'Guest Patron',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{val}</strong>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>{row.customerPhone}</span>
        </div>
      ),
    },
    {
      key: 'roomNumber',
      label: 'Suite #',
      render: (val, row) => (
        <div>
          <span className="gold-badge">Suite {val}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>{row.roomCategory}</span>
        </div>
      ),
    },
    {
      key: 'checkIn',
      label: 'Dates',
      render: (val, row) => (
        <span style={{ fontSize: '0.85rem' }}>
          {formatDate(val)} → {formatDate(row.checkOut)} ({row.nights} nights)
        </span>
      ),
    },
    {
      key: 'totalAmount',
      label: 'Total Folio',
      render: (val, row) => formatCurrency(row.pricing?.totalAmount || val),
    },
    { key: 'paymentStatus', label: 'Payment', isStatus: true },
    { key: 'bookingStatus', label: 'Status', isStatus: true },
    {
      key: 'actions',
      label: 'Opera PMS Workflow',
      render: (val, row) => (
        <div className="flex-center" style={{ gap: '6px' }}>
          {row.bookingStatus === 'Confirmed' && (
            <button
              className="btn-gold"
              style={{ padding: '4px 10px', fontSize: '0.75rem' }}
              onClick={() => setCheckInBooking(row)}
            >
              <UserCheck size={12} /> Check-In
            </button>
          )}
          {row.bookingStatus === 'Checked-In' && (
            <button
              className="btn-ghost"
              style={{ padding: '4px 10px', fontSize: '0.75rem', color: 'var(--color-warning)' }}
              onClick={() => setCheckOutBooking(row)}
            >
              <LogOut size={12} /> Check-Out
            </button>
          )}
          {row.bookingStatus !== 'Cancelled' && row.bookingStatus !== 'Checked-Out' && (
            <button
              className="btn-ghost"
              style={{ padding: '4px 6px', fontSize: '0.7rem', color: 'var(--color-danger)' }}
              onClick={() => handleCancel(row)}
            >
              Cancel
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><CalendarCheck size={28} /> Enterprise Reservation Engine</h1>
          <p className="page-subtitle">Oracle OPERA PMS Booking Engine, Walk-ins, Online Reservations, Check-ins & Folio Settlements</p>
        </div>
        <button className="btn-gold" onClick={() => setIsNewModalOpen(true)}>
          <Plus size={16} /> New Reservation / Walk-In
        </button>
      </div>

      {/* Front Desk Live Dashboard Header */}
      <FrontDeskDashboard />

      {/* Main Reservations Table */}
      <DataTable
        title="Reservations Register"
        columns={columns}
        data={bookings}
        onAdd={() => setIsNewModalOpen(true)}
        exportFilename="imperialstay-reservations.csv"
      />

      <NewBookingModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        onSave={handleSaveBooking}
      />

      {checkInBooking && (
        <CheckInWizardModal
          isOpen={!!checkInBooking}
          onClose={() => setCheckInBooking(null)}
          booking={checkInBooking}
          onSuccess={fetchBookings}
        />
      )}

      {checkOutBooking && (
        <CheckOutWizardModal
          isOpen={!!checkOutBooking}
          onClose={() => setCheckOutBooking(null)}
          booking={checkOutBooking}
          onSuccess={fetchBookings}
        />
      )}
    </div>
  );
};
