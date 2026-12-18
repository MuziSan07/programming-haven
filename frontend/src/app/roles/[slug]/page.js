import { notFound } from "next/navigation";
import { GUIDES, ROLES, TOPIC_TEXT } from "@/lib/site";
import { CtaBand, GuideCards, PageHero, SectionTitle, SitePage } from "@/components/site/Marketing";
import { CardCarousel, ExpandGrid } from "@/components/site/Interactive";

export function generateStaticParams() {
  return ROLES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const r = ROLES.find((x) => x.slug === slug);
  return r ? { title: `For ${r.title}s`, description: r.tagline } : {};
}

export default async function RolePage({ params }) {
  const { slug } = await params;
  const r = ROLES.find((x) => x.slug === slug);
  if (!r) notFound();
  const topics = r.topics.map((t) => ({ title: t, text: TOPIC_TEXT[t] || "Lessons, questions and problems on this topic." }));
  const roundHref = (title) => {
    const t = title.toLowerCase();
    if (t.includes("take home")) return "/practice/take-home-projects";
    if (t.includes("system design")) return "/prepare/system-design";
    if (t.includes("live")) return "/prepare/live-coding";
    if (t.includes("incident")) return "/prepare/technical";
    if (t.includes("interview")) return "/prepare/technical";
    return "/practice/timed-tests";
  };
  const rounds = r.rounds.map((title, i) => ({
    title, badge: String(i + 1).padStart(2, "0"), href: roundHref(title),
    text: "See what this round asks and how to practise it.", meta: `Round ${i + 1} of ${r.rounds.length}`,
  }));
  return (
    <SitePage>
      <PageHero eyebrow="FOR YOUR ROLE" title={`Interview Practice for ${r.title}s`}
        intro={`${r.tagline} Practise the exact rounds ${r.title.toLowerCase()}s face, with a plan built around your stack.`}
        cta={["Get My Plan", "/register"]} />
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
        <p className="text-sm font-semibold tracking-[0.08em] text-muted">WHAT WE COVER</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-[44px]">{r.title} Topics</h2>
        <p className="mt-4 mb-12 text-lg text-muted">Lessons, interview questions and coding problems for every topic below.</p>
        <ExpandGrid items={topics} initial={4} more={`Show More ${r.title} Topics`} />
      </section>
      <section className="border-t border-line bg-surface-2">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
          <SectionTitle eyebrow="TYPICAL HIRING PROCESS" title={`The Rounds ${r.title}s Face`} intro="Scroll through each round and practise it before the real thing." />
          <div className="mt-12"><CardCarousel cards={rounds} /></div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
        <SectionTitle eyebrow="GUIDES" title="Read Before Your Next Round" />
        <GuideCards guides={GUIDES} side={(
          <>
            <p className="text-sm font-semibold tracking-[0.08em] text-muted">YOUR PLAN</p>
            <p className="mt-3 text-2xl font-semibold text-brand">{r.title}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">A study plan that covers {r.topics.slice(0, 3).join(", ").toLowerCase()} and more, sized to the hours you have.</p>
            <p className="mt-6 text-xs font-semibold tracking-[0.08em] text-muted">ROUNDS COVERED</p>
            <p className="mt-1 text-3xl font-semibold">{r.rounds.length}</p>
          </>
        )} />
      </section>
      <CtaBand />
    </SitePage>
  );
}
