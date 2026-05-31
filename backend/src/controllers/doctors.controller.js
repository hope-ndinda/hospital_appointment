const prisma = require('../config/database');
const { getPagination, paginatedResponse } = require('../utils/pagination');

const createDoctor = async (req, res, next) => {
  try {
    const { firstName, lastName, specialization, email, availableDays } = req.body;

    const doctor = await prisma.doctor.create({
      data: { firstName, lastName, specialization, email, availableDays },
    });

    res.status(201).json({ message: 'Doctor created successfully', doctor });
  } catch (error) {
    next(error);
  }
};

const getDoctors = async (req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const search = req.query.search || '';

    const where = search
      ? {
          OR: [
            { firstName: { contains: search, mode: 'insensitive' } },
            { lastName: { contains: search, mode: 'insensitive' } },
            { specialization: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    const [doctors, total] = await Promise.all([
      prisma.doctor.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { _count: { select: { appointments: true } } },
      }),
      prisma.doctor.count({ where }),
    ]);

    res.json(paginatedResponse(doctors, total, page, limit));
  } catch (error) {
    next(error);
  }
};

const getDoctorById = async (req, res, next) => {
  try {
    const doctor = await prisma.doctor.findUnique({
      where: { id: req.params.id },
      include: {
        appointments: {
          include: { patient: true },
          orderBy: { appointmentDate: 'desc' },
          take: 10,
        },
        _count: { select: { appointments: true } },
      },
    });

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found.' });
    }

    res.json(doctor);
  } catch (error) {
    next(error);
  }
};

module.exports = { createDoctor, getDoctors, getDoctorById };
