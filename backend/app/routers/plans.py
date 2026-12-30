from datetime import datetime, timezone
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..database import get_db
from ..deps import get_current_user
from ..models import User
from ..routers.admin import require_admin
from ..routers.auth import user_out
from ..services import plans

router = APIRouter(tags=["plans"])

PaidPlan = Literal["basic", "gold", "platinum", "diamond"]
Interval = Literal["monthly", "yearly"]


@router.get("/api/plans")
def list_plans():
    """Public: the pricing page reads this."""
    settings = get_settings()
    return {"enabled": settings.plans_enabled, "interviews_per_month": settings.interviews_per_month,
            "basic_skills": plans.BASIC_SKILLS,
            "skills": [{"id": k, "name": v} for k, v in plans.SKILLS.items()],
            "plans": [{"id": k, **{f: p[f] for f in ("name", "monthly", "yearly", "summary", "includes")}}
                      for k, p in plans.PLANS.items()]}


class RequestIn(BaseModel):
    plan: PaidPlan
    interval: Interval
    skills: list[str] = Field(default_factory=list, max_length=6)


@router.post("/api/plans/request")
def request_plan(body: RequestIn, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Payments are not connected yet, so a choice is saved for the team to switch on by hand."""
    if user.account_type == "seeker":
        raise HTTPException(400, "Job Seeker accounts are free and don't need a plan")
    user.plan_request = {"plan": body.plan, "interval": body.interval,
                         "skills": plans.clean_skills(body.plan, body.skills),
                         "at": datetime.now(timezone.utc).isoformat()}
    db.commit()
    return user_out(user)


@router.delete("/api/plans/request")
def cancel_request(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    user.plan_request = None
    db.commit()
    return user_out(user)


# ---------------------------------------------------------------- admin

def _member_out(u: User) -> dict:
    return {"id": u.id, "name": u.name, "email": u.email, "is_admin": u.is_admin,
            "account_type": u.account_type or "learner", "plan": plans.current_plan(u),
            "interval": u.plan_interval, "skills": u.plan_skills or [],
            "expires_at": plans._utc(u.plan_expires).isoformat() if u.plan_expires else None,
            "request": u.plan_request}


@router.get("/api/admin/members")
def members(search: str = "", admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    stmt = select(User)
    if search.strip():
        like = f"%{search.strip()[:80]}%"
        stmt = stmt.where(or_(User.name.ilike(like), User.email.ilike(like)))
    rows = db.scalars(stmt.order_by(User.id.desc())).all()
    rows = sorted(rows, key=lambda u: u.plan_request is None)  # requests first, newest accounts next
    return {"enabled": get_settings().plans_enabled, "paid": plans.paid_counts(db),
            "requests": sum(u.plan_request is not None for u in rows), "members": [_member_out(u) for u in rows[:100]]}


class PlanIn(BaseModel):
    plan: Literal["free", "basic", "gold", "platinum", "diamond"]
    interval: Interval = "monthly"
    skills: list[str] = Field(default_factory=list, max_length=6)


@router.put("/api/admin/members/{user_id}/plan")
def set_plan(user_id: int, body: PlanIn, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    member = db.get(User, user_id)
    if not member:
        raise HTTPException(404, "User not found")
    plans.activate(member, body.plan, body.interval, body.skills)
    db.commit()
    return _member_out(member)
