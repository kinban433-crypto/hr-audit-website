# HR AUDIT — Institutional Website

Single-page, executive-grade corporate website for **HR AUDIT SARL AU** (Aïn Chock, Casablanca), built with **Next.js 14 App Router**, **TypeScript** and **Tailwind CSS**. It merges the structural architecture of ACVAS Experts (utility bar, contact dropdown, company-formation blueprint, offshoring, FAQs) with Nexia's corporate architecture (mega-menu, services matrix, industries, insights, structured RFP form). There is **no separate Gérant page** — all content lives in one cohesive experience.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Production check: `npm run build && npm start`.

## Page architecture (single route `/`)

| Section | ID | Content |
| --- | --- | --- |
| Utility strip + sticky header | — | Live Casablanca clock (`Africa/Casablanca`), FR/EN switch, RFP quick link, Services mega-menu, `Contactez-nous` dropdown (email / WhatsApp / details) |
| Hero | `accueil` | Institutional navy hero, dual CTAs, official-ID card (RC, IF, ICE, capital) |
| Firm & figures | `about` | Independence / methodology narrative + 4 bordered key figures with tabular numerals |
| Services matrix | `services` | 5 filter tabs, 8 practice cards with bilingual labels and bulleted sub-services |
| Company formation | `creation` | Why a chartered accountant, interactive SARL/SARL AU/SAS–SASU/SA comparator, 5-step roadmap, 4 support pillars |
| Offshoring | `offshoring` | Navy BPO banner, 4 benefit pills, process list, form pre-fill CTA |
| Differentiators | — | Four 1px-bordered commitment cards |
| Industries | `industries` | Scroll-snap slider with previous/next controls + full sector index |
| Insights | `insights` | Featured article + 3 analytical cards with expandable reader modals |
| Careers | `careers` | Casablanca skyline visual panel + "Send us your CV" form (subject, name, email, phone, CV file, mailto submission) |
| FAQ | `faq` | Five expanded company-setup and audit answers |
| Contact + map | `contact` | Nexia-style RFP form (live 0/600 counter, consent, dual submit), Casablanca location card with Google Maps route |
| Footer | — | Copper logo, expertise/contact/legal columns, official Moroccan legal bar with all identifiers |

## Regulatory pages & consent

Dedicated bilingual routes: `/mentions-legales`, `/confidentialite`, `/cookies`, `/avis-emails`. They are linked from the footer's Regulatory & Legal Compliance Bar. A first-visit cookie banner stores choices in `localStorage` (`hra-cookie-consent`); the same preferences can be changed from the `/cookies` page or the footer "Manage preferences" control.

## Logo

The mark was redesigned with the [logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) method: black-first, path-only construction, one idea, tested at 64/32/16 px and reversed. Three concepts are rendered in `public/logo-concepts/preview.html`; the applied direction is **A — Linked HR** (H and R share a stem). It replaces the old multi-gradient `<text>` monogram. The favicon (`app/icon.svg`) uses the same geometry.

## Motion & design provenance

Motion primitives (dropdown, modal, accordion, success check, error shake) are adapted from [transitions.dev](https://github.com/Jakubantalik/transitions.dev) into `app/transitions.css`, with the upstream `t-*` namespacing and reduced-motion guards. The design was redlined with the [unslop](https://github.com/heydamir/unslop) method (spacing, type, icons, copy, layout), and the build was reviewed with ECC-style checks (`affaan-m/ECC`). ECC itself is a coding-agent harness and is intentionally not vendored into this website.

## Interaction notes

- **FR / EN** toggle translates every string, including tabs, form fields and legal mentions; `<html lang>` and `localStorage` are kept in sync.
- The **live clock** uses `Intl.DateTimeFormat` with `timeZone: "Africa/Casablanca"` and renders `--:--` until hydration to avoid mismatches.
- **Form prefill** is event-driven: RFP, Offshoring and Company Formation CTAs pre-select the matching subject in the inquiry form (`lib/prefill.ts`).
- Both submit actions work without a backend: email opens `mailto:hradjabaly@hrauditconseil.com`; WhatsApp opens a pre-filled `wa.me/212665053629` message. A confirmation state is shown after either action.
- All copy and official identifiers are centralised in `lib/translations.ts`.

## Design system

Reference-driven palette: deep teal `#00323C` (Nexia), ACVAS teal `#0B6669`, bright teal `#00B9B9`, ink `#102136`, cool mist `#F3F5F7`, crisp white, `1px #E2E8F0` dividers, and emerald `#15803D` for WhatsApp. The HR monogram keeps its copper gradient (`#D97724` → `#78350F`) as the client's brand mark. Typography: Poppins / Noto Sans with semibold tracking-tight headings and tabular numerals.

Photography: two Creative Commons Casablanca photographs in `public/images/` (CC BY 3.0 by Vincent If Huang and CC BY-SA 2.0 by elchicogris, via Wikimedia Commons), credited in the footer. ACVAS and Nexia logos/photos are not reused — they are third-party trademarks and copyrighted assets.
