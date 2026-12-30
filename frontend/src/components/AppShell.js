"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  Award, BookOpen, Brain, BriefcaseBusiness, ClipboardList, CreditCard, Crown, Search, UserRound, Library, CalendarCheck, Briefcase, Bug, ClipboardCheck, Code, Compass, FileUser, Flame, Layers, LayoutDashboard, Lock, LogOut,
  Medal, Menu, Network, MessageSquare, MessagesSquare, Mic, ScanFace, Settings, ShieldCheck, Sword, Swords, Trophy, UsersRound, X, Zap,
} from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Logo } from "./Logo";
import ThemeSwitcher from "./ThemeSwitcher";
import { useAppTheme } from "@/lib/theme";
import { planNeeded } from "@/lib/plans";
import PlanLock from "./plans/PlanLock";
import { PageLoader, cx } from "./ui";

export const NAV = [
  { href: "/dashboard", label: "Dashboard", short: "Home", icon: LayoutDashboard, mobile: true },
  { href: "/coach", label: "Career Coach", short: "Coach", icon: Compass, section: "Plan" },
  { href: "/career", label: "Profile Review", short: "Profile", icon: FileUser, section: "Plan" },
  { href: "/skills", label: "Skill Tree", short: "Skills", icon: Network, section: "Plan" },
  { href: "/learn", label: "Language Paths", short: "Learn", icon: BookOpen, mobile: true, section: "Practice" },
  { href: "/questions", label: "Question Bank", short: "Questions", icon: MessageSquare, section: "Practice" },
  { href: "/flashcards", label: "Flashcards", short: "Cards", icon: Layers, section: "Practice" },
  { href: "/dsa", label: "DSA Track", short: "DSA", icon: Code, mobile: true, section: "Practice" },
  { href: "/rounds", label: "Debug & Review", short: "Rounds", icon: Bug, section: "Practice" },
  { href: "/tests", label: "Mock Tests", short: "Tests", icon: ClipboardCheck, section: "Practice" },
  { href: "/projects", label: "Take Home Projects", short: "Projects", icon: Briefcase, section: "Practice" },
  { href: "/books", label: "Library", short: "Library", icon: Library, section: "Practice" },
  { href: "/mind", label: "Mind Training", short: "Mind", icon: Brain, section: "Practice" },
  { href: "/interview", label: "AI Interviews", short: "Interview", icon: Mic, mobile: true, section: "Interview" },
  { href: "/vetting", label: "Mock Vetting", short: "Vetting", icon: Crown, section: "Interview" },
  { href: "/mirror", label: "Test Your Interviewer", short: "Mirror", icon: ScanFace, section: "Interview" },
  { href: "/daily", label: "Daily Challenge", short: "Daily", icon: CalendarCheck, section: "Compete" },
  { href: "/duels", label: "1v1 Duels", short: "Duels", icon: Sword, section: "Compete" },
  { href: "/leagues", label: "Leagues", short: "Leagues", icon: Medal, section: "Compete" },
  { href: "/contests", label: "Weekly Contests", short: "Contests", icon: Swords, section: "Compete" },
  { href: "/badges", label: "Badges & Certificates", short: "Badges", icon: Award, section: "Compete" },
  { href: "/seeker/jobs", label: "Job Board", short: "Jobs", icon: BriefcaseBusiness, section: "Jobs" },
  { href: "/seeker", label: "My Applications", short: "Applied", icon: ClipboardList, section: "Jobs", exact: true },
  { href: "/seeker/profile", label: "Job Profile & Resume", short: "Job profile", icon: UserRound, section: "Jobs" },
  { href: "/community", label: "Community", short: "Community", icon: MessagesSquare, section: "Together" },
  { href: "/groups", label: "Study Groups", short: "Groups", icon: UsersRound, section: "Together" },
  { href: "/hackathons", label: "Hackathons", short: "Hackathons", icon: Trophy, section: "Together" },
  { href: "/plans", label: "Plans", short: "Plans", icon: CreditCard, section: "More" },
  { href: "/settings", label: "Settings", short: "Settings", icon: Settings, section: "More" },
  { href: "/admin", label: "Admin", short: "Admin", icon: ShieldCheck, admin: true, section: "More" },
];

