const express = require('express');
const {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  getAppointmentSlip,
} = require('../controllers/appointments.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { appointmentValidation, statusValidation } = require('../utils/validators');

const router = express.Router();

/**
 * @swagger
 * /api/appointments:
 *   post:
 *     tags: [Appointments]
 *     summary: Book an appointment (Receptionist)
 *     security:
 *       - bearerAuth: []
 *   get:
 *     tags: [Appointments]
 *     summary: Get appointments with filters
 *     security:
 *       - bearerAuth: []
 */
router.post('/', authenticate, authorize('ADMIN', 'RECEPTIONIST'), appointmentValidation, validate, createAppointment);
router.get('/', authenticate, getAppointments);
router.get('/:id/slip', authenticate, getAppointmentSlip);
router.get('/:id', authenticate, getAppointmentById);
router.put('/:id/status', authenticate, authorize('ADMIN', 'DOCTOR'), statusValidation, validate, updateAppointmentStatus);

module.exports = router;
