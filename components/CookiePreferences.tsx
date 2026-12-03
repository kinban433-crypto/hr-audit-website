"use client";

import { useEffect, useState } from "react";
import Icon from "./Icons";
import { useLang } from "./LanguageProvider";
import { getCookiePrefs, saveCookiePrefs } from "@/lib/cookieConsent";

export default function CookiePreferences({ inModal = false }: { inModal?: boolean }) {
  const { t } = useLang();
  const c = t.legal.cookies;
  const [analytics, setAnalytics] = useState(false);
  const [functional, setFunctional] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const prefs = getCookiePrefs();
    setAnalytics(prefs?.analytics ?? false);
    setFunctional(prefs?.functional ?? false);
  }, []);

  useEffect(() => {
    const onPrefs = () => setSaved(true);
    window.addEventListener("hra:cookies", onPrefs);
    return () => window.removeEventListener("hra:cookies", onPrefs);
  }, []);

  const persist = (a: boolean, f: boolean) => {
    saveCookiePrefs({ analytics: a, functional: f });
    setAnalytics(a);
    setFunctional(f);
    setSaved(true);
  };

  const Toggle = ({ checked, onChange, disabled, label }: { checked: boolean; onChange: () => void; disabled?: boolean; label: string }) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-teal" : "bg-navy/20"} ${disabled ? "opacity-60" : ""}`}
    >
      <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 motion-reduce:transition-none ${checked ? "translate-x-5" : "translate-x-0"}`} />
    </button>
  );

  return (
    <div className={inModal ? "border border-line bg-white p-6 sm:p-8" : "border border-line bg-mist p-6 sm:p-8"}>
      <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-navy">{c.categoriesTitle}</h3>
      <div className="mt-5 divide-y divide-line border-y border-line">
        {c.categories.map((category: any) => {
          const checked = category.id === "analytics" ? analytics : category.id === "functional" ? functional : true;
          return (
            <div key={category.id} className="flex items-start justify-between gap-5 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-[13px] font-bold text-navy">{category.title}</h4>
                  <span className={`border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${category.always ? "border-teal/30 bg-teal/5 text-teal" : "border-line text-navy/45"}`}>
                    {category.badge}
                  </span>
                </div>
                <p className="mt-2 max-w-[560px] text-[11px] leading-[1.8] text-navy/55">{category.description}</p>
              </div>
              <Toggle
                checked={checked}
                disabled={category.always}
                label={category.title}
                onChange={() => {
                  if (category.id === "analytics") setAnalytics(!analytics);
                  if (category.id === "functional") setFunctional(!functional);
                }}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={() => persist(analytics, functional)} className="btn-copper flex-1 !rounded-sm">
          {c.save} <Icon name="check" className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => persist(true, true)} className="btn-outline flex-1 !rounded-sm">{c.acceptAll}</button>
        <button type="button" onClick={() => persist(false, false)} className="btn-outline flex-1 !rounded-sm">{c.rejectAll}</button>
      </div>
      {saved && <p role="status" className="mt-4 text-[11px] font-semibold text-teal">{c.saved}</p>}
    </div>
  );
}
