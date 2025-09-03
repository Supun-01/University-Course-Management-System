## University Course Management System (MERN)

Full-stack MERN app for managing courses, registrations, and results with role-based access.

### Tech
- Backend: Node.js, Express, MongoDB, Mongoose, JWT
- Frontend: React, Vite, TailwindCSS, React Router, Axios, React Hook Form, Yup

### Project Structure
- `backend/` API server, models, routes, middleware
- `frontend/` React app with dashboards and auth

### Backend Setup
1) cd `backend`
2) Create `.env` (see `.env.example`):
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ucms
JWT_SECRET=replace_with_strong_secret
DB_NAME=ucms
3) Install deps: `npm install`
4) Run dev: `npm run dev`

### Frontend Setup
1) cd `frontend`
2) Create `.env`:
VITE_API_URL=http://localhost:5000
3) Install deps: `npm install`
4) Run dev: `npm run dev`

### Dashboards
- Student: view/register courses, view results
- Instructor: manage own courses, publish results
- Admin: manage all courses

### Notes
- Ensure MongoDB is running locally or update `MONGO_URI`.
- Default ports: API 5000, Web 5173.


