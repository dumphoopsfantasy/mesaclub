import { useSyncExternalStore } from "react";

export type Lang = "en" | "el";

/** Locale used for dates and times in each language. */
export const LOCALES: Record<Lang, string> = { en: "en-US", el: "el-GR" };

export const LANGUAGE_STORAGE_KEY = "mesaclub.language.v2";

/**
 * Demo starts in English. A saved choice after that wins; browser language does not
 * switch the demo into Greek on first load.
 */
export function pickLanguage(saved: string | null, _browserLanguage: string | null): Lang {
  if (saved === "en" || saved === "el") return saved;
  return "en";
}

let current: Lang | null = null;
const listeners = new Set<() => void>();

function readClient(): Lang {
  if (current) return current;
  let saved: string | null = null;
  try {
    saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    // Storage can be blocked (private mode); fall back to English.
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

/** The server always renders English; a saved language choice applies once hydrated. */
export function useLanguage(): Lang {
  return useSyncExternalStore(subscribe, readClient, () => "en");
}
