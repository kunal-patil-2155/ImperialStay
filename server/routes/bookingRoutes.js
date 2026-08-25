import express from 'express';
import {
  getBookings,
  createBooking,
  checkInGuest,
  checkOutGuest,
  cancelBooking,
  getFrontDeskStats,
} from '../controllers/bookingController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateBookingCreation } from '../middleware/bookingValidation.js';
import { ROLES } from '../models/User.js';

const router = express.Router();

// Front Desk Live Dashboard Stats
router.get('/stats/front-desk', protect, getFrontDeskStats);

// Main Bookings Endpoints
router.get('/', protect, getBookings);
router.post('/', protect, validateBookingCreation, createBooking);

router.put(
  '/:id/check-in',
  protect,
  authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HOTEL_MANAGER, ROLES.RECEPTIONIST),
  checkInGuest
);

router.put(
  '/:id/check-out',
  protect,
  authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HOTEL_MANAGER, ROLES.RECEPTIONIST, ROLES.ACCOUNTANT),
  checkOutGuest
);

router.put(
  '/:id/cancel',
  protect,
  authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HOTEL_MANAGER, ROLES.RECEPTIONIST),
  cancelBooking
);

export default router;
