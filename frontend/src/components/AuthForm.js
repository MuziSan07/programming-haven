"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { Logo } from "./Logo";
import { Button } from "./ui";

const ROLES = [
  "Full Stack Developer", "Frontend Developer", "Backend Developer", "Mobile Developer",
  "AI / ML Engineer", "Data Scientist", "DevOps Engineer",
];

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const { login, register, verifyEmail, resendCode, user } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [accountType, setAccountType] = useState(params.get("type") === "seeker" ? "seeker" : "learner");
  const seeker = accountType === "seeker";
  // New learners start with the career coach onboarding; Job Seekers start on their profile
  const next = params.get("next") || (isRegister ? (seeker ? "/seeker/profile" : "/coach?onboarding=1") : "/dashboard");
  const [form, setForm] = useState({ name: "", email: "", password: "", target_role: ROLES[0], gender: "unspecified" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  // Set once the server asks for the emailed code: { email, resend_in }
  const [pending, setPending] = useState(null);

  useEffect(() => {
    if (user) router.replace(next.startsWith("/") ? next : "/dashboard");
  }, [user, next, router]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = isRegister ? await register({ ...form, account_type: accountType }) : await login(form.email, form.password);
      if (result?.verification_required) {
        setPending(result);
        setBusy(false);
      }
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (pending) {
    return (
      <AuthShell>
        <VerifyStep pending={pending} verifyEmail={verifyEmail} resendCode={resendCode}
          onBack={() => { setPending(null); setError(""); }} />
      </AuthShell>
    );
  }

  return (
    <AuthShell>
          <h1 className="text-2xl font-bold">
            {isRegister ? (seeker ? "Create your Job Seeker account" : "Create your account") : "Welcome back"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {isRegister
              ? (seeker ? "Free. Build your profile, apply for jobs and get vetted by our AI." : "Start your path to a remote role.")
              : "Pick up where you left off."}
          </p>
          {isRegister && (
            <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-surface-2 p-1" role="tablist" aria-label="Account type">
              {[["learner", "Prepare for interviews"], ["seeker", "Find a job"]].map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={accountType === id} onClick={() => setAccountType(id)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${accountType === id ? "bg-brand text-white" : "text-muted hover:text-text"}`}>
                  {label}
                </button>
              ))}
            </div>
          )}
          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
            {isRegister && (
              <div>
                <label className="label" htmlFor="name">Full name</label>
                <input id="name" className="input" required value={form.name} onChange={set("name")}
                  placeholder="Ada Lovelace" autoComplete="name" />
              </div>
            )}
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" type="email" className="input" required value={form.email} onChange={set("email")}
                placeholder="you@example.com" autoComplete="email" />
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <label className="label" htmlFor="password">Password</label>
                {!isRegister && (
                  <Link href="/forgot-password" className="text-xs font-medium text-brand hover:underline">Forgot password?</Link>
                )}
              </div>
              <input id="password" type="password" className="input" required minLength={isRegister ? 8 : 1}
                value={form.password} onChange={set("password")} placeholder={isRegister ? "At least 8 characters" : ""}
                autoComplete={isRegister ? "new-password" : "current-password"} />
            </div>
            {isRegister && !seeker && (
              <div>
                <label className="label" htmlFor="role">Target role</label>
                <select id="role" className="input" value={form.target_role} onChange={set("target_role")}>
                  {ROLES.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
            )}
            {isRegister && (
              <div>
                <label className="label" htmlFor="gender">Gender <span className="normal-case text-faint">(optional)</span></label>
                <select id="gender" className="input" value={form.gender} onChange={set("gender")}>
                  <option value="unspecified">Prefer not to say</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                <p className="mt-1.5 text-xs text-faint">Used to pick your default AI interviewer. You can switch anytime.</p>
              </div>
            )}
            {error && <p className="rounded-xl bg-bad/10 px-3 py-2 text-sm text-bad">{error}</p>}
            <Button type="submit" size="lg" loading={busy} className="mt-2 w-full">
              {isRegister ? "Create account" : "Sign in"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted">
            {isRegister ? "Already have an account? " : "New to Programmers Heaven? "}
            <Link href={`${isRegister ? "/login" : "/register"}${params.get("next") ? `?next=${encodeURIComponent(params.get("next"))}${seeker ? "&type=seeker" : ""}` : seeker ? "?type=seeker" : ""}`}
              className="font-medium text-brand hover:underline">
              {isRegister ? "Sign in" : "Create one"}
            </Link>
          </p>
    </AuthShell>
  );
}

export function AuthShell({ children }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <div className="relative w-full max-w-md animate-pop">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="card glow p-8">{children}</div>
      </div>
    </div>
  );
}

function VerifyStep({ pending, verifyEmail, resendCode, onBack }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(pending.resend_in || 60);

  useEffect(() => {
    const timer = setInterval(() => setWait((w) => (w > 0 ? w - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  async function submit(value) {
    if (value.length !== 6 || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await verifyEmail(pending.email, value);
      // AuthForm sends the signed in user on to their next page
    } catch (err) {
      setError(err.message);
      setCode("");
      setBusy(false);
    }
  }

  function onChange(e) {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setCode(value);
    if (value.length === 6) submit(value);
  }

  async function resend() {
    setError("");
    setNotice("");
    try {
      const data = await resendCode(pending.email);
      setWait(data.resend_in || 60);
      setNotice("We sent a new code. Check your inbox and spam folder.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Check Your Email</h1>
      <p className="mt-1 text-sm text-muted">
        We sent a 6 digit code to <span className="font-medium text-text">{pending.email}</span>. Enter it below to finish.
      </p>
      <form onSubmit={(e) => { e.preventDefault(); submit(code); }} className="mt-6 flex flex-col gap-4">
        <div>
          <label className="label" htmlFor="code">Verification code</label>
          <input id="code" className="input text-center font-mono text-2xl tracking-[0.5em]" inputMode="numeric"
            autoComplete="one-time-code" autoFocus required value={code} onChange={onChange} placeholder="000000"
            aria-describedby="code-help" />
          <p id="code-help" className="mt-1.5 text-xs text-faint">The code works for 15 minutes. Not there? Check your spam folder.</p>
        </div>
        {error && <p className="rounded-xl bg-bad/10 px-3 py-2 text-sm text-bad" role="alert">{error}</p>}
        {notice && <p className="rounded-xl bg-ok/10 px-3 py-2 text-sm text-ok" role="status">{notice}</p>}
        <Button type="submit" size="lg" loading={busy} disabled={code.length !== 6} className="mt-1 w-full">
          Verify and continue
        </Button>
      </form>
      <div className="mt-6 flex items-center justify-between text-sm">
        <button type="button" onClick={onBack} className="text-muted hover:text-text">Use a different email</button>
        <button type="button" onClick={resend} disabled={wait > 0}
          className="font-medium text-brand hover:underline disabled:cursor-not-allowed disabled:text-faint disabled:no-underline">
          {wait > 0 ? `Resend code in ${wait}s` : "Resend code"}
        </button>
      </div>
    </>
  );
}
