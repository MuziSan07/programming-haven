"""Subscription plans: what each one costs, what it opens, and the checks the API uses.

While PLANS_ENABLED is off (the beta) everyone keeps full access and nothing here locks anything.
"""

import calendar
from datetime import datetime, timedelta, timezone

from fastapi import Depends, HTTPException, Request
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..content import queries as q
from ..database import get_db
from ..deps import get_current_user
from ..models import Book, InterviewSession, JobApplication, TestAttempt, User

# Track ids double as skill ids
SKILLS = {"python": "Python", "java": "Java", "cpp": "C++", "javascript": "JavaScript",
          "typescript": "TypeScript", "go": "Go"}
FREE_TRACKS = ("python", "java", "cpp")
FREE_LESSONS = 3
BASIC_SKILLS = 3

# coach: career coach and skill tree. practice: everything else (problems, tests, interviews, projects and so on).
PLANS = {
    "free": {"name": "Free", "monthly": 0, "yearly": 0, "features": (),
             "summary": "Try the first lessons and apply for jobs.",
             "includes": ["First 3 lessons of Python, Java and C++", "Job profile, resume and job applications",
                          "Community and study groups"]},
    "basic": {"name": "Basic", "monthly": 5, "yearly": 30, "features": ("library",),
              "summary": "Learn three languages of your choice.",
              "includes": ["Every lesson in 3 skills you choose", "Library books for your skills",
                           "Everything in Free"]},
    "gold": {"name": "Gold", "monthly": 7, "yearly": 45, "features": ("library", "all_skills"),
             "summary": "Learn all six languages.",
             "includes": ["Every lesson in all 6 skills", "The full library", "Everything in Basic"]},
    "platinum": {"name": "Platinum", "monthly": 10, "yearly": 75, "features": ("library", "all_skills", "coach"),
                 "summary": "Add a personal plan and a map of your skills.",
                 "includes": ["Career coach with a daily plan", "Skill tree", "Everything in Gold"]},
    "diamond": {"name": "Diamond", "monthly": 15, "yearly": 100,
                "features": ("library", "all_skills", "coach", "practice"),
                "summary": "Open everything, interviews included.",
                "includes": ["Voice interviews and mock vetting", "Coding problems, timed tests and projects",
                             "Profile review, mind training, contests and duels", "Everything in Platinum"]},
}
FEATURE_PLAN = {"library": "basic", "all_skills": "gold", "coach": "platinum", "practice": "diamond"}


def _utc(value: datetime) -> datetime:
    return value if value.tzinfo else value.replace(tzinfo=timezone.utc)  # SQLite drops the timezone


def current_plan(user: User) -> str:
    """The plan the account is really on: a paid plan falls back to free once it runs out."""
    plan = user.plan if user.plan in PLANS else "free"
    if plan != "free" and user.plan_expires and _utc(user.plan_expires) <= datetime.now(timezone.utc):
        return "free"
    return plan


def unrestricted(user: User) -> bool:
    return not get_settings().plans_enabled or user.is_admin


def has_feature(user: User, feature: str) -> bool:
    return unrestricted(user) or feature in PLANS[current_plan(user)]["features"]


def skills_of(user: User) -> list[str]:
    """Skills whose lessons are fully open."""
    if has_feature(user, "all_skills"):
        return list(SKILLS)
    return [s for s in (user.plan_skills or []) if s in SKILLS][:BASIC_SKILLS] if current_plan(user) == "basic" else []


def plan_out(user: User) -> dict:
    plan = current_plan(user)
    paid = plan != "free"
    return {"enforced": not unrestricted(user), "id": plan, "name": PLANS[plan]["name"],
            "interval": user.plan_interval if paid else None,
            "expires_at": _utc(user.plan_expires).isoformat() if paid and user.plan_expires else None,
            "skills": skills_of(user),
            "features": [f for f in FEATURE_PLAN if has_feature(user, f)], "request": user.plan_request}


def _locked(plan: str, what: str) -> HTTPException:
    # 402 tells the frontend to show the plans instead of a plain error
    return HTTPException(402, f"{what} is part of the {PLANS[plan]['name']} plan.")


# ---------------------------------------------------------------- lessons and library

def track_locked(user: User, track_id: str) -> bool:
    """New tracks outside the six skills count as part of all_skills."""
    return track_id not in skills_of(user) and not has_feature(user, "all_skills")


def free_lesson_ids(lessons: list[dict], track_id: str) -> set[str]:
    return {l["id"] for l in lessons[:FREE_LESSONS]} if track_id in FREE_TRACKS else set()


def check_lesson(db: Session, user: User, lesson: dict) -> None:
    track_id = lesson["track_id"]
    if not track_locked(user, track_id):
        return
    if lesson["id"] in free_lesson_ids(q.track_lessons(db, track_id), track_id):
        return
    if current_plan(user) == "basic":
        raise HTTPException(402, f"{SKILLS.get(track_id, 'This path')} is not one of your 3 skills. Gold opens all 6.")
    raise _locked("basic", "This lesson")


