"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { LOCALES_PART_1 } from "./localesPart1";
import { LOCALES_PART_2 } from "./localesPart2";
import {
  LANGUAGES,
  type LanguageCode,
  type LanguageOption,
  type TranslationDictionary,
} from "./types";

const ALL_TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  ...LOCALES_PART_1,
  ...LOCALES_PART_2,
};

const STORAGE_KEY = "shortlist_lang";
const VALID_CODES = new Set<LanguageCode>(LANGUAGES.map((l) => l.code));

let currentLang: LanguageCode = "en";
const listeners = new Set<() => void>();

function readStoredLang(): LanguageCode {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (saved && VALID_CODES.has(saved)) {
      currentLang = saved;
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return currentLang;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): LanguageCode {
  return readStoredLang();
}

function getServerSnapshot(): LanguageCode {
  return "en";
}

function updateStoredLanguage(code: LanguageCode) {
  currentLang = code;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage access errors
    }
  }
  listeners.forEach((listener) => listener());
}

interface LanguageContextValue {
  lang: LanguageCode;
  languageInfo: LanguageOption;
  dir: "ltr" | "rtl";
  t: TranslationDictionary;
  setLanguage: (code: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const languageInfo =
    LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    document.documentElement.lang = languageInfo.code;
    document.documentElement.dir = languageInfo.dir;
  }, [languageInfo.code, languageInfo.dir]);

  const value: LanguageContextValue = {
    lang,
    languageInfo,
    dir: languageInfo.dir,
    t: ALL_TRANSLATIONS[lang],
    setLanguage: updateStoredLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
