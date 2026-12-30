import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/Marketing";
import { OpenRoles } from "@/components/jobs/public";
import { CardCarousel, RoleExplorer } from "@/components/site/Interactive";
import { Faq } from "@/components/site/Marketing";
import { INTERVIEWS, ROLES, TOPIC_TEXT } from "@/lib/site";

const STATS = [["Interview Questions", "905"], ["Coding Problems", "218"], ["Take Home Projects", "40"], ["Timed Tests", "20"]];

const FEATURES = [
  { title: "Coding Problems", href: "/practice/coding-problems", text: "Problems that run against hidden tests, with hints that never give the answer away.",
    icon: "M3 8h50v38H3zM3 15h50M21 25l-6 6 6 6M35 25l6 6-6 6M30 23l-4 16" },
  { title: "Voice Interviews", href: "/practice/voice-interviews", text: "Technical, English and behaviour rounds, out loud, with a report on every answer.",
    icon: "M20 14a8 8 0 0116 0v12a8 8 0 01-16 0zM12 26c0 9 7 16 16 16s16-7 16-16M28 42v8M20 50h16" },
  { title: "Timed Tests", href: "/practice/timed-tests", text: "A real clock and camera checks, the way screening tests are run.",
    icon: "M28 12a19 19 0 110 38 19 19 0 010-38zM28 19v12l8 5M22 6h12M28 6v6" },
  { title: "Take Home Projects", href: "/practice/take-home-projects", text: "Build a real project, push the repository and get a hiring manager style review.",
    icon: "M6 14h18l4 5h22v29H6zM20 34l6 6 11-12" },
  { title: "Daily Study Plan", href: "/practice/study-plan", text: "Lessons, problems and interviews picked for your level, up to a year ahead.",
    icon: "M7 9h42v40H7zM7 19h42M17 5v8M39 5v8M15 28h8M15 37h8M30 28h11M30 37h11" },
];

const STEPS = [
  ["Get Your Plan", "/practice/study-plan", "Tell us your level and how many hours you have. You get a plan for every day, from your first lesson to your final interview."],
  ["Practise Every Round", "/practice/coding-problems", "Solve problems against hidden tests, answer interview questions out loud and sit timed tests with the camera on."],
  ["Run Mock Vetting", "/mock-vetting", "Go through a full hiring process, one attempt per stage, and read a final report that shows exactly where you stand."],
  ["Apply for Jobs", "/jobs", "Apply for roles we post, finish the vetting steps, and the strongest candidates go straight to the hiring team."],
];

