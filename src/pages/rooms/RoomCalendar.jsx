import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, BedDouble } from 'lucide-react';
import api from '../../services/api';

export const RoomCalendar = () => {
  const [calendarData, setCalendarData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/rooms/calendar/availability')
      .then((res) => {
        setCalendarData(res.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const days = ['Aug 01', 'Aug 02', 'Aug 03', 'Aug 04', 'Aug 05', 'Aug 06', 'Aug 07', 'Aug 08', 'Aug 09', 'Aug 10'];

  return (
    <div className="glass-card" style={{ padding: '24px', marginTop: '20px' }}>
      <div className="flex-between" style={{ marginBottom: '20px' }}>
        <h3 style={{ color: 'var(--gold-primary)', fontFamily: 'var(--font-heading)' }}>
          <CalendarIcon size={20} /> PMS Room Availability Timeline
        </h3>
        <div className="flex-center flex-gap-2">
          <button className="btn-ghost" style={{ padding: '6px 12px' }}><ChevronLeft size={16} /> Prev</button>
          <span style={{ fontWeight: 600 }}>August 2026</span>
          <button className="btn-ghost" style={{ padding: '6px 12px' }}>Next <ChevronRight size={16} /></button>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Suite #</th>
              <th>Category</th>
              {days.map((d) => (
                <th key={d} style={{ textAlign: 'center', minWidth: '75px' }}>{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {calendarData.map((item) => {
              const r = item.room;
              return (
                <tr key={r._id || r.number}>
                  <td><strong>Suite {r.number}</strong></td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{r.category}</td>
                  {days.map((d, idx) => {
                    const isOccupied = idx >= 2 && idx <= 6 && (r.number === '501' || r.number === '202');
                    return (
                      <td key={d} style={{ textAlign: 'center', padding: '8px' }}>
                        <div
                          style={{
                            padding: '6px',
                            borderRadius: 'var(--radius-xs)',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            background: isOccupied ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.15)',
                            color: isOccupied ? 'var(--color-danger)' : 'var(--color-success)',
                            border: isOccupied ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(16, 185, 129, 0.3)',
                          }}
                        >
                          {isOccupied ? 'Occupied' : 'Available'}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
