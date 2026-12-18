import Link from "next/link";
import { COMPANY, FOOTER } from "@/lib/site";
import { LogoMark } from "@/components/Logo";
import SiteHeader from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="bg-hero text-hero-fg">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-10 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(5,minmax(0,1fr))]">
          <div>
            <div className="flex items-center gap-2.5 text-lg font-bold"><LogoMark /> Programmers Heaven</div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-hero-fg/70">
              Practise every round of a developer hiring process, then apply for jobs and get vetted in one place.
            </p>
            <p className="mt-6 text-sm font-semibold">{COMPANY.tagline}</p>
            <Link href="/register" className="mt-6 inline-block rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white hover:bg-cta/90">
              Start Practising Free
            </Link>
          </div>
          {FOOTER.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold tracking-[0.08em] text-hero-fg/60 uppercase">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href + l.label}><Link href={l.href} className="text-hero-fg/80 hover:text-hero-fg">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-hero-fg/15 pt-6 text-sm text-hero-fg/60">
          <span>© 2026 {COMPANY.name}. All rights reserved.</span>
          <span>Programmers Heaven is a product of {COMPANY.name}.</span>
        </div>
      </div>
    </footer>
  );
}

export function SitePage({ children }) {
  return (
    <div className="min-h-screen bg-bg text-text">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, cta, side }) {
  return (
    <section className="relative overflow-hidden bg-hero text-hero-fg">
      <div aria-hidden="true" className="pointer-events-none absolute top-10 -right-40 size-[560px] rotate-45 bg-brand/14" />
      <div aria-hidden="true" className="pointer-events-none absolute top-80 right-80 size-[300px] rotate-45 bg-brand/8" />
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-4 pt-16 pb-20 sm:px-8">
        <div className="min-w-0 flex-[1_1_520px]">
          {eyebrow && <p className="text-sm font-semibold tracking-[0.08em] text-hero-fg/70">{eyebrow}</p>}
          <h1 className="mt-4 text-4xl leading-[1.1] font-semibold tracking-tight sm:text-[54px]">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-hero-fg/75 sm:text-xl">{intro}</p>}
          {cta && (
            <Link href={cta[1]} className="mt-9 inline-block rounded-md bg-cta px-10 py-4 text-lg font-semibold text-white hover:bg-cta/90">{cta[0]}</Link>
          )}
        </div>
        {side}
      </div>
    </section>
  );
}

