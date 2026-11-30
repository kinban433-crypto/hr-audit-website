"use client";

import Hero from "@/components/Hero";
import KeyFigures from "@/components/KeyFigures";
import FirmIntro from "@/components/FirmIntro";
import ServiceHighlights from "@/components/ServiceHighlights";
import Differentiators from "@/components/Differentiators";
import Industries from "@/components/Industries";
import Insights from "@/components/Insights";
import { useLang } from "@/components/LanguageProvider";

export default function HomePage() {
  const { t } = useLang();
  return (
    <>
      <Hero />
      <KeyFigures />
      <FirmIntro />
      <ServiceHighlights />
      <Differentiators />
      <Industries />
      <Insights />
      <section className="bg-navy py-16 text-white">
        <div className="container-shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[26px] font-semibold tracking-tight">{t.contact.title}</h2>
            <p className="mt-2 max-w-[520px] text-[13px] text-white/60">{t.contact.subtitle}</p>
          </div>
          <a href="/contact" className="btn-copper">{t.nav.contact} →</a>
        </div>
      </section>
    </>
  );
}
