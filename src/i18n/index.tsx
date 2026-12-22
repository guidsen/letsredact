// Languages. The site picks one from the browser's settings, and the visitor
// can switch. To add a language: copy en.tsx, translate it, and list it here.

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { en, type Messages } from "./en";
import { nl } from "./nl";

export const LANGUAGES = { en: "English", nl: "Nederlands" } as const;
export type Language = keyof typeof LANGUAGES;

const messages: Record<Language, Messages> = { en, nl };
const STORAGE_KEY = "language";

function isLanguage(value: string | null | undefined): value is Language {
  return value != null && value in LANGUAGES;
}

/** A language the visitor chose earlier wins. Otherwise the browser's first supported language. */
export function detectLanguage(): Language {
  try {
    const chosen = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(chosen)) return chosen;
  } catch {
    // Storage can be blocked. The browser's language still works.
  }
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLanguage(base)) return base;
  }
  return "en";
}

interface LanguageContext {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Messages;
}

const Context = createContext<LanguageContext | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setCurrent] = useState(detectLanguage);

  const setLanguage = useCallback((next: Language) => {
    setCurrent(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Without storage the choice lasts until the page is reloaded.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t: messages[language] }), [language, setLanguage]);
  return <Context value={value}>{children}</Context>;
}

export function useLanguage(): LanguageContext {
  const context = useContext(Context);
  if (!context) throw new Error("useLanguage needs a LanguageProvider above it");
  return context;
}

/** The messages in the current language. */
export function useT(): Messages {
  return useLanguage().t;
}

/** Sets the browser tab's title in the current language. */
export function usePageTitle(pick: (t: Messages) => string) {
  const t = useT();
  const title = pick(t);
  useEffect(() => {
    document.title = title;
  }, [title]);
}
