# HR AUDIT website — agent guidance

## Brand (locked)
- Name: **HR AUDIT** only. Never "& Conseil", no Casablanca sub-tagline, no CEO/Gérant page.
- Palette: Navy `#081C2D`, Emerald `#1F7A63`, Soft White `#F5F7FA`, Cool Gray `#9AA3A8`.
- Logo: emerald → navy gradient; wordmark Fraunces / Georgia / serif, 24px.
- Contact placeholders until replaced: `info@hrauditconseil.com`, `05 22 00 00 00`,
  `+212 5 22 00 00 00`, `https://wa.me/212522000000`.
- Footer legal form: **SARL AU** only. Legal identifiers live in legal notices, not the footer.

## Stack
Next.js 14.2.35 App Router, React 18.3.1, TypeScript, Tailwind 3.4. Do not upgrade React
or add a second styling system without explicit approval.

## Astryx block
The `astryx` skill is installed at `.agents/skills/astryx`. This is an existing React 18 /
Tailwind app, so **keep the current UI stack** (per the skill's own rule) — do not install
`@astryxdesign/core` or StyleX unless explicitly asked. When building or changing UI, use
Astryx *conventions* where they fit: prefer the project's design tokens over literal hex,
name behaviours clearly (`isOpen`, `hasAccess`), keep inputs controlled with `value` +
`onChange`, and reuse existing components before writing raw markup.

## Hallmark block
The `hallmark` skill is installed at `.agents/skills/hallmark`. It runs in **custom,
brand-locked mode** here: never deal one of its 50 themes and never change the HR AUDIT
palette or wordmark. Use its Floor rules for new or changed UI:
tokens only, no `transition: all`, no animating width/height/top/left, `overflow-x: clip`,
`:focus-visible`, reduced-motion fallbacks, image grids `minmax(0, 1fr)`, no invented facts.
Waived on the record: eyebrows/tracked labels (54/67), middle dots (63), and long copy (58)
— these are the established brand system. Waived: SVG gradient stops (48) — required by
the logo. Before handoff run:
`node .agents/skills/hallmark/scripts/sloplint.mjs <file> --render` and fix every FAIL.