// Job Seekers have their own small area: jobs, applications and their profile
const SEEKER_NAV = [
  { href: "/seeker", label: "My applications", short: "Home", icon: BriefcaseBusiness, mobile: true, exact: true },
  { href: "/seeker/jobs", label: "Browse jobs", short: "Jobs", icon: Search, mobile: true },
  { href: "/seeker/profile", label: "Profile & resume", short: "Profile", icon: UserRound, mobile: true },
  { href: "/settings", label: "Settings", short: "Settings", icon: Settings },
];
// Pages a Job Seeker may open: their area plus the vetting steps (interviews, tests, projects)
const SEEKER_PATHS = ["/seeker", "/interview/", "/tests/", "/projects/", "/settings"];

export function isSeekerPath(pathname) {
  return SEEKER_PATHS.some((p) => pathname === p || pathname.startsWith(p.endsWith("/") ? p : `${p}/`));
}

function NavLinks({ mobile, isAdmin, seeker, onNavigate }) {
  const pathname = usePathname();
  return <NavList mobile={mobile} pathname={pathname} isAdmin={isAdmin} seeker={seeker} onNavigate={onNavigate} />;
}

function NavList({ mobile, pathname = "", isAdmin, seeker, onNavigate }) {
  const { user } = useAuth();
  const items = seeker ? SEEKER_NAV : NAV.filter((n) => (mobile ? n.mobile : !n.admin || isAdmin));
  return items.map(({ href, label, short, icon: Icon, section: group, exact }, i) => {
    const active = pathname === href || (!exact && pathname.startsWith(`${href}/`))
      || (exact && pathname.startsWith(`${href}/applications`));
    if (mobile) {
      return (
        <Link key={href} href={href}
          className={cx("flex flex-1 flex-col items-center gap-1 py-2 text-[10px] font-medium",
            active ? "text-brand" : "text-muted")}>
          <Icon className="size-5" />
          {short}
        </Link>
      );
    }
    const heading = group && group !== items[i - 1]?.section ? group : null;
    return (
      <div key={href}>
        {heading && (
          <p className="mb-1.5 mt-5 px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-hero-fg/55">{heading}</p>
        )}
        <Link href={href} onClick={onNavigate}
          className={cx("flex items-center gap-3 rounded-md px-3 py-2.5 text-[15px] transition",
            active ? "bg-hero-fg/12 font-semibold text-hero-fg" : "text-hero-fg/70 hover:bg-hero-fg/8 hover:text-hero-fg")}>
          <Icon className={cx("size-[18px]", active ? "text-cta" : "text-hero-fg/60")} />
          {label}
          {!seeker && planNeeded(user, href) && (
            <Lock className="ml-auto size-3.5 text-hero-fg/45" aria-label={`Needs the ${planNeeded(user, href)} plan`} />
          )}
        </Link>
      </div>
    );
  });
}

function MobileMore({ isAdmin }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}
        className="flex flex-1 flex-col items-center gap-1 py-2 text-[10px] font-medium text-muted">
        <Menu className="size-5" />
        More
      </button>
      {open && (
        <div className="fixed inset-0 z-40 flex flex-col bg-hero text-hero-fg lg:hidden">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-hero-fg/15 px-4">
            <Logo href="/dashboard" />
            <button onClick={() => setOpen(false)} aria-label="Close menu"
              className="rounded-md p-2 text-hero-fg/70 hover:bg-hero-fg/10 hover:text-hero-fg">
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-4 pb-8">
            <Suspense fallback={<NavList isAdmin={isAdmin} />}>
              <NavLinks isAdmin={isAdmin} onNavigate={() => setOpen(false)} />
            </Suspense>
          </nav>
        </div>
      )}
    </>
  );
}

