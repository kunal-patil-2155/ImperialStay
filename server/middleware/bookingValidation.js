import { body, validationResult } from 'express-validator';

export const validateBookingCreation = [
  body('customerName').notEmpty().withMessage('Guest name is required'),
  body('customerEmail').isEmail().withMessage('Valid customer email is required'),
  body('customerPhone').notEmpty().withMessage('Customer phone is required'),
  body('roomNumber').notEmpty().withMessage('Room suite selection is required'),
  body('checkIn').isISO8601().withMessage('Valid check-in date required'),
  body('checkOut').isISO8601().withMessage('Valid check-out date required'),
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
