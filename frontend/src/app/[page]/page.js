import { notFound } from "next/navigation";
import { PAGES } from "@/lib/site";
import { BigIconGrid, CtaBand, MapHero, PageHero, SectionTitle, SitePage, StatsRow, Steps } from "@/components/site/Marketing";

export function generateStaticParams() {
  return Object.keys(PAGES).map((page) => ({ page }));
}

export async function generateMetadata({ params }) {
  const { page } = await params;
  const p = PAGES[page];
  return p ? { title: p.title, description: p.intro } : {};
}

function SectionPairs({ sections }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
      <div className="grid gap-px overflow-hidden border border-line bg-line shadow-[0_2px_10px_rgb(16_24_40/0.06)] md:grid-cols-2">
        {sections.map(([title, text]) => (
          <div key={title} className="bg-surface p-9">
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function InfoPage({ params }) {
  const { page } = await params;
  const p = PAGES[page];
  if (!p) notFound();

  // Hiring teams: a light map hero with a ranked shortlist preview
  if (page === "hiring-teams") {
    const cards = [
      { value: "1st", title: "Ranked shortlist", line: "Vetted", sub: "Scores for every step", pos: { top: "4%", left: "6%" } },
      { value: "4", title: "Vetting steps", line: "You choose them", sub: "Each with a pass mark", pos: { top: "14%", left: "46%" } },
      { value: "A", title: "Written summary", line: "Strengths and risks", sub: "For every candidate", pos: { top: "54%", left: "24%" } },
    ];
    return (
      <SitePage>
        <MapHero eyebrow={p.eyebrow} title="Hire Developers Who Have Already Proven Their Skills" highlight="Already Proven"
          intro={p.intro} cta={p.cta} note="Free to try while we are in beta." cards={cards} />
        <section className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
          <SectionTitle title="How Hiring With Us Works" intro="You tell us the role. We handle the vetting and send you the strongest people." />
          <BigIconGrid items={[...p.sections, ["You Decide", "Shortlist, send on or reject each candidate, with a private note for your team."]]} />
        </section>
        <CtaBand title="Tell Us About Your Role" text="We are onboarding a small number of hiring teams during the beta." cta={["Contact Us", "/contact"]} />
      </SitePage>
    );
  }

  return (
    <SitePage>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} cta={p.cta} />
      {p.facts && <StatsRow items={p.facts} />}
      {page === "about" && p.sections ? (
        <section className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
          <SectionTitle title="What Drives Us" />
          <BigIconGrid items={[...p.sections, ["Built by Moonwalk AI", "Programmers Heaven is a Moonwalk AI product, built by a small team that cares about honest practice."]]} />
        </section>
      ) : p.sections && <SectionPairs sections={p.sections} />}
      {p.steps && (
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
          <Steps steps={p.steps} />
        </section>
      )}
      <CtaBand />
    </SitePage>
  );
}
