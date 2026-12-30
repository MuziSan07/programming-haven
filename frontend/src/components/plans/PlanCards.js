"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Button, cx } from "@/components/ui";

function IntervalSwitch({ value, onChange }) {
  return (
    <div role="group" aria-label="Billing period" className="inline-flex rounded-md border border-line bg-surface p-1">
      {[["monthly", "Pay Monthly"], ["yearly", "Pay Yearly"]].map(([id, label]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}
          className={cx("h-10 rounded-[4px] px-5 text-sm font-semibold transition",
            value === id ? "bg-brand text-white" : "text-muted hover:text-text")}>
          {label}
        </button>
      ))}
    </div>
  );
}

function SkillPicker({ skills, max, chosen, onChange }) {
  return (
    <fieldset className="mt-5">
      <legend className="text-sm font-semibold">Choose {max} skills ({chosen.length} of {max})</legend>
      <div className="mt-2 grid grid-cols-2 gap-x-3">
        {skills.map((s) => {
          const on = chosen.includes(s.id);
          return (
            <label key={s.id} className={cx("flex min-h-9 items-center gap-2 text-sm", !on && chosen.length >= max && "opacity-50")}>
              <input type="checkbox" className="size-4 accent-[var(--color-brand)]" checked={on} disabled={!on && chosen.length >= max}
                onChange={() => onChange(on ? chosen.filter((c) => c !== s.id) : [...chosen, s.id])} />
              {s.name}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** All plans with prices. Signed in members can ask for one; payments are not connected yet. */
export default function PlanCards({ data }) {
  const { user, setUser } = useAuth();
  const [interval, setInterval] = useState("yearly");
  const [skills, setSkills] = useState(user?.plan?.skills?.length === data.basic_skills ? user.plan.skills : []);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const current = data.enabled && user?.account_type !== "seeker" ? user?.plan?.id : null;
  const request = user?.plan?.request;

  async function send(id, options) {
    setBusy(id);
    setError("");
    try {
      setUser(await api("/api/plans/request", options));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy("");
    }
  }

  function action(p) {
    if (!user) {
      return <Button href="/register" variant={p.monthly ? "secondary" : "primary"} className="w-full">{p.monthly ? "Create Account" : "Start Free"}</Button>;
    }
    if (!data.enabled || user.account_type === "seeker") return null;
    const isCurrent = current === p.id;
    if (!p.monthly) return isCurrent ? <p className="py-2 text-center text-sm font-semibold text-muted">Your plan</p> : null;
    return (
      <Button className="w-full" variant={isCurrent ? "secondary" : "primary"} loading={busy === p.id}
        disabled={Boolean(busy) || (p.id === "basic" && skills.length !== data.basic_skills)}
        onClick={() => send(p.id, { body: { plan: p.id, interval, skills: p.id === "basic" ? skills : [] } })}>
        {isCurrent ? `Renew ${p.name}` : `Choose ${p.name}`}
      </Button>
    );
  }

  return (
    <div>
      <IntervalSwitch value={interval} onChange={setInterval} />

      {request && data.enabled && (
        <div role="status" className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border border-brand/40 bg-brand/8 px-5 py-4">
          <p className="text-sm">
            <span className="font-semibold">You asked for {data.plans.find((p) => p.id === request.plan)?.name}, paid {request.interval}.</span>{" "}
            Online payment is not open yet. Our team will switch your plan on once payment is arranged.
          </p>
          <Button size="sm" variant="secondary" loading={busy === "cancel"} onClick={() => send("cancel", { method: "DELETE" })}>Cancel Request</Button>
        </div>
      )}
      {error && <p role="alert" className="mt-4 text-sm text-bad">{error}</p>}

      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {data.plans.map((p) => {
          const saving = p.monthly ? Math.round(100 * (1 - p.yearly / (12 * p.monthly))) : 0;
          return (
            <section key={p.id} aria-label={`${p.name} plan`}
              className={cx("card flex flex-col p-7", current === p.id && "border-brand")}>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-xl font-semibold">{p.name}</h2>
                {current === p.id && p.monthly > 0 && <span className="text-sm font-semibold text-brand">Your plan</span>}
              </div>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-bold tabular-nums">${p[interval]}</span>
                {p.monthly > 0 && <span className="text-sm text-muted">{interval === "yearly" ? "a year" : "a month"}</span>}
              </p>
              <p className="mt-1 min-h-5 text-sm text-muted">
                {p.monthly > 0 && (interval === "yearly" ? `Save ${saving}% on monthly` : `Or $${p.yearly} a year`)}
              </p>
              <p className="mt-4 text-[15px]">{p.summary}</p>
              <ul className="mt-4 space-y-2.5 text-[15px] text-muted">
                {p.includes.map((line) => (
                  <li key={line} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />{line}</li>
                ))}
                {p.id === "diamond" && (
                  <li className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />{data.interviews_per_month} interviews a month</li>
                )}
              </ul>
              <div className="mt-auto pt-6">
                {p.id === "basic" && user && data.enabled && user.account_type !== "seeker" && (
                  <div className="mb-5 border-t border-line">
                    <SkillPicker skills={data.skills} max={data.basic_skills} chosen={skills} onChange={setSkills} />
                  </div>
                )}
                {action(p)}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
