import express from 'express';
import {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  approveEmployeeStatus,
  clockInAttendance,
  generateSalarySlipPdf,
  getHrDashboardAnalytics,
} from '../controllers/hrController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateEmployeeCreation } from '../middleware/hrValidation.js';
import { ROLES } from '../models/User.js';

const router = express.Router();

// HR Dashboard Analytics
router.get('/dashboard/analytics', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HR_MANAGER, ROLES.HOTEL_MANAGER), getHrDashboardAnalytics);

// Main Employee Endpoints
router.get('/employees', protect, getEmployees);
router.get('/employees/:id', protect, getEmployeeById);
router.post('/employees', protect, validateEmployeeCreation, createEmployee);
router.put('/employees/:id', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HR_MANAGER, ROLES.HOTEL_MANAGER), updateEmployee);

// Owner Approval Workflow Endpoint (Part 3)
router.put(
  '/employees/:id/approval',
  protect,
  authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.HR_MANAGER),
  approveEmployeeStatus
);

// Attendance & Clock-In
router.post('/attendance/clock-in', protect, clockInAttendance);

// PDFKit Salary Slip Generation Endpoint
router.get('/employees/:id/payslip-pdf', generateSalarySlipPdf);

export default router;
