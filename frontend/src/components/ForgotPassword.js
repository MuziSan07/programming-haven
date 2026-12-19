"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { AuthShell } from "./AuthForm";
import { Button } from "./ui";

export default function ForgotPassword() {
  const { forgotPassword, resetPassword, user } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (user) router.replace("/dashboard");
  }, [user, router]);

  useEffect(() => {
    if (!sent) return undefined;
    const timer = setInterval(() => setWait((w) => (w > 0 ? w - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, [sent]);

  async function sendCode(e) {
    e?.preventDefault();
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const data = await forgotPassword(email.trim());
      setSent(true);
      setWait(data.resend_in || 60);
      if (e === undefined) setNotice("We sent a new code. Check your inbox and spam folder.");
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  async function reset(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    if (password !== confirm) {
      setError("The two passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      await resetPassword(email.trim(), code, password);
      // Signed in now: the effect above moves on to the dashboard
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const messages = (
    <>
      {error && <p className="rounded-xl bg-bad/10 px-3 py-2 text-sm text-bad" role="alert">{error}</p>}
      {notice && <p className="rounded-xl bg-ok/10 px-3 py-2 text-sm text-ok" role="status">{notice}</p>}
    </>
  );

  if (!sent) {
    return (
      <AuthShell>
        <h1 className="text-2xl font-bold">Reset Your Password</h1>
        <p className="mt-1 text-sm text-muted">Enter the email you signed up with and we will send you a 6 digit code.</p>
        <form onSubmit={sendCode} className="mt-6 flex flex-col gap-4">
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" className="input" required autoFocus value={email}
              onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
          </div>
          {messages}
          <Button type="submit" size="lg" loading={busy} className="mt-1 w-full">Send code</Button>
        </form>
        <p className="mt-6 text-center text-sm text-muted">
          Remembered it? <Link href="/login" className="font-medium text-brand hover:underline">Sign in</Link>
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <h1 className="text-2xl font-bold">Choose a New Password</h1>
      <p className="mt-1 text-sm text-muted">
        If an account exists for <span className="font-medium text-text">{email.trim()}</span>, we sent it a 6 digit code.
      </p>
      <form onSubmit={reset} className="mt-6 flex flex-col gap-4">
        <div>
          <label className="label" htmlFor="code">Code from the email</label>
          <input id="code" className="input text-center font-mono text-2xl tracking-[0.5em]" inputMode="numeric"
            autoComplete="one-time-code" autoFocus required value={code} placeholder="000000"
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} />
        </div>
        <div>
          <label className="label" htmlFor="new-password">New password</label>
          <input id="new-password" type="password" className="input" required minLength={8} value={password}
            onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" autoComplete="new-password" />
        </div>
        <div>
          <label className="label" htmlFor="confirm-password">Confirm new password</label>
          <input id="confirm-password" type="password" className="input" required minLength={8} value={confirm}
            onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
        </div>
        {messages}
        <Button type="submit" size="lg" loading={busy} disabled={code.length !== 6} className="mt-1 w-full">
          Save new password
        </Button>
        <p className="text-xs text-faint">Saving signs you out on every other device.</p>
      </form>
      <div className="mt-6 flex items-center justify-between text-sm">
        <button type="button" onClick={() => { setSent(false); setCode(""); setError(""); setNotice(""); }}
          className="text-muted hover:text-text">Use a different email</button>
        <button type="button" onClick={() => sendCode()} disabled={wait > 0 || busy}
          className="font-medium text-brand hover:underline disabled:cursor-not-allowed disabled:text-faint disabled:no-underline">
          {wait > 0 ? `Resend code in ${wait}s` : "Resend code"}
        </button>
      </div>
    </AuthShell>
  );
}
