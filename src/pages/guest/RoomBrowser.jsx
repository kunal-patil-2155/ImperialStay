import React, { useState, useEffect } from 'react';
import { BedDouble, Crown, Sparkles, Star, Calendar, CheckCircle2 } from 'lucide-react';
import { mockBackendAPI } from '../../services/mockBackendEngine';
import { NewBookingModal } from '../bookings/NewBookingModal';
import { formatCurrency } from '../../utils/formatters';

export const RoomBrowser = () => {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    mockBackendAPI.getCollection(mockBackendAPI.STORAGE_KEYS.ROOMS).then(setRooms);
  }, []);

  return (
    <div>
      <div className="page-header" style={{ textAlign: 'center', margin: '0 auto 36px auto', maxWidth: '700px' }}>
        <h1 className="gold-text-gradient" style={{ fontSize: '2.4rem', fontFamily: 'var(--font-luxury)' }}>
          GRAND ROYAL SUITES & VILLAS
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '8px' }}>
          Experience world-class luxury accommodations designed for royalty. Select a suite to reserve.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
        {rooms.map((room) => (
          <div key={room.id} className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', height: '220px' }}>
              <img
                src={room.images?.[0] || 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600'}
                alt={room.category}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span className="gold-badge" style={{ position: 'absolute', top: '12px', right: '12px' }}>
                {room.floor}
              </span>
            </div>

            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="flex-between" style={{ marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-heading)' }}>
                    Suite {room.number} - {room.category}
                  </h3>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '12px 0 16px 0' }}>
                  {room.amenities?.map((amenity, idx) => (
                    <span key={idx} style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: 'var(--radius-xs)', background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                      ✓ {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex-between" style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', marginTop: '12px' }}>
                <div>
                  <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {formatCurrency(room.price)}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}> / night</span>
                </div>

                <button
                  className="btn-gold"
                  onClick={() => {
                    setSelectedRoom(room);
                    setIsModalOpen(true);
                  }}
                >
                  Reserve Suite
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <NewBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={async (booking) => {
          await mockBackendAPI.saveItem(mockBackendAPI.STORAGE_KEYS.BOOKINGS, booking);
        }}
      />
    </div>
  );
};
