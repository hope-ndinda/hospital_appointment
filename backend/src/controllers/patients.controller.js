const prisma = require('../config/database');
const { getPagination, paginatedResponse } = require('../utils/pagination');

const createPatient = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, dateOfBirth } = req.body;

    const patient = await prisma.patient.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        dateOfBirth: new Date(dateOfBirth),
      },
    });

    res.status(201).json({ message: 'Patient created successfully', patient });
  } catch (error) {
    next(error);
  }
};

const getPatients = async (req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const search = req.query.search || '';

    const where = search
      ? {
          OR: [
            { firstName: { contains: search, mode: 'insensitive' } },
            { lastName: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
            { phone: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    const [patients, total] = await Promise.all([
      prisma.patient.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { _count: { select: { appointments: true } } },
      }),
      prisma.patient.count({ where }),
    ]);

    res.json(paginatedResponse(patients, total, page, limit));
  } catch (error) {
    next(error);
  }
};

const getPatientById = async (req, res, next) => {
  try {
    const patient = await prisma.patient.findUnique({
      where: { id: req.params.id },
      include: {
        appointments: {
          include: { doctor: true },
          orderBy: { appointmentDate: 'desc' },
        },
      },
    });

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }

    res.json(patient);
  } catch (error) {
    next(error);
  }
};

module.exports = { createPatient, getPatients, getPatientById };
