"use client";

import { Check } from "lucide-react";
import { THEMES, setTheme, useTheme } from "@/lib/theme";
import { Card, cx } from "@/components/ui";

/** Pick one of the five themes. Saved on this device. */
export default function ThemePicker() {
  const current = useTheme();
  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold">Theme</h2>
      <p className="mt-1 text-sm text-muted">White and Blue is the default. You can also switch from the theme button in the top bar.</p>
      <div role="radiogroup" aria-label="Theme" className="mt-5 grid gap-3 sm:grid-cols-3">
        {THEMES.map((t) => {
          const on = t.id === current;
          return (
            <button key={t.id} type="button" role="radio" aria-checked={on} onClick={() => setTheme(t.id)}
              className={cx("flex flex-col overflow-hidden rounded-md border text-left transition",
                on ? "border-brand ring-2 ring-brand/30" : "border-line hover:border-brand/50")}>
              <span className="flex h-16 items-end gap-1.5 p-3" style={{ background: t.swatch[0] }}>
                <span className="h-6 w-8 rounded-[3px]" style={{ background: t.swatch[1] }} />
                <span className="h-6 w-3 rounded-[3px]" style={{ background: t.swatch[2] }} />
              </span>
              <span className="flex items-center justify-between gap-2 px-3 pt-2.5 text-sm font-semibold">
                {t.name}{on && <Check className="size-4 text-brand" />}
              </span>
              <span className="px-3 pt-0.5 pb-3 text-xs text-muted">{t.note}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
