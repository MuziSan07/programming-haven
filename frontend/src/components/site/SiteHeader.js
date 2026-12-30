"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { NAV } from "@/lib/site";
import { Logo } from "@/components/Logo";
import { cx } from "@/components/ui";

function Announcement() {
  return (
    <div className="bg-[color-mix(in_srgb,var(--color-hero)_72%,black)] text-hero-fg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-sm">
        <span className="rounded-[3px] bg-brand px-2 py-0.5 text-xs font-bold text-white">BETA</span>
        <span className="font-semibold">Programmers Heaven is in beta</span>
        <Link href="/register" className="text-[color-mix(in_srgb,var(--color-brand)_45%,white)] hover:underline">
          Everything is free while we test
        </Link>
      </div>
    </div>
  );
}

/** One menu with a white two column dropdown panel. Opens on hover, click or keyboard. */
function MenuItem({ item, open, onOpen, onClose }) {
  const closeTimer = useRef(null);
  const enter = () => { clearTimeout(closeTimer.current); onOpen(); };
  const leave = () => { closeTimer.current = setTimeout(onClose, 120); };
  return (
    <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button type="button" aria-expanded={open} aria-haspopup="true" onClick={() => (open ? onClose() : onOpen())}
        className={cx("flex h-11 items-center gap-1.5 text-[15px] transition", open ? "text-hero-fg" : "text-hero-fg/85 hover:text-hero-fg")}>
        {item.label}
        <ChevronDown className={cx("size-3.5 transition", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute top-full left-0 z-40 pt-1">
          <div className="flex min-w-[520px] rounded-md bg-white py-6 text-[#3A4256] shadow-[0_24px_48px_rgb(10_20_50/0.28)]">
            {item.columns.map((col, i) => (
              <ul key={i} className={cx("flex-1 space-y-1 px-7", i > 0 && "border-l border-[#E2E6EE]")}>
                {col.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} onClick={onClose}
                      className="block rounded-[3px] py-2 text-[15px] leading-snug transition hover:text-[#2F62E8]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileMenu({ onClose }) {
  const [section, setSection] = useState(null);
  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-hero text-hero-fg lg:hidden">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-hero-fg/15 px-4">
        <Logo />
        <button type="button" onClick={onClose} aria-label="Close menu" className="flex size-11 items-center justify-center rounded-md hover:bg-hero-fg/10">
          <X className="size-5" />
        </button>
      </div>
      <nav aria-label="Main" className="px-4 py-4">
        {NAV.map((item) => (
          <div key={item.label} className="border-b border-hero-fg/15">
            <button type="button" aria-expanded={section === item.label} onClick={() => setSection(section === item.label ? null : item.label)}
              className="flex w-full items-center justify-between py-4 text-lg font-semibold">
              {item.label}<ChevronDown className={cx("size-4 transition", section === item.label && "rotate-180")} />
            </button>
            {section === item.label && (
              <ul className="pb-4">
                {item.columns.flat().map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} onClick={onClose} className="block py-2.5 text-hero-fg/80 hover:text-hero-fg">{link.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <Link href="/pricing" onClick={onClose} className="block border-b border-hero-fg/15 py-4 text-lg font-semibold">Pricing</Link>
        <Link href="/register" onClick={onClose} className="mt-6 block rounded-md bg-cta py-4 text-center font-semibold text-white">Start Practising Free</Link>
        <Link href="/login" onClick={onClose} className="mt-3 block py-3 text-center">Log In</Link>
      </nav>
    </div>
  );
}

/** The navy site header: announcement bar, logo, actions and a mega menu row. */
export default function SiteHeader() {
  const { user } = useAuth();
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const home = user ? (user.account_type === "seeker" ? "/seeker" : "/dashboard") : null;

  return (
    <div className="relative z-30 text-hero-fg" onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }}>
      <Announcement />
      <div className="bg-hero">
        <header className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="flex items-center gap-4 border-b border-hero-fg/15 py-4">
            <Logo />
            <span className="hidden border-l border-hero-fg/20 pl-4 text-sm text-hero-fg/65 md:inline">A Moonwalker AI product</span>
            <div className="flex-1" />
            {home ? (
              <Link href={home} className="hidden rounded-md bg-cta px-5 py-3 text-[15px] font-semibold text-white hover:bg-cta/90 sm:inline-block">
                {user.account_type === "seeker" ? "My Applications" : "My Dashboard"}
              </Link>
            ) : (
              <>
                <Link href="/register" className="hidden rounded-md bg-cta px-5 py-3 text-[15px] font-semibold text-white hover:bg-cta/90 sm:inline-block">
                  Start Practising Free
                </Link>
                <Link href="/login" className="hidden text-[15px] hover:underline sm:inline">Log In</Link>
              </>
            )}
            <button type="button" onClick={() => setMobile(true)} aria-label="Open menu"
              className="flex size-11 items-center justify-center rounded-md hover:bg-hero-fg/10 lg:hidden">
              <Menu className="size-5" />
            </button>
          </div>
          <nav aria-label="Main" className="hidden items-center gap-8 py-2.5 lg:flex">
            {NAV.map((item) => (
              <MenuItem key={item.label} item={item} open={open === item.label}
                onOpen={() => setOpen(item.label)} onClose={() => setOpen((o) => (o === item.label ? null : o))} />
            ))}
            <Link href="/jobs" className="flex h-11 items-center text-[15px] text-hero-fg/85 hover:text-hero-fg">Open Jobs</Link>
            <Link href="/pricing" className="flex h-11 items-center text-[15px] text-hero-fg/85 hover:text-hero-fg">Pricing</Link>
            <Link href="/about" className="flex h-11 items-center text-[15px] text-hero-fg/85 hover:text-hero-fg">About Us</Link>
          </nav>
        </header>
      </div>
      {mobile && <MobileMenu onClose={() => setMobile(false)} />}
    </div>
  );
}
