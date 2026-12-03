"use client";

import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";
import { prefillContact } from "@/lib/prefill";

export default function Offshoring() {
  const { t } = useLang();
  const o = t.offshoring;

  return (
    <>
      {/* A. Hero */}
      <section id="offshoring" className="border-y border-white/10 bg-teal-navy py-20 text-white sm:py-24">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
          <div>
            <Reveal>
              <span className="eyebrow !text-copper-300">{o.eyebrow}</span>
              <h2 className="mt-5 max-w-[860px] text-[32px] font-semibold leading-[1.12] tracking-tight text-white sm:text-[44px]">
                {o.title}
              </h2>
              <p className="mt-6 max-w-[780px] text-[14px] leading-[1.9] text-white/65">{o.subtitle}</p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-9 flex flex-wrap gap-2">
                {o.benefits.map((benefit: string, i: number) => (
                  <span key={benefit} className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] px-4 py-2.5 text-[11px] font-semibold text-white/80">
                    <Icon name="check" className="h-3.5 w-3.5 text-copper-300" /> {benefit}
                    <span className="ml-1 text-[9px] tabular-nums text-white/30">0{i + 1}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="border border-white/15 bg-white/[0.04] p-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">BPO Finance</p>
              <ul className="mt-5 space-y-3 text-[12px] text-white/70">
                {["Purchase-to-Pay", "Order-to-Cash", "General Ledger", "Payroll & Reporting"].map((item) => (
                  <li key={item} className="flex items-center gap-3 border-b border-white/10 pb-3 last:border-0">
                    <span className="h-1.5 w-1.5 bg-copper-400" /> {item}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => prefillContact("offshoring")} className="btn-copper mt-7 w-full !rounded-sm">
                {o.cta} <Icon name="arrow" className="h-4 w-4" />
              </button>
              <p className="mt-4 text-[10px] leading-relaxed text-white/40">{o.note}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* B. Why outsource */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <span className="eyebrow">{o.whyEyebrow}</span>
            <h2 className="heading-corporate mt-5">{o.whyTitle}</h2>
          </Reveal>
          <div className="mt-12 grid gap-px border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {o.whyItems.map((item: any, i: number) => (
              <Reveal key={item.title} delay={i * 60}>
                <div className="group h-full border-b border-r border-line bg-white p-7 transition-colors hover:bg-mist">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tabular-nums text-copper">0{i + 1}</span>
                    <Icon name="spark" className="h-4 w-4 text-copper/40 transition-colors group-hover:text-copper" />
                  </div>
                  <h3 className="mt-10 text-[17px] font-semibold leading-snug tracking-tight text-navy">{item.title}</h3>
                  <p className="mt-4 text-[12px] leading-[1.85] text-navy/55">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* C. BPO scope */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <Reveal>
              <span className="eyebrow">{o.scopeEyebrow}</span>
              <h2 className="heading-corporate mt-5">{o.scopeTitle}</h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="max-w-[450px] text-[13px] leading-[1.9] text-navy/60">{o.scopeSubtitle}</p>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-px border-l border-t border-line sm:grid-cols-2">
            {o.scopeItems.map((item: any, i: number) => (
              <Reveal key={item.name} delay={i * 60}>
                <div className="h-full border-b border-r border-line bg-white p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center bg-copper text-white">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    <span className="text-[15px] font-bold tracking-tight text-navy">{item.name}</span>
                  </div>
                  <p className="mt-5 text-[13px] leading-[1.85] text-navy/60">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* D. Process */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <span className="eyebrow">{o.processEyebrow}</span>
            <h2 className="heading-corporate mt-5">{o.processTitle}</h2>
          </Reveal>
          <div className="relative mt-12">
            <div className="absolute left-0 right-0 top-5 hidden h-px bg-copper/40 lg:block" />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {o.processSteps.map((step: any, i: number) => (
                <Reveal key={step.n} delay={i * 70}>
                  <div className="group">
                    <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center border border-copper bg-white text-[12px] font-bold tabular-nums text-copper transition-colors group-hover:bg-copper group-hover:text-white">
                      {step.n}
                    </span>
                    <h3 className="mt-5 text-[14px] font-bold leading-snug tracking-tight text-navy">{step.title}</h3>
                    <p className="mt-3 text-[11px] leading-[1.8] text-navy/55">{step.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* E. CTA */}
      <section className="bg-navy py-16 text-white">
        <div className="container-shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[26px] font-semibold tracking-tight">{o.ctaTitle}</h2>
            <p className="mt-2 max-w-[520px] text-[13px] text-white/60">{o.ctaSubtitle}</p>
          </div>
          <button type="button" onClick={() => prefillContact("offshoring")} className="btn-copper shrink-0">
            {o.ctaLabel} <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </section>
    </>
  );
}