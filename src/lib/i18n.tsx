"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "ar" | "en";

/** Bilingual string. Layout never mirrors — only text direction does. */
export type L = { ar: string; en: string };

type LangCtx = {
  lang: Lang;
  /** dir for TEXT blocks only (never applied to layout containers) */
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
  t: (l: L) => string;
};

const Ctx = createContext<LangCtx | null>(null);
const STORAGE_KEY = "framira-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ar") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    // deliberate: dir stays "ltr" on <html> so the layout never mirrors
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const t = useCallback((l: L) => l[lang], [lang]);

  return (
    <Ctx.Provider
      value={{ lang, dir: lang === "ar" ? "rtl" : "ltr", setLang, t }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang outside LangProvider");
  return ctx;
}
