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
