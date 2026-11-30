"use client";

import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

export default function Differentiators() {
  const { t } = useLang();

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-shell">
        <Reveal>
          <span className="eyebrow">{t.differentiators.eyebrow}</span>
          <h2 className="heading-corporate mt-5">{t.differentiators.title}</h2>
        </Reveal>
        <div className="mt-12 grid gap-px border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {t.differentiators.items.map((item: any, i: number) => (
            <Reveal key={item.n} delay={i * 60}>
              <div className="group h-full border-b border-r border-line bg-white p-7 transition-colors hover:bg-mist">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tabular-nums text-copper">{item.n}</span>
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
  );
}
