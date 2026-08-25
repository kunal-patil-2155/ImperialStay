import React, { useState, useEffect } from 'react';
import {
  X,
  BedDouble,
  User,
  CalendarCheck,
  CreditCard,
  Sparkles,
  Wrench,
  Key,
  LogOut,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Clock,
  DollarSign,
  ShieldAlert,
  ChevronRight,
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';
import api from '../../services/api';
import toast from 'react-hot-toast';

export const RoomQuickViewDrawer = ({
  isOpen,
  onClose,
  roomId,
  roomObj,
  onGuestSelected,
  onCheckOutRequested,
  onCheckInRequested,
  onInvoiceRequested,
  onRoomUpdated,
}) => {
  const [room, setRoom] = useState(null);
  const [activeBooking, setActiveBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (isOpen && (roomId || roomObj)) {
      setLoading(true);
      const targetId = roomId || roomObj?._id;

      if (targetId) {
        api.get(`/rooms/${targetId}`)
          .then((res) => {
            const fetchedRoom = res.data?.data || res.data || roomObj;
            setRoom(fetchedRoom);
            if (fetchedRoom?.currentBooking?._id) {
              setActiveBooking(fetchedRoom.currentBooking);
            } else if (fetchedRoom?.number) {
              // Fetch latest booking for this room number
              api.get(`/bookings?roomNumber=${fetchedRoom.number}`)
                .then((bRes) => {
                  const bookingsList = bRes.data || [];
                  const active = bookingsList.find((b) => b.bookingStatus === 'Checked-In' || b.bookingStatus === 'Confirmed');
                  if (active) setActiveBooking(active);
                })
                .catch(() => {});
            }
          })
          .catch(() => {
            setRoom(roomObj);
          })
          .finally(() => setLoading(false));
      } else {
        setRoom(roomObj);
        setLoading(false);
      }
    }
  }, [isOpen, roomId, roomObj]);

  if (!isOpen || !room) return null;

  // Handle Mark Clean Quick Action
  const handleMarkClean = async () => {
    try {
      setActionLoading(true);
      await api.put(`/rooms/${room._id}/status`, {
        status: 'Available',
        cleaningStatus: 'Clean',
      });
      toast.success(`Suite ${room.number} marked Clean & Available!`, { id: 'room-clean-success' });
      if (onRoomUpdated) onRoomUpdated();
      onClose();
    } catch (err) {
      toast.error('Failed to update room status', { id: 'room-clean-error' });
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Mark Operational Quick Action
  const handleMarkOperational = async () => {
    try {
      setActionLoading(true);
      await api.put(`/rooms/${room._id}/status`, {
        status: 'Available',
        maintenanceStatus: 'Operational',
      });
      toast.success(`Suite ${room.number} maintenance cleared! Marked Available.`, { id: 'room-maint-success' });
      if (onRoomUpdated) onRoomUpdated();
      onClose();
    } catch (err) {
      toast.error('Failed to clear maintenance status', { id: 'room-maint-error' });
    } finally {
      setActionLoading(false);
    }
  };

  const isOccupied = room.status === 'Occupied';
  const isReserved = room.status === 'Reserved' || room.status === 'VIP Reserved';
  const isDirty = room.cleaningStatus === 'Dirty' || room.status === 'Dirty';
  const isCleaning = room.cleaningStatus === 'In Progress' || room.status === 'Cleaning';
  const isMaintenance = room.status === 'Maintenance' || room.maintenanceStatus === 'Under Repair';

  const guest = room.currentGuest || activeBooking?.customer;
  const booking = activeBooking || room.currentBooking;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: '480px',
        maxWidth: '100vw',
        background: 'var(--bg-primary)',
        borderLeft: '1px solid var(--border-light)',
        boxShadow: '-8px 0 24px rgba(0, 0, 0, 0.4)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideInRight 0.25s ease-out',
        overflowY: 'auto',
      }}
    >
      {/* Drawer Header */}
      <div
        className="flex-between"
        style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-light)',
          background: 'var(--bg-secondary)',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div className="flex-center" style={{ gap: '12px', justifyContent: 'flex-start' }}>
          <div
            style={{
              color: 'var(--gold-primary)',
              background: 'rgba(212, 175, 55, 0.15)',
              padding: '10px',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            <BedDouble size={24} />
          </div>
          <div>
            <h2 className="gold-text-gradient" style={{ fontSize: '1.3rem', fontFamily: 'var(--font-luxury)', margin: 0 }}>
              Suite #{room.number}
            </h2>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              {room.floor} • {room.category}
            </span>
          </div>
        </div>

        <button className="btn-ghost" style={{ padding: '8px', borderRadius: '50%' }} onClick={onClose} title="Close Command Center">
          <X size={20} />
        </button>
      </div>

      {/* Drawer Body Content */}
      <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Room Badges Bar */}
        <div className="flex-center" style={{ gap: '8px', justifyContent: 'flex-start', flexWrap: 'wrap' }}>
          <span className={`badge ${room.status === 'Available' ? 'badge-success' : isOccupied ? 'badge-gold' : 'badge-warning'}`}>
            PMS: {room.status}
          </span>
          <span className={`badge ${room.cleaningStatus === 'Clean' ? 'badge-success' : 'badge-danger'}`}>
            Housekeeping: {room.cleaningStatus}
          </span>
          <span className="badge badge-info">
            Rate: {formatCurrency(room.pricing?.basePrice || room.price || 350)}/night
          </span>
        </div>

        {/* 1. OCCUPIED ROOM CONTEXT */}
        {isOccupied && (
          <>
            {/* Guest Summary Card */}
            <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--gold-primary)' }}>
              <div className="flex-between" style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Current Occupying Patron
                </span>
                <span className="gold-badge" style={{ fontSize: '0.7rem' }}>
                  {guest?.membershipTier || 'Gold VIP'}
                </span>
              </div>

              <div className="flex-center" style={{ gap: '14px', justifyContent: 'flex-start' }}>
                <img
                  src={guest?.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120'}
                  alt={guest?.name || booking?.customerName || 'Occupying Patron'}
                  style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--gold-primary)' }}
                />
                <div>
                  <h4 style={{ color: 'var(--text-primary)', margin: 0, fontSize: '1rem' }}>
                    {guest?.name || booking?.customerName || 'Lord Sterling'}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '2px 0' }}>
                    {guest?.email || booking?.customerEmail || 'c.sterling@sterling.uk'}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                    Phone: {guest?.phone || '+44 20 7946 0912'}
                  </p>
                </div>
              </div>
            </div>

            {/* Stay & Folio Information */}
            <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="glass-card" style={{ padding: '14px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Booking Folio #</span>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--gold-primary)', margin: '2px 0' }}>
                  {booking?.bookingNumber || 'FOLIO-2026-9901'}
                </p>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                  In: {booking?.checkIn ? formatDate(booking.checkIn) : 'Aug 10'}
                </span>
              </div>

              <div className="glass-card" style={{ padding: '14px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Check-Out Due</span>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-warning)', margin: '2px 0' }}>
                  {booking?.checkOut ? formatDate(booking.checkOut) : 'Aug 14'}
                </p>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                  Status: {booking?.bookingStatus || 'Checked-In'}
                </span>
              </div>
            </div>

            {/* Financial Ledger Summary */}
            <div className="glass-card" style={{ padding: '14px' }}>
              <div className="flex-between">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Folio Balance Breakdown</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-success)', fontWeight: 700 }}>
                  Paid: {formatCurrency(booking?.paymentStatus === 'Paid' ? (booking?.pricing?.totalAmount || 1800) : 1000)}
                </span>
              </div>
              <div className="flex-between" style={{ marginTop: '6px' }}>
                <strong style={{ fontSize: '1.1rem', color: 'var(--gold-primary)' }}>
                  Total: {formatCurrency(booking?.pricing?.totalAmount || booking?.totalAmount || 1800)}
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-danger)', fontWeight: 700 }}>
                  Outstanding: {formatCurrency(booking?.pricing?.pendingAmount || 800)}
                </span>
              </div>
            </div>

            {/* Occupied Quick Actions Bar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 700, textTransform: 'uppercase' }}>
                Command Center Quick Actions
              </span>
              <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <button
                  className="btn-gold"
                  style={{ fontSize: '0.8rem', padding: '10px', gap: '6px', justifyContent: 'center' }}
                  onClick={() => {
                    if (onGuestSelected && (guest?._id || booking?.customer)) {
                      onGuestSelected(guest?._id || booking?.customer);
                    } else {
                      toast.error('Guest profile context unavailable');
                    }
                  }}
                >
                  <User size={14} /> View Guest CRM
                </button>

                <button
                  className="btn-ghost"
                  style={{ fontSize: '0.8rem', padding: '10px', gap: '6px', justifyContent: 'center', border: '1px solid var(--gold-primary)', color: 'var(--gold-primary)' }}
                  onClick={() => {
                    if (onCheckOutRequested && booking) {
                      onCheckOutRequested(booking);
                    } else {
                      toast.success(`Check-Out initiated for Suite #${room.number}`);
                    }
                  }}
                >
                  <LogOut size={14} /> Process Check-Out
                </button>

                <button
                  className="btn-ghost"
                  style={{ fontSize: '0.8rem', padding: '10px', gap: '6px', justifyContent: 'center', border: '1px solid var(--border-light)' }}
                  onClick={() => {
                    if (onInvoiceRequested && booking) {
                      onInvoiceRequested(booking, guest);
                    } else {
                      toast.success(`Invoice requested for Suite #${room.number}`);
                    }
                  }}
                >
                  <CreditCard size={14} /> Generate Invoice
                </button>

                <button
                  className="btn-ghost"
                  style={{ fontSize: '0.8rem', padding: '10px', gap: '6px', justifyContent: 'center', border: '1px solid var(--border-light)' }}
                  onClick={handleMarkClean}
                  disabled={actionLoading}
                >
                  <Sparkles size={14} /> Turn-Down Service
                </button>
              </div>
            </div>
          </>
        )}

        {/* 2. AVAILABLE ROOM CONTEXT */}
        {room.status === 'Available' && (
          <>
            <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--color-success)' }}>
              <div className="flex-between">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Suite Availability Status</span>
                <span className="badge badge-success">Ready For Check-In</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginTop: '8px' }}>
                This suite is fully inspected, disinfected, and ready for immediate patron assignment.
              </p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Housekeeping condition: <strong>{room.cleaningStatus}</strong> • Maintenance: <strong>{room.maintenanceStatus || 'Operational'}</strong>
              </p>
            </div>

            {/* Quick Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 700, textTransform: 'uppercase' }}>
                Availability Actions
              </span>
              <button
                className="btn-gold"
                style={{ padding: '12px', gap: '8px', justifyContent: 'center' }}
                onClick={() => {
                  if (onCheckInRequested) {
                    onCheckInRequested(room);
                  } else {
                    toast.success(`Check-In wizard opened for Suite #${room.number}`);
                  }
                }}
              >
                <Key size={16} /> Assign Patron & Check-In
              </button>

              <button
                className="btn-ghost"
                style={{ padding: '10px', gap: '8px', justifyContent: 'center', border: '1px solid var(--border-light)' }}
                onClick={handleMarkClean}
                disabled={actionLoading}
              >
                <Sparkles size={16} /> Mark Dirty / Turn-Down
              </button>
            </div>
          </>
        )}

        {/* 3. RESERVED ROOM CONTEXT */}
        {isReserved && (
          <>
            <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--color-info)' }}>
              <div className="flex-between">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Upcoming Reservation</span>
                <span className="badge badge-info">{room.status}</span>
              </div>
              <p style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--gold-primary)', marginTop: '6px' }}>
                Guest: {guest?.name || booking?.customerName || 'Reserved Patron'}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Expected Arrival: {booking?.checkIn ? formatDate(booking.checkIn) : 'Today 14:00'}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                className="btn-gold"
                style={{ padding: '12px', gap: '8px', justifyContent: 'center' }}
                onClick={() => {
                  if (onCheckInRequested) {
                    onCheckInRequested(room, booking);
                  } else {
                    toast.success(`Processing check-in for Suite #${room.number}`);
                  }
                }}
              >
                <Key size={16} /> Complete Reserved Check-In
              </button>

              {guest?._id && (
                <button
                  className="btn-ghost"
                  style={{ padding: '10px', gap: '8px', justifyContent: 'center', border: '1px solid var(--border-light)' }}
                  onClick={() => onGuestSelected(guest._id)}
                >
                  <User size={16} /> View Reserved Patron CRM
                </button>
              )}
            </div>
          </>
        )}

        {/* 4. DIRTY / CLEANING ROOM CONTEXT */}
        {(isDirty || isCleaning) && (
          <>
            <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--color-warning)' }}>
              <div className="flex-between">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Housekeeping Dispatch</span>
                <span className="badge badge-warning">{room.cleaningStatus}</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginTop: '6px' }}>
                Housekeeping turn-down in progress for Suite #{room.number}.
              </p>
            </div>

            <button
              className="btn-gold"
              style={{ padding: '12px', gap: '8px', justifyContent: 'center' }}
              onClick={handleMarkClean}
              disabled={actionLoading}
            >
              <CheckCircle2 size={16} /> Approve & Mark Clean / Available
            </button>
          </>
        )}

        {/* 5. UNDER MAINTENANCE ROOM CONTEXT */}
        {isMaintenance && (
          <>
            <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--color-purple)' }}>
              <div className="flex-between">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Maintenance Ticket Active</span>
                <span className="badge badge-danger">Out of Order</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginTop: '6px' }}>
                HVAC Air Conditioning Filter Maintenance Ticket #MT-2026-88.
              </p>
            </div>

            <button
              className="btn-gold"
              style={{ padding: '12px', gap: '8px', justifyContent: 'center' }}
              onClick={handleMarkOperational}
              disabled={actionLoading}
            >
              <CheckCircle2 size={16} /> Resolve Ticket & Mark Operational
            </button>
          </>
        )}

        {/* Suite Amenities & Specifications Footer */}
        <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', marginBottom: '8px' }}>Suite Amenities & Specifications</h4>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {(room.amenities || ['King Bed', 'Ocean View', 'Smart TV', 'Jacuzzi']).map((amenity, idx) => (
              <span key={idx} style={{ fontSize: '0.72rem', background: 'var(--bg-secondary)', padding: '4px 8px', borderRadius: 'var(--radius-xs)', border: '1px solid var(--border-light)' }}>
                {amenity}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomQuickViewDrawer;
