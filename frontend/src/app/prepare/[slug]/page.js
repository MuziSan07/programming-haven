import { notFound } from "next/navigation";
import { INTERVIEWS } from "@/lib/site";
import { CaseStudy, CtaBand, LinkGrid, PageHero, SitePage } from "@/components/site/Marketing";
import { TabShowcase } from "@/components/site/Interactive";

export function generateStaticParams() {
  return INTERVIEWS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const i = INTERVIEWS.find((x) => x.slug === slug);
  return i ? { title: i.title, description: i.tagline } : {};
}

export default async function InterviewTypePage({ params }) {
  const { slug } = await params;
  const it = INTERVIEWS.find((x) => x.slug === slug);
  if (!it) notFound();
  const others = INTERVIEWS.filter((x) => x.slug !== slug).slice(0, 4)
    .map((x) => ({ label: x.title, href: `/prepare/${x.slug}`, text: x.tagline }));
  const tabs = [
    { label: "What It Covers", title: "What You Will Be Asked", text: "Pick a topic to see how the interviewer handles it.",
      tiles: it.covers.map((c) => ({ label: c.split(" ").slice(0, 3).join(" "), title: c,
        text: `Expect questions on ${c.toLowerCase()}. The interviewer follows up on every answer until it is specific, so prepare a real example and the reasoning behind it.` })) },
    { label: "How to Do Well", title: "Habits That Help", text: "Small habits interviewers notice in this round.",
      tiles: it.tips.map((t, n) => ({ label: `Tip ${n + 1}`, title: t,
        text: `${t}. Practise it in every mock interview until it becomes automatic, so it holds up under pressure in the real one.` })) },
  ];
  const story = {
    score: "78", note: "Stronger structure. Explain trade offs earlier.",
    title: `From freezing up to passing the ${it.title.toLowerCase()}`,
    challenge: `A developer kept losing points in the ${it.title.toLowerCase()} because answers started strong and then drifted.`,
    practice: `Three practice interviews in two weeks, reading the report after each one and working on the weakest answer first.`,
    result: "Scores rose from the low 50s to 78, above the pass mark, with clearer and shorter answers.",
  };
  return (
    <SitePage>
      <PageHero eyebrow="INTERVIEW PRACTICE" title={it.title} intro={it.intro} cta={["Practise This Interview", "/register"]}
        side={(
          <div className="min-w-0 flex-[0_1_320px] bg-white p-8 text-[#1B2235] shadow-[0_20px_40px_rgb(0_0_0/0.25)]">
            <div className="-mx-8 -mt-8 mb-6 h-1 bg-[#E6E9F0]"><div className="h-1 w-1/2 bg-[#2F62E8]" /></div>
            <p className="text-sm font-semibold tracking-[0.08em] text-[#5B6275]">LENGTH</p>
            <p className="mt-1 text-5xl font-semibold text-[#2F62E8]">{it.minutes} min</p>
            <p className="mt-6 border-t border-[#E2E6EE] pt-5 text-[15px] leading-relaxed text-[#3A4256]">{it.tagline}</p>
          </div>
        )} />
      <TabShowcase eyebrow="INSIDE THE ROUND" title={`Practise the ${it.title} That Hiring Teams Run`}
        intro="See what the round covers and how strong candidates handle it, then practise it yourself."
        tabs={tabs} cta={{ text: "Want to see where you stand today?", label: "Take a Practice Interview", href: "/register" }} />
      <CaseStudy eyebrow="WHY IT WORKS" title="Practice in Action" intro="Every interview ends with a report that tells you exactly what to fix next." story={story} />
      <LinkGrid title="Other Interview Formats" links={others} />
      <CtaBand title="Practise Before the Real One" />
    </SitePage>
  );
}
