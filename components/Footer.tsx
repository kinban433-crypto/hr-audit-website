"use client";

import Link from "next/link";
import Icon from "./Icons";
import Logo from "./Logo";
import { useLang } from "./LanguageProvider";
import { getServiceHref } from "@/lib/servicesDetail";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-teal-deep text-white">
      <div className="container-shell pt-16">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_1fr_1.15fr]">
          {/* Brand */}
          <div>
            <Logo variant="light" className="h-[56px] w-[205px]" />
            <p className="mt-5 max-w-[330px] text-[12px] leading-[1.9] text-white/55">{t.footer.tagline}</p>
            <a href={t.links.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 border border-signal/40 bg-signal/10 px-4 py-2.5 text-[11px] font-bold text-emerald-300 transition-colors hover:bg-signal/20">
              <Icon name="whatsapp" className="h-4 w-4" /> {t.footer.whatsapp}
            </a>
          </div>

          {/* Expertise */}
          <div>
            <h3 className="border-b border-white/10 pb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-copper-300">{t.footer.servicesTitle}</h3>
            <ul className="mt-5 space-y-3">
              {t.footer.services.map((item: string) => (
                <li key={item}>
                  <a href={getServiceHref(item)} className="text-[12px] text-white/60 transition-colors hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="border-b border-white/10 pb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-copper-300">{t.footer.contactTitle}</h3>
            <div className="mt-5 space-y-4 text-[12px] leading-[1.8] text-white/60">
              <p className="flex items-start gap-2.5"><Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />{t.location.title}</p>
              <a href={`tel:${t.links.phone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 hover:text-white"><Icon name="phone" className="h-4 w-4 shrink-0 text-copper-400" />{t.links.phone}</a>
              <a href={`mailto:${t.links.email}`} className="flex items-center gap-2.5 break-all hover:text-white"><Icon name="mail" className="h-4 w-4 shrink-0 text-copper-400" />{t.links.email}</a>
              <p className="flex items-center gap-2.5"><Icon name="globe" className="h-4 w-4 shrink-0 text-copper-400" />{t.links.site}</p>
              <a href="/carriere" className="flex items-center gap-2.5 hover:text-white"><Icon name="users" className="h-4 w-4 shrink-0 text-copper-400" />{t.footer.careers}</a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="border-b border-white/10 pb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-copper-300">{t.footer.legalTitle}</h3>
            <div className="mt-5 space-y-3 text-[11px] leading-[1.8] text-white/50">
              <p className="font-semibold text-white/75">SARL AU</p>
              <p>{t.footer.formation}</p>
              <p className="tabular-nums">{t.footer.identification}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between py-6">
          <a href="/" className="inline-flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-white/45 transition-colors hover:text-white">
            {t.footer.top} <Icon name="arrowUp" className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Regulatory & legal compliance bar */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-white/10 py-5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/55">
          <span className="text-teal-200">{t.legal.navTitle} :</span>
          <Link href="/mentions-legales" className="transition-colors hover:text-white">{t.footer.regulatory}</Link>
          <Link href="/confidentialite" className="transition-colors hover:text-white">{t.footer.privacy}</Link>
          <Link href="/cookies" className="transition-colors hover:text-white">{t.footer.cookies}</Link>
          <Link href="/avis-emails" className="transition-colors hover:text-white">{t.footer.emailDisclaimer}</Link>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("hra:open-cookie-prefs"))}
            className="text-teal-200 transition-colors hover:text-white"
          >
            {t.cookieBanner.settings}
          </button>
        </div>

        <div className="flex flex-col gap-2 py-6 text-[10px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} — {t.links.site}</p>
          <p>{t.footer.photoCredit}</p>
        </div>
      </div>
    </footer>
  );
}

