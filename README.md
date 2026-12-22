# Heli Parmar — Personal Portfolio Website

A clean, calm, and mobile-friendly personal portfolio built with **React** (frontend), **Python + FastAPI** (backend), and **SQLite** (database).

It showcases Heli Parmar's **About, Education, Skills, Tools, Projects, Achievements, and Contact** details, with smooth section scrolling and both **Light Mode** and **Dark Mode**.

---

## Tech Stack (What Is Used)

| Part | Technology | Why It Is Used |
| --- | --- | --- |
| **Frontend UI** | **React 18** | Builds reusable page sections (About, Projects, Skills, etc.). |
| **Build Tool & Dev Server** | **Vite 6** | Runs the site locally (`localhost:5173`), reloads fast, and proxies `/api` requests to the backend. |
| **Styling** | **Plain CSS3** (with CSS Variables) | Controls colors, fonts, animations, Light/Dark themes, and responsive phone/tablet/desktop layouts. |
| **Fonts** | **Newsreader**, **Plus Jakarta Sans**, **JetBrains Mono** | Editorial serif headings, readable body text, and clean monospace tags (loaded via Google Fonts). |
| **Icons** | **Custom Inline SVGs** | Crisp icons with zero heavy external icon libraries. |
| **Backend API** | **Python + FastAPI** | Serves portfolio data as clean JSON REST APIs (`127.0.0.1:8000`). |
| **Server** | **Uvicorn** | Runs the FastAPI backend server locally. |
| **Database** | **SQLite + SQLAlchemy** | Stores portfolio data locally in a single file (`backend/portfolio.db`) with no external database setup needed. |
| **Data Validation** | **Pydantic v2** | Checks the structure and types of data sent and returned by the API. |

---

## How the App Works (Simple Flow)

```mermaid
flowchart LR
    A["Visitor opens\nhttp://localhost:5173"] --> B["React Frontend\n(Vite Dev Server)"]
    B -->|"GET /api/public/portfolio"| C["Vite Proxy\n(forwards /api)"]
    C --> D["FastAPI Backend\n(Python · Port 8000)"]
    D -->|"Reads rows"| E[("SQLite Database\nbackend/portfolio.db")]
    E -->|"Returns data"| D
    D -->|"JSON response"| B
    B --> F["Renders all sections\n(About → Contact)"]
```

**Step by step:**
1. When the **backend** starts, it creates `backend/portfolio.db` automatically (if missing) and fills it using `backend/seed.py`.
2. When someone opens the **website**, React calls `GET /api/public/portfolio`.
3. **Vite** forwards any `/api` request to the Python backend at `http://127.0.0.1:8000`.
4. **FastAPI** reads the data from **SQLite** using **SQLAlchemy** and sends back one clean JSON bundle.
5. **React** displays every section smoothly, applies the user's saved **Light / Dark theme**, and adjusts automatically for phones, tablets, laptops, and desktops.

---

## Folder Structure (What Each File Does)

```text
My Portfolio/
├── frontend/                     # Everything the visitor sees
│   ├── index.html                # Page title, fonts, theme setup, safe-area viewport
│   ├── vite.config.js            # Dev server port (5173) & /api proxy to port 8000
│   ├── package.json              # Frontend packages & scripts
│   └── src/
│       ├── main.jsx              # Entry point — loads styles and mounts React
│       ├── App.jsx               # Wraps the app in ThemeProvider
│       ├── context/
│       │   └── ThemeContext.jsx  # Light/Dark mode toggle + localStorage persistence
│       ├── pages/
│       │   └── PortfolioPage.jsx # Fetches data, handles smooth scroll & active navbar link
│       ├── components/
│       │   ├── Navbar.jsx        # Sticky top bar (desktop) & slide-out drawer (mobile)
│       │   ├── ThemeToggle.jsx   # Sun / Moon theme switch button
│       │   ├── ProjectModal.jsx  # Popup dialog showing full project details
│       │   ├── Reveal.jsx        # Gentle fade-in scroll animation
│       │   ├── Icons.jsx         # Lightweight SVG icons
│       │   └── Footer.jsx        # Copyright line + Back to Top button
│       ├── sections/
│       │   ├── AboutSection.jsx        # Opening page: name, intro, facts, AI focus, strengths, languages
│       │   ├── EducationSection.jsx    # Academic timeline (B.E. CSE & H.S.C.)
│       │   ├── SkillsSection.jsx       # Categorized technical skills
│       │   ├── ToolsSection.jsx        # Editors, version control, platforms & AI tools
│       │   ├── ProjectsSection.jsx     # Filterable project cards (Expense Tracker, Spotify Clone, Equity-Ease)
│       │   ├── AchievementsSection.jsx # Certifications & hackathon participation
│       │   └── ContactSection.jsx      # Direct clickable Email, Phone, LinkedIn & GitHub cards
│       ├── services/
│       │   └── api.js            # Helper that talks to the FastAPI backend
│       └── styles/
│           ├── tokens.css        # "Velvet & Pearl" colors, fonts, shadows (Light & Dark)
│           ├── global.css        # Reset, buttons, container, animations, reduced motion
│           └── portfolio.css     # Layout & responsive breakpoints (phone → ultra-wide)
│
├── backend/                      # Python API & database
│   ├── main.py                   # Starts FastAPI, CORS, security headers & auto-seeds DB
│   ├── config.py                 # Reads settings from .env (with safe local defaults)
│   ├── database.py               # Connects SQLAlchemy to SQLite
│   ├── models.py                 # Database tables (Profile, Education, Skill, Tool, Project, Achievement, ContactMessage)
│   ├── schemas.py                # Pydantic models for clean API responses
│   ├── serializers.py            # Converts JSON text columns into Python lists
│   ├── routers/
│   │   └── public_router.py      # All API endpoints
│   ├── seed.py                   # Initial portfolio data (edit this to update site content)
│   └── requirements.txt          # Python packages list
│
├── .env.example                  # Sample environment variables (copy to .env if needed)
├── .gitignore                    # Keeps venv, node_modules, dist, .env & .db out of Git
└── README.md                     # This guide
```

