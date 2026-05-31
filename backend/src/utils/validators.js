const { body, query } = require('express-validator');

const registerValidation = [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['ADMIN', 'DOCTOR', 'RECEPTIONIST']).withMessage('Invalid role'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const doctorValidation = [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('specialization').trim().notEmpty().withMessage('Specialization is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('availableDays').trim().notEmpty().withMessage('Available days are required'),
];

const patientValidation = [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone is required'),
  body('dateOfBirth').isISO8601().withMessage('Valid date of birth is required'),
];

const appointmentValidation = [
  body('patientId').isUUID().withMessage('Valid patient ID is required'),
  body('doctorId').isUUID().withMessage('Valid doctor ID is required'),
  body('appointmentDate').isISO8601().withMessage('Valid appointment date is required'),
  body('appointmentTime').trim().notEmpty().withMessage('Appointment time is required'),
  body('notes').optional().trim(),
];

const statusValidation = [
  body('status').isIn(['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED']).withMessage('Invalid status'),
];

const reportByDoctorValidation = [
  query('doctorId').isUUID().withMessage('Valid doctor ID is required'),
  query('from').optional().isISO8601().withMessage('Invalid from date'),
  query('to').optional().isISO8601().withMessage('Invalid to date'),
];

const reportByStatusValidation = [
  query('status').isIn(['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED']).withMessage('Invalid status'),
];

const reportMonthlyValidation = [
  query('year').optional().isInt({ min: 2000, max: 2100 }).withMessage('Invalid year'),
];

module.exports = {
  registerValidation,
  loginValidation,
  doctorValidation,
  patientValidation,
  appointmentValidation,
  statusValidation,
  reportByDoctorValidation,
  reportByStatusValidation,
  reportMonthlyValidation,
};
