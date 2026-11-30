"use client";

import { useRef, useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

type Application = {
  subject: string;
  name: string;
  email: string;
  phone: string;
};

const fieldClass =
  "mt-2 w-full rounded-none border border-line bg-white px-4 py-3 text-[13px] text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-copper focus:ring-1 focus:ring-copper";

export default function Careers() {
  const { t } = useLang();
  const c = t.careers;
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [form, setForm] = useState<Application>({ subject: "", name: "", email: "", phone: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const update = (key: keyof Application, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const send = () => {
    if (!form.subject || !form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !file) {
      setError(c.validation);
      return;
    }
    setError("");
    const body = [
      `${c.subject}: ${form.subject}`,
      `${c.name}: ${form.name}`,
      `${c.email}: ${form.email}`,
      `${c.phone}: ${form.phone || "—"}`,
      `${c.cv}: ${file.name}`,
      "",
      c.note,
    ].join("\n");
    window.location.href = `mailto:${t.links.email}?subject=${encodeURIComponent(form.subject + " — " + t.links.site)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="careers" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <Reveal>
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 className="heading-corporate mt-5">{c.title}</h2>
            <p className="mt-5 max-w-[680px] text-[13px] leading-[1.9] text-navy/60">{c.intro}</p>
          </Reveal>
          <Reveal delay={80}>
            <div className="border-l-2 border-copper pl-6 text-[12px] leading-[1.9] text-navy/55">
              {t.footer.tagline}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px border border-line bg-line lg:grid-cols-[.92fr_1.08fr]">
          {/* Casablanca visual panel */}
          <div className="relative min-h-[420px] overflow-hidden bg-teal-deep">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/casablanca-building.jpg')" }} role="img" aria-label={c.cityLabel} />
            <div className="pointer-events-none absolute inset-0 bg-teal-deep/55" />
            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-7">
              <span className="border border-white/30 bg-teal-deep/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                {c.cityTag}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 border-t border-white/20 bg-teal-deep/75 p-7 backdrop-blur-sm">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-copper-300">{c.cityLabel}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70">{c.cityNote}</p>
            </div>
          </div>

          {/* Application form */}
          <div className="bg-mist p-6 sm:p-10">
            {sent ? (
              <div className="flex min-h-[380px] flex-col items-start justify-center">
                <span className="flex h-11 w-11 items-center justify-center border border-signal/30 bg-signal/5 text-signal"><span className="t-success-check" data-state="in"><Icon name="check" className="h-5 w-5" /></span></span>
                <h3 className="mt-6 text-[22px] font-semibold tracking-tight text-navy">{c.sentTitle}</h3>
                <p className="mt-3 max-w-[480px] text-[13px] leading-relaxed text-navy/60">{c.sentText}</p>
                <button type="button" onClick={() => setSent(false)} className="btn-outline mt-6 !rounded-sm">{c.again}</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-line pb-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy">{c.title}</span>
                  <span className="text-[10px] tabular-nums text-navy/40">01 — 05</span>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label className="block text-[11px] font-bold text-navy/65 sm:col-span-2">
                    {c.subject}
                    <select className={fieldClass} value={form.subject} onChange={(e) => update("subject", e.target.value)}>
                      <option value="">{c.subjectPlaceholder}</option>
                      {c.subjects.map((option: string) => <option key={option}>{option}</option>)}
                    </select>
                  </label>

                  <label className="block text-[11px] font-bold text-navy/65">
                    {c.name}
                    <input className={fieldClass} value={form.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" />
                  </label>
                  <label className="block text-[11px] font-bold text-navy/65">
                    {c.email}
                    <input className={fieldClass} type="email" value={form.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" />
                  </label>
                  <label className="block text-[11px] font-bold text-navy/65 sm:col-span-2">
                    {c.phone}
                    <input className={fieldClass} type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} autoComplete="tel" />
                  </label>

                  <div className="sm:col-span-2">
                    <p className="text-[11px] font-bold text-navy/65">{c.cv}</p>
                    <input
                      ref={fileRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    />
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <button type="button" onClick={() => fileRef.current?.click()} className="btn-outline !rounded-sm">
                        <Icon name="upload" className="h-4 w-4 text-copper" /> {c.chooseFile}
                      </button>
                      <span className={`text-[11px] ${file ? "font-semibold text-navy" : "text-navy/40"}`}>
                        {file ? file.name : c.noFile}
                      </span>
                    </div>
                  </div>

                  {error && (
                    <div className="t-input-wrap is-error sm:col-span-2">
                      <p role="alert" className="t-input is-shaking t-error-msg border border-red-200 bg-red-50 px-4 py-3 text-[12px] font-semibold text-red-700">{error}</p>
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button type="button" onClick={send} className="btn-copper w-full !rounded-sm">
                      {c.send} <Icon name="arrow" className="h-4 w-4" />
                    </button>
                    <p className="mt-4 text-[10px] leading-relaxed text-navy/40">{c.note}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
