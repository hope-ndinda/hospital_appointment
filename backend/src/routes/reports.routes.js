const express = require('express');
const { reportByDoctor, reportByStatus, reportMonthlyCount } = require('../controllers/reports.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  reportByDoctorValidation,
  reportByStatusValidation,
  reportMonthlyValidation,
} = require('../utils/validators');

const router = express.Router();

/**
 * @swagger
 * /api/reports/by-doctor:
 *   get:
 *     tags: [Reports]
 *     summary: Appointments report by doctor
 *     security:
 *       - bearerAuth: []
 */
router.get('/by-doctor', authenticate, authorize('ADMIN', 'DOCTOR', 'RECEPTIONIST'), reportByDoctorValidation, validate, reportByDoctor);
router.get('/by-status', authenticate, authorize('ADMIN', 'DOCTOR', 'RECEPTIONIST'), reportByStatusValidation, validate, reportByStatus);
router.get('/monthly-count', authenticate, authorize('ADMIN', 'DOCTOR', 'RECEPTIONIST'), reportMonthlyValidation, validate, reportMonthlyCount);

module.exports = router;
