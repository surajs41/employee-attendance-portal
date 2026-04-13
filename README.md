# Employee Attendance Portal

This project is built as part of an assessment to demonstrate practical understanding of full-stack development using React, Node.js, and PostgreSQL.

## Tech Stack

- Frontend: React.js (Vite)
- Backend: Node.js + Express.js
- Database: PostgreSQL
- ORM: Sequelize

## Project Structure

- `frontend/` -> React app
- `config/`, `controllers/`, `models/`, `routes/`, `middleware/` -> backend code
- `migrations/` -> Sequelize migration files
- `database.sql` -> SQL setup script with sample user

## Environment Variables

Create `.env` in project root:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=attendance_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_key
```

## Database Setup

### Option A (recommended) - Sequelize migrations

1. Create PostgreSQL DB:
   - `attendance_db`
2. Run migrations from root:
   - `npm run migrate`

### Option B - SQL script setup

1. Create PostgreSQL DB:
   - `attendance_db`
2. Run:
   - `database.sql`

This script creates tables and inserts one sample user:
- username: `employee1`
- password: `admin123`

## Run Backend

From root folder:

```bash
npm install
npm start
```

Backend runs at: `http://localhost:5000`

## Run Frontend

From `frontend` folder:

```bash
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

## Main APIs

### Auth
- `POST /api/auth/login`

### Attendance
- `POST /api/attendance/check-in`
- `POST /api/attendance/check-out`
- `GET /api/attendance/today-status`
- `GET /api/attendance/timesheet?month=YYYY-MM`
- `GET /api/attendance/timesheet?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`

### Leave
- `POST /api/leave`
- `GET /api/leave`
