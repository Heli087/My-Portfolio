from __future__ import annotations

import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent

load_dotenv(PROJECT_ROOT / ".env")
load_dotenv(BASE_DIR / ".env", override=False)

# Database
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{(BASE_DIR / 'portfolio.db').as_posix()}")

# CORS
_raw_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173,https://heli-portfolio-blush.vercel.app",
)
ALLOWED_ORIGINS = [origin.strip() for origin in _raw_origins.split(",") if origin.strip()]

# Resume / Assets directory
UPLOADS_DIR = BASE_DIR / "uploads"
RESUME_UPLOADS_DIR = UPLOADS_DIR / "resume"
RESUME_UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