def book_locked(user: User, book: Book) -> bool:
    """A book named or tagged after a skill needs that skill. Any other book opens with every paid plan."""
    if not has_feature(user, "library"):
        return True
    names = {str(t).strip().lower() for t in [book.category, *(book.tags or [])]}
    needed = {s for s, name in SKILLS.items() if s in names or name.lower() in names}
    return bool(needed) and not needed & set(skills_of(user))


def check_book(user: User, book: Book) -> None:
    if book_locked(user, book):
        if has_feature(user, "library"):
            raise HTTPException(402, "This book is for a skill outside your plan. Gold opens the full library.")
        raise _locked("basic", "The library")


# ---------------------------------------------------------------- route guards

def _applicant_stage(db: Session, user: User, kind: str, ref: str) -> bool:
    """True when a job application has this test or project open right now. Applying for jobs is always free."""
    for app in db.scalars(select(JobApplication).where(JobApplication.user_id == user.id,
                                                       JobApplication.status == "vetting")):
        for d, st in zip(app.job.stages, app.stages):
            if d["type"] == kind and st["status"] == "active" and ref == (d["test"] if kind == "test" else st.get("ref")):
                return True
    return False


def guard(feature: str, what: str, applicant: tuple[str, str] | None = None):
    """Route dependency. `applicant` is (stage type, path parameter) for steps job applicants also use."""
    def check(request: Request, user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> None:
        if has_feature(user, feature):
            return
        if applicant and _applicant_stage(db, user, applicant[0], request.path_params[applicant[1]]):
            return
        raise _locked(FEATURE_PLAN[feature], what)
    return check


def check_code_run(db: Session, user: User, slug: str) -> None:
    """Members can run any problem. Anyone else only the problems of a timed test they are sitting right now."""
    if has_feature(user, "practice"):
        return
    now = datetime.now(timezone.utc)
    for a in db.scalars(select(TestAttempt).where(TestAttempt.user_id == user.id, TestAttempt.finished_at.is_(None))):
        test = q.test(db, a.test_id) or {}
        if slug in test.get("coding", []) and now <= _utc(a.started_at) + timedelta(minutes=test["duration_minutes"] + 1):
            return
    raise _locked("diamond", "Coding problems")


def interviews_left(db: Session, user: User) -> int | None:
    """Interviews left this calendar month (UTC), or None when there is no limit. Job interviews don't count."""
    if unrestricted(user):
        return None
    month = datetime.now(timezone.utc).replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    used = set(db.scalars(select(InterviewSession.id).where(InterviewSession.user_id == user.id,
                                                            InterviewSession.created_at >= month)))
    for app in db.scalars(select(JobApplication).where(JobApplication.user_id == user.id)):
        used -= {st.get("ref") for d, st in zip(app.job.stages, app.stages) if d["type"] == "interview"}
    return max(0, get_settings().interviews_per_month - len(used))


def check_interview_quota(db: Session, user: User) -> None:
    if interviews_left(db, user) == 0:
        raise HTTPException(429, f"You have used all {get_settings().interviews_per_month} interviews for this month. "
                                 "They reset on the first day of next month.")


def interview_guard(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> None:
    if not has_feature(user, "practice"):
        raise _locked("diamond", "Voice interviews")
    check_interview_quota(db, user)


# ---------------------------------------------------------------- changing plans

def clean_skills(plan: str, skills: list[str]) -> list[str]:
    if plan != "basic":
        return []
    chosen = list(dict.fromkeys(skills))
    if len(chosen) != BASIC_SKILLS or any(s not in SKILLS for s in chosen):
        raise HTTPException(400, f"Choose exactly {BASIC_SKILLS} skills for the Basic plan")
    return chosen


def _add_months(start: datetime, months: int) -> datetime:
    index = start.month - 1 + months
    year, month = start.year + index // 12, index % 12 + 1
    return start.replace(year=year, month=month, day=min(start.day, calendar.monthrange(year, month)[1]))


def activate(user: User, plan: str, interval: str | None, skills: list[str]) -> None:
    """Put an account on a plan for one period. Renewing the same plan adds to the time that is left.

    The admin panel calls this today; a payment provider's webhook can call it later.
    """
    if plan == "free":
        user.plan, user.plan_interval, user.plan_expires, user.plan_skills = "free", None, None, []
    else:
        chosen = clean_skills(plan, skills)
        now = datetime.now(timezone.utc)
        renewing = current_plan(user) == plan and user.plan_expires
        start = _utc(user.plan_expires) if renewing else now
        user.plan, user.plan_interval, user.plan_skills = plan, interval, chosen
        user.plan_expires = _add_months(start, 12 if interval == "yearly" else 1)
    user.plan_request = None


def paid_counts(db: Session) -> dict[str, int]:
    rows = db.execute(select(User.plan, func.count()).where(User.plan != "free",
                                                            User.plan_expires > datetime.now(timezone.utc))
                      .group_by(User.plan)).all()
    return dict(rows)
