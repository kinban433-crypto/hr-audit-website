"use client";

import { useEffect, useRef } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

export default function Industries() {
  const { t } = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const pausedRef = useRef(false);

  const scroll = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  // Tie the horizontal slider to page scroll while this section is on screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track || pausedRef.current) {
        frame = 0;
        return;
      }
      const rect = section.getBoundingClientRect();
      const span = window.innerHeight + rect.height;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / span));
      const max = track.scrollWidth - track.clientWidth;
      track.scrollLeft = progress * max;
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="industries" className="bg-mist py-20 sm:py-24">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <Reveal>
            <span className="eyebrow">{t.industries.eyebrow}</span>
            <h2 className="heading-corporate mt-5">{t.industries.title}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[450px] text-[13px] leading-[1.9] text-navy/60">{t.industries.subtitle}</p>
          </Reveal>
        </div>

        <div className="mt-9 flex justify-end gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label={t.industries.prev} className="flex h-10 w-10 items-center justify-center border border-line bg-white text-navy transition-colors hover:border-copper hover:text-copper">
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label={t.industries.next} className="flex h-10 w-10 items-center justify-center border border-line bg-white text-navy transition-colors hover:border-copper hover:text-copper">
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={trackRef}
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
          className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
        >
          {t.industries.items.map((item: any, i: number) => (
            <article key={item.title} className="card-line w-[300px] shrink-0 snap-start p-6 sm:w-[340px]">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border border-copper/25 text-copper"><Icon name={item.icon} className="h-5 w-5" /></span>
                <span className="text-[10px] font-bold tabular-nums text-navy/25">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-8 text-[16px] font-bold leading-snug tracking-tight text-navy">{item.title}</h3>
              <p className="mt-3 text-[12px] leading-[1.8] text-navy/55">{item.desc}</p>
              <span className="mt-6 block h-px w-12 bg-copper" />
            </article>
          ))}
        </div>

        <Reveal>
          <div className="mt-6 grid gap-px border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {t.industries.items.map((item: any, i: number) => (
              <div key={item.title} className="flex items-center gap-3 border-b border-r border-line bg-white px-4 py-3">
                <span className="text-[10px] font-bold tabular-nums text-copper">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[11px] font-semibold leading-snug text-navy/70">{item.title}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
