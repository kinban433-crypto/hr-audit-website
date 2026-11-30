"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CookiePreferences from "./CookiePreferences";
import Icon from "./Icons";
import { useLang } from "./LanguageProvider";
import { getCookiePrefs, saveCookiePrefs } from "@/lib/cookieConsent";

export default function CookieBanner() {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    setVisible(!getCookiePrefs());
    const onPrefs = () => {
      setVisible(false);
      setPreferencesOpen(false);
    };
    const openPrefs = () => {
      setVisible(false);
      setPreferencesOpen(true);
    };
    window.addEventListener("hra:cookies", onPrefs);
    window.addEventListener("hra:open-cookie-prefs", openPrefs);
    return () => {
      window.removeEventListener("hra:cookies", onPrefs);
      window.removeEventListener("hra:open-cookie-prefs", openPrefs);
    };
  }, []);

  const decide = (analytics: boolean, functional: boolean) => {
    saveCookiePrefs({ analytics, functional });
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <>
      <aside className="fixed bottom-4 left-4 z-40 w-[calc(100%-2rem)] max-w-[430px] border border-line bg-white p-5 shadow-editorial sm:bottom-6 sm:left-6" aria-label={t.cookieBanner.title}>
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-teal/10 text-teal"><Icon name="shield" className="h-4 w-4" /></span>
          <div>
            <p className="text-[13px] font-bold text-navy">{t.cookieBanner.title}</p>
            <p className="mt-2 text-[11px] leading-[1.7] text-navy/60">{t.cookieBanner.text}</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={() => decide(true, true)} className="btn-copper !rounded-sm !px-4 !py-2.5 !text-[11px]">{t.cookieBanner.accept}</button>
          <button type="button" onClick={() => decide(false, false)} className="btn-outline !rounded-sm !px-4 !py-2.5 !text-[11px]">{t.cookieBanner.reject}</button>
          <button type="button" onClick={() => setPreferencesOpen(true)} className="inline-flex items-center gap-1.5 px-2 py-2.5 text-[11px] font-bold text-teal hover:underline">
            {t.cookieBanner.customize} <Icon name="arrow" className="h-3.5 w-3.5" />
          </button>
        </div>
        <Link href="/cookies" className="mt-2 inline-block border-t border-line pt-3 text-[10px] font-semibold text-navy/45 hover:text-teal">
          {t.legal.cookies.label}
        </Link>
      </aside>

      {preferencesOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-navy/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={t.cookieBanner.settings} onMouseDown={(e) => { if (e.target === e.currentTarget) setPreferencesOpen(false); }}>
          <div className="t-modal is-open relative my-6 w-full max-w-[720px] bg-white shadow-editorial">
            <button type="button" onClick={() => setPreferencesOpen(false)} aria-label={t.legal.close} className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-line text-navy hover:border-teal hover:text-teal">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 5l14 14M19 5 5 19" /></svg>
            </button>
            <div className="border-b border-line bg-teal-deep p-6 text-white sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-200">{t.cookieBanner.settings}</p>
              <h2 className="mt-2 text-[24px] font-semibold tracking-tight">{t.legal.cookies.title}</h2>
              <p className="mt-2 max-w-[560px] text-[11px] leading-relaxed text-white/65">{t.legal.cookies.intro}</p>
            </div>
            <div className="p-4 sm:p-6">
              <CookiePreferences inModal />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
