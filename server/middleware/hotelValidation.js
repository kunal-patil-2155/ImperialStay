import { body, validationResult } from 'express-validator';

export const validateHotelSetup = [
  body('name').notEmpty().withMessage('Hotel trade name is required'),
  body('gstNumber').notEmpty().withMessage('GSTIN tax ID is required'),
  body('email').isEmail().withMessage('Valid email address required'),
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

export const validateRoomGenerator = [
  body('totalFloors').isInt({ min: 1, max: 100 }).withMessage('Total floors must be between 1 and 100'),
  body('roomsPerFloor').isInt({ min: 1, max: 100 }).withMessage('Rooms per floor must be between 1 and 100'),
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
