"use client";

import { useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

export default function FAQ() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-mist py-20 sm:py-24">
      <div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <span className="eyebrow">{t.faq.eyebrow}</span>
          <h2 className="heading-corporate mt-5">{t.faq.title}</h2>
          <p className="mt-6 max-w-[380px] text-[13px] leading-[1.9] text-navy/60">{t.faq.subtitle}</p>
          <a href={t.links.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 border border-signal/30 bg-signal/5 px-4 py-3 text-[12px] font-bold text-signal transition-colors hover:bg-signal/10">
            <Icon name="whatsapp" className="h-4 w-4" /> {t.links.phone}
          </a>
        </Reveal>

        <Reveal delay={90}>
          <div className="divide-y divide-line border border-line bg-white">
            {t.faq.items.map((item: { q: string; a: string }, i: number) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="t-acc" data-open={isOpen ? "true" : "false"}>
                  <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="group flex w-full items-start justify-between gap-5 px-6 py-5 text-left transition-colors hover:bg-mist sm:px-7">
                    <span className="flex items-start gap-4">
                      <span className="mt-0.5 text-[11px] font-bold tabular-nums text-copper">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[13px] font-bold leading-snug text-navy sm:text-[14px]">{item.q}</span>
                    </span>
                    <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border transition-colors ${isOpen ? "border-copper bg-copper text-white" : "border-line text-navy/50 group-hover:border-copper group-hover:text-copper"}`}>
                      <span className="t-acc-chevron"><Icon name="chevron" className="h-3.5 w-3.5" /></span>
                    </span>
                  </button>
                  <div className="t-acc-panel">
                    <div className="t-acc-panel-inner">
                      <p className="px-6 pb-6 pl-[46px] text-[12px] leading-[1.9] text-navy/60 sm:px-7 sm:pl-[52px]">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
