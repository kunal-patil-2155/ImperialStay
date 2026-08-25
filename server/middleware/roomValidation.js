import { body, validationResult } from 'express-validator';

export const validateRoomCreation = [
  body('number').notEmpty().withMessage('Room number is required'),
  body('category').notEmpty().withMessage('Room category is required'),
  body('price').isNumeric().withMessage('Price per night must be a valid number'),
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

export const validateRoomStatus = [
  body('status')
    .optional()
    .isIn([
      'Available',
      'Reserved',
      'Occupied',
      'Dirty',
      'Cleaning',
      'Inspection',
      'Out Of Service',
      'Maintenance',
      'Blocked',
      'VIP Reserved',
    ])
    .withMessage('Invalid room status'),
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
