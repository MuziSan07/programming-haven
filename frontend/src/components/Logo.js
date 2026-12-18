import Link from "next/link";

/** A green tile with a prompt arrow and cursor. The strokes take the navy of the current theme. */
export function LogoMark({ className = "size-8" }) {
  return (
    <svg viewBox="0 0 30 30" className={className} aria-hidden="true">
      <rect width="30" height="30" rx="6" fill="var(--color-cta)" />
      <path d="M9 10l5 5-5 5" fill="none" stroke="var(--color-hero)" strokeWidth="2.6" strokeLinecap="round"
        strokeLinejoin="round" />
      <path d="M16 20h6" stroke="var(--color-hero)" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ href = "/" }) {
  return (
    <Link href={href} className="flex items-center gap-2.5">
      <LogoMark />
      <span className="text-[17px] leading-none font-bold tracking-tight whitespace-nowrap">Programmers Heaven</span>
    </Link>
  );
}
