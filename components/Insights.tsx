"use client";

import { useEffect, useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

type Article = {
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
};

export default function Insights() {
  const { t } = useLang();
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    if (!article) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setArticle(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [article]);

  const featured = t.insights.featured as Article;

  return (
    <section id="insights" className="bg-white py-20 sm:py-24">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <Reveal>
            <span className="eyebrow">{t.insights.eyebrow}</span>
            <h2 className="heading-corporate mt-5">{t.insights.title}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[460px] text-[13px] leading-[1.9] text-navy/60">{t.insights.subtitle}</p>
          </Reveal>
        </div>

        {/* Featured article */}
        <Reveal className="mt-12">
          <button type="button" onClick={() => setArticle(featured)} className="group grid w-full gap-8 border border-line bg-mist p-7 text-left transition-colors hover:border-copper sm:p-10 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.14em]">
                <span className="bg-copper px-2.5 py-1 text-white">{featured.category}</span>
                <span className="text-navy/45 tabular-nums">{featured.date}</span>
                <span className="text-navy/45">· {featured.readTime}</span>
              </div>
              <h3 className="mt-6 max-w-[720px] text-[26px] font-semibold leading-[1.18] tracking-tight text-navy transition-colors group-hover:text-copper sm:text-[34px]">
                {featured.title}
              </h3>
              <p className="mt-4 max-w-[700px] text-[13px] leading-[1.85] text-navy/60">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-copper">
                {t.insights.read} <Icon name="arrow" className="h-4 w-4" />
              </span>
            </div>
            <div className="relative hidden min-h-[220px] overflow-hidden border border-line bg-teal-deep lg:block">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/casablanca-street.jpg')" }} role="img" aria-label="Casablanca, Maroc" />
              <div className="absolute inset-0 bg-teal-deep/35" />
              <span className="absolute bottom-5 left-5 border-l-2 border-teal-300 pl-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white">01 / {t.insights.featured.category}</span>
            </div>
          </button>
        </Reveal>

        {/* Insight cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {t.insights.items.map((item: Article, i: number) => (
            <Reveal key={item.title} delay={i * 70}>
              <button type="button" onClick={() => setArticle(item)} className="group flex h-full w-full flex-col border border-line bg-white p-6 text-left transition-colors hover:border-copper">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.12em]">
                  <span className="text-copper">{item.category}</span>
                  <span className="tabular-nums text-navy/35">0{i + 2}</span>
                </div>
                <h3 className="mt-5 text-[16px] font-bold leading-snug tracking-tight text-navy group-hover:text-copper">{item.title}</h3>
                <p className="mt-3 flex-1 text-[12px] leading-[1.8] text-navy/55">{item.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[10px] text-coolGray tabular-nums">
                  <span>{item.date} · {item.readTime}</span>
                  <Icon name="arrow" className="h-4 w-4 text-copper" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Reader modal */}
      {article && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-navy/75 p-4 backdrop-blur-sm sm:p-8" role="dialog" aria-modal="true" aria-label={article.title} onMouseDown={(e) => { if (e.target === e.currentTarget) setArticle(null); }}>
          <div className="t-modal is-open relative my-6 w-full max-w-[760px] border border-line bg-white shadow-editorial">
            <button type="button" onClick={() => setArticle(null)} aria-label={t.insights.close} className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-line text-navy transition-colors hover:border-copper hover:text-copper">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 5l14 14M19 5 5 19" /></svg>
            </button>
            <div className="border-b border-line bg-mist p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.14em]">
                <span className="bg-copper px-2.5 py-1 text-white">{article.category}</span>
                <span className="tabular-nums text-navy/45">{article.date}</span>
                <span className="text-navy/45">· {article.readTime}</span>
              </div>
              <h3 className="mt-5 pr-10 text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[32px]">{article.title}</h3>
              <p className="mt-4 text-[13px] leading-relaxed text-navy/60">{article.excerpt}</p>
            </div>
            <div className="p-7 sm:p-10">
              {article.body.map((paragraph, i) => (
                <p key={i} className={`text-[14px] leading-[2] text-navy/70 ${i < article.body.length - 1 ? "mb-6" : ""}`}>
                  {paragraph}
                </p>
              ))}
              <div className="mt-10 border-t border-line pt-6">
                <p className="text-[12px] font-bold text-navy">HR AUDIT — {t.insights.eyebrow}</p>
                <a href={`mailto:${t.links.email}`} className="mt-2 inline-block text-[12px] text-copper hover:underline">{t.links.email}</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
