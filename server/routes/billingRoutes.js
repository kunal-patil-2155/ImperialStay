import express from 'express';
import {
  getInvoices,
  createInvoice,
  recordPayment,
  generateInvoicePdf,
  getExpenses,
  createExpense,
  getFinancialAnalytics,
} from '../controllers/billingController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { validateInvoiceCreation } from '../middleware/billingValidation.js';
import { ROLES } from '../models/User.js';

const router = express.Router();

// Financial Analytics & P&L
router.get('/analytics/financials', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.ACCOUNTANT, ROLES.HOTEL_MANAGER), getFinancialAnalytics);

// Main Invoices Endpoints
router.get('/', protect, getInvoices);
router.post('/', protect, validateInvoiceCreation, createInvoice);
router.get('/:id/pdf', generateInvoicePdf);
router.put('/:id/payments', protect, recordPayment);

// Expenses Management Endpoints
router.get('/expenses/ledger', protect, getExpenses);
router.post('/expenses/ledger', protect, createExpense);

export default router;
