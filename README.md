# Leadora CRM Dashboard (FUTURE_UX_03)

## Overview
Leadora is a CRM dashboard project with:
- **Frontend:** Next.js application for dashboard and CRM views
- **Backend:** Express + TypeScript REST API with JWT-based authentication
- **Database:** PostgreSQL schema and seed scripts for demo data

This repository is organized as a full-stack workspace with separate frontend and backend applications.

## Repository Structure
```text
FUTURE_UX_03/
├── frontend/   # Next.js UI
└── backend/    # Express API + database scripts
```

## Tech Stack
- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express 5, TypeScript, Zod
- **Database:** PostgreSQL
- **Auth:** JWT

## Prerequisites
- Node.js (LTS recommended)
- npm
- PostgreSQL

## Getting Started

### 1) Backend Setup
```bash
cd /home/runner/work/FUTURE_UX_03/FUTURE_UX_03/backend
npm install
cp .env.example .env
```

Set the required values in `.env`:
- `PORT`
- `NODE_ENV`
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`

Run database scripts (in order):
1. `database/migrations/001_initial_schema.sql`
2. `database/seeds/001_seed_demo_data.sql`

Start the backend:
```bash
npm run dev
```

### 2) Frontend Setup
```bash
cd /home/runner/work/FUTURE_UX_03/FUTURE_UX_03/frontend
npm install
npm run dev
```

Frontend will run at: `http://localhost:3000`

## Available Scripts

### Backend (`/backend`)
- `npm run dev` - Start API in watch mode
- `npm run check` - Type-check project
- `npm run build` - Compile TypeScript to `dist`
- `npm run start` - Run compiled server

### Frontend (`/frontend`)
- `npm run dev` - Start Next.js development server
- `npm run lint` - Run ESLint
- `npm run build` - Create production build
- `npm run start` - Start production server

## API Endpoints
Base URL: `http://localhost:4000/api`

- `GET /health`
- `POST /auth/login`
- `GET /auth/me`
- `GET /dashboard`
- `GET /crm/leads`
- `GET /crm/clients`
- `GET /crm/tasks`
- `GET /crm/activities`

## Demo Credentials
- **Email:** `aryan@leadora.app`
- **Password:** `password123`

## Notes
- Backend provides authenticated CRM and dashboard APIs.
- Frontend currently includes dashboard and CRM interfaces with mock UI datasets in the app layer.
