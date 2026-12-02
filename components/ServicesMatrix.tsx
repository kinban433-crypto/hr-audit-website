"use client";

import { useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";
import { getServiceHref } from "@/lib/servicesDetail";

export default function ServicesMatrix() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState("all");
  const items =
    filter === "all" ? t.services.items : t.services.items.filter((item: any) => item.cat === filter);

  return (
    <section id="services" className="bg-mist py-20 sm:py-24">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <Reveal>
            <span className="eyebrow">{t.services.eyebrow}</span>
            <h2 className="heading-corporate mt-5">{t.services.title}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[450px] text-[13px] leading-[1.9] text-navy/60">{t.services.subtitle}</p>
          </Reveal>
        </div>

        <Reveal delay={90}>
          <div className="mt-10 flex flex-wrap gap-2 border-b border-line pb-5">
            {t.services.filters.map((item: { id: string; label: string }) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
                className={`pill ${filter === item.id ? "pill-active" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div key={filter} className="mt-8 grid animate-fade-up gap-px border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item: any, i: number) => {
            const secondary = lang === "fr" ? item.en : item.title;
            return (
              <Reveal key={item.title} delay={i * 40}>
                <article className="group flex h-full flex-col border-b border-r border-line bg-white p-6 transition-colors hover:bg-[#FCFAF7]">
                  <span className="flex h-10 w-10 items-center justify-center border border-copper/30 text-copper transition-colors group-hover:bg-copper group-hover:text-white">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.16em] text-navy/40">{secondary}</p>
                  <h3 className="mt-1.5 text-[15px] font-bold leading-snug tracking-tight text-navy">{item.title}</h3>
                  <p className="mt-3 text-[12px] leading-[1.75] text-navy/55">{item.desc}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                    {item.bullets.map((bullet: string) => (
                      <li key={bullet} className="flex items-start gap-2 text-[11px] leading-relaxed text-navy/65">
                        <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <a href={getServiceHref(item.title)} className="mt-5 text-[10px] font-bold uppercase tracking-wide text-copper opacity-0 transition-opacity group-hover:opacity-100">
                    {t.services.cta} →
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

