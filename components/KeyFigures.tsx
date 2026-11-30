"use client";

import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

export default function KeyFigures() {
  const { t } = useLang();

  return (
    <section className="border-y border-line bg-navy py-1 text-white">
      <div className="container-shell grid grid-cols-2 gap-px py-1 lg:grid-cols-4">
        {t.firm.metrics.map((metric: { value: string; label: string }, i: number) => (
          <Reveal key={metric.value} delay={i * 70} className="py-7">
            <div className="flex h-full flex-col justify-center border-l border-white/10 pl-5 first:border-l-0 first:pl-0 lg:pl-8">
              <span className="text-[26px] font-semibold leading-tight tracking-tight tabular-nums text-white sm:text-[30px]">
                {metric.value}
              </span>
              <span className="mt-2 max-w-[230px] text-[11px] leading-relaxed text-white/55 sm:text-xs">
                {metric.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
