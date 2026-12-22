from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from config import RESUME_UPLOADS_DIR
from database import get_db
from models import Achievement, ContactMessage, Education, Profile, Project, Skill, Tool
from schemas import (
    AchievementOut,
    ContactSubmitIn,
    EducationOut,
    PortfolioBundle,
    ProfileOut,
    ProjectOut,
    SkillOut,
    ToolOut,
)
from serializers import (
    serialize_achievement,
    serialize_education,
    serialize_profile,
    serialize_project,
    serialize_skill,
    serialize_tool,
)

router = APIRouter(prefix="/api/public", tags=["Portfolio API"])


@router.get("/portfolio", response_model=PortfolioBundle)
def get_portfolio_bundle(db: Session = Depends(get_db)):
    profile = db.query(Profile).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Portfolio profile has not been initialized yet.",
        )

    education = db.query(Education).order_by(Education.sort_order.asc(), Education.id.asc()).all()
    skills = db.query(Skill).order_by(Skill.sort_order.asc(), Skill.id.asc()).all()
    tools = db.query(Tool).order_by(Tool.sort_order.asc(), Tool.id.asc()).all()
    projects = db.query(Project).order_by(Project.sort_order.asc(), Project.id.asc()).all()
    achievements = db.query(Achievement).order_by(Achievement.sort_order.asc(), Achievement.id.asc()).all()

    return {
        "profile": serialize_profile(profile),
        "education": [serialize_education(e) for e in education],
        "skills": [serialize_skill(s) for s in skills],
        "tools": [serialize_tool(t) for t in tools],
        "projects": [serialize_project(p) for p in projects],
        "achievements": [serialize_achievement(a) for a in achievements],
    }


@router.get("/profile", response_model=ProfileOut)
def get_public_profile(db: Session = Depends(get_db)):
    profile = db.query(Profile).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found.")
    return serialize_profile(profile)


@router.get("/education", response_model=list[EducationOut])
def get_public_education(db: Session = Depends(get_db)):
    rows = db.query(Education).order_by(Education.sort_order.asc(), Education.id.asc()).all()
    return [serialize_education(e) for e in rows]


@router.get("/skills", response_model=list[SkillOut])
def get_public_skills(db: Session = Depends(get_db)):
    rows = db.query(Skill).order_by(Skill.sort_order.asc(), Skill.id.asc()).all()
    return [serialize_skill(s) for s in rows]


@router.get("/tools", response_model=list[ToolOut])
def get_public_tools(db: Session = Depends(get_db)):
    rows = db.query(Tool).order_by(Tool.sort_order.asc(), Tool.id.asc()).all()
    return [serialize_tool(t) for t in rows]


@router.get("/projects", response_model=list[ProjectOut])
def get_public_projects(db: Session = Depends(get_db)):
    rows = db.query(Project).order_by(Project.sort_order.asc(), Project.id.asc()).all()
    return [serialize_project(p) for p in rows]


@router.get("/achievements", response_model=list[AchievementOut])
def get_public_achievements(db: Session = Depends(get_db)):
    rows = db.query(Achievement).order_by(Achievement.sort_order.asc(), Achievement.id.asc()).all()
    return [serialize_achievement(a) for a in rows]


@router.get("/resume")
def download_resume(db: Session = Depends(get_db)):
    profile = db.query(Profile).first()
    if not profile or not profile.resume_filename:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume has not been uploaded yet.",
        )
    target = (RESUME_UPLOADS_DIR / profile.resume_filename).resolve()
    try:
        target.relative_to(RESUME_UPLOADS_DIR.resolve())
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid resume reference.")
    if not target.exists():
        raise HTTPException(status_code=404, detail="Resume file not found on server.")

    download_name = profile.resume_original_name or "Heli_Parmar_Resume.pdf"
    return FileResponse(
        path=target,
        media_type="application/pdf",
        filename=download_name,
        headers={"Content-Disposition": f'inline; filename="{download_name}"'},
    )


@router.post("/contact", status_code=status.HTTP_201_CREATED)
def submit_contact_message(payload: ContactSubmitIn, db: Session = Depends(get_db)):
    msg = ContactMessage(
        name=payload.name,
        email=str(payload.email).strip().lower(),
        message=payload.message,
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return {
        "id": msg.id,
        "message": "Thank you for reaching out! Your message has been received.",
    }
