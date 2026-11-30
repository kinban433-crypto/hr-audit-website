"use client";

import { useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";
import { prefillContact } from "@/lib/prefill";

const rowIcons = ["users", "percent", "building", "shield", "spark"];

export default function CompanyFormation() {
  const { t } = useLang();
  const [active, setActive] = useState("sarl-au");
  const f = t.formation;
  const entity = f.comparator.entities[active];
  const rows = [
    { label: f.comparator.columns[0], value: entity.members },
    { label: f.comparator.columns[1], value: entity.capital },
    { label: f.comparator.columns[2], value: entity.governance },
    { label: f.comparator.columns[3], value: entity.auditor },
    { label: f.comparator.columns[4], value: entity.ideal },
  ];

  return (
    <section id="creation" className="bg-white py-20 sm:py-24">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <Reveal>
            <span className="eyebrow">{f.eyebrow}</span>
            <h2 className="heading-corporate mt-5">{f.title}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[450px] text-[13px] leading-[1.9] text-navy/60">{f.subtitle}</p>
          </Reveal>
        </div>

        {/* A. Why a chartered accountant */}
        <div className="mt-14 grid gap-8 border-y border-line py-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">01 / {f.eyebrow}</span>
            <h3 className="mt-4 text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[32px]">
              {f.why.title}
            </h3>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-[14px] leading-[1.95] text-navy/70">{f.why.p1}</p>
            <p className="mt-5 text-[13px] leading-[1.9] text-navy/55">{f.why.p2}</p>
          </Reveal>
        </div>

        {/* B. Comparator */}
        <Reveal className="mt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">02 /</span>
              <h3 className="mt-2 text-[26px] font-semibold tracking-tight text-navy sm:text-[32px]">{f.comparator.title}</h3>
              <p className="mt-3 max-w-[620px] text-[12px] leading-relaxed text-navy/55">{f.comparator.subtitle}</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {f.comparator.tabs.map((tab: { id: string; label: string }) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                aria-pressed={active === tab.id}
                className={`border px-5 py-2.5 text-[12px] font-bold transition-colors ${
                  active === tab.id
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-navy/60 hover:border-copper hover:text-copper"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div key={active} className="mt-6 animate-fade-up border border-line bg-mist">
            <div className="flex items-center justify-between gap-4 border-b border-line bg-white px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center bg-copper text-white"><Icon name="building" className="h-5 w-5" /></span>
                <span className="text-[20px] font-semibold tracking-tight text-navy">{active.toUpperCase()}</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-navy/35">{f.badge}</span>
            </div>
            {rows.map((row, i) => (
              <div key={row.label} className={`grid gap-2 px-6 py-5 sm:grid-cols-[240px_1fr] sm:gap-8 ${i !== rows.length - 1 ? "border-b border-line" : ""}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center bg-copper-50 text-copper"><Icon name={rowIcons[i]} className="h-3.5 w-3.5" /></span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-navy/55">{row.label}</span>
                </div>
                <p className="text-[13px] leading-[1.8] text-navy/80 sm:pl-10">{row.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-navy/45">{f.comparator.footnote}</p>
        </Reveal>

        {/* C. Roadmap */}
        <div className="mt-20 border-t border-line pt-14">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">03 /</span>
            <h3 className="mt-2 text-[26px] font-semibold tracking-tight text-navy sm:text-[32px]">{f.roadmap.title}</h3>
            <p className="mt-3 text-[13px] text-navy/55">{f.roadmap.subtitle}</p>
            <span className="mt-4 inline-flex items-center gap-2 border border-signal/25 bg-signal/5 px-3 py-2 text-[11px] font-bold text-signal">
              <Icon name="clock" className="h-3.5 w-3.5" /> {f.roadmap.duration}
            </span>
          </Reveal>
          <div className="relative mt-12">
            <div className="absolute left-0 right-0 top-5 hidden h-px bg-copper/40 lg:block" />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {f.roadmap.steps.map((step: any, i: number) => (
                <Reveal key={step.n} delay={i * 70}>
                  <div className="group">
                    <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center border border-copper bg-white text-[12px] font-bold tabular-nums text-copper transition-colors group-hover:bg-copper group-hover:text-white">
                      {step.n}
                    </span>
                    <h4 className="mt-5 text-[14px] font-bold leading-snug tracking-tight text-navy">{step.title}</h4>
                    <p className="mt-3 text-[11px] leading-[1.8] text-navy/55">{step.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* D. Four pillars */}
        <div className="mt-20 border-t border-line pt-14">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">04 /</span>
            <h3 className="mt-2 text-[26px] font-semibold tracking-tight text-navy sm:text-[32px]">{f.pillars.title}</h3>
          </Reveal>
          <div className="mt-8 grid gap-px border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {f.pillars.items.map((item: any, i: number) => (
              <Reveal key={item.n} delay={i * 60}>
                <div className="h-full border-b border-r border-line bg-mist p-6">
                  <span className="text-[11px] font-bold tabular-nums text-copper">{item.n}</span>
                  <h4 className="mt-6 text-[15px] font-bold tracking-tight text-navy">{item.title}</h4>
                  <p className="mt-3 text-[12px] leading-[1.8] text-navy/55">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={100}>
            <button type="button" onClick={() => prefillContact("creation")} className="btn-copper mt-8 !rounded-sm">
              {f.cta} <Icon name="arrow" className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
