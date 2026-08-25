import express from 'express';
import {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
  updateRoomStatus,
  updateRoomPricing,
  getRoomCalendar,
  getRoomReports,
} from '../controllers/roomController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateRoomCreation, validateRoomStatus } from '../middleware/roomValidation.js';
import { ROLES } from '../models/User.js';

const router = express.Router();

// Availability Calendar & Reports
router.get('/calendar/availability', protect, getRoomCalendar);
router.get('/reports/occupancy', protect, getRoomReports);

// Main Room Inventory Endpoints
router.get('/', getRooms);
router.get('/:id', getRoomById);

router.post(
  '/',
  protect,
  authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HOTEL_MANAGER),
  validateRoomCreation,
  createRoom
);

router.put(
  '/:id',
  protect,
  authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HOTEL_MANAGER, ROLES.HOUSEKEEPING),
  updateRoom
);

router.patch(
  '/:id/status',
  protect,
  authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HOTEL_MANAGER, ROLES.RECEPTIONIST, ROLES.HOUSEKEEPING, ROLES.MAINTENANCE),
  validateRoomStatus,
  updateRoomStatus
);

router.patch(
  '/:id/pricing',
  protect,
  authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.ACCOUNTANT, ROLES.HOTEL_MANAGER),
  updateRoomPricing
);

router.delete(
  '/:id',
  protect,
  authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN),
  deleteRoom
);

export default router;
