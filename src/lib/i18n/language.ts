import { useSyncExternalStore } from "react";

export type Lang = "en" | "el";

/** Locale used for dates and times in each language. */
export const LOCALES: Record<Lang, string> = { en: "en-US", el: "el-GR" };

export const LANGUAGE_STORAGE_KEY = "mesaclub.language";

/**
 * A saved choice always wins. Without one, English is the default unless the browser's
 * own language is Greek.
 */
export function pickLanguage(saved: string | null, browserLanguage: string | null): Lang {
  if (saved === "en" || saved === "el") return saved;
  return browserLanguage?.toLowerCase().startsWith("el") ? "el" : "en";
}

let current: Lang | null = null;
const listeners = new Set<() => void>();

function readClient(): Lang {
  if (current) return current;
  let saved: string | null = null;
  try {
    saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    // Storage can be blocked (private mode); fall back to the browser language.
  }
  current = pickLanguage(saved, window.navigator.language);
  return current;
}

export function setLanguage(lang: Lang) {
  current = lang;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // The choice still applies for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The server always renders English; the saved or browser language applies once hydrated. */
export function useLanguage(): Lang {
  return useSyncExternalStore(subscribe, readClient, () => "en");
}
