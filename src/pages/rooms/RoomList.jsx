import React, { useState, useEffect } from 'react';
import { BedDouble, QrCode, Plus, Calendar as CalendarIcon, Grid, DollarSign, Sliders } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { RoomFormModal } from './RoomFormModal';
import { RoomCalendar } from './RoomCalendar';
import { RoomStatusBoard } from './RoomStatusBoard';
import { RoomPricingModal } from './RoomPricingModal';
import { RoomQuickViewDrawer } from './RoomQuickViewDrawer';
import { CustomerDetailModal } from '../customers/CustomerDetailModal';
import { CheckInWizardModal } from '../bookings/CheckInWizardModal';
import { CheckOutWizardModal } from '../bookings/CheckOutWizardModal';
import { InvoiceFormModal } from '../billing/InvoiceFormModal';
import { QRCodeModal } from '../../components/common/QRCodeModal';
import { formatCurrency } from '../../utils/formatters';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';

export const RoomList = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table' | 'calendar'
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [pricingRoom, setPricingRoom] = useState(null);
  const [qrCodeRoom, setQrCodeRoom] = useState(null);

  // Command Center Drawer & Quick Actions State
  const [quickViewRoom, setQuickViewRoom] = useState(null);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [checkoutBooking, setCheckoutBooking] = useState(null);
  const [checkInTarget, setCheckInTarget] = useState(null);
  const [invoiceTarget, setInvoiceTarget] = useState(null);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const res = await api.get('/rooms');
      setRooms(res.data || []);
    } catch (err) {
      console.error('[RoomList Error] Error fetching rooms:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();

    // Listen for Socket.IO WebSockets live events
    const socket = io('http://localhost:5000');
    socket.on('room:created', () => fetchRooms());
    socket.on('room:updated', () => fetchRooms());
    socket.on('room:status_changed', () => fetchRooms());
    socket.on('room:deleted', () => fetchRooms());

    return () => socket.disconnect();
  }, []);

  const handleSaveRoom = async (roomData) => {
    try {
      if (selectedRoom) {
        await api.put(`/rooms/${selectedRoom._id}`, roomData);
        toast.success('Room updated successfully', { id: 'room-update-success' });
      } else {
        await api.post('/rooms', roomData);
        toast.success('New suite created in MongoDB', { id: 'room-create-success' });
      }
      fetchRooms();
      setIsFormOpen(false);
      setSelectedRoom(null);
    } catch (err) {
      toast.error('Failed to save room', { id: 'room-save-error' });
    }
  };

  const handleDeleteRoom = async (room) => {
    if (window.confirm(`Are you sure you want to delete Suite ${room.number}?`)) {
      try {
        await api.delete(`/rooms/${room._id}`);
        toast.success(`Suite ${room.number} deleted`, { id: 'room-delete-success' });
        fetchRooms();
      } catch (err) {
        toast.error('Failed to delete room', { id: 'room-delete-error' });
      }
    }
  };

  const columns = [
    {
      key: 'number',
      label: 'Suite #',
      render: (val, row) => (
        <div className="flex-center" style={{ gap: '10px', justifyContent: 'flex-start', cursor: 'pointer' }} onClick={() => setQuickViewRoom(row)}>
          <img
            src={row.images?.[0] || 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=100'}
            alt={val}
            style={{ width: '42px', height: '42px', borderRadius: 'var(--radius-xs)', objectFit: 'cover' }}
          />
          <div>
            <strong style={{ color: 'var(--gold-primary)', fontSize: '0.95rem' }}>Suite {val}</strong>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>{row.floor}</span>
          </div>
        </div>
      ),
    },
    { key: 'category', label: 'Category' },
    {
      key: 'price',
      label: 'Nightly Rate',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{formatCurrency(row.pricing?.basePrice || val || 350)}</strong>
          <button
            className="btn-ghost"
            style={{ padding: '2px 6px', fontSize: '0.7rem', marginLeft: '6px' }}
            onClick={() => setPricingRoom(row)}
          >
            <DollarSign size={10} /> Rates
          </button>
        </div>
      ),
    },
    { key: 'status', label: 'PMS Status', isStatus: true },
    { key: 'cleaningStatus', label: 'Housekeeping', isStatus: true },
    {
      key: 'qrCode',
      label: 'Digital Key QR',
      render: (val, row) => (
        <button
          className="btn-ghost"
          style={{ padding: '4px 8px', fontSize: '0.8rem', gap: '4px' }}
          onClick={() => setQrCodeRoom(row)}
        >
          <QrCode size={14} /> Keycard QR
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><BedDouble size={28} /> Enterprise Room Suite PMS Inventory</h1>
          <p className="page-subtitle">Opera PMS Room Status Engine, Dynamic Pricing Matrix & Command Center</p>
        </div>

        <div className="flex-center flex-gap-2">
          <div className="flex-center" style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', padding: '4px' }}>
            <button
              className="btn-ghost"
              style={{ padding: '6px 12px', background: viewMode === 'grid' ? 'var(--gold-primary)' : 'transparent', color: viewMode === 'grid' ? '#0F172A' : 'var(--text-secondary)' }}
              onClick={() => setViewMode('grid')}
            >
              <Grid size={14} /> Status Grid
            </button>
            <button
              className="btn-ghost"
              style={{ padding: '6px 12px', background: viewMode === 'table' ? 'var(--gold-primary)' : 'transparent', color: viewMode === 'table' ? '#0F172A' : 'var(--text-secondary)' }}
              onClick={() => setViewMode('table')}
            >
              <Sliders size={14} /> Directory
            </button>
            <button
              className="btn-ghost"
              style={{ padding: '6px 12px', background: viewMode === 'calendar' ? 'var(--gold-primary)' : 'transparent', color: viewMode === 'calendar' ? '#0F172A' : 'var(--text-secondary)' }}
              onClick={() => setViewMode('calendar')}
            >
              <CalendarIcon size={14} /> Timeline
            </button>
          </div>

          <button className="btn-gold" onClick={() => { setSelectedRoom(null); setIsFormOpen(true); }}>
            <Plus size={16} /> Add Luxury Suite
          </button>
        </div>
      </div>

      {/* Visual PMS Status Board */}
      <RoomStatusBoard rooms={rooms} onRoomClick={(room) => setQuickViewRoom(room)} />

      {/* Dynamic View Panels */}
      {viewMode === 'calendar' ? (
        <RoomCalendar />
      ) : (
        <DataTable
          title="Suites Directory"
          columns={columns}
          data={rooms}
          onAdd={() => { setSelectedRoom(null); setIsFormOpen(true); }}
          onEdit={(room) => { setSelectedRoom(room); setIsFormOpen(true); }}
          onDelete={handleDeleteRoom}
          exportFilename="imperialstay-rooms.csv"
        />
      )}

      {/* Room Quick View Command Center Drawer */}
      <RoomQuickViewDrawer
        isOpen={!!quickViewRoom}
        onClose={() => setQuickViewRoom(null)}
        roomObj={quickViewRoom}
        onGuestSelected={(guestId) => {
          setSelectedCustomerId(guestId);
        }}
        onCheckOutRequested={(booking) => {
          setCheckoutBooking(booking);
        }}
        onCheckInRequested={(room, booking) => {
          setCheckInTarget({ room, booking });
        }}
        onInvoiceRequested={(booking, customer) => {
          setInvoiceTarget({ booking, customer });
        }}
        onRoomUpdated={fetchRooms}
      />

      {/* Reusable Customer CRM Detail Modal (Opens directly from Room Quick View) */}
      {selectedCustomerId && (
        <CustomerDetailModal
          isOpen={!!selectedCustomerId}
          onClose={() => setSelectedCustomerId(null)}
          customerId={selectedCustomerId}
        />
      )}

      {/* Preselected Check-Out Wizard Modal */}
      {checkoutBooking && (
        <CheckOutWizardModal
          isOpen={!!checkoutBooking}
          onClose={() => setCheckoutBooking(null)}
          booking={checkoutBooking}
          onSuccess={fetchRooms}
        />
      )}

      {/* Preselected Check-In Wizard Modal */}
      {checkInTarget && (
        <CheckInWizardModal
          isOpen={!!checkInTarget}
          onClose={() => setCheckInTarget(null)}
          booking={checkInTarget.booking || {
            _id: `b-new-${Date.now()}`,
            bookingNumber: `FOLIO-2026-${Math.floor(1000 + Math.random() * 9000)}`,
            customerName: 'Patron Guest',
            roomNumber: checkInTarget.room?.number || '101',
            roomCategory: checkInTarget.room?.category || 'Deluxe Suite',
          }}
          onSuccess={fetchRooms}
        />
      )}

      {/* Preselected Invoice Generation Modal */}
      {invoiceTarget && (
        <InvoiceFormModal
          isOpen={!!invoiceTarget}
          onClose={() => setInvoiceTarget(null)}
          initialData={{
            customerName: invoiceTarget.customer?.name || invoiceTarget.booking?.customerName,
            customerEmail: invoiceTarget.customer?.email || invoiceTarget.booking?.customerEmail,
            bookingNumber: invoiceTarget.booking?.bookingNumber,
            roomNumber: invoiceTarget.booking?.roomNumber || invoiceTarget.room?.number,
          }}
          onSave={() => {
            fetchRooms();
            setInvoiceTarget(null);
          }}
        />
      )}

      {/* Room CRUD Form Modal */}
      <RoomFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveRoom}
        roomToEdit={selectedRoom}
      />

      {/* Room Dynamic Pricing Modal */}
      {pricingRoom && (
        <RoomPricingModal
          isOpen={!!pricingRoom}
          onClose={() => setPricingRoom(null)}
          room={pricingRoom}
        />
      )}

      {/* Room Digital Key QR Code Modal */}
      {qrCodeRoom && (
        <QRCodeModal
          isOpen={!!qrCodeRoom}
          onClose={() => setQrCodeRoom(null)}
          value={qrCodeRoom.qrCode || `QR-RM-${qrCodeRoom.number}-ROYAL`}
          title={`Digital Keycard for Suite ${qrCodeRoom.number}`}
        />
      )}
    </div>
  );
};
