# MyWeb — Reservation App (Frontend + Backend)

This repository contains a small full-stack reservation app:

- `FRONTEND`: React + Vite UI for submitting table reservations
- `BACKEND`: Express API that validates and stores reservations in MongoDB

## About
This repository provides a minimal full-stack example for handling table reservations. The frontend is a React single-page app that collects reservation details and sends them to the backend API. The backend validates, stores reservations in MongoDB, and returns success or validation errors.

When to use this project
- As a starting point for a bookings/reservations feature in a small website.
- As an educational reference for connecting a Vite + React frontend to an Express + Mongoose backend.

Data flow (high level)
- User fills form in the frontend → frontend `axios.post` → backend endpoint `/api/v1/reservation/send` → backend validates and writes to MongoDB → frontend shows success or error.

Quick links
- Frontend README: [FRONTEND/README.md](FRONTEND/README.md)
- Backend README: [BACKEND/README.md](BACKEND/README.md)

Getting started (local)
1. Start the backend:

```bash
cd BACKEND
npm install
# configure config/config.env
npm run dev
```

2. Start the frontend (in a separate terminal):

```bash
cd FRONTEND
npm install
npm run dev
```

The frontend posts reservations to `http://localhost:4000/api/v1/reservation/send` by default.

If you'd like, I can:
- Replace the hard-coded backend URL in the frontend with an environment-configured base URL
- Add a simple Postman collection or curl examples for the API

## Dependencies
See the service READMEs for full dependency lists:
- [FRONTEND/README.md](FRONTEND/README.md#dependencies)
- [BACKEND/README.md](BACKEND/README.md#dependencies)
