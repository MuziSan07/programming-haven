"use client";

import Link from "next/link";
import { useApi } from "@/lib/useApi";
import SiteHeader from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/Marketing";

export function PublicPage({ children }) {
  return (
    <div className="min-h-screen bg-bg">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">{children}</main>
      <SiteFooter />
    </div>
  );
}

const HOW = [
  ["Build your profile and upload a resume", "Sign up as a Job Seeker, add your skills and experience, and upload a PDF or Word resume.", "/register?type=seeker", "Create my profile"],
  ["Apply and start the vetting steps", "Each role lists its steps: a resume screen, interviews, tests or a project. You start each one when you are ready.", "/mock-vetting", "How vetting works"],
  ["Meet the hiring team", "Our team reviews your results and shares the strongest profiles with the hiring team. You see every update.", "/hiring-teams", "For hiring teams"],
];

/** Home page jobs section: a ranked list of the newest open roles on navy. */
export function OpenRoles() {
  const { data } = useApi("/api/jobs");
  const jobs = (data?.jobs || []).slice(0, 4);
  return (
    <section id="jobs" className="relative overflow-hidden bg-hero text-hero-fg">
      <div aria-hidden="true" className="pointer-events-none absolute top-16 -left-48 size-[560px] rotate-45 bg-brand/10" />
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-4 py-24 sm:px-8">
        <div className="min-w-0 flex-[1_1_420px]">
          <span className="rounded-[3px] bg-cta px-2.5 py-1 text-[13px] font-bold text-white">HIRING NOW</span>
          <h2 className="mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-[44px]">Get Hired Through Programmers Heaven</h2>
          <p className="mt-4 text-lg leading-relaxed text-hero-fg/75">
            Hiring teams post roles with us. Apply free, finish the vetting steps, and the strongest candidates go
            straight to the team.
          </p>
          <div className="mt-8 text-base">
            {HOW.map(([step, detail, href, label], i) => (
              <details key={step} className={`group border-t border-hero-fg/15 ${i === HOW.length - 1 ? "border-b" : ""}`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5">
                  <span>{i + 1}. {step}</span>
                  <span aria-hidden="true" className="text-xl text-hero-fg/70 transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-[15px] leading-relaxed text-hero-fg/75">
                  {detail} <Link href={href} className="font-semibold text-cta hover:underline">{label}</Link>
                </p>
              </details>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_500px]">
          {jobs.length ? (
            <ol className="overflow-hidden rounded-md border border-hero-fg/15">
              {jobs.map((j, i) => (
                <li key={j.id} className={i === 0 ? "bg-[color-mix(in_srgb,var(--color-brand)_24%,var(--color-hero))]" : "border-t border-hero-fg/15"}>
                  <Link href={`/jobs/${j.id}`} className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-4 px-6 py-5">
                    <span className="text-sm text-hero-fg/70">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-lg font-semibold">{j.title}</span>
                      <span className="block truncate text-sm text-hero-fg/70">
                        {j.location}, {j.employment_type.toLowerCase()}{j.skills.length ? ` · ${j.skills.slice(0, 2).join(", ")}` : ""}
                      </span>
                    </span>
                    <span className="text-[15px] font-semibold text-cta">Apply</span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <div className="rounded-md border border-hero-fg/15 px-6 py-10 text-center">
              <p className="text-lg font-semibold">New roles are posted here as hiring teams open them.</p>
              <p className="mt-2 text-hero-fg/70">Create a Job Seeker account now so your profile is ready when they do.</p>
            </div>
          )}
          <Link href="/jobs" className="mt-4 block text-center text-[15px] text-hero-fg/75 hover:text-hero-fg">
            See all open jobs <span aria-hidden="true">&#8594;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
