"""Subscription plans: nothing is locked while plans are off, and each plan opens exactly its own areas."""

from datetime import datetime, timedelta, timezone

import pytest
from sqlalchemy import select

from app.config import get_settings
from app.content import queries as q
from app.database import SessionLocal
from app.models import Book, InterviewSession, Job, JobApplication, User
from app.services import plans

PRACTICE = ["/api/questions", "/api/dsa/problems", "/api/rounds", "/api/vetting/platforms", "/api/mind", "/api/duels/me",
            "/api/daily", "/api/flashcards/stats", "/api/career/reviews", "/api/contests"]
COACH = ["/api/coach/plan", "/api/skills/tree"]
ALWAYS = ["/api/dashboard", "/api/groups", "/api/community/posts", "/api/leagues/current", "/api/badges",
          "/api/applications", "/api/seeker/profile", "/api/books", "/api/learn/paths", "/api/tests", "/api/projects",
          "/api/interviews"]


@pytest.fixture
def plans_on(monkeypatch):
    monkeypatch.setattr(get_settings(), "plans_enabled", True)


def _register(client, email, account_type="learner"):
    r = client.post("/api/auth/register", json={"name": "Plan Tester", "email": email, "password": "password123",
                                                "account_type": account_type})
    assert r.status_code == 200, r.text
    return {"Authorization": f"Bearer {r.json()['token']}"}


def _put_on(email, plan, interval="monthly", skills=()):
    with SessionLocal() as db:
        plans.activate(db.scalar(select(User).where(User.email == email)), plan, interval, list(skills))
        db.commit()


def _edit(email, **fields):
    with SessionLocal() as db:
        u = db.scalar(select(User).where(User.email == email))
        for k, v in fields.items():
            setattr(u, k, v)
        db.commit()


def _lessons(track):
    with SessionLocal() as db:
        return [l["id"] for l in q.track_lessons(db, track)]


def _codes(client, h, paths):
    return {p: client.get(p, headers=h).status_code for p in paths}


def _all(paths, code):
    return dict.fromkeys(paths, code)


def test_nothing_is_locked_while_plans_are_off(client):
    h = _register(client, "plans-off@example.com")
    assert _codes(client, h, PRACTICE + COACH + ALWAYS) == _all(PRACTICE + COACH + ALWAYS, 200)
    assert client.get(f"/api/learn/lessons/{_lessons('go')[-1]}", headers=h).status_code == 200
    me = client.get("/api/auth/me", headers=h).json()["plan"]
    assert me["enforced"] is False and set(me["features"]) == {"library", "all_skills", "coach", "practice"}
    assert client.get("/api/plans").json()["enabled"] is False


def test_prices_match_what_the_client_asked_for(client):
    data = client.get("/api/plans").json()  # public, no login
    assert [(p["id"], p["monthly"], p["yearly"]) for p in data["plans"]] == [
        ("free", 0, 0), ("basic", 5, 30), ("gold", 7, 45), ("platinum", 10, 75), ("diamond", 15, 100)]
    with SessionLocal() as db:
        assert {t["id"] for t in q.tracks(db)} == set(plans.SKILLS) == {s["id"] for s in data["skills"]}


def test_coach_lists_stay_public(client, plans_on):
    assert client.get("/api/coach/targets").status_code == client.get("/api/coach/levels").status_code == 200


def test_free_gets_three_lessons_of_three_languages(client, plans_on):
    h = _register(client, "plans-free@example.com")
    for track in plans.SKILLS:
        ids = _lessons(track)
        first = 200 if track in ("python", "java", "cpp") else 402
        got = [client.get(f"/api/learn/lessons/{i}", headers=h).status_code for i in ids[:4]]
        assert got == [first, first, first, 402], track
    last = _lessons("python")[-1]
    assert client.post(f"/api/learn/lessons/{last}/complete", headers=h, json={"score": 100}).status_code == 402
    path = client.get("/api/learn/paths/python", headers=h).json()
    flat = [l for u in path["units"] for l in u["lessons"]]
    assert path["plan_locked"] and [l["needs_plan"] for l in flat[:4]] == [False, False, False, True]
    assert _codes(client, h, PRACTICE + COACH) == _all(PRACTICE + COACH, 402)
    assert _codes(client, h, ALWAYS) == _all(ALWAYS, 200)


def test_locked_exercises_cannot_be_run_or_revealed(client, plans_on):
    h = _register(client, "plans-exercise@example.com")
    with SessionLocal() as db:
        lesson, step = next((l, i) for l in reversed(q.track_lessons(db, "python"))
                            for i, s in enumerate(l["steps"]) if s["type"] == "code")
    body = {"lesson_id": lesson["id"], "step": step, "code": "print(1)"}
    for path in ("/api/learn/exercise", "/api/learn/exercise/solution"):
        assert client.post(path, headers=h, json=body).status_code == 402


