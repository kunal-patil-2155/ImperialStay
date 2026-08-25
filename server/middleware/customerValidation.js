import { body, validationResult } from 'express-validator';

export const validateCustomerCreation = [
  body('name').notEmpty().withMessage('Guest name is required'),
  body('email').isEmail().withMessage('Valid guest email is required'),
  body('phone').notEmpty().withMessage('Guest phone is required'),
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
