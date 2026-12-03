"use client";

import { useEffect, useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

type FormState = {
  help: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  source: string;
  consent: boolean;
};

export default function Contact() {
  const { t } = useLang();
  const options: string[] = t.contact.fields.helpOptions;
  const sources: string[] = t.contact.fields.sourceOptions;
  const [form, setForm] = useState<FormState>({
    help: options[0],
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
    source: sources[0],
    consent: false,
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("subject");
    if (!requested) return;
    const map: Record<string, number> = { creation: 0, offshoring: 4, rfp: 5 };
    const index = map[requested] ?? options.indexOf(requested);
    if (index >= 0 && index < options.length) {
      setForm((prev) => ({ ...prev, help: options[index] }));
    }
  }, [options]);

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      const map: Record<string, number> = { creation: 0, offshoring: 4, rfp: 5 };
      const index = map[detail] ?? options.indexOf(detail);
      setForm((prev) => ({ ...prev, help: options[index] ?? prev.help }));
      setSent(false);
    };
    window.addEventListener("hra:prefill", onPrefill);
    return () => window.removeEventListener("hra:prefill", onPrefill);
  }, [options]);

  const update = (key: keyof FormState, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const buildText = () =>
    [
      `${t.contact.fields.help} ${form.help}`,
      `${t.contact.fields.name} ${form.name}`,
      `${t.contact.fields.email} ${form.email}`,
      `${t.contact.fields.company} ${form.company}`,
      `${t.contact.fields.phone} ${form.phone}`,
      `${t.contact.fields.source} ${form.source}`,
      "",
      form.message,
    ].join("\n");

  const validate = () => {
    const valid =
      form.name.trim() &&
      form.company.trim() &&
      form.phone.trim() &&
      /^\S+@\S+\.\S+$/.test(form.email) &&
      form.message.trim() &&
      form.consent;
    if (!valid) {
      setError(t.contact.validation);
      return false;
    }
    setError("");
    return true;
  };

  const sendEmail = () => {
    if (!validate()) return;
    window.location.href = `mailto:${t.links.email}?subject=${encodeURIComponent(t.contact.mailSubject)}&body=${encodeURIComponent(buildText())}`;
    setSent(true);
  };

  const sendWhatsapp = () => {
    if (!validate()) return;
    const text = `${t.contact.whatsappIntro} ${form.help}\n\n${buildText()}`;
    window.open(`${t.links.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <Reveal>
            <span className="eyebrow">{t.contact.eyebrow}</span>
            <h2 className="heading-corporate mt-5">{t.contact.title}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[450px] text-[13px] leading-[1.9] text-navy/60">{t.contact.subtitle}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          {/* RFP form */}
          <Reveal>
            <div className="border border-line bg-mist p-6 sm:p-9">
              <div className="flex items-center justify-between border-b border-line pb-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy">RFP / Contact</span>
                <span className="text-[10px] tabular-nums text-navy/40">01 — 08</span>
              </div>

              {sent ? (
                <div className="py-10">
                  <span className="flex h-11 w-11 items-center justify-center border border-signal/30 bg-signal/5 text-signal"><span className="t-success-check" data-state="in"><Icon name="check" className="h-5 w-5" /></span></span>
                  <h3 className="mt-6 text-[22px] font-semibold tracking-tight text-navy">{t.contact.sentTitle}</h3>
                  <p className="mt-3 max-w-[480px] text-[13px] leading-relaxed text-navy/60">{t.contact.sentText}</p>
                  <button type="button" onClick={() => setSent(false)} className="btn-outline mt-6 !rounded-sm">{t.contact.again}</button>
                </div>
              ) : (
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label className="block text-[11px] font-bold text-navy/65 sm:col-span-2">
                    {t.contact.fields.help}
                    <select className="field" value={form.help} onChange={(e) => update("help", e.target.value)}>
                      {options.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>

                  <label className="block text-[11px] font-bold text-navy/65">
                    {t.contact.fields.name}
                    <input className="field" value={form.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" />
                  </label>
                  <label className="block text-[11px] font-bold text-navy/65">
                    {t.contact.fields.email}
                    <input className="field" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" />
                  </label>
                  <label className="block text-[11px] font-bold text-navy/65">
                    {t.contact.fields.company}
                    <input className="field" value={form.company} onChange={(e) => update("company", e.target.value)} autoComplete="organization" />
                  </label>
                  <label className="block text-[11px] font-bold text-navy/65">
                    {t.contact.fields.phone}
                    <input className="field" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} autoComplete="tel" />
                  </label>

                  <label className="block text-[11px] font-bold text-navy/65 sm:col-span-2">
                    {t.contact.fields.message}
                    <textarea
                      className="field min-h-[120px] resize-y"
                      maxLength={600}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder={t.contact.fields.messagePlaceholder}
                    />
                    <span className="mt-1 block text-right text-[10px] font-medium tabular-nums text-coolGray">
                      {form.message.length} / 600 {t.contact.fields.characters}
                    </span>
                  </label>

                  <label className="block text-[11px] font-bold text-navy/65 sm:col-span-2">
                    {t.contact.fields.source}
                    <select className="field" value={form.source} onChange={(e) => update("source", e.target.value)}>
                      {sources.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>

                  <label className="flex items-start gap-3 text-[11px] leading-[1.7] text-navy/60 sm:col-span-2">
                    <input type="checkbox" checked={form.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-copper" />
                    {t.contact.fields.consent}
                  </label>

                  {error && (
                    <div className="t-input-wrap is-error sm:col-span-2">
                      <p role="alert" className="t-input is-shaking t-error-msg border border-red-200 bg-red-50 px-4 py-3 text-[12px] font-semibold text-red-700">{error}</p>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                    <button type="button" onClick={sendEmail} className="btn-copper flex-1 !rounded-sm">
                      {t.contact.buttons.send} <Icon name="mail" className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={sendWhatsapp} className="inline-flex flex-1 items-center justify-center gap-2 bg-signal px-5 py-3.5 text-[13px] font-bold text-white transition-colors hover:bg-signalDark">
                      <Icon name="whatsapp" className="h-4 w-4" /> {t.contact.buttons.whatsapp}
                    </button>
                  </div>
                  <p className="text-[10px] leading-relaxed text-navy/40 sm:col-span-2">{t.contact.note}</p>
                </div>
              )}
            </div>
          </Reveal>

          {/* Location */}
          <Reveal delay={90}>
            <div className="flex h-full flex-col border border-line bg-white">
              <div className="relative h-[280px] overflow-hidden map-grid">
                <svg viewBox="0 0 600 280" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label={t.location.mapLabel}>
                  <path d="M-20 60 L620 118" stroke="#DCE3EA" strokeWidth="22" fill="none" />
                  <path d="M-20 60 L620 118" stroke="#FFFFFF" strokeWidth="14" fill="none" />
                  <path d="M120 -20 L190 320" stroke="#DCE3EA" strokeWidth="16" fill="none" />
                  <path d="M120 -20 L190 320" stroke="#FFFFFF" strokeWidth="9" fill="none" />
                  <path d="M420 -20 L500 320" stroke="#DCE3EA" strokeWidth="14" fill="none" />
                  <path d="M420 -20 L500 320" stroke="#FFFFFF" strokeWidth="8" fill="none" />
                  <path d="M236 40 C 280 90, 300 120, 330 160" stroke="#C86D25" strokeWidth="2.5" strokeDasharray="7 7" fill="none" opacity=".7" />
                  <circle cx="330" cy="160" r="44" fill="#C86D25" opacity=".10" />
                  <circle cx="330" cy="160" r="27" fill="#C86D25" opacity=".16" />
                  <path d="M330 130c-14 0-25 11-25 25 0 19 25 42 25 42s25-23 25-42c0-14-11-25-25-25Z" fill="#C86D25" />
                  <circle cx="330" cy="155" r="9" fill="#FFFFFF" />
                  <text x="352" y="150" fill="#0B192C" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{t.location.pin}</text>
                  <text x="352" y="168" fill="#C86D25" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Aïn Chock · 20470</text>
                  <text x="34" y="44" fill="#94A3B8" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">CASABLANCA</text>
                  <text x="470" y="250" fill="#94A3B8" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="1.5">RUE 25</text>
                </svg>
                <span className="absolute left-5 top-5 border border-line bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-navy">Aïn Chock · Casablanca</span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-copper">{t.location.eyebrow}</span>
                <h3 className="mt-4 text-[18px] font-semibold leading-snug tracking-tight text-navy">{t.location.title}</h3>
                <div className="mt-6 grid gap-4 border-t border-line pt-6">
                  <div className="flex items-start gap-3">
                    <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wide text-navy/40">{t.location.hoursTitle}</p>
                      <p className="mt-1 text-[12px] text-navy/70">{t.location.hours}</p>
                      <p className="mt-1 text-[11px] text-navy/50">{t.location.notes}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    <div>
                      <a href={`mailto:${t.links.email}`} className="text-[12px] font-semibold text-navy hover:text-copper">{t.links.email}</a>
                      <a href={t.links.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-1 block text-[12px] font-semibold text-signal">{t.links.phone}</a>
                    </div>
                  </div>
                </div>
                <a href={t.links.maps} target="_blank" rel="noopener noreferrer" className="btn-outline mt-7 !rounded-sm justify-center">
                  <Icon name="pin" className="h-4 w-4 text-copper" /> {t.location.button}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
