import express from 'express';
import { getFinancialAnalytics } from '../controllers/reportsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { ROLES } from '../models/User.js';

const router = express.Router();

router.get('/analytics', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.ACCOUNTANT, ROLES.HOTEL_MANAGER), getFinancialAnalytics);

export default router;
