import express from 'express';
import {
  getHousekeeping,
  updateHousekeepingStatus,
  getMaintenance,
  updateMaintenanceStatus,
  getRestaurantOrders,
  createRestaurantOrder,
  getLaundryOrders,
  getSecurityLogs,
  getParkingSlots,
  getEventBookings,
} from '../controllers/operationsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { ROLES } from '../models/User.js';

const router = express.Router();

// Housekeeping Queue
router.get('/housekeeping', protect, getHousekeeping);
router.put('/housekeeping/:id', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HOTEL_MANAGER, ROLES.HOUSEKEEPING), updateHousekeepingStatus);

// Maintenance Tickets
router.get('/maintenance', protect, getMaintenance);
router.put('/maintenance/:id', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HOTEL_MANAGER, ROLES.MAINTENANCE), updateMaintenanceStatus);

// Restaurant POS
router.get('/restaurant', protect, getRestaurantOrders);
router.post('/restaurant', protect, createRestaurantOrder);

// Laundry
router.get('/laundry', protect, getLaundryOrders);

// Security
router.get('/security', protect, getSecurityLogs);

// Parking
router.get('/parking', protect, getParkingSlots);

// Events & Spa
router.get('/events', protect, getEventBookings);

export default router;
