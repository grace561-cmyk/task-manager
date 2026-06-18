# Ledger — Task Manager

A full-stack task tracker with user accounts and filtering. React (Vite) frontend, Express backend, MongoDB storage, JWT authentication.

## Features

- Register / log in with email and password (passwords hashed with bcrypt, sessions via JWT)
- Create, edit, and delete tasks (title, description, status, priority, due date)
- Filter tasks by status, priority, and a live title search
- Each user only ever sees their own tasks
- Click a task's status stamp to cycle it through To do → Doing → Done

## Project structure

```
task-manager-app/
├── backend/     Express API + MongoDB models
└── frontend/    React app (Vite + Tailwind)
```

## Prerequisites

- Node.js 18+
- A MongoDB database — either:
  - a local install (`mongodb://localhost:27017/task-manager`), or
  - a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (use its connection string)

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string (used to sign login tokens)

Start the API:

```bash
npm run dev      # with auto-reload (nodemon)
# or
npm start
```

The API runs on `http://localhost:5000` by default. Check it's up at `http://localhost:5000/api/health`.

## 2. Frontend setup

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173`. It proxies any `/api/*` request to the backend, so both servers need to be running.

## 3. Use it

Open `http://localhost:5173`, create an account, and start adding tasks.

## API reference

All `/api/tasks` routes require an `Authorization: Bearer <token>` header (the frontend handles this automatically once you're logged in).

| Method | Route              | Description                                  |
|--------|---------------------|-----------------------------------------------|
| POST   | `/api/auth/register` | Create an account                            |
| POST   | `/api/auth/login`    | Log in, returns a token                      |
| GET    | `/api/auth/me`        | Get the logged-in user                       |
| GET    | `/api/tasks`          | List tasks; supports `?status=&priority=&search=` |
| POST   | `/api/tasks`          | Create a task                                 |
| PATCH  | `/api/tasks/:id`      | Update a task                                 |
| DELETE | `/api/tasks/:id`      | Delete a task                                 |

## Deploying

- **Backend**: any Node host (Render, Railway, Fly.io, an EC2 box, etc.). Set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` (your deployed frontend's URL, for CORS) as environment variables.
- **Frontend**: `npm run build` produces a static `dist/` folder you can deploy to Vercel, Netlify, or any static host. Point it at your deployed backend by updating the proxy/API base URL in `src/api/api.js` for production, or set up a reverse proxy so `/api` still resolves to the backend.
