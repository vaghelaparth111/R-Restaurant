# Frontend — Reservation App (React + Vite)

This frontend is a small React application built with Vite that provides a table reservation UI and posts reservation data to the backend API.

Key features
- Modern React (18) + Vite for fast development and HMR
- Simple reservation form with validation and success feedback
- Calls backend endpoint: `POST http://localhost:4000/api/v1/reservation/send`

Quick start
1. Install dependencies:

```bash
cd FRONTEND
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Open the app in your browser (Vite will log the URL, default is `http://localhost:5173`).

Notes
- The frontend currently posts to `http://localhost:4000/api/v1/reservation/send`. If you run the backend on a different host/port, update the URL in `src/components/Reservation.jsx` or implement an environment-based API base URL.
- Production build:

```bash
npm run build
npm run preview
```

Useful files
- `src/components/Reservation.jsx`: reservation form and API call
- `src`: main React source

If you want, I can change the hard-coded backend URL to use an environment variable instead.

## Dependencies
- Runtime:
	- react ^18.2.0
	- react-dom ^18.2.0
	- axios ^1.6.2
	- react-router-dom ^6.21.0
	- react-hot-toast ^2.4.1
	- react-icons ^4.12.0
	- @cloudinary/react ^1.14.4
	- @cloudinary/url-gen ^1.22.0
- Dev:
	- vite ^5.0.8
	- @vitejs/plugin-react-swc ^3.5.0
	- eslint ^8.55.0
	- eslint-plugin-react ^7.33.2
	- eslint-plugin-react-hooks ^4.6.0
	- @types/react, @types/react-dom (for TypeScript support)

## About
This project is a small single-page React application that provides a user interface for submitting table reservations. The UI collects basic customer information (name, email, phone) and the requested date/time, validates the form client-side, and sends the data to the backend API at `/api/v1/reservation/send`.

Architecture and flow
- The UI is built with React and Vite for fast development and HMR.
- `Reservation.jsx` performs an `axios.post` to the backend; on success the user is navigated to a success page.
- The frontend assumes a separate backend service running (default `http://localhost:4000`).

Extending the frontend
- Move the backend URL into an environment variable (e.g. VITE_API_BASE) for flexible deployments.
- Add more form validation or use a library like `react-hook-form` for complex forms.
