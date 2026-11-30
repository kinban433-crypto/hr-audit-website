"use client";

import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";
import { hrAuditCopy } from "@/lib/hrAuditCopy";

export default function FirmIntro() {
  const { t, lang } = useLang();
  const copy = hrAuditCopy[lang];

  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <Reveal from="left">
            <span className="eyebrow">HR AUDIT</span>
            <h2 className="heading-corporate mt-5">{copy.valueProposition.heading}</h2>
            <p className="mt-6 max-w-[360px] text-[13px] leading-[1.9] text-navy/55">
              {t.firm.p2}
            </p>
            <a href="/services" className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-copper hover:underline">
              {t.menus.viewAll} <Icon name="arrow" className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={90} from="right">
            <div className="grid gap-px border-l border-t border-line sm:grid-cols-2">
              {copy.valueProposition.items.map((item, i) => (
                <div key={item.id} className="border-b border-r border-line bg-mist p-6">
                  <span className="text-[10px] font-bold tabular-nums text-copper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-[14px] font-semibold leading-snug tracking-tight text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[12px] leading-[1.8] text-navy/55">{item.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {t.firm.metrics.map((metric: any, i: number) => (
            <Reveal key={metric.value} delay={i * 60}>
              <div className="h-full border-b border-r border-line p-7">
                <span className="text-[10px] font-bold tabular-nums text-copper">0{i + 1}</span>
                <p className="mt-5 text-[32px] font-semibold leading-none tracking-tight tabular-nums text-navy">{metric.value}</p>
                <p className="mt-4 max-w-[220px] text-[12px] leading-relaxed text-navy/55">{metric.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
