# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Full stack setup

This repository includes both a React + Vite frontend and an Express + Mongoose backend under `server/`.

### Run the frontend

```bash
npm install
npm run dev
```

### Run the backend

```bash
cd server
npm install
npm start
```

For development with hot reload:

```bash
npm run server:dev
```

### Configure environment

- Copy `server/.env.example` to `server/.env`
- Add `MONGO_URI` for MongoDB Atlas
- Optionally set `PORT=5000`
- Copy `.env.example` to `.env` for frontend API URL if using a remote backend

### API endpoints

- `GET /api/health`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

### Deployment

Backend: Heroku, Render, or Railway with `node server/server.js`.
Frontend: Vercel or Netlify with `VITE_API_URL` set to the deployed backend URL.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
