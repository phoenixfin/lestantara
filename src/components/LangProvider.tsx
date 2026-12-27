"use client";

import { createContext, useContext, useMemo } from "react";
import { translator, type Lang } from "@/lib/i18n";

const LangContext = createContext<Lang>("id");

export default function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export function useT() {
  const lang = useLang();
  return useMemo(() => translator(lang), [lang]);
}
