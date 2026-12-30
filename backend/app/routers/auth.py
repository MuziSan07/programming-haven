import hashlib
import hmac
import secrets
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..content import queries as q
from ..database import get_db
from ..deps import get_current_user
from ..models import User
from ..security import create_token, hash_password, verify_password
from ..services.email import EmailError, email_enabled, send_reset_code, send_verification_code
from ..services.scoring import level_for, touch_activity
from ..services import plans

router = APIRouter(prefix="/api/auth", tags=["auth"])


class RegisterIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    target_role: str = "Full Stack Developer"
    gender: str = Field(default="unspecified", pattern="^(male|female|other|unspecified)$")
    account_type: str = Field(default="learner", pattern="^(learner|seeker)$")


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class VerifyIn(BaseModel):
    email: EmailStr
    code: str = Field(min_length=6, max_length=6, pattern="^[0-9]{6}$")


class ResendIn(BaseModel):
    email: EmailStr


MAX_CODE_ATTEMPTS = 5
RESEND_COOLDOWN_SECONDS = 60


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _aware(dt: datetime | None) -> datetime | None:
    # SQLite hands back naive datetimes even for timezone-aware columns
    return dt.replace(tzinfo=timezone.utc) if dt is not None and dt.tzinfo is None else dt


def _code_hash(user: User, code: str, purpose: str = "verify") -> str:
    key = get_settings().jwt_secret.encode()
    scope = "" if purpose == "verify" else f"{purpose}:"
    return hmac.new(key, f"{scope}{user.id}:{user.email}:{code}".encode(), hashlib.sha256).hexdigest()


def _send_code(user: User, db: Session) -> None:
    """Create a fresh code, store only its hash, and email it."""
    minutes = get_settings().verify_code_minutes
    code = f"{secrets.randbelow(1_000_000):06d}"
    user.verify_code_hash = _code_hash(user, code)
    user.verify_expires = _now() + timedelta(minutes=minutes)
    user.verify_sent_at = _now()
    user.verify_attempts = 0
    db.commit()
    try:
        send_verification_code(user.email, user.name, code, minutes)
    except EmailError as exc:
        raise HTTPException(503, str(exc)) from exc


def _cooldown_left(user: User) -> int:
    sent = _aware(user.verify_sent_at)
    if not sent:
        return 0
    return max(0, RESEND_COOLDOWN_SECONDS - int((_now() - sent).total_seconds()))


def _pending(user: User) -> dict:
    return {"verification_required": True, "email": user.email, "resend_in": _cooldown_left(user)}


class ForgotIn(BaseModel):
    email: EmailStr


class ResetIn(BaseModel):
    email: EmailStr
    code: str = Field(min_length=6, max_length=6, pattern="^[0-9]{6}$")
    password: str = Field(min_length=8, max_length=128)


class ProfileIn(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=120)
    target_role: str | None = None
    gender: str | None = Field(default=None, pattern="^(male|female|other|unspecified)$")
    persona_id: str | None = None


def user_out(user: User) -> dict:
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "target_role": user.target_role,
        "gender": user.gender,
        "persona_id": user.persona_id,
        "is_admin": user.is_admin,
        "account_type": user.account_type or "learner",
        "xp": user.xp,
        "streak": user.streak,
        "plan": plans.plan_out(user),
        **level_for(user.xp),
    }


@router.post("/register")
def register(body: RegisterIn, db: Session = Depends(get_db)):
    email = body.email.lower()
    existing = db.scalar(select(User).where(User.email == email))
    if existing and existing.email_verified is not False:
        raise HTTPException(409, "An account with this email already exists")
    if existing:
        # Signed up before but never verified: take the new details and send a fresh code.
        # Only the owner of the inbox can finish, so nobody can take over someone else's address.
        user = existing
        user.name = body.name.strip()
        user.password_hash = hash_password(body.password)
        user.target_role, user.gender, user.account_type = body.target_role, body.gender, body.account_type
        user.persona_id = q.default_persona_id(db, body.gender)
    else:
        user = User(email=email, name=body.name.strip(), password_hash=hash_password(body.password),
                    target_role=body.target_role, gender=body.gender,
                    persona_id=q.default_persona_id(db, body.gender), account_type=body.account_type,
                    is_admin=email in get_settings().admin_email_set,
                    email_verified=not email_enabled())
        touch_activity(user)
        db.add(user)
    db.commit()
    if user.email_verified is False:
        if existing and _cooldown_left(user):
            return _pending(user)
        _send_code(user, db)
        return _pending(user)
    return {"token": create_token(user.id, user.token_version or 0), "user": user_out(user)}


