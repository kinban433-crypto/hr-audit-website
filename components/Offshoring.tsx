"use client";

import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";
import { prefillContact } from "@/lib/prefill";

export default function Offshoring() {
  const { t } = useLang();

  return (
    <section id="offshoring" className="border-y border-white/10 bg-teal-navy py-20 text-white sm:py-24">
      <div className="container-shell grid gap-12 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
        <div>
          <Reveal>
            <span className="eyebrow !text-copper-300">{t.offshoring.eyebrow}</span>
            <h2 className="mt-5 max-w-[860px] text-[32px] font-semibold leading-[1.12] tracking-tight text-white sm:text-[44px]">
              {t.offshoring.title}
            </h2>
            <p className="mt-6 max-w-[780px] text-[14px] leading-[1.9] text-white/65">{t.offshoring.subtitle}</p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-9 flex flex-wrap gap-2">
              {t.offshoring.benefits.map((benefit: string, i: number) => (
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
              {t.offshoring.cta} <Icon name="arrow" className="h-4 w-4" />
            </button>
            <p className="mt-4 text-[10px] leading-relaxed text-white/40">{t.offshoring.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
