import express from 'express';
import {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  redeemLoyaltyPoints,
  getComplaints,
  createComplaint,
  updateComplaintStatus,
  getReviews,
  createReview,
  getCustomerReports,
} from '../controllers/customerController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateCustomerCreation } from '../middleware/customerValidation.js';
import { ROLES } from '../models/User.js';

const router = express.Router();

// CRM Reports & Analytics
router.get('/reports/crm', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HOTEL_MANAGER), getCustomerReports);

// Customer Main Endpoints
router.get('/', protect, getCustomers);
router.get('/:id', protect, getCustomerById);
router.post('/', protect, validateCustomerCreation, createCustomer);
router.put('/:id', protect, updateCustomer);
router.post('/:id/redeem-points', protect, redeemLoyaltyPoints);

// Complaints & Support Tickets
router.get('/support/complaints', protect, getComplaints);
router.post('/support/complaints', protect, createComplaint);
router.put('/support/complaints/:id', protect, updateComplaintStatus);

// Guest Reviews
router.get('/feedback/reviews', protect, getReviews);
router.post('/feedback/reviews', protect, createReview);

export default router;
