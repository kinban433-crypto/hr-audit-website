"use client";

import Link from "next/link";
import CookiePreferences from "./CookiePreferences";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

export type LegalKind = "notices" | "privacy" | "cookies" | "emails";

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const { t } = useLang();
  const doc = t.legal[kind];
  const sections: { heading: string; paragraphs: string[] }[] = doc.sections ?? [];

  return (
    <>
      <section className="bg-teal-deep pt-[106px] text-white">
        <div className="container-shell py-14 sm:py-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-200">{t.legal.navTitle} / {doc.label}</p>
          <h1 className="mt-5 max-w-[820px] text-[36px] font-semibold leading-tight tracking-tight sm:text-[46px]">{doc.title}</h1>
          <p className="mt-4 max-w-[720px] text-[13px] leading-[1.9] text-white/65">{doc.subtitle}</p>
          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.14em] text-white/40 tabular-nums">{t.legal.updated}</p>
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-18">
        <div className="container-shell grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
          {/* Side navigation */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="border-b border-line pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-navy/45">{t.legal.navTitle}</p>
            <nav className="mt-4 flex flex-col gap-1">
              {t.legal.docs.map((item: { id: string; label: string }) => (
                <Link
                  key={item.id}
                  href={`/${item.id}`}
                  className={`border-l-2 px-3 py-2.5 text-[12px] font-semibold transition-colors ${
                    item.id === kind ? "border-teal bg-white text-teal" : "border-line text-navy/60 hover:border-teal hover:text-teal"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link href="/" className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold text-teal hover:underline">
              <Icon name="arrow" className="h-3.5 w-3.5 rotate-180" /> {t.legal.back}
            </Link>
          </aside>

          {/* Document body */}
          <article className="border border-line bg-white p-6 sm:p-10">
            {kind === "cookies" && (
              <Reveal>
                <p className="border-l-2 border-teal pl-5 text-[13px] leading-[1.9] text-navy/65">{doc.intro}</p>
              </Reveal>
            )}

            <div className={kind === "cookies" ? "mt-10" : ""}>
              {sections.map((section, i) => (
                <Reveal key={section.heading} delay={i * 40}>
                  <div className={`border-b border-line pb-8 ${i < sections.length - 1 ? "mb-8" : ""}`}>
                    <div className="flex items-start gap-4">
                      <span className="mt-1 text-[11px] font-bold tabular-nums text-teal">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h2 className="text-[18px] font-semibold tracking-tight text-navy">{section.heading}</h2>
                        {section.paragraphs.map((paragraph, j) => (
                          <p key={j} className="mt-3 text-[13px] leading-[1.95] text-navy/65">{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {kind === "cookies" && (
              <div className="mt-8">
                <CookiePreferences />
              </div>
            )}

            <div className="mt-9 border border-line bg-mist p-6">
              <p className="text-[13px] font-bold text-navy">{t.legal.question}</p>
              <p className="mt-2 text-[12px] text-navy/60">{t.legal.questionText}</p>
              <a href={`mailto:${t.links.email}`} className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold text-teal hover:underline">
                <Icon name="mail" className="h-4 w-4" /> {t.links.email}
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
