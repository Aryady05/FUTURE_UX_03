# Leadora Backend

Express + TypeScript API for the Leadora CRM dashboard.

## Scripts

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run check`

## Environment

Copy `.env.example` to `.env` and set:

- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `PORT`

## Database setup

Run these SQL files in order against PostgreSQL:

1. `database/migrations/001_initial_schema.sql`
2. `database/seeds/001_seed_demo_data.sql`

Demo login:

- Email: `aryan@leadora.app`
- Password: `password123`

## API routes

- `GET /api/health`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/dashboard`
- `GET /api/crm/leads`
- `GET /api/crm/clients`
- `GET /api/crm/tasks`
- `GET /api/crm/activities`
