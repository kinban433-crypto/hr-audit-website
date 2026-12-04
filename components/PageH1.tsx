"use client";

import { useLang } from "@/components/LanguageProvider";

/** Screen-reader H1 that follows the selected language. */
export default function PageH1({ fr, en }: { fr: string; en: string }) {
  const { lang } = useLang();
  return <h1 className="sr-only">{lang === "fr" ? fr : en}</h1>;
}