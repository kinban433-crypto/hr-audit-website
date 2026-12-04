"use client";

import { useEffect, useState } from "react";
import Icon from "./Icons";
import { useLang } from "./LanguageProvider";
import { hrAuditCopy } from "@/lib/hrAuditCopy";

export default function Hero() {
  const { t, lang } = useLang();
  const copy = hrAuditCopy[lang];
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setParallax(Math.min(window.scrollY, 700) * 0.18);
        frame = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="accueil" className="relative overflow-hidden bg-teal-deep pt-[106px] text-white">
      {/* Full-bleed Casablanca photograph, as in the reference sites */}
      <div
        className="absolute -top-12 left-0 right-0 h-[calc(100%+96px)] bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: "url('/images/casablanca-towers.jpg')",
          transform: `translateY(${parallax}px) scale(1.06)`,
        }}
        role="img"
        aria-label="Casablanca, Maroc — vue de la ville"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,28,45,.96)_0%,rgba(8,28,45,.78)_55%,rgba(8,28,45,.42)_100%)]" />
      <div className="pointer-events-none absolute inset-y-0 right-[8%] hidden w-px bg-white/10 lg:block" />

      <div className="container-shell relative py-20 sm:py-28">
        <div className="max-w-[860px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-copper">{copy.hero.eyebrow}</p>
          <div className="mt-6">
            <h1 className="text-[42px] font-semibold leading-[1.1] tracking-tight text-white sm:text-[58px] lg:text-[66px]">
              {copy.hero.headline}
            </h1>
          </div>
          {copy.hero.subheadline ? (
            <div>
              <p className="mt-7 max-w-[720px] text-[14px] leading-[1.9] text-white/70 sm:text-[15px]">
                {copy.hero.subheadline}
              </p>
            </div>
          ) : null}
          <div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="/contact" className="btn-copper">
                {copy.hero.primaryCta} <Icon name="arrow" className="h-4 w-4" />
              </a>
              <a href="/creation" className="btn-outline-navy">
                {copy.hero.secondaryCta} <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
          </div>

          {copy.hero.facts.length ? (
            <div className="mt-10 border-t border-white/10 pt-6">
              <div className="grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4">
                {copy.hero.facts.map((fact) => (
                  <div key={fact.id} className="flex flex-col">
                    <span className="text-[11px] font-bold text-copper">{fact.n}</span>
                    <p className="mt-2 text-[28px] font-semibold leading-tight text-white">{fact.value}</p>
                    <p className="mt-2 text-[11px] leading-relaxed text-white/60">{fact.label}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <span className="absolute bottom-8 right-5 hidden text-right text-[10px] font-bold uppercase tracking-[0.18em] text-white/55 lg:block">
          Casablanca
          <br />
          HR AUDIT
        </span>
      </div>

    </section>
  );
}
