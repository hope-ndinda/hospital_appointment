const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding UBUZIMA HEALTH database...');

  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash('admin123', 12);
  const receptionistPassword = await bcrypt.hash('reception123', 12);

  const admin = await prisma.user.create({
    data: {
      firstName: 'Jean',
      lastName: 'Mukamana',
      email: 'admin@ubuzima.rw',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  const receptionist = await prisma.user.create({
    data: {
      firstName: 'Alice',
      lastName: 'Uwimana',
      email: 'reception@ubuzima.rw',
      password: receptionistPassword,
      role: 'RECEPTIONIST',
    },
  });

  const doctors = await Promise.all([
    prisma.doctor.create({
      data: {
        firstName: 'Patrick',
        lastName: 'Nshimiyimana',
        specialization: 'General Medicine',
        email: 'patrick.n@ubuzima.rw',
        availableDays: 'MON,TUE,WED,THU,FRI',
      },
    }),
    prisma.doctor.create({
      data: {
        firstName: 'Grace',
        lastName: 'Ingabire',
        specialization: 'Pediatrics',
        email: 'grace.i@ubuzima.rw',
        availableDays: 'MON,WED,FRI',
      },
    }),
    prisma.doctor.create({
      data: {
        firstName: 'Emmanuel',
        lastName: 'Habimana',
        specialization: 'Cardiology',
        email: 'emmanuel.h@ubuzima.rw',
        availableDays: 'TUE,THU,SAT',
      },
    }),
  ]);

  const patients = await Promise.all([
    prisma.patient.create({
      data: {
        firstName: 'Eric',
        lastName: 'Mugisha',
        email: 'eric.m@email.rw',
        phone: '+250788123456',
        dateOfBirth: new Date('1990-05-15'),
      },
    }),
    prisma.patient.create({
      data: {
        firstName: 'Marie',
        lastName: 'Claire',
        email: 'marie.c@email.rw',
        phone: '+250788234567',
        dateOfBirth: new Date('1985-08-22'),
      },
    }),
    prisma.patient.create({
      data: {
        firstName: 'David',
        lastName: 'Niyonzima',
        email: 'david.n@email.rw',
        phone: '+250788345678',
        dateOfBirth: new Date('1995-03-10'),
      },
    }),
    prisma.patient.create({
      data: {
        firstName: 'Chantal',
        lastName: 'Mukamurenzi',
        email: 'chantal.m@email.rw',
        phone: '+250788456789',
        dateOfBirth: new Date('1978-11-30'),
      },
    }),
    prisma.patient.create({
      data: {
        firstName: 'Olivier',
        lastName: 'Rukundo',
        email: 'olivier.r@email.rw',
        phone: '+250788567890',
        dateOfBirth: new Date('2000-01-18'),
      },
    }),
  ]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);

  const statuses = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'];
  const times = ['08:00', '09:30', '11:00', '14:00', '15:30'];

  const appointmentData = [
    { patientId: patients[0].id, doctorId: doctors[0].id, date: today, time: '09:00', status: 'CONFIRMED' },
    { patientId: patients[1].id, doctorId: doctors[1].id, date: today, time: '10:30', status: 'PENDING' },
    { patientId: patients[2].id, doctorId: doctors[2].id, date: today, time: '14:00', status: 'CONFIRMED' },
    { patientId: patients[3].id, doctorId: doctors[0].id, date: tomorrow, time: '08:30', status: 'PENDING' },
    { patientId: patients[4].id, doctorId: doctors[1].id, date: tomorrow, time: '11:00', status: 'CONFIRMED' },
    { patientId: patients[0].id, doctorId: doctors[2].id, date: nextWeek, time: '09:00', status: 'PENDING' },
    { patientId: patients[1].id, doctorId: doctors[0].id, date: nextWeek, time: '15:00', status: 'CANCELLED' },
    { patientId: patients[2].id, doctorId: doctors[1].id, date: new Date(today.getTime() - 86400000 * 3), time: '10:00', status: 'COMPLETED' },
    { patientId: patients[3].id, doctorId: doctors[2].id, date: new Date(today.getTime() - 86400000 * 5), time: '13:30', status: 'COMPLETED' },
    { patientId: patients[4].id, doctorId: doctors[0].id, date: new Date(today.getTime() - 86400000 * 2), time: '16:00', status: 'COMPLETED' },
  ];

  for (const apt of appointmentData) {
    await prisma.appointment.create({
      data: {
        patientId: apt.patientId,
        doctorId: apt.doctorId,
        appointmentDate: apt.date,
        appointmentTime: apt.time,
        status: apt.status,
        notes: apt.status === 'CANCELLED' ? 'Patient requested cancellation' : null,
      },
    });
  }

  console.log('✅ Seed completed!');
  console.log('');
  console.log('Login credentials:');
  console.log('  Admin:        admin@ubuzima.rw / admin123');
  console.log('  Receptionist: reception@ubuzima.rw / reception123');
  console.log('');
  console.log(`Created: 2 users, ${doctors.length} doctors, ${patients.length} patients, 10 appointments`);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
