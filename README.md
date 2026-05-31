# UBUZIMA HEALTH LTD — Hospital Appointment Management System

Full-stack appointment management system for **UBUZIMA HEALTH LTD**, Kigali, Rwanda.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 18, Vite, TailwindCSS, React Router v6, Axios, React Hook Form, Framer Motion, Recharts, react-hot-toast |
| Backend | Node.js, Express.js, PostgreSQL, Prisma ORM |
| Auth | JWT + bcrypt |
| Security | Helmet, CORS, express-rate-limit, express-validator |
| Docs | Swagger UI at `/api-docs` |
| Logging | Morgan |

## Project Structure

```
has_restful/
├── backend/          # Express API
│   ├── prisma/       # Schema + seed
│   └── src/          # Routes, controllers, middleware
└── frontend/         # React + Vite SPA
    └── src/
        ├── components/ui/    # Design system
        ├── components/layout/
        └── pages/
```

## Prerequisites

- Node.js 18+
- PostgreSQL 14+

## Setup

### 1. Database

Create a PostgreSQL database:

```bash
createdb ubuzima_health
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# Edit DATABASE_URL in .env

npm install
npm run db:setup    # generate + push schema + seed
npm run dev         # http://localhost:5000
```

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev         # http://localhost:5173
```

## Seed Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@ubuzima.rw | admin123 |
| Receptionist | reception@ubuzima.rw | reception123 |

Seed includes 3 doctors, 5 patients, and 10 appointments.

## API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/users` | Admin |
| POST/GET | `/api/doctors` | Auth |
| GET | `/api/doctors/:id` | Auth |
| POST/GET | `/api/patients` | Auth |
| GET | `/api/patients/:id` | Auth |
| POST | `/api/appointments` | Admin, Receptionist |
| GET | `/api/appointments` | Auth (filter: doctorId, status, date) |
| PUT | `/api/appointments/:id/status` | Admin, Doctor |
| GET | `/api/appointments/:id/slip` | Auth |
| GET | `/api/reports/by-doctor` | Auth |
| GET | `/api/reports/by-status` | Auth |
| GET | `/api/reports/monthly-count` | Auth |

## Design System

Hospital theme: **Deep Teal** (#0D5C63) + **Soft Coral** (#FF6B6B) + **Bone White** (#F9F6F0)

- Collapsible icon rail navigation (desktop) + bottom tab bar (mobile)
- Calendar-first dashboard with appointment timeline
- Dark mode support via CSS variables
- Custom toast notifications, skeleton loaders, bento-box KPI cards

## License

Built for educational purposes — UBUZIMA HEALTH LTD practical prep.
