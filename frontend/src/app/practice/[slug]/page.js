import { notFound } from "next/navigation";
import { PRACTICE } from "@/lib/site";
import { BigIconGrid, CtaBand, Faq, MapHero, PointsGrid, SectionTitle, SitePage, TechStrip } from "@/components/site/Marketing";

export function generateStaticParams() {
  return PRACTICE.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = PRACTICE.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.tagline } : {};
}

export default async function PracticePage({ params }) {
  const { slug } = await params;
  const p = PRACTICE.find((x) => x.slug === slug);
  if (!p) notFound();
  const cards = [
    { value: p.stat[0], title: p.stat[1].replace(/^\w/, (c) => c.toUpperCase()), line: "Included free", sub: "During the beta", pos: { top: "4%", left: "4%" } },
    { value: "92", title: "Sample score", line: "Passed", sub: p.points[0][0], pos: { top: "12%", left: "42%" } },
    { value: "3", title: "Steps to start", line: "No setup needed", sub: "Works in the browser", pos: { top: "52%", left: "22%" } },
  ];
  return (
    <SitePage>
      <MapHero eyebrow="PRACTICE" title={`Master ${p.title}`} highlight={p.title} intro={p.intro}
        cta={["Start Practising Free", "/register"]} note="Free while Programmers Heaven is in beta." cards={cards} />
      <TechStrip />
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
        <SectionTitle center eyebrow="WHAT YOU GET" title={`Everything Inside ${p.title}`} intro={p.tagline} />
        <PointsGrid points={p.points} />
      </section>
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
          <SectionTitle title="Built Around How You Learn" intro="Short steps, honest feedback and no setup." />
          <BigIconGrid items={[
            ["Start in Minutes", p.steps[0]],
            ["Practise Your Way", p.steps[1]],
            ["Learn From Every Attempt", p.steps[2]],
            ["Free During the Beta", "Every feature is free while Programmers Heaven is in beta."],
          ]} />
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-24 sm:px-8">
        <SectionTitle center eyebrow="QUESTIONS" title="Frequently Asked" />
        <Faq items={p.faq} />
      </section>
      <CtaBand />
    </SitePage>
  );
}
