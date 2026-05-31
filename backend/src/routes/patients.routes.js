const express = require('express');
const { createPatient, getPatients, getPatientById } = require('../controllers/patients.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { patientValidation } = require('../utils/validators');

const router = express.Router();

/**
 * @swagger
 * /api/patients:
 *   post:
 *     tags: [Patients]
 *     summary: Register a patient
 *     security:
 *       - bearerAuth: []
 *   get:
 *     tags: [Patients]
 *     summary: Get all patients (paginated)
 *     security:
 *       - bearerAuth: []
 */
router.post('/', authenticate, authorize('ADMIN', 'RECEPTIONIST'), patientValidation, validate, createPatient);
router.get('/', authenticate, getPatients);
router.get('/:id', authenticate, getPatientById);

module.exports = router;
