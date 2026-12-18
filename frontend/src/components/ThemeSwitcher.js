"use client";

import { useState } from "react";
import { Check, CloudSun, Moon, Sun } from "lucide-react";
import { THEMES, setTheme, useTheme } from "@/lib/theme";
import { cx } from "@/components/ui";

const ICONS = { navy: CloudSun, carbon: Moon, paper: Sun };

/**
 * The theme button for the top bars. Shows the current theme's icon; clicking opens a small menu
 * with the three themes. `tone` picks colours for a navy bar ("hero") or a white bar ("surface").
 */
export default function ThemeSwitcher({ tone = "surface", className }) {
  const current = useTheme();
  const [open, setOpen] = useState(false);
  const Icon = ICONS[current] || CloudSun;
  const name = THEMES.find((t) => t.id === current)?.name || "White and Blue";

  const choose = (id) => {
    setTheme(id);
    setOpen(false);
  };

  return (
    <div className={cx("relative", className)} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
      <button type="button" onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open}
        aria-label={`Theme: ${name}. Change theme`} title={`Theme: ${name}`}
        className={cx("flex size-11 items-center justify-center rounded-md border transition",
          tone === "hero"
            ? "border-hero-fg/20 text-hero-fg hover:bg-hero-fg/10"
            : "border-line text-text hover:bg-surface-2")}>
        <Icon className="size-5" />
      </button>
      {open && (
        <>
          <button type="button" aria-label="Close theme menu" tabIndex={-1} onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default" />
          <div role="menu" aria-label="Theme"
            className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-md border border-[#E2E6EE] bg-white p-1.5 text-[#1B2235] shadow-[0_20px_40px_rgb(10_20_50/0.22)]">
            <p className="px-3 pt-2 pb-1.5 text-xs font-semibold tracking-[0.08em] text-[#5B6275]">THEME</p>
            {THEMES.map((t) => {
              const ItemIcon = ICONS[t.id];
              const on = t.id === current;
              return (
                <button key={t.id} type="button" role="menuitemradio" aria-checked={on} onClick={() => choose(t.id)}
                  className={cx("flex w-full items-center gap-3 rounded-[4px] px-3 py-2.5 text-left transition",
                    on ? "bg-[#EEF2FD]" : "hover:bg-[#F4F6FA]")}>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-[4px]" style={{ background: t.swatch[0] }}>
                    <ItemIcon className="size-4" style={{ color: t.id === "paper" ? t.swatch[2] : "#FFFFFF" }} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{t.name}</span>
                    <span className="block truncate text-xs text-[#5B6275]">{t.note}</span>
                  </span>
                  {on && <Check className="size-4 shrink-0 text-[#2F62E8]" />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
