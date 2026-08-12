# Derma AI

Your intelligent AI skincare assistant.

## Structure

```
derma-ai/
├── backend/    Node.js + Express API (MongoDB Atlas, Firebase Admin, OpenRouter)
└── frontend/   React + Vite + Tailwind
```

## Status

Phase 3 (project setup) complete: repo structure, env templates, DB/auth config,
security middleware skeleton (auth verification, CORS allowlist, rate limiter,
centralized error handling), and a running health-check endpoint.

Phase 4 (auth UI) complete: sign up, sign in, and forgot-password pages backed
directly by Firebase Auth (including Google sign-in), a friendly error-message
mapper, shared form primitives, and the sage/dusty-rose/warm-bone visual
identity (Fraunces + Inter, droplet motif). Route guards redirect signed-out
users to `/login` and signed-in users away from the auth pages.

Phase 5 (Coming Soon / waitlist) complete: `POST /api/waitlist` stores emails
in MongoDB (rate-limited, validated, upsert so the response can't be used to
probe existing signups). On the frontend, `VITE_COMING_SOON_MODE` (default
`true`) gates every route — including `/login` and `/signup` — behind a
waitlist page; set it to `false` in `frontend/.env` to open up the real app.

Not yet implemented: user profile model/routes, AI service, chat UI, tests.
These land in the phases that follow, per the build plan.

## Local setup

### Backend
```
cd backend
cp .env.example .env   # fill in MONGO_URI, Firebase service account, OPENROUTER_API_KEY
npm install
npm run dev
```
Health check: `GET http://localhost:5000/health`

### Frontend
```
cd frontend
cp .env.example .env   # fill in Firebase client config (public, safe to expose)
npm install
npm run dev
```
Runs at `http://localhost:5173`.

## Environment variables

See `backend/.env.example` and `frontend/.env.example`. Backend `.env` holds every
secret (DB credentials, Firebase service account, OpenRouter key) and is never sent
to the browser. Frontend `.env` holds only public Firebase client config.

## Deploying to Render

`render.yaml` defines both services as a Blueprint — push this repo to GitHub,
then in Render: **New → Blueprint**, point it at the repo, and it creates:

- `derma-ai-backend` — a Node Web Service (`rootDir: backend`), health-checked
  at `/health`.
- `derma-ai-frontend` — a Static Site (`rootDir: frontend`), built with Vite,
  with an SPA rewrite so client-side routes don't 404 on refresh.

Render will prompt for every secret marked `sync: false` in `render.yaml`
(Mongo URI, Firebase service account, OpenRouter key, Firebase client config)
— paste `FIREBASE_PRIVATE_KEY` with its `\n` sequences literal, same as local
`.env`.

Current live URLs (backend's name collided with an existing Render service,
so it got a suffix — frontend's didn't):
- Backend: `https://derma-ai-backend-mp2e.onrender.com`
- Frontend: `https://derma-ai-frontend.onrender.com`

Two things assume the service names/URLs above stay as-is:
- `CORS_ALLOWED_ORIGINS` on the backend and `VITE_API_BASE_URL` on the frontend
  reference each other's URL directly. If either service is ever recreated
  from scratch and Render assigns a different hostname, check the dashboard
  and update both `render.yaml` and the live env var to match — don't assume
  the plain `derma-ai-backend.onrender.com` / `derma-ai-frontend.onrender.com`
  form, since a name collision (as happened here) silently changes it.
- `VITE_COMING_SOON_MODE` defaults to `true` in production too. Since Vite env
  vars are baked in at build time, flipping it means changing the env var in
  the Render dashboard and letting it redeploy — not just a config reload.

Free-tier note: the backend Web Service spins down after 15 minutes idle and
cold-starts (a few seconds) on the next request; the Static Site does not.
