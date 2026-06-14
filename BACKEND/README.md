# Backend — Reservation API (Express + MongoDB)

-Small Express backend that accepts reservation submissions and stores them in MongoDB.

## About
This service exposes a small REST API to receive reservation data from the frontend, validate it, and persist it to MongoDB. Validation is enforced at both the controller and Mongoose schema levels.

Architecture and flow
- `app.js` configures middleware (CORS, JSON parsing) and registers the reservation route under `/api/v1/reservation`.
- `controller/reservation.js` validates incoming requests and creates `Reservation` documents.
- `models/reservation.js` defines field-level validation (string lengths, email format, phone length).

Deployment notes
- Ensure `MONGO_URI` in `config/config.env` contains credentials and a reachable cluster.
- CORS is restricted to `FRONTEND_URL`; update when deploying frontend to a different origin.

Tech
- Node.js (ES modules) + Express
- MongoDB via Mongoose
- CORS configured to allow the frontend origin

Quick start
1. Install dependencies:

```bash
cd BACKEND
npm install
```

2. Configure environment variables in `config/config.env` (example already provided):

- `PORT` — server port (default in repo: `4000`)
- `FRONTEND_URL` — allowed origin for CORS (default: `http://localhost:5173`)
- `MONGO_URI` — MongoDB connection string

3. Run the server in development:

```bash
npm run dev
```

Or start production:

```bash
npm start
```

API
- POST `/api/v1/reservation/send`
  - Description: create a reservation
  - Request JSON body:
    - `firstName` (string, required)
    - `lastName` (string, required)
    - `email` (string, required, valid email)
    - `date` (string, required)
    - `time` (string, required)
    - `phone` (string, required, 10 digits)
  - Success response: 201 with `{ success: true, message: 'Reservation Sent Successfully!' }`

Files of interest
- `server.js` — starts the server using `process.env.PORT`
- `app.js` — Express app, middleware, route registration
- `routes/reservationRoutes.js` — route: `/api/v1/reservation/send`
- `controller/reservation.js` — request validation and DB create logic
- `models/reservation.js` — Mongoose schema and validation rules
- `database/dbConnection.js` — connects to MongoDB

Notes
- CORS origin is read from `FRONTEND_URL`; update in `config/config.env` if frontend runs elsewhere.
- The repo uses `nodemon` for `npm run dev` (see `package.json`).

## Dependencies
- express ^4.22.2
- mongoose ^8.0.2
- dotenv ^16.3.1
- cors ^2.8.5
- cookie-parser ^1.4.6
- validator ^13.11.0
- nodemon ^3.1.14 (dev/runtime helper declared in `package.json`)
