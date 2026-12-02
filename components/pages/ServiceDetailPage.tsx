"use client";

import Link from "next/link";
import Icon from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { useLang } from "@/components/LanguageProvider";
import { getService } from "@/lib/servicesDetail";
import { prefillContact } from "@/lib/prefill";

const categoryLabel: Record<string, Record<string, string>> = {
  fr: {
    business: "Business Services & Paie",
    audit: "Audit & Commissariat",
    advisory: "Advisory & M&A",
    tax: "Fiscalité & Juridique",
  },
  en: {
    business: "Business Services & Payroll",
    audit: "Audit & Assurance",
    advisory: "Advisory & M&A",
    tax: "Tax & Legal",
  },
};

const labels: Record<string, Record<string, string>> = {
  fr: {
    services: "Nos expertises",
    forWhom: "Pour qui ?",
    deliverables: "Ce que nous livrons",
    approach: "Notre approche",
    outcomes: "Ce que vous y gagnez",
    related: "Services associés",
    ctaTitle: "Un besoin précis ? Parlons-en.",
    ctaText:
      "Décrivez votre situation en quelques lignes. Nous revenons vers vous avec une première lecture claire, sans engagement.",
    ctaButton: "Demander un échange",
    whatsapp: "Écrire sur WhatsApp",
    back: "Tous les services",
  },
  en: {
    services: "Our expertise",
    forWhom: "Who it is for",
    deliverables: "What we deliver",
    approach: "Our approach",
    outcomes: "What you gain",
    related: "Related services",
    ctaTitle: "A specific need? Let's talk.",
    ctaText:
      "Describe your situation in a few lines. We will come back to you with a clear first reading, with no commitment.",
    ctaButton: "Request a conversation",
    whatsapp: "Message us on WhatsApp",
    back: "All services",
  },
};

const creationLabel: Record<string, { title: string; subtitle: string }> = {
  fr: {
    title: "Création d'entreprise",
    subtitle: "Constitution SARL, SARL AU, SAS et SA, clé en main à Casablanca.",
  },
  en: {
    title: "Company Formation",
    subtitle: "Turnkey SARL, SARL AU, SAS and SA incorporation in Casablanca.",
  },
};

