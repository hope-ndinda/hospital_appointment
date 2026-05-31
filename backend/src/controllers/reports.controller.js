const prisma = require('../config/database');

const reportByDoctor = async (req, res, next) => {
  try {
    const { doctorId, from, to } = req.query;

    if (!doctorId) {
      return res.status(400).json({ message: 'doctorId is required.' });
    }

    const doctor = await prisma.doctor.findUnique({ where: { id: doctorId } });
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found.' });
    }

    const where = { doctorId };
    if (from || to) {
      where.appointmentDate = {};
      if (from) where.appointmentDate.gte = new Date(from);
      if (to) {
        const toDate = new Date(to);
        toDate.setHours(23, 59, 59, 999);
        where.appointmentDate.lte = toDate;
      }
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: { patient: true },
      orderBy: { appointmentDate: 'asc' },
    });

    const statusBreakdown = appointments.reduce((acc, apt) => {
      acc[apt.status] = (acc[apt.status] || 0) + 1;
      return acc;
    }, {});

    res.json({
      doctor: {
        id: doctor.id,
        name: `${doctor.firstName} ${doctor.lastName}`,
        specialization: doctor.specialization,
      },
      period: { from: from || null, to: to || null },
      totalAppointments: appointments.length,
      statusBreakdown,
      appointments,
    });
  } catch (error) {
    next(error);
  }
};

const reportByStatus = async (req, res, next) => {
  try {
    const { status } = req.query;

    if (!status) {
      return res.status(400).json({ message: 'status is required.' });
    }

    const validStatuses = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const appointments = await prisma.appointment.findMany({
      where: { status },
      include: { patient: true, doctor: true },
      orderBy: { appointmentDate: 'desc' },
    });

    res.json({
      status,
      total: appointments.length,
      appointments,
    });
  } catch (error) {
    next(error);
  }
};

const reportMonthlyCount = async (req, res, next) => {
  try {
    const year = parseInt(req.query.year, 10) || new Date().getFullYear();

    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year, 11, 31, 23, 59, 59, 999);

    const appointments = await prisma.appointment.findMany({
      where: {
        appointmentDate: { gte: startOfYear, lte: endOfYear },
      },
      select: { appointmentDate: true, status: true },
    });

    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];

    const monthlyData = monthNames.map((month, index) => ({
      month,
      monthNumber: index + 1,
      total: 0,
      pending: 0,
      confirmed: 0,
      cancelled: 0,
      completed: 0,
    }));

    appointments.forEach((apt) => {
      const monthIndex = apt.appointmentDate.getMonth();
      monthlyData[monthIndex].total += 1;
      monthlyData[monthIndex][apt.status.toLowerCase()] += 1;
    });

    res.json({
      year,
      totalAppointments: appointments.length,
      monthlyData,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { reportByDoctor, reportByStatus, reportMonthlyCount };