---

## Key Features

- **Starts directly with About** — Clean editorial opening page featuring Heli Parmar's name, summary, academic snapshot, AI & Continuous Learning highlights, Core Strengths, and Languages.
- **Sticky Top Navigation (Desktop) & Drawer (Mobile)** — Direct smooth-scroll links (`About · Education · Skills · Tools · Projects · Achievements · Contact`) with automatic active-section highlighting and zero dropdown menus.
- **Interactive Projects** — Filter projects by type and click any card to open a detailed modal view (closes via button, `Esc`, or clicking outside).
- **Light & Dark Themes ("Velvet & Pearl")** — Both themes are polished, easy on the eyes, follow your OS preference by default, and remember your choice in `localStorage`.
- **Responsive on All Devices** — Tuned for small phones (`320px+`), standard phones (`390px`), tablets (`768px`), laptops (`1024px–1366px`), desktops (`1440px+`), landscape phones, and notched screens (`viewport-fit=cover`).
- **Accessibility & Performance** — Keyboard-friendly navigation, skip link, semantic HTML, smooth reduced-motion support, and no heavy UI or icon frameworks.

---

## How to Run Locally

You need **Python 3.11+** and **Node.js 18+** installed.

### Step 1 — Start the Backend (Terminal 1)

```powershell
cd backend
py -3.13 -m venv .venv
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\uvicorn.exe main:app --host 127.0.0.1 --port 8000 --reload
```

- Health check: `http://127.0.0.1:8000/api/health`
- Interactive API docs (Swagger): `http://127.0.0.1:8000/api/docs`

*(If `.venv` already exists, just run the last command!)*

### Step 2 — Start the Frontend (Terminal 2)

```powershell
cd frontend
npm install
npm run dev -- --port 5173
```

- Open the portfolio at: **`http://localhost:5173/`**

### Step 3 — Build for Production (Optional)

```powershell
cd frontend
npm run build
```

This creates the optimized website inside `frontend/dist/`.

---

## How to Update Your Portfolio Content

All text, education, skills, tools, projects, achievements, and contact links live in **`backend/seed.py`**.

1. Edit `backend/seed.py`.
2. Delete the generated database file `backend/portfolio.db`.
3. Restart the backend — it will automatically recreate and refill the database with your new content.

*(Note: `seed.py` only inserts data when the database is empty, so restarting without deleting `portfolio.db` keeps existing rows.)*

---

## API Endpoints

| Method | Endpoint | What It Does |
| --- | --- | --- |
| `GET` | `/api/health` | Checks if the backend server is running. |
| `GET` | `/api/public/portfolio` | Returns everything in one request (used by the website). |
| `GET` | `/api/public/profile` | Returns profile, About text, and contact details. |
| `GET` | `/api/public/education` | Returns education records. |
| `GET` | `/api/public/skills` | Returns categorized skills. |
| `GET` | `/api/public/tools` | Returns tools & technologies. |
| `GET` | `/api/public/projects` | Returns all projects. |
| `GET` | `/api/public/achievements` | Returns certifications & hackathon entries. |
| `GET` | `/api/public/resume` | Downloads/opens the resume PDF if one is placed in `backend/uploads/resume/`. |
| `POST` | `/api/public/contact` | Backend endpoint to save a contact message in SQLite (no form is currently shown in the UI). |

---

## Environment Variables (Optional)

If you want to customize settings, copy `.env.example` to `.env` in the project root:

```env
DATABASE_URL=sqlite:///./portfolio.db
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Never commit `.env` or `backend/portfolio.db` to Git — both are already listed in `.gitignore`.
