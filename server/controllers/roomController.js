import { Room } from '../models/Room.js';
import { Booking } from '../models/Booking.js';
import { MaintenanceTicket } from '../models/MaintenanceTicket.js';
import { HousekeepingTask } from '../models/HousekeepingTask.js';
import QRCode from 'qrcode';

// 1. Get Rooms with Advanced Search & Multi-Filter Aggregations
export const getRooms = async (req, res, next) => {
  try {
    const {
      search,
      category,
      floor,
      status,
      cleaningStatus,
      maintenanceStatus,
      minPrice,
      maxPrice,
      amenities,
      page = 1,
      limit = 50,
    } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { number: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (category && category !== 'all') query.category = category;
    if (floor && floor !== 'all') query.floor = floor;
    if (status && status !== 'all') query.status = status;
    if (cleaningStatus && cleaningStatus !== 'all') query.cleaningStatus = cleaningStatus;
    if (maintenanceStatus && maintenanceStatus !== 'all') query.maintenanceStatus = maintenanceStatus;

    if (minPrice || maxPrice) {
      query['pricing.basePrice'] = {};
      if (minPrice) query['pricing.basePrice'].$gte = Number(minPrice);
      if (maxPrice) query['pricing.basePrice'].$lte = Number(maxPrice);
    }

    if (amenities) {
      const list = Array.isArray(amenities) ? amenities : amenities.split(',');
      query.amenities = { $all: list };
    }

    const skip = (Number(page) - 1) * Number(limit);
    const rooms = await Room.find(query)
      .populate('currentGuest', 'name email phone photoUrl')
      .populate('currentBooking', 'bookingNumber checkIn checkOut totalAmount')
      .sort({ number: 1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Room.countDocuments(query);

    res.status(200).json({
      success: true,
      message: 'Rooms inventory retrieved',
      data: rooms,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)) || 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get Single Room Details with History Logs
export const getRoomById = async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id)
      .populate('currentGuest')
      .populate('currentBooking');

    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found', data: null });
    }

    res.status(200).json({
      success: true,
      message: 'Room details fetched',
      data: room,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Create New Luxury Suite
export const createRoom = async (req, res, next) => {
  try {
    const { number, floor, category, price, status, cleaningStatus, amenities, images, specifications, pricing } = req.body;

    const existing = await Room.findOne({ number });
    if (existing) {
      return res.status(400).json({ success: false, message: `Room Suite ${number} already exists`, data: null });
    }

    const qrData = `QR-RM-${number}-ROYAL`;
    const room = await Room.create({
      number,
      floor: floor || '1st Floor',
      category: category || 'Deluxe Suite',
      pricing: {
        basePrice: price || pricing?.basePrice || 350,
        weekendPrice: pricing?.weekendPrice || (price ? price * 1.25 : 450),
        holidayPrice: pricing?.holidayPrice || 550,
        festivalPrice: pricing?.festivalPrice || 650,
        seasonalPrice: pricing?.seasonalPrice || 400,
        corporateRate: pricing?.corporateRate || 300,
        vipRate: pricing?.vipRate || 280,
      },
      status: status || 'Available',
      cleaningStatus: cleaningStatus || 'Clean',
      maintenanceStatus: 'Operational',
      qrCode: qrData,
      amenities: amenities || ['King Bed', 'Ocean View', 'Smart TV', 'Jacuzzi'],
      images: images || ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600'],
      specifications: specifications || {},
      createdBy: req.user?._id,
    });

    // Broadcast WebSockets event
    const io = req.app.get('socketio');
    if (io) io.emit('room:created', { room });

    res.status(201).json({
      success: true,
      message: `Room Suite ${number} created successfully`,
      data: room,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Update Room
export const updateRoom = async (req, res, next) => {
  try {
    if (req.user) req.body.updatedBy = req.user._id;

    const room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found', data: null });
    }

    const io = req.app.get('socketio');
    if (io) io.emit('room:updated', { room });

    res.status(200).json({
      success: true,
      message: 'Room details updated',
      data: room,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Delete Room
export const deleteRoom = async (req, res, next) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found', data: null });
    }

    const io = req.app.get('socketio');
    if (io) io.emit('room:deleted', { id: req.params.id });

    res.status(200).json({
      success: true,
      message: `Room ${room.number} deleted`,
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
};

// 6. Update Room Status (Part 2 Status Engine)
export const updateRoomStatus = async (req, res, next) => {
  try {
    const { status, cleaningStatus, maintenanceStatus } = req.body;

    const updateFields = {};
    if (status) updateFields.status = status;
    if (cleaningStatus) updateFields.cleaningStatus = cleaningStatus;
    if (maintenanceStatus) updateFields.maintenanceStatus = maintenanceStatus;

    const room = await Room.findByIdAndUpdate(req.params.id, updateFields, { new: true });
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found', data: null });
    }

    const io = req.app.get('socketio');
    if (io) io.emit('room:status_changed', { roomId: room._id, status: room.status, cleaningStatus: room.cleaningStatus });

    res.status(200).json({
      success: true,
      message: `Room ${room.number} status updated to ${room.status}`,
      data: room,
    });
  } catch (error) {
    next(error);
  }
};

// 7. Update Dynamic Room Pricing (Part 6)
export const updateRoomPricing = async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found', data: null });
    }

    room.pricing = { ...room.pricing, ...req.body };
    await room.save();

    res.status(200).json({
      success: true,
      message: `Dynamic rates updated for Suite ${room.number}`,
      data: room.pricing,
    });
  } catch (error) {
    next(error);
  }
};

// 8. Room Availability Calendar & Booking Timeline (Part 3)
export const getRoomCalendar = async (req, res, next) => {
  try {
    const rooms = await Room.find().select('number category floor status pricing');
    const activeBookings = await Booking.find({ bookingStatus: { $in: ['Confirmed', 'Checked-In'] } });

    const calendarData = rooms.map((r) => {
      const roomBookings = activeBookings.filter((b) => b.roomNumber === r.number);
      return {
        room: r,
        bookings: roomBookings,
      };
    });

    res.status(200).json({
      success: true,
      message: 'Room availability calendar data retrieved',
      data: calendarData,
    });
  } catch (error) {
    next(error);
  }
};

// 9. Room Reports Aggregation (Part 10)
export const getRoomReports = async (req, res, next) => {
  try {
    const totalRooms = await Room.countDocuments();
    const availableCount = await Room.countDocuments({ status: 'Available' });
    const occupiedCount = await Room.countDocuments({ status: 'Occupied' });
    const dirtyCount = await Room.countDocuments({ cleaningStatus: 'Dirty' });
    const maintenanceCount = await Room.countDocuments({ status: 'Maintenance' });

    const occupancyPercent = totalRooms ? ((occupiedCount / totalRooms) * 100).toFixed(1) : 0;

    res.status(200).json({
      success: true,
      message: 'Room PMS reports and occupancy metrics fetched',
      data: {
        totalRooms,
        availableCount,
        occupiedCount,
        dirtyCount,
        maintenanceCount,
        occupancyPercent: `${occupancyPercent}%`,
      },
    });
  } catch (error) {
    next(error);
  }
};