def test_basic_opens_only_the_three_chosen_skills(client, plans_on):
    h = _register(client, "plans-basic@example.com")
    _put_on("plans-basic@example.com", "basic", skills=["go", "typescript", "python"])
    opened = {t: client.get(f"/api/learn/lessons/{_lessons(t)[-1]}", headers=h).status_code for t in plans.SKILLS}
    assert opened == {"python": 200, "go": 200, "typescript": 200, "java": 402, "cpp": 402, "javascript": 402}
    assert client.get(f"/api/learn/lessons/{_lessons('java')[0]}", headers=h).status_code == 200  # still a free lesson
    assert _codes(client, h, PRACTICE + COACH) == _all(PRACTICE + COACH, 402)


@pytest.mark.parametrize("plan,coach,practice", [("gold", 402, 402), ("platinum", 200, 402), ("diamond", 200, 200)])
def test_higher_plans(client, plans_on, plan, coach, practice):
    email = f"plans-{plan}@example.com"
    h = _register(client, email)
    _put_on(email, plan)
    assert all(client.get(f"/api/learn/lessons/{_lessons(t)[-1]}", headers=h).status_code == 200 for t in plans.SKILLS)
    assert _codes(client, h, COACH) == _all(COACH, coach)
    assert _codes(client, h, PRACTICE) == _all(PRACTICE, practice)
    r = client.post("/api/interviews", headers=h, json={"kind": "english"})
    assert r.status_code == practice, r.text


def test_library_follows_skills(client, plans_on):
    with SessionLocal() as db:
        rows = [Book(title=f"Plan book {n}", category=c, tags=t, format="pdf", filename=f"missing-{n}.pdf")
                for n, (c, t) in enumerate([("Java", []), ("Programming", ["Go"]), ("Self Growth", [])])]
        db.add_all(rows)
        db.commit()
        java, go, general = [b.id for b in rows]
    h = _register(client, "plans-library@example.com")

    def access():
        listed = {b["id"]: b["locked"] for b in client.get("/api/books", headers=h).json()["books"]}
        out = []
        for i in (java, go, general):
            codes = {client.get(f"/api/books/{i}", headers=h).status_code == 402,
                     client.get(f"/api/books/{i}/file", headers=h).status_code == 402, listed[i]}
            assert len(codes) == 1  # list, page and file always agree
            out.append(not codes.pop())
        return out
    try:
        assert access() == [False, False, False]
        _put_on("plans-library@example.com", "basic", skills=["java", "python", "cpp"])
        assert access() == [True, False, True]
        _put_on("plans-library@example.com", "gold")
        assert access() == [True, True, True]
    finally:
        with SessionLocal() as db:
            for i in (java, go, general):
                db.delete(db.get(Book, i))
            db.commit()


def test_interviews_have_a_monthly_limit(client, plans_on, monkeypatch):
    monkeypatch.setattr(get_settings(), "interviews_per_month", 1)
    email = "plans-quota@example.com"
    h = _register(client, email)
    _put_on(email, "diamond")
    assert client.post("/api/interviews", headers=h, json={"kind": "english"}).status_code == 200
    assert client.post("/api/interviews", headers=h, json={"kind": "english"}).status_code == 429
    # Mock vetting can't be used to get around the limit
    run = client.post("/api/vetting/runs", headers=h,
                      json={"platform": client.get("/api/vetting/platforms", headers=h).json()["platforms"][0]["id"]}).json()
    if run["stages"][0]["type"] == "interview":
        assert client.post(f"/api/vetting/runs/{run['id']}/stages/0/begin", headers=h).status_code == 429
    with SessionLocal() as db:  # last month's interviews don't count
        for s in db.scalars(select(InterviewSession).join(User).where(User.email == email)):
            s.created_at = datetime.now(timezone.utc) - timedelta(days=32)
        db.commit()
    assert client.post("/api/interviews", headers=h, json={"kind": "english"}).status_code == 200