export function StatsRow({ items }) {
  return (
    <div className="border-b border-line bg-surface">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:grid-cols-4 sm:px-8">
        {items.map(([label, value], i) => (
          <div key={label} className={`px-4 py-6 text-center ${i ? "sm:border-l sm:border-line" : ""}`}>
            <dd className="text-3xl font-semibold text-brand">{value}</dd>
            <dt className="mt-1 text-sm text-muted">{label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Tick() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" className="shrink-0">
      <rect x="2" y="2" width="40" height="40" rx="4" fill="none" stroke="var(--color-brand)" strokeWidth="1.5" />
      <path d="M13 22l6 6 12-13" fill="none" stroke="var(--color-brand)" strokeWidth="1.8" />
    </svg>
  );
}

export function SectionTitle({ eyebrow, title, intro, center }) {
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && <p className="text-sm font-semibold tracking-[0.08em] text-muted">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-[44px] sm:leading-tight">{title}</h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed text-muted ${center ? "mx-auto max-w-2xl" : "max-w-3xl"}`}>{intro}</p>}
    </div>
  );
}

export function PointsGrid({ points }) {
  return (
    <div className="mt-12 grid border border-line bg-surface shadow-[0_2px_10px_rgb(16_24_40/0.06)] sm:grid-cols-2 lg:grid-cols-3">
      {points.map(([title, text]) => (
        <div key={title} className="flex gap-5 border-b border-line p-8 sm:border-r">
          <Tick />
          <div>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Steps({ steps }) {
  return (
    <ol className="mt-12">
      {steps.map((step, i) => {
        const [title, text] = Array.isArray(step) ? step : [step, null];
        return (
          <li key={title} className="flex gap-6">
            <div className="flex shrink-0 flex-col items-center">
              <span className="flex size-16 items-center justify-center rounded-full border border-brand/25 bg-brand/10 text-2xl text-brand">{i + 1}</span>
              {i < steps.length - 1 && (
                <svg width="30" height="52" viewBox="0 0 30 52" aria-hidden="true"><path d="M15 5v40M7 37l8 8 8-8" fill="none" stroke="var(--color-brand)" strokeWidth="2" /></svg>
              )}
            </div>
            <div className="pt-4 pb-6">
              <h3 className="text-xl font-semibold">{title}</h3>
              {text && <p className="mt-2 max-w-xl text-[17px] leading-relaxed text-muted">{text}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function Faq({ items }) {
  return (
    <div className="mt-10 border-t border-line">
      {items.map(([q, a]) => (
        <details key={q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold">
            {q}<span aria-hidden="true" className="text-2xl font-normal text-brand transition group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-3xl pb-6 text-[17px] leading-relaxed text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function LinkGrid({ title, links }) {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <div className="mt-6 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="group bg-surface p-6 transition hover:bg-surface-2">
              <p className="font-semibold group-hover:text-brand">{l.label}</p>
              {l.text && <p className="mt-1.5 text-sm leading-relaxed text-muted">{l.text}</p>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Your Next Interview Starts Here", text = "Make a free account and get your study plan in two minutes. No card needed.", cta = ["Create Free Account", "/register"] }) {
  return (
    <section className="relative overflow-hidden bg-hero text-hero-fg">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-32 size-[420px] rotate-45 bg-brand/12" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-8">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-hero-fg/75">{text}</p>
        <Link href={cta[1]} className="mt-9 inline-block rounded-md bg-cta px-12 py-5 text-lg font-semibold text-white hover:bg-cta/90">{cta[0]}</Link>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- extra section types, mixed per page

/** A light hero over a dotted world map, with floating score cards instead of photos. */
export function MapHero({ eyebrow, title, highlight, intro, cta, note, cards }) {
  const [before, after] = highlight ? title.split(highlight) : [title, ""];
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface-2">
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-4 py-20 sm:px-8">
        <div className="relative z-10 min-w-0 flex-[1_1_440px]">
          {eyebrow && <p className="text-sm font-semibold tracking-[0.08em] text-muted">{eyebrow}</p>}
          <h1 className="mt-4 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-[58px]">
            {before}{highlight && <span className="underline decoration-[3px] underline-offset-[10px]">{highlight}</span>}{after}
          </h1>
          {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>}
          {cta && <Link href={cta[1]} className="mt-9 inline-block rounded-md bg-cta px-10 py-4 text-lg font-semibold text-white hover:bg-cta/90">{cta[0]}</Link>}
          {note && <p className="mt-4 text-sm font-medium text-muted">{note}</p>}
        </div>
        <div className="relative min-h-[460px] min-w-0 flex-[1_1_520px]">
          <svg viewBox="0 0 600 340" className="absolute inset-0 h-full w-full text-faint/50" aria-hidden="true">
            <defs>
              <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="currentColor" /></pattern>
              <mask id="land">
                <path fill="white" d="M40 70q40-40 110-30 50 10 60 40-10 40-40 60-30 10-40 50-20 30-50 10-20-30-30-70-20-30-10-60z" />
                <path fill="white" d="M150 190q30 0 40 30 10 40-10 80-20 20-30-10-10-40 0-100z" />
                <path fill="white" d="M260 60q60-30 130-20 90 0 150 40 20 30-20 60-50 0-70 40-30 20-60 0-20-40-60-30-40 10-60-30 0-40-10-60z" />
                <path fill="white" d="M290 170q40-10 60 30 10 50-20 90-30 20-40-20-10-50 0-100z" />
                <path fill="white" d="M480 230q40-10 60 20 0 30-40 30-30-10-20-50z" />
              </mask>
            </defs>
            <rect width="600" height="340" fill="url(#dots)" mask="url(#land)" />
          </svg>
          {cards.map((c, i) => (
            <div key={c.title} className="absolute w-52 bg-white p-4 text-[#1B2235] shadow-[0_12px_30px_rgb(16_24_40/0.14)]" style={c.pos}>
              <div className="flex h-20 items-center justify-center bg-[#E8EDF8] text-3xl font-semibold text-[#2F62E8]">{c.value}</div>
              <p className="mt-3 text-sm font-semibold text-[#2F62E8]">{c.title}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#0F8A5C]">
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="6" fill="#0F8A5C" /><path d="M3.3 6.2L5.2 8l3.5-4" stroke="#fff" strokeWidth="1.5" fill="none" /></svg>
                {c.line}
              </p>
              <p className="mt-1 text-xs text-[#5B6275]">{c.sub || `Step ${i + 1}`}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const BIG_ICONS = [
  "M28 12h28v28H28zM18 28v20h20M36 30l12-12M40 18h8v8",
  "M24 10h30v44H24zM16 14v40h6M32 20a6 6 0 1012 0 6 6 0 00-12 0M30 34h18M30 40h12M44 48l6 6 10-12",
  "M10 54h50M16 54V40M14 44l6-8 6 8M30 54V18M26 24l6-8 6 8M46 54V30M42 36l6-8 6 8",
  "M12 54h44M16 54V40h10v14M30 54V30h10v24M44 54V18h10v36",
];

/** A spacious 2 by 2 grid with large line icons. */
export function BigIconGrid({ items }) {
  return (
    <div className="mt-16 grid gap-x-16 gap-y-20 sm:grid-cols-2">
      {items.map(([title, text], i) => (
        <div key={title}>
          <svg width="96" height="96" viewBox="0 0 64 64" aria-hidden="true">
            <path d={BIG_ICONS[i % BIG_ICONS.length]} fill="none" stroke="var(--color-brand)" strokeWidth="1.3" />
          </svg>
          <h3 className="mt-8 text-[26px] font-semibold">{title}</h3>
          <p className="mt-4 max-w-md text-[18px] leading-relaxed text-muted">{text}</p>
        </div>
      ))}
    </div>
  );
}

/** Report style illustration on the left, a clearly labelled example story on the right. */
export function CaseStudy({ eyebrow, title, intro, story }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
      <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
      <div className="mt-10 border-t border-line" />
      <div className="mt-14 flex flex-wrap overflow-hidden bg-surface shadow-[0_6px_24px_rgb(16_24_40/0.08)]">
        <div className="relative min-h-[360px] min-w-0 flex-[1_1_420px] overflow-hidden bg-hero p-10">
          <div className="absolute top-12 left-12 w-[78%] rotate-[-6deg] bg-white p-7 shadow-[0_20px_40px_rgb(0_0_0/0.3)]">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#5B6275]">PRACTICE REPORT</p>
            <p className="mt-2 text-4xl font-semibold text-[#2F62E8]">{story.score}</p>
            <div className="mt-5 space-y-2.5">
              {[88, 72, 64, 91].map((w, i) => (
                <div key={i} className="h-2 bg-[#E6E9F0]"><div className="h-2 bg-[#2F62E8]" style={{ width: `${w}%` }} /></div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#3A4256]">{story.note}</p>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_480px] p-10 lg:p-12">
          <p className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">Example scenario</p>
          <h3 className="mt-3 text-2xl leading-snug font-semibold sm:text-[30px]">{story.title}</h3>
          {[["Challenge", story.challenge], ["What They Practised", story.practice], ["Result", story.result]].map(([k, v]) => (
            <p key={k} className="mt-7 text-[17px] leading-relaxed"><span className="font-semibold text-brand">{k}: </span><span className="text-muted">{v}</span></p>
          ))}
        </div>
      </div>
    </section>
  );
}

function GuideArt({ kind }) {
  const shapes = {
    code: <><rect x="40" y="30" width="160" height="90" rx="4" fill="#2F62E8" /><path d="M85 60l-15 15 15 15M155 60l15 15-15 15M128 52l-16 46" stroke="#fff" strokeWidth="5" fill="none" /></>,
    chart: <><rect x="50" y="90" width="26" height="40" fill="#14B87A" /><rect x="90" y="60" width="26" height="70" fill="#2F62E8" /><rect x="130" y="40" width="26" height="90" fill="#F2B84B" /><rect x="170" y="70" width="26" height="60" fill="#fff" /></>,
    folder: <><path d="M50 40h50l12 14h78v76H50z" fill="#F2B84B" /><path d="M95 95l14 14 30-32" stroke="#0C1D4A" strokeWidth="7" fill="none" /></>,
    talk: <><rect x="40" y="35" width="100" height="60" rx="6" fill="#fff" /><path d="M60 95l-6 18 24-18" fill="#fff" /><rect x="110" y="70" width="100" height="56" rx="6" fill="#14B87A" /><path d="M190 126l6 16-22-16" fill="#14B87A" /></>,
  };
  return <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true"><rect width="240" height="160" fill="#0C1D4A" />{shapes[kind]}</svg>;
}

/** One featured guide with a side panel, then three smaller guide cards. */
export function GuideCards({ guides, side }) {
  const [first, ...rest] = guides;
  return (
    <div className="mt-12 space-y-5">
      <div className="flex flex-wrap gap-5">
        <Link href={first.href} className="group min-w-0 flex-[2_1_520px] bg-surface shadow-[0_6px_24px_rgb(16_24_40/0.08)]">
          <div className="h-60"><GuideArt kind={first.art} /></div>
          <div className="p-8">
            <h3 className="text-[28px] leading-snug group-hover:text-brand">{first.title}</h3>
            <p className="mt-3 text-muted">{first.text}</p>
            <p className="mt-6 text-xs font-semibold tracking-[0.08em] text-brand uppercase">Read more <span aria-hidden="true">&#8594;</span></p>
          </div>
        </Link>
        {side && <div className="min-w-0 flex-[1_1_260px] bg-surface-2 p-8">{side}</div>}
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {rest.map((g) => (
          <Link key={g.href} href={g.href} className="group bg-surface shadow-[0_6px_24px_rgb(16_24_40/0.08)]">
            <div className="h-40"><GuideArt kind={g.art} /></div>
            <div className="p-6">
              <h3 className="text-xl leading-snug group-hover:text-brand">{g.title}</h3>
              <div className="mt-5 border-t border-line pt-4">
                <span className="rounded-[3px] border border-line px-2.5 py-1 text-xs">{g.tag}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** A navy strip of the stacks we cover, set like a logo row but with plain names. */
export function TechStrip({ label = "PRACTISE IN YOUR STACK", items = ["Python", "JavaScript", "TypeScript", "Java", "C++", "Go", "React", "SQL"] }) {
  return (
    <div className="bg-hero text-hero-fg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-3 px-4 py-6 sm:px-8">
        <span className="text-xs font-semibold tracking-[0.08em] text-hero-fg/55">{label}</span>
        {items.map((t) => <span key={t} className="font-mono text-xl font-medium text-hero-fg/90">{t}</span>)}
      </div>
    </div>
  );
}
