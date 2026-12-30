"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { api } from "@/lib/api";
import { planDate } from "@/lib/plans";
import { useApi } from "@/lib/useApi";
import { Badge, Button, Card, ErrorState, PageLoader, cx } from "@/components/ui";

const field = "h-10 rounded-md border border-line bg-surface-2 px-3 text-sm outline-none focus:border-brand";

function MemberRow({ member, catalog, onSaved }) {
  const wanted = member.request;
  const [form, setForm] = useState({
    plan: wanted?.plan || member.plan, interval: wanted?.interval || member.interval || "monthly",
    skills: wanted?.skills?.length ? wanted.skills : member.skills,
  });
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const names = Object.fromEntries(catalog.plans.map((p) => [p.id, p.name]));
  const skillNames = (ids) => ids.map((id) => catalog.skills.find((s) => s.id === id)?.name).join(", ");
  const ready = form.plan !== "basic" || form.skills.length === catalog.basic_skills;

  async function save() {
    setSaving(true);
    setError("");
    try {
      await api(`/api/admin/members/${member.id}/plan`, { method: "PUT", body: { ...form, skills: form.plan === "basic" ? form.skills : [] } });
      onSaved();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <li className="py-4">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <div className="min-w-0 flex-1 basis-56">
          <p className="truncate font-medium">{member.name}</p>
          <p className="truncate text-xs text-muted">{member.email}</p>
        </div>
        <div className="basis-56 text-sm">
          <p className="font-medium">{member.is_admin ? "Admin, full access" : member.account_type === "seeker" ? "Job Seeker, free" : names[member.plan]}</p>
          <p className="text-xs text-muted">
            {member.plan !== "free" && `Until ${planDate(member.expires_at)}`}
            {member.plan === "basic" && ` with ${skillNames(member.skills)}`}
          </p>
        </div>
        {wanted && <Badge tone="warn">Asked for {names[wanted.plan]}, {wanted.interval}</Badge>}
        <Button size="sm" variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Change Plan"}</Button>
      </div>
      {open && (
        <div className="mt-4 rounded-md border border-line bg-surface-2/50 p-4">
          <div className="flex flex-wrap items-end gap-3">
            <label className="text-xs text-muted">Plan
              <select className={cx(field, "mt-1 block text-text")} value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value })}>
                {catalog.plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </label>
            {form.plan !== "free" && (
              <label className="text-xs text-muted">Length
                <select className={cx(field, "mt-1 block text-text")} value={form.interval} onChange={(e) => setForm({ ...form, interval: e.target.value })}>
                  <option value="monthly">One month</option>
                  <option value="yearly">One year</option>
                </select>
              </label>
            )}
            <Button onClick={save} loading={saving} disabled={!ready}>{form.plan === "free" ? "Move to Free" : "Switch On"}</Button>
          </div>
          {form.plan === "basic" && (
            <fieldset className="mt-4">
              <legend className="text-xs text-muted">Choose {catalog.basic_skills} skills</legend>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {catalog.skills.map((s) => {
                  const on = form.skills.includes(s.id);
                  return (
                    <label key={s.id} className="flex items-center gap-2">
                      <input type="checkbox" checked={on} disabled={!on && form.skills.length >= catalog.basic_skills}
                        onChange={() => setForm({ ...form, skills: on ? form.skills.filter((x) => x !== s.id) : [...form.skills, s.id] })} />
                      {s.name}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}
          {form.plan === member.plan && form.plan !== "free" && (
            <p className="mt-3 text-xs text-muted">This adds time to the end of the current plan.</p>
          )}
          {error && <p role="alert" className="mt-3 text-sm text-bad">{error}</p>}
        </div>
      )}
    </li>
  );
}

export default function PlansTab() {
  const [search, setSearch] = useState("");
  const { data, error, loading, reload } = useApi(`/api/admin/members?search=${encodeURIComponent(search)}`);
  const { data: catalog, error: catalogError } = useApi("/api/plans");
  const failed = error || catalogError;

  return (
    <div className="space-y-5">
      {data && (
        <p className="text-sm text-muted">
          {data.enabled ? "Plans are on. Members see only what their plan includes."
            : "Plans are off for the beta, so every account has full access. Set PLANS_ENABLED=true on the server to turn them on."}
        </p>
      )}
      <label className="relative block max-w-sm">
        <span className="sr-only">Search members</span>
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or email" className={cx(field, "w-full pl-9")} />
      </label>
      {failed ? <ErrorState error={failed} onRetry={reload} /> : loading || !data || !catalog ? <PageLoader /> : (
        <Card className="px-5 py-2">
          {data.members.length === 0 ? <p className="py-8 text-center text-sm text-muted">No members match that search.</p> : (
            <ul className="divide-y divide-line">
              {/* The key changes after a save, so the form starts again from the new plan */}
              {data.members.map((m) => (
                <MemberRow key={`${m.id} ${m.plan} ${m.expires_at} ${m.request?.at}`} member={m} catalog={catalog} onSaved={reload} />
              ))}
            </ul>
          )}
        </Card>
      )}
    </div>
  );
}
