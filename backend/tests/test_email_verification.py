"""Sign up email verification: codes, limits, resend and login before verifying."""

from datetime import datetime, timedelta, timezone

import pytest

from app.database import SessionLocal
from app.models import User
from app.routers import auth as auth_router


@pytest.fixture
def mailbox(monkeypatch):
    sent: list[dict] = []
    monkeypatch.setattr(auth_router, "email_enabled", lambda: True)
    monkeypatch.setattr(auth_router, "send_verification_code",
                        lambda to, name, code, minutes: sent.append({"to": to, "code": code}))
    return sent


def _signup(client, email, password="password123"):
    return client.post("/api/auth/register", json={"name": "Vera Fied", "email": email, "password": password})


def _rewind_cooldown(email):
    with SessionLocal() as db:
        user = db.query(User).filter_by(email=email).one()
        user.verify_sent_at = datetime.now(timezone.utc) - timedelta(minutes=5)
        db.commit()


def test_signup_needs_code_then_signs_in(client, mailbox):
    r = _signup(client, "verify1@example.com")
    assert r.status_code == 200, r.text
    assert r.json()["verification_required"] is True and "token" not in r.json()
    assert mailbox[-1]["to"] == "verify1@example.com"
    code = mailbox[-1]["code"]
    assert len(code) == 6 and code.isdigit()

    wrong = "000000" if code != "000000" else "111111"
    bad = client.post("/api/auth/verify-email", json={"email": "verify1@example.com", "code": wrong})
    assert bad.status_code == 400 and "4 tries left" in bad.json()["detail"]

    ok = client.post("/api/auth/verify-email", json={"email": "verify1@example.com", "code": code})
    assert ok.status_code == 200, ok.text
    token = ok.json()["token"]
    assert client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"}).status_code == 200

    # Verified now: login works normally and the code can't be reused
    login = client.post("/api/auth/login", json={"email": "verify1@example.com", "password": "password123"})
    assert "token" in login.json()
    again = client.post("/api/auth/verify-email", json={"email": "verify1@example.com", "code": code})
    assert again.status_code == 409


def test_login_before_verifying_resends_code(client, mailbox):
    _signup(client, "verify2@example.com")
    assert len(mailbox) == 1
    # Within the cooldown no new email goes out, but the user is sent to the code screen
    r = client.post("/api/auth/login", json={"email": "verify2@example.com", "password": "password123"})
    assert r.json()["verification_required"] is True and len(mailbox) == 1
    _rewind_cooldown("verify2@example.com")
    client.post("/api/auth/login", json={"email": "verify2@example.com", "password": "password123"})
    assert len(mailbox) == 2
    # Wrong password still fails, and sends nothing
    assert client.post("/api/auth/login", json={"email": "verify2@example.com", "password": "nope12345"}).status_code == 401


def test_resend_cooldown_and_attempt_limit(client, mailbox):
    _signup(client, "verify3@example.com")
    assert client.post("/api/auth/resend-code", json={"email": "verify3@example.com"}).status_code == 429
    _rewind_cooldown("verify3@example.com")
    assert client.post("/api/auth/resend-code", json={"email": "verify3@example.com"}).status_code == 200
    code = mailbox[-1]["code"]
    wrong = "000000" if code != "000000" else "111111"
    for _ in range(5):
        client.post("/api/auth/verify-email", json={"email": "verify3@example.com", "code": wrong})
    locked = client.post("/api/auth/verify-email", json={"email": "verify3@example.com", "code": code})
    assert locked.status_code == 429  # even the right code is refused until a new one is sent
    # Unknown emails get the same answer as real ones
    assert client.post("/api/auth/resend-code", json={"email": "nobody@example.com"}).status_code == 200


def test_expired_code(client, mailbox):
    _signup(client, "verify4@example.com")
    code = mailbox[-1]["code"]
    with SessionLocal() as db:
        user = db.query(User).filter_by(email="verify4@example.com").one()
        user.verify_expires = datetime.now(timezone.utc) - timedelta(seconds=1)
        db.commit()
    r = client.post("/api/auth/verify-email", json={"email": "verify4@example.com", "code": code})
    assert r.status_code == 400 and "expired" in r.json()["detail"]


