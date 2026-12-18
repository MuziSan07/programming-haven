"use client";

import { useEffect, useSyncExternalStore } from "react";
import { THEME_IDS, THEME_KEY } from "./themeBoot";

/** The five themes. Navy is the default. Colours live in globals.css under [data-theme]. */
/** The three themes. White and Blue is the default. Ids stay as they were so saved choices keep working. */
export const THEMES = [
  { id: "navy", name: "White and Blue", note: "Navy bars with bright white pages.", swatch: ["#0C1D4A", "#14B87A", "#2F62E8"] },
  { id: "carbon", name: "Night", note: "Dark everywhere, easy on the eyes.", swatch: ["#111214", "#E8702A", "#6E9BFF"] },
  { id: "paper", name: "Daylight", note: "Warm and light, like paper.", swatch: ["#F1ECE2", "#1E7A55", "#B5482A"] },
];

const KEY = THEME_KEY;
const IDS = THEME_IDS;

const listeners = new Set();

function read() {
  if (typeof document === "undefined") return "navy";
  const t = document.documentElement.getAttribute("data-theme");
  return IDS.includes(t) ? t : "navy";
}

export function setTheme(id) {
  if (!IDS.includes(id)) return;
  document.documentElement.setAttribute("data-theme", id);
  try {
    localStorage.setItem(KEY, id);
  } catch {
    // storage blocked: the theme still applies until the page reloads
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function savedTheme() {
  try {
    const t = localStorage.getItem(KEY);
    return IDS.includes(t) ? t : "navy";
  } catch {
    return "navy";
  }
}

/** Inside the app: apply the saved theme, and put the website back on navy when the app unmounts. */
export function useAppTheme() {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", savedTheme());
    listeners.forEach((fn) => fn());
    return () => {
      document.documentElement.setAttribute("data-theme", "navy");
      listeners.forEach((fn) => fn());
    };
  }, []);
}

/** The current theme id, updating when it changes. */
export function useTheme() {
  return useSyncExternalStore(subscribe, read, () => "navy");
}