export default function ServiceDetailPage({ slug }: { slug: string }) {
  const { lang, t } = useLang();
  const copy = labels[lang];
  const service = getService(lang, slug) ?? getService(lang, "expertise-comptable");

  if (!service) return null;

  const related = service.related
    .map((item) => {
      if (item === "creation") {
        return {
          slug: item,
          href: "/creation",
          title: creationLabel[lang].title,
          subtitle: creationLabel[lang].subtitle,
        };
      }
      const entry = getService(lang, item);
      if (!entry) return null;
      return {
        slug: entry.slug,
        href: `/services/${entry.slug}`,
        title: entry.title,
        subtitle: entry.subtitle,
      };
    })
    .filter((item): item is { slug: string; href: string; title: string; subtitle: string } => Boolean(item));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.14) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div className="container-shell relative py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
            <Link href="/services" className="transition-colors hover:text-white">
              {copy.services}
            </Link>
            <span aria-hidden>/</span>
            <span className="text-teal-200">{categoryLabel[lang][service.category]}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center border border-white/20 text-teal-200">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-200">
                  {categoryLabel[lang][service.category]}
                </span>
              </div>
              <h1 className="mt-6 max-w-[820px] text-[2.2rem] font-semibold leading-[1.06] tracking-tight sm:text-[3rem] lg:text-[3.5rem]">
                {service.title}
              </h1>
              <p className="mt-6 max-w-[640px] text-[13px] leading-[1.9] text-white/65 sm:text-[14px]">
                {service.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => prefillContact(service.title)} className="btn-copper">
                  {copy.ctaButton} <Icon name="arrow" className="h-4 w-4" />
                </button>
                <a href={t.links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline-navy">
                  <Icon name="whatsapp" className="h-4 w-4" /> {copy.whatsapp}
                </a>
              </div>
            </Reveal>

            <Reveal delay={100} className="hidden lg:block">
              <div className="border border-white/15 bg-white/[0.04] p-7 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                  {lang === "fr" ? "En bref" : "At a glance"}
                </p>
                <dl className="mt-5 space-y-4">
                  <div className="flex items-start justify-between gap-6 border-b border-white/10 pb-4">
                    <dt className="text-[11px] uppercase tracking-wide text-white/45">{copy.forWhom}</dt>
                    <dd className="text-right text-[13px] font-semibold tabular-nums text-white">
                      {String(service.forWhom.length).padStart(2, "0")}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-6 border-b border-white/10 pb-4">
                    <dt className="text-[11px] uppercase tracking-wide text-white/45">{copy.deliverables}</dt>
                    <dd className="text-right text-[13px] font-semibold tabular-nums text-white">
                      {String(service.deliverables.length).padStart(2, "0")}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-6">
                    <dt className="text-[11px] uppercase tracking-wide text-white/45">{copy.approach}</dt>
                    <dd className="text-right text-[13px] font-semibold tabular-nums text-white">
                      {String(service.approach.length).padStart(2, "0")}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Intro + audience */}
      <section className="border-b border-line bg-white py-16 sm:py-20">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">01 / {copy.services}</span>
            <p className="mt-6 text-[15px] leading-[1.95] text-navy/75 sm:text-[16px]">{service.intro}</p>
          </Reveal>
          <Reveal delay={80} from="right">
            <div className="border border-line bg-mist p-7">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-copper">{copy.forWhom}</h2>
              <ul className="mt-5 space-y-4">
                {service.forWhom.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-line pb-4 text-[12px] leading-relaxed text-navy/65 last:border-0 last:pb-0">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-b border-line bg-mist py-16 sm:py-20">
        <div className="container-shell">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">02 / {copy.deliverables}</span>
            <h2 className="mt-4 max-w-[620px] text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[32px]">
              {lang === "fr" ? "Des livrables cadrés, pas des promesses." : "Scoped deliverables, not promises."}
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-px border-l border-t border-line sm:grid-cols-2">
            {service.deliverables.map((item, i) => (
              <Reveal key={item} delay={i * 50}>
                <div className="flex h-full items-start gap-5 border-b border-r border-line bg-white p-6">
                  <span className="text-[11px] font-bold tabular-nums text-copper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[13px] leading-[1.8] text-navy/70">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="border-b border-line bg-white py-16 sm:py-20">
        <div className="container-shell">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">03 / {copy.approach}</span>
            <h2 className="mt-4 max-w-[620px] text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[32px]">
              {lang === "fr" ? "Une méthode lisible, du premier échange à la restitution." : "A legible method, from first conversation to reporting."}
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {service.approach.map((step, i) => (
              <Reveal key={step.title} delay={i * 60}>
                <article className="flex h-full flex-col border border-line bg-mist p-7">
                  <span className="flex h-9 w-9 items-center justify-center border border-copper/30 text-[12px] font-bold tabular-nums text-copper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-[15px] font-semibold leading-snug tracking-tight text-navy">{step.title}</h3>
                  <p className="mt-3 text-[12px] leading-[1.85] text-navy/60">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="bg-teal-deep py-16 text-white sm:py-20">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-200">04 / {copy.outcomes}</span>
              <h2 className="mt-4 text-[26px] font-semibold leading-tight tracking-tight sm:text-[32px]">
                {lang === "fr" ? "Ce que cela change pour votre entreprise." : "What it changes for your business."}
              </h2>
            </Reveal>
            <Reveal delay={80} from="right">
              <ul className="grid gap-px border border-white/15 sm:grid-cols-2">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 border border-white/10 bg-white/[0.04] p-5 text-[12px] leading-relaxed text-white/75">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-teal-200" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="border-b border-line bg-white py-16 sm:py-20">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">05</span>
              <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[30px]">
                {copy.related}
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <Link href="/services" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-copper hover:underline">
                {copy.back} <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-px border-l border-t border-line md:grid-cols-3">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 60}>
                <Link href={item.href} className="group flex h-full flex-col border-b border-r border-line bg-mist p-7 transition-colors hover:bg-[#FCFAF7]">
                  <span className="text-[10px] font-bold tabular-nums text-copper">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 text-[16px] font-semibold leading-snug tracking-tight text-navy group-hover:text-copper">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[12px] leading-[1.8] text-navy/55">{item.subtitle}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-copper">
                    {lang === "fr" ? "Découvrir" : "Discover"} <Icon name="arrow" className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-shell">
          <Reveal>
            <div className="grid gap-8 border border-line bg-white p-8 sm:p-12 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
              <div>
                <span className="eyebrow">HR AUDIT</span>
                <h2 className="mt-4 text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[32px]">
                  {copy.ctaTitle}
                </h2>
                <p className="mt-4 max-w-[560px] text-[13px] leading-[1.9] text-navy/55">{copy.ctaText}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <button type="button" onClick={() => prefillContact(service.title)} className="btn-copper">
                  {copy.ctaButton} <Icon name="arrow" className="h-4 w-4" />
                </button>
                <a href={t.links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Icon name="whatsapp" className="h-4 w-4 text-signal" /> {copy.whatsapp}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
