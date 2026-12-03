"use client";

import Icon from "./Icons";
import { useLang } from "./LanguageProvider";

export default function WhatsappFloat() {
  const { t } = useLang();

  return (
    <a
      href={t.links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.footer.whatsapp}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-white/20 bg-signal p-3.5 text-white shadow-card transition-transform duration-200 motion-reduce:transition-none hover:-translate-y-0.5 sm:bottom-7 sm:right-7"
    >
      <span className="relative flex h-7 w-7 items-center justify-center">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/50" />
        <Icon name="whatsapp" className="relative h-7 w-7" />
      </span>
      <span className="whitespace-nowrap text-[11px] font-bold">
        {t.footer.whatsapp} · {t.links.phone}
      </span>
    </a>
  );
}