def test_job_applicants_can_finish_their_steps_for_free(client, plans_on):
    email = "plans-applicant@example.com"
    h = _register(client, email, "seeker")
    with SessionLocal() as db:
        with_code = [t for t in q.tests(db) if t.get("coding")]
        test_id, slug = with_code[0]["id"], with_code[0]["coding"][0]
        other = with_code[1]["id"]
        other_slug = next(p["slug"] for p in q.problems(db) if p["slug"] not in with_code[0]["coding"])
    run = lambda s: client.post("/api/dsa/run", headers=h, json={"slug": s, "language": "python", "code": "x = 1"}).status_code  # noqa: E731
    assert run(slug) == 402
    assert client.post(f"/api/tests/{test_id}/start", headers=h).status_code == 402
    with SessionLocal() as db:
        job = Job(title="Plan job", description="d", role="Backend Developer", status="open",
                  stages=[{"key": "t", "type": "test", "test": test_id, "title": "Test", "pass": 70},
                          {"key": "i", "type": "interview", "kind": "english", "title": "Call", "pass": 70}])
        db.add(job)
        db.flush()
        blank = {"ref": None, "started_at": None, "deadline": None, "score": None, "note": "", "finished_at": None}
        user = db.scalar(select(User).where(User.email == email))
        app = JobApplication(job_id=job.id, user_id=user.id, status="vetting",
                             stages=[{**blank, "key": "t", "status": "ready"}, {**blank, "key": "i", "status": "locked"}])
        db.add(app)
        db.commit()
        app_id, job_id = app.id, job.id
    try:
        assert client.post(f"/api/applications/{app_id}/stages/0/begin", headers=h).status_code == 200
        assert client.get(f"/api/tests/{test_id}", headers=h).status_code == 200
        assert client.post(f"/api/tests/{test_id}/start", headers=h).status_code == 200
        assert run(slug) == 200 and run(other_slug) == 402
        assert client.post(f"/api/tests/{other}/start", headers=h).status_code == 402  # only the step that is open
        with SessionLocal() as db:
            a = db.get(JobApplication, app_id)
            a.stages = [{**a.stages[0], "status": "passed", "score": 90}, {**a.stages[1], "status": "ready"}]
            db.commit()
        assert client.post(f"/api/applications/{app_id}/stages/1/begin", headers=h).status_code == 200
        with SessionLocal() as db:  # job interviews never use up a member's monthly interviews
            u = db.scalar(select(User).where(User.email == email))
            assert plans.interviews_left(db, u) == get_settings().interviews_per_month
    finally:
        with SessionLocal() as db:
            db.delete(db.get(JobApplication, app_id))
            db.flush()
            db.delete(db.get(Job, job_id))
            db.commit()


def test_expired_plan_goes_back_to_free(client, plans_on):
    email = "plans-expired@example.com"
    h = _register(client, email)
    _put_on(email, "diamond")
    assert client.get("/api/mind", headers=h).status_code == 200
    _edit(email, plan_expires=datetime.now(timezone.utc) - timedelta(seconds=5))
    assert client.get("/api/mind", headers=h).status_code == 402
    assert client.get("/api/auth/me", headers=h).json()["plan"]["id"] == "free"


def test_periods_and_renewal():
    u = User(name="x", email="x", password_hash="x", plan="free")
    plans.activate(u, "gold", "yearly", [])
    first = u.plan_expires
    assert 364 <= (first - datetime.now(timezone.utc)).days <= 366
    plans.activate(u, "gold", "monthly", [])
    assert 28 <= (u.plan_expires - first).days <= 31  # renewing keeps the time already paid for
    jan31 = datetime(2027, 1, 31, tzinfo=timezone.utc)
    assert plans._add_months(jan31, 1).date().isoformat() == "2027-02-28"
    assert plans._add_months(jan31, 12).date().isoformat() == "2028-01-31"
    plans.activate(u, "free", None, [])
    assert u.plan == "free" and u.plan_expires is None


def test_request_then_admin_switches_it_on(client, plans_on):
    email = "plans-request@example.com"
    h = _register(client, email)
    ask = lambda **b: client.post("/api/plans/request", headers=h, json={"interval": "yearly", **b})  # noqa: E731
    assert ask(plan="basic", skills=["python", "go"]).status_code == 400
    assert ask(plan="basic", skills=["python", "go", "go"]).status_code == 400
    assert ask(plan="basic", skills=["python", "go", "rust"]).status_code == 400
    r = ask(plan="basic", skills=["python", "go", "java"])
    assert r.status_code == 200 and r.json()["plan"]["request"]["plan"] == "basic"
    assert r.json()["plan"]["id"] == "free"  # asking never opens anything by itself
    assert client.get("/api/admin/members", headers=h).status_code == 403

    admin = _register(client, "plans-admin@example.com")
    _edit("plans-admin@example.com", is_admin=True)
    top = client.get("/api/admin/members", headers=admin, params={"search": email}).json()["members"][0]
    assert top["email"] == email and top["request"]["skills"] == ["python", "go", "java"]
    url = f"/api/admin/members/{top['id']}/plan"
    assert client.put(url, headers=h, json={"plan": "diamond"}).status_code == 403
    r = client.put(url, headers=admin, json={"plan": "basic", "interval": "yearly", "skills": top["request"]["skills"]})
    assert r.status_code == 200 and r.json()["request"] is None
    me = client.get("/api/auth/me", headers=h).json()["plan"]
    assert me["id"] == "basic" and me["skills"] == ["python", "go", "java"] and me["enforced"]
    assert client.get("/api/mind", headers=admin).status_code == 200  # admins are never locked out


def test_job_seekers_do_not_need_a_plan(client):
    h = _register(client, "plans-seeker@example.com", "seeker")
    assert client.post("/api/plans/request", headers=h, json={"plan": "gold", "interval": "monthly"}).status_code == 400
