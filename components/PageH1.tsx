"use client";

import { useLang } from "@/components/LanguageProvider";

/** H1 that follows the selected language; sr-only by default, or visible when `visible` is set. */
export default function PageH1({
  fr,
  en,
  visible = false,
  className = "",
}: {
  fr: string;
  en: string;
  visible?: boolean;
  className?: string;
}) {
  const { lang } = useLang();
  return <h1 className={visible ? className : "sr-only"}>{lang === "fr" ? fr : en}</h1>;
}
