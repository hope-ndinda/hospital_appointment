const express = require('express');
const { createDoctor, getDoctors, getDoctorById } = require('../controllers/doctors.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { doctorValidation } = require('../utils/validators');

const router = express.Router();

/**
 * @swagger
 * /api/doctors:
 *   post:
 *     tags: [Doctors]
 *     summary: Create a doctor
 *     security:
 *       - bearerAuth: []
 *   get:
 *     tags: [Doctors]
 *     summary: Get all doctors (paginated)
 *     security:
 *       - bearerAuth: []
 */
router.post('/', authenticate, authorize('ADMIN', 'RECEPTIONIST'), doctorValidation, validate, createDoctor);
router.get('/', authenticate, getDoctors);
router.get('/:id', authenticate, getDoctorById);

module.exports = router;
