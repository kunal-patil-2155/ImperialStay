import { body, validationResult } from 'express-validator';

export const validateEmployeeCreation = [
  body('fullName').notEmpty().withMessage('Full employee name is required'),
  body('email').isEmail().withMessage('Valid employee email is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('baseSalary').isNumeric().withMessage('Base salary must be a valid number'),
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
