import express from 'express';
import {
  getHotel,
  setupHotel,
  updateHotel,
  uploadLogo,
  uploadGallery,
  updatePolicies,
  updateTaxes,
  updatePaymentSettings,
  updateSMTP,
  updateCloudinary,
  generateRoomsAutomatically,
  getRoomCategories,
  createRoomCategory,
  updateRoomCategory,
  deleteRoomCategory,
} from '../controllers/hotelController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateHotelSetup, validateRoomGenerator } from '../middleware/hotelValidation.js';
import { ROLES } from '../models/User.js';

const router = express.Router();

// Public Hotel Info
router.get('/', getHotel);

// Owner Setup Wizard
router.post('/setup', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN), validateHotelSetup, setupHotel);

// General Hotel Settings
router.put('/', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), updateHotel);
router.patch('/logo', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), uploadLogo);
router.patch('/gallery', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), uploadGallery);
router.patch('/policies', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), updatePolicies);
router.patch('/taxes', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.ACCOUNTANT), updateTaxes);
router.patch('/payments', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.ACCOUNTANT), updatePaymentSettings);
router.patch('/smtp', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), updateSMTP);
router.patch('/cloudinary', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), updateCloudinary);

// Auto Room Generator
router.post('/generate-rooms', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), validateRoomGenerator, generateRoomsAutomatically);

// Room Categories CRUD
router.get('/categories', getRoomCategories);
router.post('/categories', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), createRoomCategory);
router.put('/categories/:id', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), updateRoomCategory);
router.delete('/categories/:id', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), deleteRoomCategory);

export default router;