function XpBadge({ user }) {
  const pct = Math.round((user.into_level / user.level_size) * 100);
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5 rounded-[4px] bg-warn/10 px-3 py-1 text-sm font-semibold text-warn"
        title="Daily streak">
        <Flame className="size-4" />
        {user.streak}
      </div>
      <div className="hidden items-center gap-2 sm:flex" title={`${user.into_level}/${user.level_size} XP to next level`}>
        <div className="flex size-8 items-center justify-center rounded-full bg-brand/20 text-xs font-bold text-brand">
          {user.level}
        </div>
        <div className="w-24">
          <div className="mb-1 flex items-center justify-between text-[10px] text-muted">
            <span className="flex items-center gap-0.5"><Zap className="size-3" />{user.xp} XP</span>
            <span>Lv {user.level + 1}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-3">
            <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Keeps each account type in its own area. Reads the path, so it lives inside Suspense. */
function AreaGuard({ user, seeker, children }) {
  const pathname = usePathname();
  const router = useRouter();
  // Job Seekers stay in the jobs area; learners can use everything, jobs included
  const misplaced = seeker && !isSeekerPath(pathname);
  useEffect(() => {
    if (misplaced) router.replace("/seeker");
  }, [misplaced, seeker, router]);
  if (misplaced) return <PageLoader label="Loading" />;
  const needed = seeker ? null : planNeeded(user, pathname);
  if (needed) {
    const area = NAV.find((n) => pathname === n.href || pathname.startsWith(`${n.href}/`))?.label;
    return <PlanLock title={area} message={`This is part of the ${needed} plan. You are on ${user.plan.name} now.`} />;
  }
  return children;
}

export default function AppShell({ children }) {
  useAppTheme();
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const seeker = user?.account_type === "seeker";

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
    }
  }, [loading, user, router]);

  if (loading || !user) return <PageLoader label="Loading" />;
  const home = seeker ? "/seeker" : "/dashboard";

  return (
    <div className="flex min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-hero p-4 text-hero-fg lg:flex">
        <div className="px-2 py-3">
          <Logo href={home} />
        </div>
        <nav className="mt-2 flex min-h-0 flex-col gap-0.5 overflow-y-auto pb-2">
          <Suspense fallback={<NavList isAdmin={user.is_admin} seeker={seeker} />}>
            <NavLinks isAdmin={user.is_admin} seeker={seeker} />
          </Suspense>
        </nav>
        <div className="mt-auto shrink-0 rounded-md border border-hero-fg/15 bg-hero-fg/5 p-4">
          <p className="text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-hero-fg/65">{seeker ? "Job Seeker" : user.target_role}</p>
          <button onClick={() => { logout(); router.replace("/"); }}
            className="mt-3 flex items-center gap-2 text-xs text-hero-fg/65 hover:text-hero-fg">
            <LogOut className="size-3.5" /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-line
          bg-surface px-4 sm:px-6 lg:px-10">
          <div className="lg:hidden">
            <Logo href={home} />
          </div>
          <div className="hidden lg:block" />
          {seeker ? (
            <div className="flex items-center gap-3">
              <ThemeSwitcher />
              <span className="rounded-[3px] bg-brand px-2.5 py-1 text-xs font-bold tracking-wide text-white uppercase">Job Seeker</span>
              <button onClick={() => { logout(); router.replace("/"); }} className="text-xs text-muted hover:text-text lg:hidden">Sign out</button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <ThemeSwitcher />
              <XpBadge user={user} />
            </div>
          )}
        </header>
        <main className="flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-10 lg:py-8 lg:pb-10">
          <Suspense fallback={<PageLoader label="Loading" />}>
            <AreaGuard user={user} seeker={seeker}>{children}</AreaGuard>
          </Suspense>
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-surface/95 backdrop-blur-xl lg:hidden">
        <Suspense fallback={<NavList mobile seeker={seeker} />}>
          <NavLinks mobile seeker={seeker} />
        </Suspense>
        {!seeker && <MobileMore isAdmin={user.is_admin} />}
      </nav>
    </div>
  );
}
