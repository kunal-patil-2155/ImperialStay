import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';

const HotelContext = createContext();

export const HotelProvider = ({ children }) => {
  const [hotelData, setHotelData] = useState({
    name: 'ImperialStay Luxury Resort & Spa',
    regNumber: 'REG-LUX-2026-9900',
    gstNumber: '22AAAAA0000A1Z5',
    starRating: '5-Star Luxury Heritage',
    email: 'concierge@imperialstay.com',
    isSetupCompleted: true,
  });
  const [loading, setLoading] = useState(true);

  const fetchHotelInfo = async () => {
    try {
      setLoading(true);
      const res = await api.get('/hotel');
      if (res.data) {
        setHotelData(res.data);
      }
    } catch (error) {
      console.log('Using default hotel info fallback');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotelInfo();

    // Listen for WebSockets live updates
    const socket = io('http://localhost:5000');
    socket.on('hotel:updated', (data) => {
      toast.success('Hotel configuration updated live!');
      fetchHotelInfo();
    });
    socket.on('settings:changed', () => {
      fetchHotelInfo();
    });
    socket.on('room:generated', (data) => {
      toast.success(`Live Event: ${data.count} rooms generated!`);
    });

    return () => socket.disconnect();
  }, []);

  const updateHotelInfo = async (newInfo) => {
    try {
      const res = await api.put('/hotel', newInfo);
      setHotelData(res.data);
      toast.success('Hotel settings saved to MongoDB');
    } catch (err) {
      toast.error('Failed to update hotel settings');
    }
  };

  const completeSetup = async (wizardData) => {
    try {
      const res = await api.post('/hotel/setup', wizardData);
      setHotelData(res.data);
      toast.success('Hotel Setup Completed & Saved to MongoDB!');
      return res.data;
    } catch (err) {
      toast.error('Error completing setup');
    }
  };

  const generateRooms = async (settings) => {
    try {
      const res = await api.post('/hotel/generate-rooms', settings);
      toast.success(res.message || 'Rooms generated in MongoDB!');
      return res.data;
    } catch (err) {
      toast.error('Error generating rooms');
    }
  };

  return (
    <HotelContext.Provider value={{ hotelData, loading, updateHotelInfo, completeSetup, generateRooms, refreshHotel: fetchHotelInfo }}>
      {children}
    </HotelContext.Provider>
  );
};

export const useHotel = () => {
  const context = useContext(HotelContext);
  if (!context) {
    throw new Error('useHotel must be used within a HotelProvider');
  }
  return context;
};