function Shape({ className }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute rotate-45 bg-brand/14 ${className}`} />;
}

export default function Landing() {
  return (
    <div className="bg-bg text-text">
      <SiteHeader />

      <div className="relative overflow-hidden bg-hero text-hero-fg">
        <Shape className="top-32 -right-32 size-[640px]" />
        <Shape className="top-[26rem] right-64 size-[420px] bg-brand/9" />

        <section className="relative mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-4 pt-14 pb-14 sm:px-8 lg:pt-16">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="text-sm font-semibold tracking-[0.08em] text-hero-fg/70">INTERVIEW PRACTICE FOR DEVELOPERS</p>
            <h1 className="mt-5 text-[40px] leading-[1.08] font-semibold tracking-tight sm:text-6xl">
              Practise Every Round of a Developer Hiring Process
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-hero-fg/75 sm:text-xl">
              Real coding problems, voice interviews and timed tests, with honest feedback after every step. When you are
              ready, apply for jobs we post and get vetted in one place.
            </p>
            <Link href="/register" className="mt-9 inline-block rounded-md bg-cta px-12 py-5 text-lg font-semibold text-white hover:bg-cta/90 sm:px-16">
              Start Practising Free
            </Link>
          </div>

          <div className="relative min-w-0 flex-[1_1_460px] pb-32">
            <Link href="/practice/coding-problems" aria-label="See how coding problems work" className="block transition hover:opacity-95">
            <figure className="overflow-hidden rounded-md border border-hero-fg/15 bg-[color-mix(in_srgb,var(--color-hero)_60%,black)]">
              <div className="flex items-center justify-between border-b border-hero-fg/15 px-4 py-2.5 text-[13px] text-hero-fg/70">
                <span className="flex gap-5"><span className="-mb-[11px] border-b-2 border-cta pb-2 text-hero-fg">group_anagrams.py</span><span>tests.py</span></span>
                <span className="font-mono text-hero-fg">18:42</span>
              </div>
              <pre className="overflow-x-auto px-5 py-4 font-mono text-[13.5px] leading-[1.8] text-hero-fg"><span className="text-[color-mix(in_srgb,var(--color-brand)_55%,white)]">def</span> group_anagrams(words):{"\n"}    groups = {"{}"}{"\n"}    <span className="text-[color-mix(in_srgb,var(--color-brand)_55%,white)]">for</span> word <span className="text-[color-mix(in_srgb,var(--color-brand)_55%,white)]">in</span> words:{"\n"}        key = <span className="text-cta">&quot;&quot;</span>.join(sorted(word)){"\n"}        groups.setdefault(key, []).append(word){"\n"}    <span className="text-[color-mix(in_srgb,var(--color-brand)_55%,white)]">return</span> list(groups.values())</pre>
            </figure>
            </Link>
            <Link href="/practice/coding-problems" className="absolute right-0 bottom-0 left-10 block transition hover:-translate-y-0.5 overflow-hidden rounded-md bg-white text-[#1B2235] shadow-[0_20px_40px_rgb(0_0_0/0.28)] sm:left-14">
              <div className="h-1 bg-[#E6E9F0]"><div className="h-1 w-[62%] bg-brand" /></div>
              <div className="px-6 pt-5 pb-5">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold">12 of 12 Tests Passed</p>
                    <p className="mt-0.5 text-sm text-[#5B6275]">Group Anagrams, medium</p>
                  </div>
                  <p className="text-3xl font-bold text-cta">92</p>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3A4256]">
                  Clean and correct. Next time, say the time cost out loud before you start typing.
                </p>
                <p className="mt-3 text-sm font-semibold text-[#2F62E8]">Try a coding problem <span aria-hidden="true">&#8594;</span></p>
              </div>
            </Link>
          </div>
        </section>

        <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-8">
          <dl className="mx-auto grid max-w-3xl grid-cols-2 border-y border-hero-fg/15 sm:grid-cols-4">
            {STATS.map(([label, value], i) => (
              <div key={label} className={`px-3 py-5 text-center ${i ? "sm:border-l sm:border-hero-fg/15" : ""}`}>
                <dt className="text-sm text-hero-fg/70">{label}</dt>
                <dd className="mt-1.5 text-2xl font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <RoleExplorer roles={ROLES} topicText={TOPIC_TEXT} />

      <section id="practice" className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
        <h2 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl">Train for Every Stage</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-muted sm:text-xl">
          Every tool you need, from your very first lesson to the final interview, in one place.
        </p>
        <div className="mt-14 grid border border-line bg-surface shadow-[0_2px_10px_rgb(16_24_40/0.06)] sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Link key={f.title} href={f.href} className="group flex gap-5 border-b border-line p-8 transition hover:bg-surface-2 sm:border-r lg:p-9">
              <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true" className="shrink-0">
                <path d={f.icon} fill="none" stroke="var(--color-brand)" strokeWidth="1.5" />
              </svg>
              <div>
                <h3 className="text-[22px] font-semibold group-hover:text-brand">{f.title}</h3>
                <p className="mt-2.5 text-base leading-relaxed text-muted sm:text-[17px]">{f.text}</p>
                <p className="mt-4 text-sm font-semibold text-brand">Learn more <span aria-hidden="true">&#8594;</span></p>
              </div>
            </Link>
          ))}
          <div className="flex flex-col justify-center border-b border-line bg-surface-2 p-8 lg:p-9">
            <h3 className="text-[22px] font-semibold">Plus Much More</h3>
            <p className="mt-2.5 text-base leading-relaxed text-muted sm:text-[17px]">Mind training, flashcards, weekly contests, study groups and a reading library.</p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-brand">
              <Link href="/practice/mind-training" className="hover:underline">Mind Training</Link>
              <Link href="/practice/flashcards" className="hover:underline">Flashcards</Link>
              <Link href="/practice/library" className="hover:underline">Library</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
          <p className="text-sm font-semibold tracking-[0.08em] text-muted">HOW IT WORKS</p>
          <h2 className="mt-2.5 text-4xl font-semibold tracking-tight sm:text-5xl">From First Lesson to Job Offer</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">Four steps at your own pace. Start from zero or jump straight into interviews.</p>
          <div className="mt-8 border-t border-line" />
          <div className="mt-14 flex flex-wrap items-start gap-12">
            <ol className="min-w-0 flex-[1_1_520px]">
              {STEPS.map(([title, href, text], i) => (
                <li key={title} className="flex gap-7">
                  <div className="flex shrink-0 flex-col items-center">
                    <span className="flex size-[72px] items-center justify-center rounded-full border border-brand/25 bg-brand/10 text-3xl text-brand">{i + 1}</span>
                    {i < STEPS.length - 1 && (
                      <svg width="34" height="64" viewBox="0 0 34 64" aria-hidden="true"><path d="M17 6v50M7 46l10 10 10-10" fill="none" stroke="var(--color-brand)" strokeWidth="2" /></svg>
                    )}
                  </div>
                  <div className="pt-3 pb-6">
                    <h3 className="text-[22px] font-semibold"><Link href={href} className="hover:text-brand">{title}</Link></h3>
                    <p className="mt-2.5 max-w-lg text-[17px] leading-relaxed text-muted">{text}</p>
                    <Link href={href} className="mt-2 inline-block text-sm font-semibold text-brand hover:underline">Find out more <span aria-hidden="true">&#8594;</span></Link>
                  </div>
                </li>
              ))}
              <li className="pl-0 sm:pl-[100px]">
                <Link href="/register" className="inline-block rounded-md bg-cta px-12 py-[18px] text-lg font-semibold text-white hover:bg-cta/90">
                  Start Practising Free
                </Link>
              </li>
            </ol>

            <div className="relative min-w-0 flex-[1_1_420px]">
              <div className="h-[400px] bg-surface-3 px-10 pt-10 font-mono text-[13px] leading-8 text-muted">
                <p>Stage 1  English call .......... 81</p>
                <p>Stage 2  Algorithm test ........ 76</p>
                <p>Stage 3  Live coding ........... 84</p>
                <p>Stage 4  Test project .......... 79</p>
              </div>
              <div className="relative -mt-40 ml-8 bg-hero p-9 text-hero-fg sm:ml-16">
                <p className="text-2xl font-semibold">Mock Vetting Report</p>
                <p className="mt-1.5 text-[17px] text-[color-mix(in_srgb,var(--color-cta)_70%,white)]">Passed all 4 stages</p>
                <p className="mt-4 text-base leading-relaxed text-hero-fg/75">
                  Strong problem solving and clear communication. Your weakest stage was the algorithm test: practise edge
                  cases on arrays and strings before your real attempt.
                </p>
                <p className="mt-5 text-[13px] tracking-[0.08em] text-hero-fg/70">OVERALL SCORE</p>
                <p className="mt-1 text-5xl font-bold">80</p>
                <Link href="/mock-vetting" className="mt-6 inline-block rounded-md bg-cta px-6 py-3 text-[15px] font-semibold text-white hover:bg-cta/90">See How Mock Vetting Works</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OpenRoles />

      <section className="border-b border-line bg-surface-2">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold tracking-[0.08em] text-muted">INTERVIEW FORMATS</p>
              <h2 className="mt-2.5 text-4xl font-semibold tracking-tight sm:text-5xl">Eight Rounds, One Place</h2>
              <p className="mt-4 max-w-2xl text-lg text-muted">Click any format to see what it covers and how to do well.</p>
            </div>
            <Link href="/prepare/technical" className="text-[15px] font-semibold text-brand hover:underline">Start with the technical interview <span aria-hidden="true">&#8594;</span></Link>
          </div>
          <div className="mt-12">
            <CardCarousel cards={INTERVIEWS.map((it) => ({ title: it.title, text: it.tagline, href: `/prepare/${it.slug}`, badge: `${it.minutes}m`, meta: `${it.covers.length} topics covered` }))} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
        <div className="grid gap-px overflow-hidden border border-line bg-line shadow-[0_2px_10px_rgb(16_24_40/0.06)] md:grid-cols-3">
          {[
            ["Free During the Beta", "Every feature is free while Programmers Heaven is in beta. No card, no trial clock.", "/register", "Create free account"],
            ["Built for Every Level", "Complete beginners start with the basics. Senior developers go straight to hard problems and system design.", "/practice/study-plan", "See the study plan"],
            ["Jobs When You Are Ready", "Apply for roles we post and go through vetting in the same place you practised.", "/jobs", "Browse open jobs"],
          ].map(([title, text, href, label]) => (
            <Link key={title} href={href} className="group bg-surface p-9 transition hover:bg-surface-2">
              <h3 className="text-2xl font-semibold group-hover:text-brand">{title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-muted">{text}</p>
              <p className="mt-5 text-sm font-semibold text-brand">{label} <span aria-hidden="true">&#8594;</span></p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-4xl px-4 py-24 sm:px-8">
          <p className="text-center text-sm font-semibold tracking-[0.08em] text-muted">QUESTIONS</p>
          <h2 className="mt-2.5 text-center text-4xl font-semibold tracking-tight sm:text-5xl">Frequently Asked</h2>
          <Faq items={[
            ["Is Programmers Heaven free?", "Yes. Everything is free while we are in beta."],
            ["I am a complete beginner. Can I use it?", "Yes. Choose New to programming when you make your plan and your first weeks cover the basics before any interviews."],
            ["What do I need for voice interviews?", "A microphone. Live coding and panel rounds work best with a camera too."],
            ["Which languages can I code in?", "Python, JavaScript, Java, C++ and Go run in the browser."],
            ["How do the jobs work?", "Our team posts roles for hiring teams. You apply with a free Job Seeker account and go through the vetting steps each role lists."],
            ["Who makes Programmers Heaven?", "Programmers Heaven is a product of Moonwalker AI."],
          ]} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-8">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Your Next Interview Starts Here</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted sm:text-xl">Make a free account and get your study plan in two minutes. No card needed.</p>
        <Link href="/register" className="mt-9 inline-block rounded-md bg-cta px-14 py-5 text-lg font-semibold text-white hover:bg-cta/90">
          Create Free Account
        </Link>
      </section>

      <SiteFooter />
    </div>
  );
}
