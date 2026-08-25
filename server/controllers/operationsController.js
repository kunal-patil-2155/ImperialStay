import { HousekeepingTask } from '../models/HousekeepingTask.js';
import { MaintenanceTicket } from '../models/MaintenanceTicket.js';
import { RestaurantOrder } from '../models/RestaurantOrder.js';
import { LaundryOrder } from '../models/LaundryOrder.js';
import { SecurityLog } from '../models/SecurityLog.js';
import { ParkingSlot } from '../models/ParkingSlot.js';
import { EventBooking } from '../models/EventBooking.js';
import { Room } from '../models/Room.js';

// ==========================================
// 1. HOUSEKEEPING CONTROLLERS
// ==========================================
export const getHousekeeping = async (req, res, next) => {
  try {
    const tasks = await HousekeepingTask.find().sort({ priority: -1, createdAt: -1 });
    res.status(200).json({ success: true, message: 'Housekeeping queue retrieved', data: tasks });
  } catch (error) { next(error); }
};

export const updateHousekeepingStatus = async (req, res, next) => {
  try {
    const { status, assignedStaff, notes } = req.body;
    const task = await HousekeepingTask.findByIdAndUpdate(
      req.params.id,
      { status, assignedStaff, notes, completedAt: status === 'Completed' ? new Date() : undefined },
      { new: true }
    );

    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    // Sync Room Cleaning Status
    if (status === 'Completed' || status === 'Inspected') {
      await Room.findOneAndUpdate(
        { number: task.roomNumber },
        { cleaningStatus: 'Clean', status: 'Available' }
      );
    }

    const io = req.app.get('socketio');
    if (io) io.emit('housekeeping:updated', { task });

    res.status(200).json({ success: true, message: 'Housekeeping status updated', data: task });
  } catch (error) { next(error); }
};

// ==========================================
// 2. MAINTENANCE CONTROLLERS
// ==========================================
export const getMaintenance = async (req, res, next) => {
  try {
    const tickets = await MaintenanceTicket.find().sort({ priority: -1, createdAt: -1 });
    res.status(200).json({ success: true, message: 'Maintenance tickets retrieved', data: tickets });
  } catch (error) { next(error); }
};

export const updateMaintenanceStatus = async (req, res, next) => {
  try {
    const { status, repairCost, assignedTechnician } = req.body;
    const ticket = await MaintenanceTicket.findByIdAndUpdate(
      req.params.id,
      { status, repairCost, assignedTechnician, resolvedAt: status === 'Resolved' ? new Date() : undefined },
      { new: true }
    );

    if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });

    if (status === 'Resolved' && ticket.roomNumber) {
      await Room.findOneAndUpdate({ number: ticket.roomNumber }, { maintenanceStatus: 'Operational', status: 'Available' });
    }

    const io = req.app.get('socketio');
    if (io) io.emit('maintenance:updated', { ticket });

    res.status(200).json({ success: true, message: 'Maintenance ticket updated', data: ticket });
  } catch (error) { next(error); }
};

// ==========================================
// 3. RESTAURANT POS CONTROLLERS
// ==========================================
export const getRestaurantOrders = async (req, res, next) => {
  try {
    const orders = await RestaurantOrder.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, message: 'POS dining orders retrieved', data: orders });
  } catch (error) { next(error); }
};

export const createRestaurantOrder = async (req, res, next) => {
  try {
    const order = await RestaurantOrder.create(req.body);

    const io = req.app.get('socketio');
    if (io) io.emit('pos:order_created', { order });

    res.status(201).json({ success: true, message: 'In-Room dining POS order sent to Kitchen', data: order });
  } catch (error) { next(error); }
};

// ==========================================
// 4. LAUNDRY CONTROLLERS
// ==========================================
export const getLaundryOrders = async (req, res, next) => {
  try {
    const orders = await LaundryOrder.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, message: 'Laundry orders retrieved', data: orders });
  } catch (error) { next(error); }
};

// ==========================================
// 5. SECURITY CONTROLLERS
// ==========================================
export const getSecurityLogs = async (req, res, next) => {
  try {
    const logs = await SecurityLog.find().sort({ timestamp: -1 });
    res.status(200).json({ success: true, message: 'Security RFID access logs fetched', data: logs });
  } catch (error) { next(error); }
};

// ==========================================
// 6. PARKING CONTROLLERS
// ==========================================
export const getParkingSlots = async (req, res, next) => {
  try {
    const slots = await ParkingSlot.find().sort({ slotNumber: 1 });
    res.status(200).json({ success: true, message: 'Valet parking slots fetched', data: slots });
  } catch (error) { next(error); }
};

// ==========================================
// 7. EVENTS & SPA CONTROLLERS
// ==========================================
export const getEventBookings = async (req, res, next) => {
  try {
    const events = await EventBooking.find().sort({ eventDate: 1 });
    res.status(200).json({ success: true, message: 'Event & Spa reservations retrieved', data: events });
  } catch (error) { next(error); }
};
