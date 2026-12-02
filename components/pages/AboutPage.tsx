"use client";

import Link from "next/link";
import Icon from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { useLang } from "@/components/LanguageProvider";
import { hrAuditCopy } from "@/lib/hrAuditCopy";
import { prefillContact } from "@/lib/prefill";

const copy = {
  fr: {
    home: "Accueil",
    firm: "Le cabinet",
    eyebrow: "Le cabinet",
    introTitle: "Indépendant par conviction, international par méthode, proche par choix.",
    cta: "Prendre contact",
    whatsapp: "Écrire sur WhatsApp",
    cardTitle: "Fiche d'identité",
    cardRows: [
      { label: "Créé en", value: "2017" },
      { label: "Siège", value: "Aïn Chock, Casablanca" },
      { label: "Immatriculation", value: "RC 375243" },
      { label: "Domaines", value: "10+ expertises" },
    ],
    storyEyebrow: "01 / Notre histoire",
    storyTitle: "Un cabinet à taille humaine, une exigence internationale.",
    storyP1:
      "Nous sommes un cabinet indépendant, installé à Aïn Chock à Casablanca depuis 2017. Nous travaillons avec des PME marocaines, des groupes et des filiales étrangères — toujours avec la même exigence et la même discrétion, quel que soit la taille du dossier.",
    storyP2:
      "Nos méthodes suivent les normes marocaines et internationales, et notre réseau en Europe, en Afrique et au Moyen-Orient nous aide sur les projets transfrontaliers. Mais nous restons un cabinet à taille humaine : vous nous appelez, nous vous répondons, et nous connaissons votre dossier.",
    valuesEyebrow: "02 / Ce qui nous distingue",
    valuesTitle: "Quatre engagements qui tiennent dans la durée.",
    methodEyebrow: "03 / Notre méthode",
    methodTitle: "Une méthode simple, tenue jusqu'au bout.",
    methodSteps: [
      {
        title: "Écoute",
        text: "Un premier échange pour comprendre votre activité, votre structure et vos contraintes réelles — sans jargon et sans engagement.",
      },
      {
        title: "Cadrage",
        text: "Une proposition écrite, un périmètre clair, un calendrier et un interlocuteur unique. Vous savez ce qui est fait, quand et par qui.",
      },
      {
        title: "Exécution",
        text: "Une production rigoureuse, des points réguliers et une restitution lisible. Nous restons disponibles après la mission.",
      },
    ],
    locationEyebrow: "04 / Nous rencontrer",
    locationTitle: "Au cœur de Casablanca.",
    locationText:
      "Nos bureaux se trouvent à Aïn Chock. Les rendez-vous se tiennent sur place ou en visioconférence, selon votre préférence.",
    addressLabel: "Adresse",
    address: "Lotissement Mandarona, Rue 25, N° 34, Aïn Chock, 20470 Casablanca, Maroc",
    hoursLabel: "Horaires",
    hours: "Lundi – Vendredi, 9h00 – 18h00",
    map: "Voir sur Google Maps",
    ctaTitle: "Vous souhaitez rencontrer le cabinet ?",
    ctaText:
      "Décrivez votre situation en quelques lignes. Nous revenons vers vous avec une première lecture claire, sans engagement.",
    ctaButton: "Demander un rendez-vous",
  },
  en: {
    home: "Home",
    firm: "The firm",
    eyebrow: "The firm",
    introTitle: "Independent by conviction, international by method, close by choice.",
    cta: "Get in touch",
    whatsapp: "Message us on WhatsApp",
    cardTitle: "Fact sheet",
    cardRows: [
      { label: "Founded", value: "2017" },
      { label: "Office", value: "Aïn Chock, Casablanca" },
      { label: "Registration", value: "RC 375243" },
      { label: "Practice areas", value: "10+ services" },
    ],
    storyEyebrow: "01 / Our story",
    storyTitle: "A human-scale firm with international standards.",
    storyP1:
      "We are an independent firm based in Aïn Chock, Casablanca since 2017. We work with Moroccan SMEs, groups and foreign subsidiaries — always with the same care and the same discretion, whatever the size of the engagement.",
    storyP2:
      "Our methods meet Moroccan and international standards, and our network in Europe, Africa and the Middle East supports cross-border projects. Yet we remain a human-scale firm: you call, we answer, and we know your file.",
    valuesEyebrow: "02 / What sets us apart",
    valuesTitle: "Four commitments that hold over time.",
    methodEyebrow: "03 / Our method",
    methodTitle: "A simple method, carried through to the end.",
    methodSteps: [
      {
        title: "Listen",
        text: "A first conversation to understand your business, your structure and your real constraints — no jargon, no commitment.",
      },
      {
        title: "Scope",
        text: "A written proposal, a clear perimeter, a timetable and one dedicated contact. You know what is done, when and by whom.",
      },
      {
        title: "Deliver",
        text: "Rigorous production, regular check-ins and legible reporting. We remain available after the engagement.",
      },
    ],
    locationEyebrow: "04 / Meet us",
    locationTitle: "At the heart of Casablanca.",
    locationText:
      "Our offices are in Aïn Chock. Meetings can be held on site or by video call, whichever you prefer.",
    addressLabel: "Address",
    address: "Lotissement Mandarona, Rue 25, N° 34, Aïn Chock, 20470 Casablanca, Morocco",
    hoursLabel: "Opening hours",
    hours: "Monday – Friday, 9:00 – 18:00",
    map: "View on Google Maps",
    ctaTitle: "Would you like to meet the firm?",
    ctaText:
      "Describe your situation in a few lines. We will come back to you with a clear first reading, with no commitment.",
    ctaButton: "Request a meeting",
  },
};

