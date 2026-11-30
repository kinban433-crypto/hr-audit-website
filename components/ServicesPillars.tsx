"use client";

import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";
import { hrAuditCopy } from "@/lib/hrAuditCopy";

export default function ServicesPillars() {
  const { lang } = useLang();
  const copy = hrAuditCopy[lang];

  return (
    <section className="border-y border-line bg-white">
      <div className="container-shell py-20 sm:py-24">
        <Reveal>
          <span className="eyebrow">HR AUDIT</span>
          <h2 className="heading-corporate mt-5 max-w-[720px]">{copy.services.heading}</h2>
        </Reveal>

        <div className="mt-12 grid gap-px border border-line bg-line lg:grid-cols-3">
          {copy.services.pillars.map((pillar, i) => (
            <Reveal
              key={pillar.id}
              delay={i * 50}
              className={i === copy.services.pillars.length - 1 ? "lg:col-span-2" : ""}
            >
              <article className="flex h-full flex-col bg-white p-7">
                <div className="flex items-center justify-between border-b border-line pb-5">
                  <span className="text-[10px] font-bold tabular-nums text-copper">
                    {String(i + 1).padStart(2, "0")} / 05
                  </span>
                  <Icon name="check" className="h-4 w-4 text-teal" />
                </div>
                <h3 className="mt-6 text-[17px] font-semibold leading-snug tracking-tight text-navy">
                  {pillar.title}
                </h3>
                {pillar.subtitle && (
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy/40">
                    {pillar.subtitle}
                  </p>
                )}
                <ul className="mt-6 flex-1 space-y-4">
                  {pillar.deliverables.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-[12px] leading-[1.8] text-navy/60">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-copper" />
                      {line}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
