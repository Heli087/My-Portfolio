# Heli Parmar — Personal Portfolio

A clean, calm, responsive full-stack personal portfolio built with **React (Vite)** and **Python + FastAPI + SQLite**.

## Tech Stack
- **Frontend:** React, Vite, CSS custom properties (calm Light & Dark themes with `localStorage` persistence)
- **Backend:** Python, FastAPI, SQLAlchemy, SQLite
- **Fonts:** `DM Sans` (headings), `Inter` (body), `IBM Plex Mono` (metadata)

## Project Structure

```text
My Portfolio/
├── frontend/
│   ├── public/favicon.svg
│   ├── index.html
│   └── src/
│       ├── components/   # Navbar, ThemeToggle, Footer, ProjectModal, Icons, Reveal
│       ├── context/      # ThemeContext (Light/Dark + OS sync)
│       ├── pages/        # PortfolioPage
│       ├── sections/     # Hero, About, Education, Skills, Tools, Projects, Achievements, Contact
│       ├── services/     # api.js
│       └── styles/       # tokens.css, global.css, portfolio.css
├── backend/
│   ├── main.py           # FastAPI app, CORS, security headers
│   ├── config.py         # Environment config
│   ├── database.py       # SQLAlchemy + SQLite setup
│   ├── models.py         # ORM models
│   ├── schemas.py        # Pydantic schemas
│   ├── serializers.py    # JSON list serializers
│   ├── routers/
│   │   └── public_router.py  # Read-only portfolio endpoints, resume download & contact form
│   ├── seed.py           # Portfolio seed data (edit & re-seed to update content)
│   └── requirements.txt
└── .env.example
```

## Running Locally

### 1. Backend (FastAPI + SQLite)
```powershell
cd backend
.venv\Scripts\uvicorn.exe main:app --host 127.0.0.1 --port 8000 --reload
```
- Health check: `http://127.0.0.1:8000/api/health`
- API docs: `http://127.0.0.1:8000/api/docs`

### 2. Frontend (React + Vite)
```powershell
cd frontend
npm run dev -- --port 5173
```
- Portfolio: `http://localhost:5173/`

## Updating Portfolio Content
Edit [backend/seed.py](backend/seed.py), remove `backend/portfolio.db`, and restart the backend server to re-seed cleanly.
