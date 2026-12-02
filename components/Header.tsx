"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./Icons";
import Logo from "./Logo";
import { useLang } from "./LanguageProvider";
import { prefillContact } from "@/lib/prefill";
import { getServiceHref } from "@/lib/servicesDetail";

function CasablancaClock({ label }: { label: string }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Casablanca",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    setTime(format());
    const timer = window.setInterval(() => setTime(format()), 20000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 tabular-nums">
      <Icon name="clock" className="h-3.5 w-3.5 text-copper-400" />
      {label} <span suppressHydrationWarning className="font-bold text-white">{time}</span>
    </span>
  );
}

export default function Header() {
  const { t, lang, setLang } = useLang();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "contact" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("about");

  const sections = ["about", "services", "creation", "offshoring", "careers", "industries", "insights", "contact"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const map: Record<string, string> = {
      "/creation": "creation",
      "/offshoring": "offshoring",
      "/carriere": "careers",
      "/secteurs": "industries",
      "/perspectives": "insights",
      "/about": "about",
      "/services": "services",
      "/contact": "contact",
    };
    if (pathname !== "/") {
      setActive(map[pathname] ?? "");
      return;
    }
    const onScroll = () => {
      let current = "about";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const navLinks = [
    { label: t.nav.creation, href: "/creation", id: "creation" },
    { label: t.nav.offshoring, href: "/offshoring", id: "offshoring" },
    { label: t.nav.careers, href: "/carriere", id: "careers" },
    { label: t.nav.industries, href: "/secteurs", id: "industries" },
    { label: t.nav.insights, href: "/perspectives", id: "insights" },
    { label: t.nav.about, href: "/about", id: "about" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility micro-bar */}
      <div className="border-b border-white/10 bg-navy-950 text-white/65">
        <div className="container-shell flex h-9 items-center justify-between gap-4 text-[10px] font-semibold tracking-wide">
          <span className="hidden truncate md:block">{t.utility.tagline}</span>
          <span className="md:hidden">{t.nav.home} — HR AUDIT</span>
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="hidden sm:inline-flex"><CasablancaClock label={t.utility.clock} /></span>
            <div className="flex items-center rounded-sm border border-white/20 p-0.5" role="group" aria-label="Language">
              {(["fr", "en"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLang(item)}
                  aria-pressed={lang === item}
                  className={`rounded-sm px-2 py-1 uppercase tabular-nums transition-colors ${
                    lang === item ? "bg-copper text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => prefillContact("rfp")}
              className="hidden font-bold text-copper-300 transition-colors hover:text-white sm:inline-flex"
            >
              {t.utility.rfp} ↗
            </button>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className={`border-b border-line bg-white transition-shadow duration-200 ${scrolled ? "shadow-card" : ""}`}>
        <div className="container-shell flex h-[70px] items-center justify-between gap-4">
          <a href="/" className="shrink-0" aria-label="HR AUDIT">
            <Logo className="h-[48px] w-[198px]" />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
            <div className="relative" onMouseLeave={() => setOpenMenu(null)}>
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}
                onMouseEnter={() => setOpenMenu("services")}
                aria-expanded={openMenu === "services"}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2.5 py-2 text-[11px] font-bold uppercase tracking-wide transition-colors ${
                  openMenu === "services" ? "bg-teal-deep text-white" : "text-navy hover:text-copper"
                }`}
              >
                {t.nav.services} <Icon name="chevron" className="h-3.5 w-3.5" />
              </button>
              {openMenu === "services" && (
                <div data-origin="top-left" className="t-dropdown is-open absolute left-0 top-full w-[880px] border border-line bg-white p-7 shadow-editorial">
                  <div className="grid grid-cols-4 gap-7">
                    {t.menus.servicesGroups.map((group: any) => (
                      <div key={group.title}>
                        <p className="border-b border-line pb-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-copper">
                          {group.title}
                        </p>
                        <ul className="mt-4 space-y-3.5">
                          {group.items.map((item: any) => (
                            <li key={item.label}>
                              <a
                                href={getServiceHref(item.label)}
                                onClick={() => setOpenMenu(null)}
                                className="group block"
                              >
                                <span className="block text-[12px] font-bold text-navy group-hover:text-copper">{item.label}</span>
                                <span className="mt-0.5 block text-[11px] leading-snug text-navy/50">{item.desc}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <a href="/services" onClick={() => setOpenMenu(null)} className="mt-6 inline-block border-t border-line pt-4 text-[11px] font-bold uppercase tracking-wide text-copper">
                    {t.menus.viewAll}
                  </a>
                </div>
              )}
            </div>

            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-sm px-2.5 py-2 text-[11px] font-bold uppercase tracking-wide transition-colors ${
                  active === item.id ? "bg-teal-deep text-white" : "text-navy hover:text-copper"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="relative hidden lg:block" onMouseLeave={() => setOpenMenu(null)}>
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "contact" ? null : "contact")}
                onMouseEnter={() => setOpenMenu("contact")}
                aria-expanded={openMenu === "contact"}
                className="btn-copper !rounded-sm !px-5 !py-3"
              >
                {t.nav.contact} <Icon name="chevron" className="h-3.5 w-3.5" />
              </button>
              {openMenu === "contact" && (
                <div data-origin="top-right" className="t-dropdown is-open absolute right-0 top-full w-[290px] border border-line bg-white p-5 shadow-editorial">
                  <p className="text-[13px] font-bold text-navy">{t.menus.contact.title}</p>
                  <p className="mt-1 text-[11px] text-navy/50">{t.menus.contact.subtitle}</p>
                  <div className="mt-4 divide-y divide-line border-t border-line">
                    <a href={`mailto:${t.links.email}`} className="flex items-center gap-3 py-3 text-[12px] font-semibold text-navy hover:text-copper">
                      <Icon name="mail" className="h-4 w-4 text-copper" /> {t.menus.contact.email}
                    </a>
                    <a href={t.links.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-3 text-[12px] font-semibold text-navy hover:text-signal">
                      <Icon name="whatsapp" className="h-4 w-4 text-signal" /> {t.menus.contact.whatsapp}
                    </a>
                    <a href="/contact" onClick={() => setOpenMenu(null)} className="flex items-center gap-3 py-3 text-[12px] font-semibold text-navy hover:text-copper">
                      <Icon name="pin" className="h-4 w-4 text-copper" /> {t.menus.contact.details}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-sm border border-line text-navy xl:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {mobileOpen ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-line bg-white xl:hidden">
            <div className="container-shell py-4">
              <p className="border-b border-line pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-copper">{t.nav.services}</p>
              {t.menus.servicesGroups.map((group: any) => (
                <div key={group.title} className="mt-4">
                  <p className="text-[12px] font-bold text-navy">{group.title}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {group.items.map((item: any) => (
                      <a key={item.label} href={getServiceHref(item.label)} onClick={() => setMobileOpen(false)} className="text-[11px] text-navy/60">
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              <div className="mt-5 grid gap-2 border-t border-line pt-4">
                {navLinks.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="py-2 text-[12px] font-bold uppercase text-navy">
                    {item.label}
                  </a>
                ))}
                <a href={`mailto:${t.links.email}`} className="text-[12px] font-semibold text-copper">{t.menus.contact.email}</a>
                <a href={t.links.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[12px] font-semibold text-signal">{t.menus.contact.whatsapp}</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