def test_unverified_signup_can_be_redone_but_verified_cannot(client, mailbox):
    _signup(client, "verify5@example.com", "firstpass1")
    _rewind_cooldown("verify5@example.com")
    _signup(client, "verify5@example.com", "secondpass2")
    code = mailbox[-1]["code"]
    assert client.post("/api/auth/verify-email", json={"email": "verify5@example.com", "code": code}).status_code == 200
    assert client.post("/api/auth/login", json={"email": "verify5@example.com", "password": "secondpass2"}).status_code == 200
    assert _signup(client, "verify5@example.com").status_code == 409


def test_unverified_token_is_refused(client, mailbox):
    from app.security import create_token
    _signup(client, "verify6@example.com")
    with SessionLocal() as db:
        uid = db.query(User).filter_by(email="verify6@example.com").one().id
    r = client.get("/api/auth/me", headers={"Authorization": f"Bearer {create_token(uid)}"})
    assert r.status_code == 403


def test_email_off_means_instant_signup(client):
    r = _signup(client, "noverify@example.com")
    assert "token" in r.json()


# ---------------------------------------------------------------- forgot password

@pytest.fixture
def reset_box(monkeypatch, mailbox):
    sent: list[dict] = []
    monkeypatch.setattr(auth_router, "send_reset_code",
                        lambda to, name, code, minutes: sent.append({"to": to, "code": code}))
    return sent


def _verified_user(client, mailbox, email, password="password123"):
    _signup(client, email, password)
    r = client.post("/api/auth/verify-email", json={"email": email, "code": mailbox[-1]["code"]})
    return r.json()["token"]


def test_reset_password_flow_signs_out_old_sessions(client, mailbox, reset_box):
    old_token = _verified_user(client, mailbox, "reset1@example.com")
    assert client.post("/api/auth/forgot-password", json={"email": "reset1@example.com"}).status_code == 200
    code = reset_box[-1]["code"]
    wrong = "000000" if code != "000000" else "111111"
    bad = client.post("/api/auth/reset-password", json={"email": "reset1@example.com", "code": wrong, "password": "brandnew99"})
    assert bad.status_code == 400 and "4 tries left" in bad.json()["detail"]

    ok = client.post("/api/auth/reset-password", json={"email": "reset1@example.com", "code": code, "password": "brandnew99"})
    assert ok.status_code == 200, ok.text
    new_token = ok.json()["token"]
    assert client.get("/api/auth/me", headers={"Authorization": f"Bearer {new_token}"}).status_code == 200
    assert client.get("/api/auth/me", headers={"Authorization": f"Bearer {old_token}"}).status_code == 401

    assert client.post("/api/auth/login", json={"email": "reset1@example.com", "password": "password123"}).status_code == 401
    assert "token" in client.post("/api/auth/login", json={"email": "reset1@example.com", "password": "brandnew99"}).json()
    # The code is single use
    again = client.post("/api/auth/reset-password", json={"email": "reset1@example.com", "code": code, "password": "another99"})
    assert again.status_code == 400


def test_forgot_password_unknown_email_and_cooldown(client, mailbox, reset_box):
    assert client.post("/api/auth/forgot-password", json={"email": "ghost@example.com"}).status_code == 200
    assert reset_box == []
    _verified_user(client, mailbox, "reset2@example.com")
    assert client.post("/api/auth/forgot-password", json={"email": "reset2@example.com"}).status_code == 200
    assert client.post("/api/auth/forgot-password", json={"email": "reset2@example.com"}).status_code == 429


def test_reset_also_verifies_an_unverified_account(client, mailbox, reset_box):
    _signup(client, "reset3@example.com")
    client.post("/api/auth/forgot-password", json={"email": "reset3@example.com"})
    r = client.post("/api/auth/reset-password",
                    json={"email": "reset3@example.com", "code": reset_box[-1]["code"], "password": "fresh1234"})
    assert r.status_code == 200
    assert client.get("/api/auth/me", headers={"Authorization": f"Bearer {r.json()['token']}"}).status_code == 200


def test_verify_code_cannot_reset_password(client, mailbox, reset_box):
    _signup(client, "reset4@example.com")
    verify_code = mailbox[-1]["code"]
    client.post("/api/auth/forgot-password", json={"email": "reset4@example.com"})
    if verify_code != reset_box[-1]["code"]:
        r = client.post("/api/auth/reset-password",
                        json={"email": "reset4@example.com", "code": verify_code, "password": "hijack123"})
        assert r.status_code == 400


def test_forgot_password_when_email_is_off(client):
    r = client.post("/api/auth/forgot-password", json={"email": "test@example.com"})
    assert r.status_code == 503