@router.post("/verify-email")
def verify_email(body: VerifyIn, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == body.email.lower()))
    if not user:
        raise HTTPException(400, "That code is not right. Check the email and try again.")
    if user.email_verified is not False:
        raise HTTPException(409, "This email is already verified. Please sign in.")
    if not user.verify_code_hash or (user.verify_attempts or 0) >= MAX_CODE_ATTEMPTS:
        raise HTTPException(429, "Too many tries. Ask for a new code.")
    if _aware(user.verify_expires) < _now():
        raise HTTPException(400, "This code has expired. Ask for a new code.")
    if not hmac.compare_digest(user.verify_code_hash, _code_hash(user, body.code)):
        user.verify_attempts = (user.verify_attempts or 0) + 1
        db.commit()
        left = MAX_CODE_ATTEMPTS - user.verify_attempts
        raise HTTPException(400, f"That code is not right. {left} {'try' if left == 1 else 'tries'} left."
                            if left else "Too many tries. Ask for a new code.")
    user.email_verified = True
    user.verify_code_hash = None
    user.verify_expires = None
    user.verify_attempts = 0
    touch_activity(user)
    db.commit()
    return {"token": create_token(user.id, user.token_version or 0), "user": user_out(user)}


@router.post("/resend-code")
def resend_code(body: ResendIn, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == body.email.lower()))
    # Same answer whether or not the account exists, so this can't be used to probe emails
    if not user or user.email_verified is not False:
        return {"sent": True, "resend_in": RESEND_COOLDOWN_SECONDS}
    wait = _cooldown_left(user)
    if wait:
        raise HTTPException(429, f"Please wait {wait} seconds before asking for another code.")
    _send_code(user, db)
    return {"sent": True, "resend_in": RESEND_COOLDOWN_SECONDS}


@router.post("/login")
def login(body: LoginIn, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == body.email.lower()))
    if not user or not verify_password(body.password, user.password_hash):
        raise HTTPException(401, "Incorrect email or password")
    if user.email_verified is False:
        if not _cooldown_left(user):
            _send_code(user, db)
        return _pending(user)
    touch_activity(user)
    db.commit()
    return {"token": create_token(user.id, user.token_version or 0), "user": user_out(user)}


@router.get("/me")
def me(user: User = Depends(get_current_user)):
    return user_out(user)


@router.patch("/me")
def update_me(body: ProfileIn, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if body.name is not None:
        user.name = body.name.strip()
    if body.target_role is not None:
        user.target_role = body.target_role
    if body.gender is not None:
        user.gender = body.gender
    if body.persona_id is not None:
        if not any(p["id"] == body.persona_id for p in q.personas(db)):
            raise HTTPException(400, "Unknown interviewer")
        user.persona_id = body.persona_id
    db.commit()
    return user_out(user)


@router.post("/forgot-password")
def forgot_password(body: ForgotIn, db: Session = Depends(get_db)):
    if not email_enabled():
        raise HTTPException(503, "Password reset by email is not switched on yet. Please contact support.")
    user = db.scalar(select(User).where(User.email == body.email.lower()))
    # Same answer whether or not the account exists, so this can't be used to probe emails
    answer = {"sent": True, "resend_in": RESEND_COOLDOWN_SECONDS}
    if not user:
        return answer
    sent = _aware(user.reset_sent_at)
    if sent and (_now() - sent).total_seconds() < RESEND_COOLDOWN_SECONDS:
        wait = RESEND_COOLDOWN_SECONDS - int((_now() - sent).total_seconds())
        raise HTTPException(429, f"Please wait {wait} seconds before asking for another code.")
    minutes = get_settings().verify_code_minutes
    code = f"{secrets.randbelow(1_000_000):06d}"
    user.reset_code_hash = _code_hash(user, code, "reset")
    user.reset_expires = _now() + timedelta(minutes=minutes)
    user.reset_sent_at = _now()
    user.reset_attempts = 0
    db.commit()
    try:
        send_reset_code(user.email, user.name, code, minutes)
    except EmailError as exc:
        raise HTTPException(503, str(exc)) from exc
    return answer


@router.post("/reset-password")
def reset_password(body: ResetIn, db: Session = Depends(get_db)):
    wrong = "That code is not right. Check the email and try again."
    user = db.scalar(select(User).where(User.email == body.email.lower()))
    if not user or not user.reset_code_hash:
        raise HTTPException(400, wrong)
    if (user.reset_attempts or 0) >= MAX_CODE_ATTEMPTS:
        raise HTTPException(429, "Too many tries. Ask for a new code.")
    if _aware(user.reset_expires) < _now():
        raise HTTPException(400, "This code has expired. Ask for a new code.")
    if not hmac.compare_digest(user.reset_code_hash, _code_hash(user, body.code, "reset")):
        user.reset_attempts = (user.reset_attempts or 0) + 1
        db.commit()
        left = MAX_CODE_ATTEMPTS - user.reset_attempts
        raise HTTPException(400, f"That code is not right. {left} {'try' if left == 1 else 'tries'} left."
                            if left else "Too many tries. Ask for a new code.")
    user.password_hash = hash_password(body.password)
    user.reset_code_hash = None
    user.reset_expires = None
    user.reset_attempts = 0
    # The code proves they own the inbox, so this also verifies the email
    user.email_verified = True
    user.verify_code_hash = None
    # Sign out every other device that used the old password
    user.token_version = (user.token_version or 0) + 1
    touch_activity(user)
    db.commit()
    return {"token": create_token(user.id, user.token_version), "user": user_out(user)}
