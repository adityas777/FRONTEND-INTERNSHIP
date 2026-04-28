Deployed Link- https://frontend-internship-b0kk.onrender.com
---

# Full-Stack Auth App

A full-stack web application with real user authentication, REST API backend, and SQLite database. Built with React, Express, and JWT.

## Tech Stack

- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- Database: SQLite (via better-sqlite3)
- Auth: JWT + bcrypt

## Project Structure

```
├── client/          # React frontend
│   └── src/
│       ├── pages/   # Login, Signup, Dashboard
│       ├── api.js   # Fetch helpers
│       └── App.jsx  # Routes
├── server/          # Express backend
│   ├── routes/      # auth.js, user.js
│   ├── middleware/  # JWT auth guard
│   ├── db.js        # SQLite setup
│   └── index.js     # Entry point
└── package.json     # Root scripts
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Run locally

1. Clone the repo

```bash
git clone https://github.com/adityas777/FRONTEND-INTERNSHIP.git
cd FRONTEND-INTERNSHIP
```

2. Start the backend

```bash
cd server
npm install
node index.js
```

3. Start the frontend (new terminal)

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | No | Create account |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/user/me` | Yes | Get current user profile |

## Environment Variables

Create `server/.env`:

```
JWT_SECRET=your_secret_here
PORT=5000
```

## Deployment

Deployed on Render. The Express server serves the React build in production.

- Build command: `npm run build`
- Start command: `node server/index.js`
- Set `NODE_ENV=production` and `JWT_SECRET` in Render environment variables.

## Live Demo

https://frontend-internship-b0kk.onrender.com
