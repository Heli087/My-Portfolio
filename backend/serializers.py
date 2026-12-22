from __future__ import annotations

import json
from models import Achievement, Education, Profile, Project, Skill, Tool


def _loads(raw: str) -> list[str]:
    try:
        data = json.loads(raw or "[]")
        return data if isinstance(data, list) else []
    except json.JSONDecodeError:
        return []


def dump_list(items: list[str]) -> str:
    return json.dumps([str(x).strip() for x in items if str(x).strip()], ensure_ascii=False)


def serialize_profile(p: Profile) -> dict:
    has_resume = bool(p.resume_filename)
    return {
        "id": p.id,
        "full_name": p.full_name,
        "hero_headline": p.hero_headline,
        "status_badge": p.status_badge,
        "location": p.location,
        "about_summary": p.about_summary,
        "about_highlights": _loads(p.about_highlights_json),
        "strengths": _loads(p.strengths_json),
        "languages": _loads(p.languages_json),
        "email": p.email,
        "phone": p.phone,
        "phone_display": p.phone_display,
        "linkedin_url": p.linkedin_url,
        "github_url": p.github_url,
        "has_resume": has_resume,
        "resume_original_name": p.resume_original_name or "Heli_Parmar_Resume.pdf",
        "resume_url": "/api/public/resume" if has_resume else "",
        "updated_at": p.updated_at,
    }


def serialize_education(e: Education) -> dict:
    return {
        "id": e.id,
        "degree": e.degree,
        "institution": e.institution,
        "university": e.university,
        "duration": e.duration,
        "score_label": e.score_label,
        "score_value": e.score_value,
        "highlights": _loads(e.highlights_json),
        "sort_order": e.sort_order,
    }


def serialize_skill(s: Skill) -> dict:
    return {
        "id": s.id,
        "name": s.name,
        "category": s.category,
        "context_note": s.context_note,
        "sort_order": s.sort_order,
    }


def serialize_tool(t: Tool) -> dict:
    return {
        "id": t.id,
        "name": t.name,
        "category": t.category,
        "description": t.description,
        "icon_key": t.icon_key,
        "sort_order": t.sort_order,
    }


def serialize_project(pr: Project) -> dict:
    return {
        "id": pr.id,
        "title": pr.title,
        "subtitle": pr.subtitle,
        "project_type": pr.project_type,
        "short_description": pr.short_description,
        "full_description": pr.full_description,
        "features": _loads(pr.features_json),
        "technologies": _loads(pr.technologies_json),
        "image_path": pr.image_path,
        "github_url": pr.github_url,
        "live_url": pr.live_url,
        "is_featured": pr.is_featured,
        "sort_order": pr.sort_order,
        "created_at": pr.created_at,
    }


def serialize_achievement(a: Achievement) -> dict:
    return {
        "id": a.id,
        "title": a.title,
        "issuer": a.issuer,
        "category": a.category,
        "date_label": a.date_label,
        "description": a.description,
        "credential_url": a.credential_url,
        "sort_order": a.sort_order,
    }
