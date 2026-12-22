from __future__ import annotations

from datetime import datetime
from pydantic import BaseModel, EmailStr, Field, field_validator


class ProfileOut(BaseModel):
    id: int
    full_name: str
    hero_headline: str
    status_badge: str = ""
    location: str = ""
    about_summary: str
    about_highlights: list[str] = Field(default_factory=list)
    strengths: list[str] = Field(default_factory=list)
    languages: list[str] = Field(default_factory=list)
    email: EmailStr
    phone: str
    phone_display: str
    linkedin_url: str
    github_url: str = ""
    has_resume: bool = False
    resume_original_name: str = ""
    resume_url: str = ""
    updated_at: datetime | None = None


class EducationOut(BaseModel):
    id: int
    degree: str
    institution: str
    university: str = ""
    duration: str = ""
    score_label: str = ""
    score_value: str = ""
    highlights: list[str] = Field(default_factory=list)
    sort_order: int = 0


class SkillOut(BaseModel):
    id: int
    name: str
    category: str
    context_note: str = ""
    sort_order: int = 0


class ToolOut(BaseModel):
    id: int
    name: str
    category: str
    description: str = ""
    icon_key: str = "wrench"
    sort_order: int = 0


class ProjectOut(BaseModel):
    id: int
    title: str
    subtitle: str = ""
    project_type: str = "Web Application"
    short_description: str
    full_description: str = ""
    features: list[str] = Field(default_factory=list)
    technologies: list[str] = Field(default_factory=list)
    image_path: str = ""
    github_url: str = ""
    live_url: str = ""
    is_featured: bool = False
    sort_order: int = 0
    created_at: datetime | None = None


class AchievementOut(BaseModel):
    id: int
    title: str
    issuer: str
    category: str = "Certification"
    date_label: str = ""
    description: str = ""
    credential_url: str = ""
    sort_order: int = 0


class ContactSubmitIn(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    message: str = Field(..., min_length=10, max_length=3000)

    @field_validator("name", "message")
    @classmethod
    def strip_text(cls, v: str) -> str:
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("Field cannot be blank")
        return cleaned


class PortfolioBundle(BaseModel):
    profile: ProfileOut
    education: list[EducationOut]
    skills: list[SkillOut]
    tools: list[ToolOut]
    projects: list[ProjectOut]
    achievements: list[AchievementOut]
