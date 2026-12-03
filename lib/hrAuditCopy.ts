export type Locale = "en" | "fr";

export interface HeroFact {
  id: string;
  n: string;
  value: string;
  label: string;
}

export interface HeroCopy {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  facts: HeroFact[];
}

export interface ValuePropItem {
  id: string;
  title: string;
  description: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  subtitle?: string;
  deliverables: [string, string];
}

export interface HrAuditLocaleContent {
  hero: HeroCopy;
  valueProposition: {
    heading: string;
    items: ValuePropItem[];
  };
  services: {
    heading: string;
    pillars: ServicePillar[];
  };
}

export const hrAuditCopy: Record<Locale, HrAuditLocaleContent> = {
  en: {
    hero: {
      eyebrow:
        "Audit · Advisory · Accounting · Tax & Legal · Offshoring — Casablanca",
      headline: "Setting up or scaling your company in Morocco",
      subheadline:
        "From turnkey company formation in 5 to 10 business days to statutory audit, tax compliance, strategic advisory, and outsourced finance teams in Casablanca—delivering international rigor with close, responsive partnership since 2017.",
      primaryCta: "Book a Consultation",
      secondaryCta: "Start a Company in Morocco →",
      facts: [
        { id: "since-2017", n: "01", value: "2017", label: "Established in Casablanca (RC 375243)" },
        { id: "turnkey-creation", n: "02", value: "5–10 days", label: "Turnkey company creation in Morocco" },
        { id: "expertise-domains", n: "03", value: "10+", label: "Accounting, tax & legal expertise domains" },
        { id: "dedicated-support", n: "04", value: "100%", label: "Dedicated support for SMEs & foreign investors" },
      ],
    },
    valueProposition: {
      heading: "Why HR AUDIT",
      items: [
        {
          id: "local-track-record",
          title: "Proven Local Track Record Since 2017",
          description:
            "Based in Casablanca (Aïn Chock), supporting Moroccan SMEs, executives, and foreign subsidiaries with dependable execution and local regulatory fluency.",
        },
        {
          id: "human-scale-rigor",
          title: "International Standards, Human-Scale Responsiveness",
          description:
            "Rigorous methodology paired with direct access to senior specialists—no bureaucratic layers or slow handoffs.",
        },
        {
          id: "cross-border-readiness",
          title: "Cross-Border & Investor Readiness",
          description:
            "Structured support for international founders, regional groups, and companies operating across Europe, Africa, and the Middle East.",
        },
        {
          id: "full-spectrum-continuity",
          title: "Full-Spectrum Execution Under One Roof",
          description:
            "Seamless continuity from incorporation and day-to-day bookkeeping/payroll to audits, M&A/fundraising, and dedicated finance offshoring.",
        },
      ],
    },
    services: {
      heading: "Core Services & Pillars",
      pillars: [
        {
          id: "accounting-payroll",
          title: "Accounting & Payroll",
          subtitle: "Comptabilité & Paie",
          deliverables: [
            "General bookkeeping, annual financial statements, and management reporting dashboards.",
            "Monthly tax filings (IS, IR, TVA) and payroll management (CNSS, AMO, payslips, compliance).",
          ],
        },
        {
          id: "statutory-audit",
          title: "Statutory Audit & Assurance",
          subtitle: "Audit Légal & Contractuel",
          deliverables: [
            "Statutory audit of financial statements (Commissariat aux comptes) and contractual audits.",
            "Agreed-upon procedures, internal control reviews, and assurance engagements.",
          ],
        },
        {
          id: "financial-advisory",
          title: "Financial Advisory & M&A",
          subtitle: "Conseil Financier & Transactions",
          deliverables: [
            "Business valuations, financial due diligence, business plans, and fundraising support.",
            "Restructuring, performance modeling, and strategic transaction advisory.",
          ],
        },
        {
          id: "tax-corporate-legal",
          title: "Tax & Corporate Legal",
          subtitle: "Fiscalité & Juridique des Affaires",
          deliverables: [
            "Corporate and international tax advisory, tax optimization, and tax audit defense/assistance.",
            "Turnkey company creation (5 to 10 business days across SARL, SARL AU, SAS/SASU, and SA), corporate secretarial work, share capital operations, and foreign investor compliance.",
          ],
        },
        {
          id: "finance-offshoring",
          title: "Finance Offshoring & BPO",
          subtitle: "Externalisation & Offshoring Finance",
          deliverables: [
            "Dedicated Casablanca-based finance and back-office teams for foreign companies and firms.",
            "End-to-end Purchase-to-Pay (P2P), Order-to-Cash (O2C), general ledger, reconciliation, and recurring reporting.",
          ],
        },
      ],
    },
  },

  fr: {
    hero: {
      eyebrow:
        "Audit · Conseil · Comptabilité · Fiscalité & Juridique · Offshoring — Casablanca",
      headline: "Créer ou développer votre société au Maroc",
      subheadline:
        "De la création d'entreprise clé en main en 5 à 10 jours ouvrés à l'audit légal, la conformité fiscale, le conseil financier et l'externalisation de fonctions finance à Casablanca—avec l'exigence de standards internationaux et la proximité d'un cabinet engagé depuis 2017.",
      primaryCta: "Discuter de votre projet",
      secondaryCta: "Créer votre société au Maroc →",
      facts: [
        { id: "since-2017", n: "01", value: "2017", label: "Immatriculé à Casablanca (RC 375243)" },
        { id: "turnkey-creation", n: "02", value: "5 à 10 jours", label: "Création de société clé en main au Maroc" },
        { id: "expertise-domains", n: "03", value: "10+", label: "Domaines d'expertise comptable, fiscale & juridique" },
        { id: "dedicated-support", n: "04", value: "100%", label: "Accompagnement dédié PME & investisseurs étrangers" },
      ],
    },
    valueProposition: {
      heading: "Pourquoi HR AUDIT",
      items: [
        {
          id: "local-track-record",
          title: "Une implantation durable à Casablanca depuis 2017",
          description:
            "Ancrés à Casablanca (Aïn Chock), nous accompagnons dirigeants, PME et filiales étrangères avec une maîtrise concrète des réalités locales.",
        },
        {
          id: "human-scale-rigor",
          title: "Rigueur méthodologique et proximité humaine",
          description:
            "Des standards exigeants alliés à une réactivité directe et un interlocuteur impliqué au quotidien.",
        },
        {
          id: "cross-border-readiness",
          title: "Accompagnement transfrontalier",
          description:
            "Un appui structuré pour les investisseurs étrangers, groupes et acteurs actifs entre l'Europe, l'Afrique et le Moyen-Orient.",
        },
        {
          id: "full-spectrum-continuity",
          title: "Une vision globale et continue",
          description:
            "De l'immatriculation, la tenue comptable et la paie jusqu'à l'audit, les opérations de haut de bilan et l'offshoring finance.",
        },
      ],
    },
    services: {
      heading: "Pôles & Services Clés",
      pillars: [
        {
          id: "accounting-payroll",
          title: "Comptabilité & Paie",
          deliverables: [
            "Tenue comptable, états financiers annuels et tableaux de bord de gestion.",
            "Déclarations fiscales (IS, IR, TVA) et gestion de la paie (CNSS, AMO, bulletins, conformité sociale).",
          ],
        },
        {
          id: "statutory-audit",
          title: "Audit Légal & Contractuel",
          deliverables: [
            "Commissariat aux comptes, audit des états financiers et missions d'audit contractuel.",
            "Procédures convenues, revues de contrôle interne et missions d'assurance.",
          ],
        },
        {
          id: "financial-advisory",
          title: "Conseil Financier & Opérations",
          deliverables: [
            "Évaluation d'entreprise, due diligence financière, business plans et accompagnement à la levée de fonds.",
            "Appui à la structuration financière, modélisation et conseil stratégique.",
          ],
        },
        {
          id: "tax-corporate-legal",
          title: "Fiscalité & Juridique des Affaires",
          deliverables: [
            "Conseil fiscal national et international, sécurisation fiscale et assistance lors des contrôles fiscaux.",
            "Création de société (5 à 10 jours ouvrés pour SARL, SARL AU, SAS/SASU, SA), secrétariat juridique, opérations sur le capital et accompagnement des investisseurs étrangers.",
          ],
        },
        {
          id: "finance-offshoring",
          title: "Offshoring & Externalisation Finance",
          deliverables: [
            "Équipes dédiées à Casablanca pour les entreprises et cabinets étrangers souhaitant externaliser leurs fonctions support.",
            "Prise en charge Purchase-to-Pay (P2P), Order-to-Cash (O2C), comptabilité auxiliaire/générale et reporting récurrent.",
          ],
        },
      ],
    },
  },
};
