import React from 'react';
import { getStatusBadgeClass } from '../../utils/formatters';

export const RoomStatusBoard = ({ rooms = [], onStatusUpdate, onRoomClick }) => {
  const statusCounts = {
    Available: rooms.filter((r) => r.status === 'Available').length,
    Occupied: rooms.filter((r) => r.status === 'Occupied').length,
    Dirty: rooms.filter((r) => r.cleaningStatus === 'Dirty').length,
    Cleaning: rooms.filter((r) => r.cleaningStatus === 'In Progress' || r.status === 'Cleaning').length,
    Maintenance: rooms.filter((r) => r.status === 'Maintenance').length,
  };

  return (
    <div style={{ marginBottom: '24px' }}>
      {/* Live Status Counter Row */}
      <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginBottom: '20px' }}>
        <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--color-success)' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Available Ready</span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-success)' }}>{statusCounts.Available} Suites</div>
        </div>
        <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--gold-primary)' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Occupied Patrons</span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--gold-primary)' }}>{statusCounts.Occupied} Suites</div>
        </div>
        <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--color-danger)' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Dirty Turn-Down</span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-danger)' }}>{statusCounts.Dirty} Suites</div>
        </div>
        <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--color-warning)' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Cleaning In Progress</span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-warning)' }}>{statusCounts.Cleaning} Suites</div>
        </div>
        <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--color-purple)' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Under Maintenance</span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-purple)' }}>{statusCounts.Maintenance} Suites</div>
        </div>
      </div>

      {/* Opera PMS Grid Tiles */}
      <div className="glass-card" style={{ padding: '20px' }}>
        <div className="flex-between" style={{ marginBottom: '14px' }}>
          <h4 style={{ color: 'var(--gold-primary)', margin: 0, fontFamily: 'var(--font-heading)' }}>
            Live PMS Room Status Grid
          </h4>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Click any suite to open Command Center Quick View
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(135px, 1fr))', gap: '12px' }}>
          {rooms.map((room) => (
            <div
              key={room._id || room.number}
              onClick={() => onRoomClick && onRoomClick(room)}
              style={{
                padding: '14px 10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-light)',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative',
              }}
              className="hover-card-gold"
              title={`Click Suite #${room.number} to open Quick View`}
            >
              <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--gold-primary)', display: 'block' }}>
                #{room.number}
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                {room.floor}
              </span>
              <span className={`badge ${getStatusBadgeClass(room.status)}`} style={{ fontSize: '0.65rem' }}>
                {room.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
