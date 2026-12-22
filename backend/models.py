from __future__ import annotations

from datetime import datetime, timezone
from sqlalchemy import Boolean, DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from database import Base


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class Profile(Base):
    __tablename__ = "profile"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    hero_headline: Mapped[str] = mapped_column(String(180), nullable=False, default="Welcome to Heli's Portfolio")
    status_badge: Mapped[str] = mapped_column(String(120), nullable=False, default="Final-Year B.E. CSE Student")
    location: Mapped[str] = mapped_column(String(160), nullable=False, default="")
    about_summary: Mapped[str] = mapped_column(Text, nullable=False)
    about_highlights_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    strengths_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    languages_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    email: Mapped[str] = mapped_column(String(160), nullable=False)
    phone: Mapped[str] = mapped_column(String(40), nullable=False)
    phone_display: Mapped[str] = mapped_column(String(40), nullable=False)
    linkedin_url: Mapped[str] = mapped_column(String(300), nullable=False)
    github_url: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    resume_filename: Mapped[str] = mapped_column(String(255), nullable=False, default="")
    resume_original_name: Mapped[str] = mapped_column(String(255), nullable=False, default="")
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, onupdate=utc_now, nullable=False)


class Education(Base):
    __tablename__ = "education"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    degree: Mapped[str] = mapped_column(String(180), nullable=False)
    institution: Mapped[str] = mapped_column(String(220), nullable=False)
    university: Mapped[str] = mapped_column(String(220), nullable=False, default="")
    duration: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    score_label: Mapped[str] = mapped_column(String(60), nullable=False, default="")
    score_value: Mapped[str] = mapped_column(String(60), nullable=False, default="")
    highlights_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)


class Skill(Base):
    __tablename__ = "skills"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    category: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    context_note: Mapped[str] = mapped_column(String(260), nullable=False, default="")
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)


class Tool(Base):
    __tablename__ = "tools"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    category: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    description: Mapped[str] = mapped_column(String(240), nullable=False, default="")
    icon_key: Mapped[str] = mapped_column(String(60), nullable=False, default="wrench")
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)


class Project(Base):
    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(180), nullable=False)
    subtitle: Mapped[str] = mapped_column(String(180), nullable=False, default="")
    project_type: Mapped[str] = mapped_column(String(80), nullable=False, default="Web Application")
    short_description: Mapped[str] = mapped_column(String(400), nullable=False)
    full_description: Mapped[str] = mapped_column(Text, nullable=False, default="")
    features_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    technologies_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    image_path: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    github_url: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    live_url: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    is_featured: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)


class Achievement(Base):
    __tablename__ = "achievements"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(220), nullable=False)
    issuer: Mapped[str] = mapped_column(String(180), nullable=False)
    category: Mapped[str] = mapped_column(String(80), nullable=False, default="Certification")
    date_label: Mapped[str] = mapped_column(String(80), nullable=False, default="")
    description: Mapped[str] = mapped_column(Text, nullable=False, default="")
    credential_url: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)


class ContactMessage(Base):
    __tablename__ = "contact_messages"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(160), nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    is_read: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)
