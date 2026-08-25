import { body, validationResult } from 'express-validator';

export const validateInvoiceCreation = [
  body('customerName').notEmpty().withMessage('Billed customer name is required'),
  body('items').isArray({ min: 1 }).withMessage('Invoice items array cannot be empty'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array().map((e) => e.msg).join(', '),
        data: errors.array(),
      });
    }
    next();
  },
];
