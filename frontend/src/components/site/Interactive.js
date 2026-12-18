"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cx } from "@/components/ui";

/** A bordered 4 column grid that shows the first rows and fades out, with a Show More button. */
export function ExpandGrid({ items, initial = 8, more = "Show More" }) {
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, initial);
  const hidden = items.length > initial && !open;
  return (
    <div>
      <div className="relative">
        <div className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((it) => (
            <div key={it.title} className="border-r border-b border-line px-8 py-10">
              <h3 className="text-[21px] leading-snug font-semibold">{it.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-muted">{it.text}</p>
            </div>
          ))}
        </div>
        {hidden && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(to_bottom,transparent,var(--color-bg))]" />}
      </div>
      {items.length > initial && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setOpen(!open)}
            className="rounded-md border border-line bg-surface px-8 py-3.5 text-[15px] font-semibold transition hover:border-brand">
            {open ? "Show Less" : more}
          </button>
        </div>
      )}
    </div>
  );
}

/** Dark section: tabs on top, tiles on the left, a detail card on the right that follows the selected tile. */
export function TabShowcase({ eyebrow, title, intro, tabs, cta }) {
  const [tab, setTab] = useState(0);
  const [pick, setPick] = useState(0);
  const t = tabs[tab];
  const item = t.tiles[Math.min(pick, t.tiles.length - 1)];
  return (
    <section className="relative overflow-hidden bg-hero text-hero-fg">
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-8">
        <div className="text-center">
          {eyebrow && <p className="text-sm font-semibold tracking-[0.08em] text-hero-fg/70">{eyebrow}</p>}
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[44px] sm:leading-tight">{title}</h2>
          {intro && <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-hero-fg/75">{intro}</p>}
        </div>
        <div role="tablist" className="mx-auto mt-10 flex max-w-2xl">
          {tabs.map((x, i) => (
            <button key={x.label} type="button" role="tab" aria-selected={i === tab} onClick={() => { setTab(i); setPick(0); }}
              className={cx("flex-1 px-6 py-5 text-[15px] transition", i === tab
                ? "border-b-2 border-brand bg-white font-semibold text-[#2F62E8]" : "bg-hero-fg/10 text-hero-fg hover:bg-hero-fg/15")}>
              {x.label}
            </button>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-[1_1_440px] text-center">
            <h3 className="text-2xl">{t.title}</h3>
            <p className="mt-3 text-hero-fg/75">{t.text}</p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {t.tiles.map((x, i) => (
                <button key={x.label} type="button" onClick={() => setPick(i)} aria-pressed={i === pick}
                  className={cx("flex flex-col items-center gap-3 rounded-[3px] p-4 text-center transition",
                    i === pick ? "bg-hero-fg/12 ring-2 ring-brand" : "hover:bg-hero-fg/8")}>
                  <span className="flex size-16 items-center justify-center rounded-[3px] bg-white text-xl font-semibold text-[#2F62E8]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-[2px] bg-brand px-2 py-0.5 text-xs font-semibold text-white">{x.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_420px] bg-white text-[#1B2235]">
            <div className="flex h-44 items-end bg-[#E8EDF8] p-8">
              <span className="text-6xl font-semibold text-[#2F62E8]">{String(Math.min(pick, t.tiles.length - 1) + 1).padStart(2, "0")}</span>
            </div>
            <div className="p-9">
              <p className="text-3xl font-semibold text-[#2F62E8]">{item.title}</p>
              <p className="mt-2 text-sm font-semibold tracking-[0.06em] text-[#5B6275] uppercase">{item.label}</p>
              <p className="mt-5 text-[16px] leading-relaxed text-[#3A4256]">{item.text}</p>
              <div className="mt-8 flex gap-2" aria-hidden="true">
                {t.tiles.map((x, i) => <span key={x.label} className={cx("h-0.5 w-10", i === pick ? "bg-[#2F62E8]" : "bg-[#CDD5E5]")} />)}
              </div>
            </div>
          </div>
        </div>
        {cta && (
          <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-center">
            <p className="text-xl font-semibold">{cta.text}</p>
            <Link href={cta.href} className="rounded-md bg-cta px-8 py-4 text-[17px] font-semibold text-white hover:bg-cta/90">{cta.label}</Link>
          </div>
        )}
      </div>
    </section>
  );
}

/** A row of wide cards that scrolls sideways, with arrow buttons. */
export function CardCarousel({ cards }) {
  const track = useRef(null);
  const move = (dir) => track.current?.scrollBy({ left: dir * 480, behavior: "smooth" });
  return (
    <div className="relative">
      <div ref={track} className="flex snap-x gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none]">
        {cards.map((c) => (
          <Link key={c.title} href={c.href} className="group flex w-[440px] max-w-[85vw] shrink-0 snap-start overflow-hidden border border-line bg-surface transition hover:border-brand">
            <span className="flex w-36 shrink-0 items-center justify-center bg-surface-3 text-4xl font-semibold text-brand">{c.badge}</span>
            <span className="min-w-0 p-6">
              <span className="block text-xl font-semibold group-hover:text-brand">{c.title}</span>
              <span className="mt-2 block text-sm text-muted">{c.text}</span>
              <span className="mt-4 block text-xs font-semibold tracking-[0.08em] text-muted uppercase">{c.meta}</span>
            </span>
          </Link>
        ))}
      </div>
      <button type="button" onClick={() => move(-1)} aria-label="Previous"
        className="absolute top-1/2 -left-5 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface shadow-md lg:flex">
        <ChevronLeft className="size-5" />
      </button>
      <button type="button" onClick={() => move(1)} aria-label="Next"
        className="absolute top-1/2 -right-5 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface shadow-md lg:flex">
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}

const ROLE_ICONS = {
  "backend": "M7 6l-4 4 4 4M13 6l4 4-4 4",
  "frontend": "M2.5 4h15v11h-15zM2.5 7h15",
  "full-stack": "M3 6h14M3 10h14M3 14h14",
  "mobile": "M6 2.5h8v15H6z",
  "data-ai": "M4 16V11M8 16V7M12 16V9M16 16V4",
  "devops": "M10 3.5a6.5 6.5 0 110 13 6.5 6.5 0 010-13zM10 6v4l3 2",
  "qa": "M4 10l4 4 8-9",
};

/** Role tabs that actually switch: each shows that role's topics, rounds and links. */
export function RoleExplorer({ roles, topicText }) {
  const [active, setActive] = useState(0);
  const r = roles[active];
  return (
    <section className="border-b border-line bg-surface">
      <div role="tablist" aria-label="Roles we train for" className="mx-auto flex max-w-6xl overflow-x-auto px-4 sm:px-8">
        {roles.map((role, i) => (
          <button key={role.slug} type="button" role="tab" aria-selected={i === active} onClick={() => setActive(i)}
            className={cx("flex items-center gap-2.5 px-6 py-5 text-base whitespace-nowrap transition",
              i === active ? "border-b-[3px] border-brand font-semibold text-brand" : "border-b-[3px] border-transparent hover:text-brand",
              i > 0 && "border-l border-l-line")}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d={ROLE_ICONS[role.slug]} fill="none" stroke="var(--color-brand)" strokeWidth="1.5" /></svg>
            {role.title.replace(" Developer", "").replace(" Engineer", "")}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mx-auto flex max-w-6xl flex-wrap gap-12 border-t border-line px-4 py-12 sm:px-8">
        <div className="min-w-0 flex-[1_1_360px]">
          <p className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">For {r.title}s</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-tight">{r.tagline}</h3>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">
            Your plan covers every topic below and runs you through the rounds {r.title.toLowerCase()}s face.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/roles/${r.slug}`} className="rounded-md bg-cta px-6 py-3 font-semibold text-white hover:bg-cta/90">See the {r.title} Page</Link>
            <Link href="/register" className="rounded-md border border-line px-6 py-3 font-semibold hover:border-brand">Get My Plan</Link>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_300px]">
          <p className="text-sm font-semibold tracking-[0.08em] text-muted">TOPICS</p>
          <ul className="mt-3 space-y-3">
            {r.topics.slice(0, 4).map((t) => (
              <li key={t} className="border-l-[3px] border-brand pl-4">
                <p className="font-semibold">{t}</p>
                <p className="text-sm text-muted">{topicText[t]}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_240px]">
          <p className="text-sm font-semibold tracking-[0.08em] text-muted">TYPICAL ROUNDS</p>
          <ol className="mt-3">
            {r.rounds.map((round, n) => (
              <li key={round} className="flex items-center gap-3 border-b border-line py-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm text-brand">{n + 1}</span>{round}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
