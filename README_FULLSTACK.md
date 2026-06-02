# Portfolio Full Stack Setup

This repository contains a React + Vite frontend and an Express + Mongoose backend.

## Frontend

### Run locally

```bash
npm install
npm run dev
```

The frontend uses the environment variable `VITE_API_URL` to connect to the API.

Copy `.env.example` to `.env` in the repo root and update if you need a custom backend URL:

```env
VITE_API_URL=http://localhost:5000
```

## Backend

### Run locally

```bash
cd server
npm install
node server/server.js
```

For development with auto reload:

```bash
cd server
npx nodemon server/server.js
```

### Environment

Copy `server/.env.example` to `server/.env` and set:

```env
MONGO_URI=your-mongodb-connection-string
PORT=5000
```

If `MONGO_URI` is not set, the server runs with an in-memory fallback for local testing.

### API Endpoints

- `GET /api/health`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

## Deploying backend

### Heroku

1. `heroku create`
2. `git push heroku main`
3. `heroku config:set MONGO_URI="your_connection_string"`

A `Procfile` is included in `server/`.

### Render / Railway

- Create a new Node service from this repo.
- Set `MONGO_URI` in environment variables.
- Use `node server/server.js` as the start command.

## Deploying frontend

### Vercel

- Create a new project from this repo.
- Set the environment variable `VITE_API_URL` to your deployed backend URL.

### Netlify

- Create a new site from Git.
- Set `VITE_API_URL` in Site Settings > Build & deploy > Environment.

## Next steps

- Provision a MongoDB Atlas cluster and set `MONGO_URI`.
- Deploy the backend first, then update `VITE_API_URL` for the frontend.
- Use the frontend to view live project data from the backend.