export default function AboutPage() {
  const { t, lang } = useLang();
  const c = copy[lang];
  const values = hrAuditCopy[lang].valueProposition.items;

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
            <Link href="/" className="transition-colors hover:text-white">
              {c.home}
            </Link>
            <span aria-hidden>/</span>
            <span className="text-teal-200">{c.firm}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <Reveal>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-200">
                {c.eyebrow}
              </span>
              <h1 className="mt-6 max-w-[820px] text-[2.2rem] font-semibold leading-[1.06] tracking-tight sm:text-[3rem] lg:text-[3.5rem]">
                {t.firm.title}
              </h1>
              <p className="mt-6 max-w-[620px] text-[13px] leading-[1.9] text-white/65 sm:text-[14px]">
                {t.firm.p1}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => prefillContact(lang === "fr" ? "Le cabinet" : "The firm")} className="btn-copper">
                  {c.cta} <Icon name="arrow" className="h-4 w-4" />
                </button>
                <a href={t.links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline-navy">
                  <Icon name="whatsapp" className="h-4 w-4" /> {c.whatsapp}
                </a>
              </div>
            </Reveal>

            <Reveal delay={100} className="hidden lg:block">
              <div className="border border-white/15 bg-white/[0.04] p-7 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                  {c.cardTitle}
                </p>
                <dl className="mt-5 space-y-4">
                  {c.cardRows.map((row, i) => (
                    <div
                      key={row.label}
                      className={`flex items-start justify-between gap-6 ${
                        i < c.cardRows.length - 1 ? "border-b border-white/10 pb-4" : ""
                      }`}
                    >
                      <dt className="text-[11px] uppercase tracking-wide text-white/45">{row.label}</dt>
                      <dd className="text-right text-[13px] font-semibold text-white">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="border-b border-line bg-white py-16 sm:py-24">
        <div className="container-shell grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">
              {c.storyEyebrow}
            </span>
            <h2 className="mt-4 max-w-[380px] text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[32px]">
              {c.storyTitle}
            </h2>
          </Reveal>
          <Reveal delay={80} from="right">
            <div className="space-y-6">
              <p className="text-[15px] leading-[1.95] text-navy/75 sm:text-[16px]">{c.storyP1}</p>
              <p className="text-[13px] leading-[1.95] text-navy/60">{c.storyP2}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-line bg-mist py-16 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">
              {c.valuesEyebrow}
            </span>
            <h2 className="mt-4 max-w-[620px] text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[32px]">
              {c.valuesTitle}
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-px border-l border-t border-line sm:grid-cols-2">
            {values.map((item, i) => (
              <Reveal key={item.id} delay={i * 60}>
                <div className="flex h-full flex-col border-b border-r border-line bg-white p-7">
                  <span className="text-[11px] font-bold tabular-nums text-copper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-[15px] font-semibold leading-snug tracking-tight text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[12px] leading-[1.85] text-navy/60">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Figures */}
      <section className="border-b border-line bg-navy py-1 text-white">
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

      {/* Method */}
      <section className="border-b border-line bg-white py-16 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">
              {c.methodEyebrow}
            </span>
            <h2 className="mt-4 max-w-[620px] text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[32px]">
              {c.methodTitle}
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {c.methodSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 60}>
                <article className="flex h-full flex-col border border-line bg-mist p-7">
                  <span className="flex h-9 w-9 items-center justify-center border border-copper/30 text-[12px] font-bold tabular-nums text-copper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-[15px] font-semibold leading-snug tracking-tight text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[12px] leading-[1.85] text-navy/60">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="border-b border-line bg-mist py-16 sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-copper">
              {c.locationEyebrow}
            </span>
            <h2 className="mt-4 text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[32px]">
              {c.locationTitle}
            </h2>
            <p className="mt-5 max-w-[400px] text-[13px] leading-[1.9] text-navy/60">{c.locationText}</p>
          </Reveal>
          <Reveal delay={80} from="right">
            <div className="divide-y divide-line border border-line bg-white">
              <div className="flex items-start gap-5 p-7">
                <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-navy/40">
                    {c.addressLabel}
                  </p>
                  <p className="mt-2 max-w-[420px] text-[13px] leading-relaxed text-navy/70">{c.address}</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Lotissement+Mandarona+Rue+25+Ain+Chock+20470+Casablanca"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-copper hover:underline"
                  >
                    {c.map} <Icon name="arrow" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-5 p-7">
                <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-navy/40">
                    {c.hoursLabel}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-navy/70">{c.hours}</p>
                </div>
              </div>
            </div>
          </Reveal>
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
                  {c.ctaTitle}
                </h2>
                <p className="mt-4 max-w-[560px] text-[13px] leading-[1.9] text-navy/55">{c.ctaText}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <button type="button" onClick={() => prefillContact(lang === "fr" ? "Le cabinet" : "The firm")} className="btn-copper">
                  {c.ctaButton} <Icon name="arrow" className="h-4 w-4" />
                </button>
                <a href={t.links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Icon name="whatsapp" className="h-4 w-4 text-signal" /> {c.whatsapp}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
