# MediPulse Deployment

## 1. Docker Deployment (Recommended)

### Prerequisites
- Docker Desktop installed and running

### Steps
1. Copy environment template:
   - `copy .env.example .env` (Windows)
   - `cp .env.example .env` (Linux/macOS)
2. Edit `.env` with real values (MongoDB URI, JWT secret, optional Mail/Twilio).
3. From project root run:
   - `docker compose up -d --build`

### URLs
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/api`

### Logs
- `docker compose logs -f backend`
- `docker compose logs -f frontend`

### Stop
- `docker compose down`

## 2. Cloud Deployment Options

### Option A: Render (Blueprint - Recommended)
1. Push this project to GitHub.
2. In Render, choose **New +** -> **Blueprint**.
3. Select your GitHub repository and apply the included `render.yaml`.
4. After services are created, open frontend service env vars and set:
   - `REACT_APP_API_BASE_URL=https://<your-backend-service>.onrender.com/api`
5. Redeploy frontend once after setting the backend URL.

This creates:
- `medipulse-backend` (Docker web service)
- `medipulse-frontend` (Static site)

### Option B: Railway
- Create two services from repo folders:
  - `backend` from `backend`
  - `frontend` from `frontend`
- Set the same env vars in Railway dashboard.

## 3. Production Notes
- Keep `MONGODB_URI` and `JWT_SECRET` private.
- Use strong random value for `JWT_SECRET`.
- Configure `MAIL_*` and `TWILIO_*` only if you need email/SMS channels.
- Browser/WebSocket reminder channel works without email/SMS credentials.
