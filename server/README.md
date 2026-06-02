# Portfolio Server

Express + Mongoose backend for the portfolio project.

## Quick start

1. Copy `.env.example` to `.env` and set `MONGO_URI` (MongoDB Atlas connection string) and `PORT` if needed.

2. Install dependencies:

```bash
cd server
npm install
```

3. Run locally (in-memory fallback when no `MONGO_URI` set):

```bash
node server/server.js
# or for development with reload
npx nodemon server/server.js
```

4. API endpoints:
- `GET /api/health` — health check
- `GET /api/projects` — list projects
- `POST /api/projects` — create project
- `GET /api/projects/:id` — get project
- `PUT /api/projects/:id` — update project
- `DELETE /api/projects/:id` — delete project

## Deploy
- Heroku: set `MONGO_URI` in config vars and push the repo. The provided `Procfile` starts the server.
- Render / Railway: create a Node service and set environment variables accordingly.

Note: For production you should use a real MongoDB (Atlas) and secure environment variables.
