"use client";

import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

/** Typographic Nexia-style service categories — clean, no imagery. */
export default function ServiceHighlights() {
  const { t } = useLang();
  const groups = t.menus.servicesGroups;
  const services = t.services.items;

  const tiles = [
    { title: groups[0].title, image: "/images/casablanca-towers.jpg", position: "center 35%", desc: services[0].desc, index: "01" },
    { title: groups[1].title, image: "/images/casablanca-building.jpg", position: "center 50%", desc: services[1].desc, index: "02" },
    { title: groups[2].title, image: "/images/casablanca-street.jpg", position: "center 40%", desc: services[5].desc, index: "03" },
    { title: groups[3].title, image: "/images/casablanca-hero.jpg", position: "center 50%", desc: services[3].desc, index: "04" },
  ];

  return (
    <section className="bg-white pb-4">
      <div className="container-shell">
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((tile, i) => (
            <Reveal key={tile.title} delay={i * 60}>
              <a
                href="/services"
                className="group relative flex h-[280px] flex-col justify-between overflow-hidden bg-teal-deep p-7 text-white"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${tile.image}')`, backgroundPosition: tile.position }}
                  role="img"
                  aria-label={`Casablanca, Maroc — ${tile.title}`}
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,28,45,.92)_0%,rgba(8,28,45,.35)_100%)]" />
                <div className="relative flex items-center justify-between">
                  <span className="text-[10px] font-bold tabular-nums text-amber">
                    {tile.index} / 04
                  </span>
                  <span className="h-px w-10 bg-white/25" />
                </div>
                <div className="relative">
                  <h3 className="text-[24px] font-semibold leading-tight tracking-tight">
                    {tile.title}
                  </h3>
                  <p className="mt-3 text-[12px] leading-[1.8] text-white/70">{tile.desc}</p>
                  <span className="mt-6 inline-flex items-center gap-2 border-t border-white/20 pt-3 text-[10px] font-bold uppercase tracking-wide text-white group-hover:text-amber">
                    {t.menus.viewAll} <Icon name="arrow" className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
