export type Locale = "en" | "fr";

export type ServiceCategory = "business" | "audit" | "advisory" | "tax";

export interface ServiceDetail {
  slug: string;
  category: ServiceCategory;
  icon: string;
  title: string;
  subtitle: string;
  intro: string;
  forWhom: string[];
  deliverables: string[];
  approach: { title: string; text: string }[];
  outcomes: string[];
  related: string[];
}

const fr: ServiceDetail[] = [
  {
    slug: "expertise-comptable",
    category: "business",
    icon: "ledger",
    title: "Expertise comptable & Reporting",
    subtitle: "Une information financière fiable, dans les délais et conforme aux normes en vigueur.",
    intro:
      "La comptabilité est le socle de toutes vos décisions. Nous tenons, surveillons et structurons vos comptes pour que vos états financiers reflètent fidèlement votre activité — et pour que vous puissiez piloter votre entreprise avec des chiffres clairs, mois après mois.",
    forWhom: [
      "PME et commerces souhaitant externaliser leur comptabilité",
      "Groupes et filiales ayant besoin d'un reporting consolidé",
      "Dirigeants qui veulent des tableaux de bord fiables et lisibles",
      "Sociétés en croissance qui doivent structurer leurs processus financiers",
    ],
    deliverables: [
      "Tenue et surveillance comptable mensuelle",
      "États financiers annuels et liasses fiscales",
      "Situations intermédiaires et reporting de gestion",
      "Comptes selon les normes marocaines et IFRS",
      "Tableaux de bord dirigeants et analyse des écarts",
      "Assistance lors des contrôles et des audits",
    ],
    approach: [
      { title: "Cadrage", text: "Nous auditons l'existant, identifions les risques et définissons un calendrier de production adapté à votre activité." },
      { title: "Production", text: "Vos écritures sont saisies, contrôlées et rapprochées chaque mois, avec un point régulier sur les anomalies." },
      { title: "Restitution", text: "Vous recevez des états clairs et commentés, avec les indicateurs qui comptent réellement pour votre gestion." },
    ],
    outcomes: [
      "Des comptes fiables et disponibles à temps",
      "Une vision claire de la rentabilité et de la trésorerie",
      "Une conformité fiscale et comptable sereine",
    ],
    related: ["commissariat-aux-comptes", "conformite-fiscale", "paie-gestion-sociale"],
  },
  {
    slug: "secretariat-juridique",
    category: "business",
    icon: "building",
    title: "Secrétariat juridique",
    subtitle: "La vie sociale de votre société, tenue avec rigueur et discrétion.",
    intro:
      "Assemblées générales, modifications statutaires, opérations sur le capital : la vie juridique d'une société est rythmée par des obligations précises. Nous prenons en charge ces formalités pour que vos décisions soient valablement adoptées, documentées et opposables.",
    forWhom: [
      "SARL, SARL AU, SAS et SA en activité",
      "Dirigeants préparant une opération sur le capital",
      "Groupes devant tenir des assemblées régulières",
      "Investisseurs ayant besoin d'une gouvernance documentée",
    ],
    deliverables: [
      "Organisation et tenue des assemblées générales",
      "Rédaction des procès-verbaux et registres sociaux",
      "Modifications statutaires et changements de dirigeants",
      "Augmentations, réductions et transmissions de capital",
      "Dépôt des actes et publications légales",
      "Suivi du calendrier juridique annuel",
    ],
    approach: [
      { title: "Préparation", text: "Nous vérifions vos statuts, votre calendrier et les majorités requises avant chaque décision." },
      { title: "Formalisation", text: "Les actes sont rédigés, signés et déposés dans les délais, avec une traçabilité complète." },
      { title: "Suivi", text: "Nous tenons à jour vos registres et vous alertons sur les échéances à venir." },
    ],
    outcomes: [
      "Des décisions sociales valablement adoptées",
      "Des registres et statuts à jour",
      "Une gouvernance lisible pour vos partenaires",
    ],
    related: ["creation", "expertise-comptable", "corporate-finance-ma"],
  },
  {
    slug: "paie-gestion-sociale",
    category: "business",
    icon: "users",
    title: "Paie & gestion sociale",
    subtitle: "Une paie fiable et des obligations sociales maîtrisées, y compris pour les équipes expatriées.",
    intro:
      "La paie concentre à la fois la confiance de vos collaborateurs et une part importante de vos obligations légales. Nous produisons vos bulletins, déclarations et contrats avec la même exigence, que votre équipe soit locale ou expatriée.",
    forWhom: [
      "Entreprises de toute taille souhaitant sécuriser leur paie",
      "Employeurs de personnel expatrié ou détaché",
      "Sociétés en croissance qui recrutent rapidement",
      "Directions RH ayant besoin d'un appui social externe",
    ],
    deliverables: [
      "Établissement des bulletins de paie et calculs sociaux",
      "Déclarations CNSS, AMO et impôt sur le revenu",
      "Rédaction et mise à jour des contrats de travail",
      "Audit social et conformité des pratiques",
      "Gestion des expatriés et de la mobilité internationale",
      "Assistance en cas de contrôle social",
    ],
    approach: [
      { title: "Paramétrage", text: "Nous reprenons vos éléments de paie, vérifions les contrats et fixons le calendrier mensuel." },
      { title: "Production mensuelle", text: "Bulletins, déclarations et paiements sont préparés, contrôlés puis transmis dans les délais." },
      { title: "Veille sociale", text: "Nous suivons les évolutions légales et vous alertons sur les impacts pour votre équipe." },
    ],
    outcomes: [
      "Une paie juste et payée à temps",
      "Des déclarations sociales conformes",
      "Des contrats et pratiques sécurisés",
    ],
    related: ["expertise-comptable", "conformite-fiscale", "digital-erp"],
  },
  {
    slug: "commissariat-aux-comptes",
    category: "audit",
    icon: "shield",
    title: "Commissariat aux comptes",
    subtitle: "Certifier et sécuriser l'information financière au service de la confiance.",
    intro:
      "Le commissariat aux comptes est une mission légale de certification. Au-delà de l'obligation, il donne aux associés, aux financeurs et aux partenaires une assurance indépendante sur la régularité et la sincérité de vos comptes.",
    forWhom: [
      "Sociétés dépassant les seuils légaux de nomination",
      "SA et structures soumises à un audit obligatoire",
      "Groupes et filiales devant rassurer leurs financeurs",
      "Entreprises préparant une opération de cession ou de levée de fonds",
    ],
    deliverables: [
      "Audit légal des états de synthèse",
      "Rapport général et rapport spécial",
      "Évaluation du contrôle interne comptable",
      "Revue des engagements hors bilan",
      "Assistance à la préparation de l'audit",
      "Restitution aux organes de gouvernance",
    ],
    approach: [
      { title: "Planification", text: "Nous prenons connaissance de votre activité, de vos risques et de votre organisation comptable." },
      { title: "Travaux", text: "Les comptes sont testés et rapprochés, avec des échanges réguliers avec vos équipes." },
      { title: "Conclusion", text: "Nous formulons une opinion indépendante et la présentons clairement à vos organes." },
    ],
    outcomes: [
      "Des comptes certifiés et crédibles",
      "Une confiance renforcée des tiers",
      "Des recommandations concrètes d'amélioration",
    ],
    related: ["audit-contractuel", "controle-interne", "expertise-comptable"],
  },
  {
    slug: "audit-contractuel",
    category: "audit",
    icon: "shield",
    title: "Audit contractuel",
    subtitle: "Des procédures convenues et des revues ciblées, adaptées à vos enjeux.",
    intro:
      "Toutes les situations ne relèvent pas de l'audit légal. Lorsque vous avez besoin de vérifier un point précis — un processus, un partenaire, un projet — nous concevons une mission sur mesure avec des procédures convenues et un périmètre clair.",
    forWhom: [
      "Financeurs et investisseurs souhaitant vérifier des données",
      "Dirigeants devant contrôler un processus ou un partenaire",
      "Groupes réalisant des revues ciblées sur leurs filiales",
      "Entreprises engagées dans une démarche ESG ou de conformité",
    ],
    deliverables: [
      "Missions de procédures convenues",
      "Revues ciblées de comptes et de processus",
      "Audit de partenaires et de fournisseurs",
      "Revue ESG et missions d'assurance",
      "Rapports factuels et recommandations",
      "Présentation des conclusions aux parties prenantes",
    ],
    approach: [
      { title: "Périmètre", text: "Nous définissons avec vous les questions à traiter et le niveau de preuve attendu." },
      { title: "Exécution", text: "Les procédures sont menées de manière indépendante et documentée." },
      { title: "Rapport", text: "Vous recevez des constats factuels, sans confusion avec une opinion d'audit légal." },
    ],
    outcomes: [
      "Une réponse claire à une question précise",
      "Des constats documentés et opposables",
      "Des décisions mieux éclairées",
    ],
    related: ["commissariat-aux-comptes", "controle-interne", "corporate-finance-ma"],
  },
  {
    slug: "controle-interne",
    category: "audit",
    icon: "shield",
    title: "Contrôle interne",
    subtitle: "Évaluer et renforcer vos processus pour réduire les risques.",
    intro:
      "Un contrôle interne solide protège vos actifs, fiabilise vos chiffres et sécurise vos opérations. Nous évaluons vos processus, identifions les points de rupture et vous aidons à mettre en place des contrôles proportionnés à vos enjeux.",
    forWhom: [
      "PME en croissance dont les processus ne suivent plus",
      "Groupes devant harmoniser leurs pratiques",
      "Directions financières préparant un audit ou une certification",
      "Entreprises confrontées à des erreurs ou des pertes récurrentes",
    ],
    deliverables: [
      "Cartographie des processus et des risques",
      "Évaluation du dispositif de contrôle existant",
      "Identification des faiblesses et des points de rupture",
      "Recommandations de contrôles clés",
      "Plan de remédiation priorisé",
      "Accompagnement à la mise en œuvre",
    ],
    approach: [
      { title: "Diagnostic", text: "Nous observons vos processus réels, au-delà des procédures écrites." },
      { title: "Priorisation", text: "Les risques sont hiérarchisés selon leur impact et leur probabilité." },
      { title: "Remédiation", text: "Nous vous aidons à déployer des contrôles simples, tenables et utiles." },
    ],
    outcomes: [
      "Des processus plus fiables",
      "Moins d'erreurs et de pertes",
      "Une base saine pour vos audits",
    ],
    related: ["commissariat-aux-comptes", "audit-contractuel", "digital-erp"],
  },
  {
    slug: "corporate-finance-ma",
    category: "advisory",
    icon: "chart",
    title: "Corporate Finance & M&A",
    subtitle: "Éclairer les décisions stratégiques et sécuriser les transactions.",
    intro:
      "Une acquisition, une cession, une levée de fonds ou une restructuration engage l'avenir de votre entreprise. Nous apportons la modélisation, l'analyse et la rigueur nécessaires pour que chaque décision soit prise en connaissance de cause.",
    forWhom: [
      "Dirigeants préparant une acquisition ou une cession",
      "Entreprises en levée de fonds",
      "Groupes réalisant une due diligence sur une cible",
      "Actionnaires envisageant une restructuration",
    ],
    deliverables: [
      "Évaluation d'entreprise et de participations",
      "Audit d'acquisition (due diligence financière)",
      "Business plans et modélisation financière",
      "Mémorandums d'information et supports investisseurs",
      "Structuration de levées de fonds",
      "Accompagnement à la négociation et au closing",
    ],
    approach: [
      { title: "Compréhension", text: "Nous analysons votre modèle économique, vos chiffres et vos objectifs stratégiques." },
      { title: "Analyse", text: "Valorisation, scénarios et due diligence sont construits sur des hypothèses explicites." },
      { title: "Décision", text: "Nous vous accompagnons jusqu'à la transaction, avec des documents clairs et défendables." },
    ],
    outcomes: [
      "Une valorisation étayée",
      "Des transactions sécurisées",
      "Des décisions stratégiques documentées",
    ],
    related: ["investisseurs-etrangers", "commissariat-aux-comptes", "expertise-comptable"],
  },
  {
    slug: "investisseurs-etrangers",
    category: "advisory",
    icon: "globe",
    title: "Investisseurs étrangers",
    subtitle: "Un guichet unique pour implanter et développer votre activité au Maroc.",
    intro:
      "Investir au Maroc implique de comprendre à la fois le droit des sociétés, la fiscalité et la réglementation des changes. Nous accompagnons les investisseurs étrangers de l'implantation à la vie courante de leur entité, avec un interlocuteur francophone ou anglophone.",
    forWhom: [
      "Groupes étrangers créant une filiale ou une succursale",
      "Investisseurs réalisant une acquisition au Maroc",
      "Entreprises ayant besoin d'un relais administratif local",
      "Directions internationales souhaitant rapatrier leurs dividendes",
    ],
    deliverables: [
      "Choix et constitution de la structure locale",
      "Formalités auprès de l'Office des Changes",
      "Rapatriement des dividendes et des produits",
      "Ouverture de comptes bancaires et formalités administratives",
      "Coordination avec vos conseils étrangers",
      "Suivi comptable, fiscal et social local",
    ],
    approach: [
      { title: "Cadrage", text: "Nous clarifions votre projet, votre structure cible et vos contraintes réglementaires." },
      { title: "Implantation", text: "Les formalités sont enchaînées dans le bon ordre, avec un suivi transparent." },
      { title: "Vie locale", text: "Nous restons votre point de contact pour la comptabilité, la fiscalité et les changes." },
    ],
    outcomes: [
      "Une implantation conforme et rapide",
      "Des flux financiers maîtrisés",
      "Un interlocuteur local de confiance",
    ],
    related: ["creation", "corporate-finance-ma", "fiscalite-internationale"],
  },
  {
    slug: "digital-erp",
    category: "advisory",
    icon: "dashboard",
    title: "Digital & ERP",
    subtitle: "Des processus financiers plus rapides, fiables et auditables.",
    intro:
      "La digitalisation ne se limite pas à un logiciel : elle suppose des processus clairs, des données propres et des contrôles adaptés. Nous vous aidons à choisir, paramétrer et adopter les outils qui font réellement gagner du temps à vos équipes.",
    forWhom: [
      "Entreprises souhaitant dématérialiser leur comptabilité",
      "Sociétés devant mettre en place la facturation électronique",
      "Groupes intégrant ou remplaçant un ERP",
      "Directions financières voulant automatiser leur reporting",
    ],
    deliverables: [
      "Dématérialisation des flux comptables",
      "Mise en place de la facturation électronique",
      "Choix, intégration et paramétrage ERP",
      "Automatisation financière et contrôle de gestion",
      "Structuration des données et des tableaux de bord",
      "Formation et accompagnement au changement",
    ],
    approach: [
      { title: "État des lieux", text: "Nous cartographions vos flux et identifions les tâches à fort potentiel d'automatisation." },
      { title: "Mise en œuvre", text: "L'outil est paramétré, testé et connecté à vos processus réels." },
      { title: "Adoption", text: "Vos équipes sont formées et les indicateurs sont suivis dans la durée." },
    ],
    outcomes: [
      "Des flux financiers dématérialisés",
      "Moins de ressaisie et d'erreurs",
      "Un reporting plus rapide et plus fiable",
    ],
    related: ["expertise-comptable", "controle-interne", "paie-gestion-sociale"],
  },
  {
    slug: "conformite-fiscale",
    category: "tax",
    icon: "percent",
    title: "Conformité fiscale",
    subtitle: "Des déclarations rigoureuses et des obligations fiscales maîtrisées.",
    intro:
      "En matière fiscale, la conformité se joue dans les détails et dans les délais. Nous préparons et déposons vos déclarations, suivons vos échéances et vous accompagnons en cas de contrôle, pour que la fiscalité reste un sujet maîtrisé et non une source d'incertitude.",
    forWhom: [
      "Entreprises soumises à l'IS, à l'IR et à la TVA",
      "Sociétés ayant reçu une demande ou un avis de vérification",
      "Groupes devant fiabiliser leurs déclarations",
      "Dirigeants souhaitant éviter les pénalités et les redressements",
    ],
    deliverables: [
      "Déclarations IS, IR et TVA",
      "Suivi du calendrier fiscal et des échéances",
      "Veille et analyse de la Loi de Finances",
      "Assistance lors des contrôles fiscaux",
      "Réponses aux demandes de l'administration",
      "Revue de conformité fiscale",
    ],
    approach: [
      { title: "Cartographie", text: "Nous recensons vos obligations et vérifions la cohérence de vos déclarations." },
      { title: "Production", text: "Les déclarations sont préparées, contrôlées et déposées dans les délais." },
      { title: "Défense", text: "En cas de contrôle, nous vous accompagnons avec des dossiers documentés." },
    ],
    outcomes: [
      "Des déclarations conformes et à jour",
      "Des pénalités évitées",
      "Une position solide face à l'administration",
    ],
    related: ["optimisation-fiscale", "fiscalite-internationale", "expertise-comptable"],
  },
  {
    slug: "optimisation-fiscale",
    category: "tax",
    icon: "percent",
    title: "Optimisation fiscale",
    subtitle: "Un conseil fiscal anticipé, dans un cadre légal parfaitement maîtrisé.",
    intro:
      "Optimiser sa fiscalité ne signifie pas prendre des risques : cela consiste à choisir, en amont, la structure et les dispositifs adaptés à votre situation. Nous analysons vos options à la lumière de la Loi de Finances et des incitations existantes, avec une exigence de sécurité juridique.",
    forWhom: [
      "Groupes et PME souhaitant structurer leur fiscalité",
      "Entreprises réalisant un investissement important",
      "Dirigeants préparant une opération de restructuration",
      "Sociétés souhaitant bénéficier d'incitations légales",
    ],
    deliverables: [
      "Revue de la charge fiscale et des options disponibles",
      "Analyse des incitations à l'investissement",
      "Structuration fiscale des opérations",
      "Arbitrages entre régimes et formes juridiques",
      "Documentation des positions retenues",
      "Suivi des évolutions de la Loi de Finances",
    ],
    approach: [
      { title: "Analyse", text: "Nous examinons votre situation réelle et les dispositifs réellement applicables." },
      { title: "Scénarios", text: "Les options sont chiffrées et comparées, avec leurs risques et leurs limites." },
      { title: "Sécurisation", text: "La solution retenue est documentée pour résister à un contrôle." },
    ],
    outcomes: [
      "Une fiscalité mieux structurée",
      "Des économies légales et durables",
      "Des positions documentées et défendables",
    ],
    related: ["conformite-fiscale", "fiscalite-internationale", "corporate-finance-ma"],
  },
  {
    slug: "fiscalite-internationale",
    category: "tax",
    icon: "globe",
    title: "Fiscalité internationale",
    subtitle: "Prix de transfert, conventions et opérations transfrontalières.",
    intro:
      "Les opérations internationales soulèvent des questions de résidence, de conventions fiscales et de prix de transfert. Nous vous aidons à les traiter avec méthode, en coordination avec vos conseils étrangers, pour éviter les mauvaises surprises.",
    forWhom: [
      "Groupes ayant des flux intragroupe",
      "Entreprises réalisant des prestations transfrontalières",
      "Filiales marocaines de groupes étrangers",
      "Investisseurs devant documenter leurs opérations internationales",
    ],
    deliverables: [
      "Analyse des conventions fiscales applicables",
      "Politique et documentation des prix de transfert",
      "Structuration des flux intragroupe",
      "Retenues à la source et flux transfrontaliers",
      "Coordination avec les conseils étrangers",
      "Assistance en cas de contrôle international",
    ],
    approach: [
      { title: "Diagnostic", text: "Nous cartographions vos flux internationaux et les risques associés." },
      { title: "Documentation", text: "Les positions sont étayées par des analyses et des documents opposables." },
      { title: "Coordination", text: "Nous travaillons avec vos conseils locaux pour une position cohérente." },
    ],
    outcomes: [
      "Des flux internationaux sécurisés",
      "Une documentation de prix de transfert solide",
      "Moins de risque de double imposition",
    ],
    related: ["conformite-fiscale", "optimisation-fiscale", "investisseurs-etrangers"],
  },
];

const en: ServiceDetail[] = [
  {
    slug: "expertise-comptable",
    category: "business",
    icon: "ledger",
    title: "Accounting & Bookkeeping",
    subtitle: "Reliable financial information, delivered on time and in line with applicable standards.",
    intro:
      "Accounting is the foundation of every decision you make. We keep, review and structure your books so that your financial statements faithfully reflect your business — and so you can steer the company with clear figures, month after month.",
    forWhom: [
      "SMEs and retailers outsourcing their bookkeeping",
      "Groups and subsidiaries needing consolidated reporting",
      "Owners who want reliable, readable management dashboards",
      "Growing companies that need to structure their finance processes",
    ],
    deliverables: [
      "Monthly bookkeeping and accounting oversight",
      "Annual financial statements and tax returns",
      "Interim accounts and management reporting",
      "Accounts under Moroccan standards and IFRS",
      "Management dashboards and variance analysis",
      "Support during inspections and audits",
    ],
    approach: [
      { title: "Scoping", text: "We review what exists, identify risks and set a production calendar that fits your business." },
      { title: "Production", text: "Entries are booked, checked and reconciled every month, with a regular review of exceptions." },
      { title: "Reporting", text: "You receive clear, commented statements with the indicators that actually matter to you." },
    ],
    outcomes: [
      "Reliable accounts, available on time",
      "A clear view of profitability and cash flow",
      "Peace of mind on accounting and tax compliance",
    ],
    related: ["commissariat-aux-comptes", "conformite-fiscale", "paie-gestion-sociale"],
  },
  {
    slug: "secretariat-juridique",
    category: "business",
    icon: "building",
    title: "Company Secretarial Services",
    subtitle: "The corporate life of your company, handled with rigour and discretion.",
    intro:
      "General meetings, amendments to the articles, capital transactions: corporate life runs on precise obligations. We handle these formalities so that your decisions are validly adopted, documented and enforceable.",
    forWhom: [
      "Active SARL, SARL AU, SAS and SA companies",
      "Directors preparing a capital transaction",
      "Groups that must hold regular general meetings",
      "Investors needing documented governance",
    ],
    deliverables: [
      "Organisation and running of general meetings",
      "Minutes and corporate registers",
      "Amendments to articles and changes of officers",
      "Capital increases, reductions and transfers",
      "Filing of deeds and legal publications",
      "Ongoing corporate calendar monitoring",
    ],
    approach: [
      { title: "Preparation", text: "We check your articles, calendar and required majorities before every decision." },
      { title: "Formalisation", text: "Deeds are drafted, signed and filed on time, with a complete audit trail." },
      { title: "Monitoring", text: "We keep your registers up to date and alert you to upcoming deadlines." },
    ],
    outcomes: [
      "Validly adopted corporate decisions",
      "Up-to-date registers and articles",
      "Governance that is legible to your partners",
    ],
    related: ["creation", "expertise-comptable", "corporate-finance-ma"],
  },
  {
    slug: "paie-gestion-sociale",
    category: "business",
    icon: "users",
    title: "Payroll & Global Mobility",
    subtitle: "Accurate payroll and controlled social obligations, including for expatriate teams.",
    intro:
      "Payroll carries both your employees' trust and a significant share of your legal obligations. We produce your payslips, declarations and contracts with the same rigour, whether your team is local or expatriate.",
    forWhom: [
      "Companies of any size wanting to secure their payroll",
      "Employers of expatriate or seconded staff",
      "Fast-growing companies hiring quickly",
      "HR teams needing external social support",
    ],
    deliverables: [
      "Payslip preparation and social calculations",
      "CNSS, AMO and income tax declarations",
      "Drafting and updating employment contracts",
      "Social audits and compliance reviews",
      "Expatriate management and international mobility",
      "Support during social inspections",
    ],
    approach: [
      { title: "Set-up", text: "We take over your payroll data, check contracts and agree the monthly calendar." },
      { title: "Monthly production", text: "Payslips, declarations and payments are prepared, checked and delivered on time." },
      { title: "Social watch", text: "We track legal changes and alert you to their impact on your team." },
    ],
    outcomes: [
      "Accurate payroll, paid on time",
      "Compliant social declarations",
      "Secure contracts and practices",
    ],
    related: ["expertise-comptable", "conformite-fiscale", "digital-erp"],
  },
  {
    slug: "commissariat-aux-comptes",
    category: "audit",
    icon: "shield",
    title: "Statutory Audit",
    subtitle: "Certifying and securing financial information in the interest of trust.",
    intro:
      "The statutory audit is a legal certification engagement. Beyond the obligation, it gives shareholders, financiers and partners independent assurance on the regularity and fairness of your accounts.",
    forWhom: [
      "Companies exceeding the legal appointment thresholds",
      "SA companies and structures subject to mandatory audit",
      "Groups and subsidiaries needing to reassure their financiers",
      "Businesses preparing a sale or fundraising",
    ],
    deliverables: [
      "Statutory audit of the financial statements",
      "General and special reports",
      "Assessment of accounting internal control",
      "Review of off-balance-sheet commitments",
      "Support preparing for the audit",
      "Reporting to governance bodies",
    ],
    approach: [
      { title: "Planning", text: "We get to know your business, your risks and your accounting organisation." },
      { title: "Fieldwork", text: "Accounts are tested and reconciled, with regular exchanges with your teams." },
      { title: "Conclusion", text: "We issue an independent opinion and present it clearly to your bodies." },
    ],
    outcomes: [
      "Certified, credible accounts",
      "Greater confidence from third parties",
      "Concrete improvement recommendations",
    ],
    related: ["audit-contractuel", "controle-interne", "expertise-comptable"],
  },
  {
    slug: "audit-contractuel",
    category: "audit",
    icon: "shield",
    title: "Contractual Audit",
    subtitle: "Agreed-upon procedures and targeted reviews, tailored to your issues.",
    intro:
      "Not every situation calls for a statutory audit. When you need to verify a specific point — a process, a partner, a project — we design a tailored engagement with agreed-upon procedures and a clear scope.",
    forWhom: [
      "Financiers and investors wanting to verify data",
      "Directors needing to check a process or a partner",
      "Groups running targeted reviews of their subsidiaries",
      "Companies pursuing an ESG or compliance approach",
    ],
    deliverables: [
      "Agreed-upon procedures engagements",
      "Targeted reviews of accounts and processes",
      "Audits of partners and suppliers",
      "ESG reviews and assurance engagements",
      "Factual reports and recommendations",
      "Presentation of findings to stakeholders",
    ],
    approach: [
      { title: "Scope", text: "We agree with you on the questions to address and the level of evidence required." },
      { title: "Execution", text: "Procedures are carried out independently and documented." },
      { title: "Report", text: "You receive factual findings, clearly distinct from a statutory audit opinion." },
    ],
    outcomes: [
      "A clear answer to a precise question",
      "Documented, defensible findings",
      "Better-informed decisions",
    ],
    related: ["commissariat-aux-comptes", "controle-interne", "corporate-finance-ma"],
  },
  {
    slug: "controle-interne",
    category: "audit",
    icon: "shield",
    title: "Internal Control",
    subtitle: "Assess and strengthen your processes to reduce risk.",
    intro:
      "Strong internal control protects your assets, makes your figures reliable and secures your operations. We assess your processes, identify weak points and help you put in place controls proportionate to your risks.",
    forWhom: [
      "Growing SMEs whose processes no longer keep up",
      "Groups needing to harmonise their practices",
      "Finance teams preparing for an audit or certification",
      "Companies facing recurring errors or losses",
    ],
    deliverables: [
      "Process and risk mapping",
      "Assessment of the existing control environment",
      "Identification of weaknesses and break points",
      "Recommendations for key controls",
      "Prioritised remediation plan",
      "Support with implementation",
    ],
    approach: [
      { title: "Diagnosis", text: "We observe your real processes, beyond the written procedures." },
      { title: "Prioritisation", text: "Risks are ranked by impact and likelihood." },
      { title: "Remediation", text: "We help you deploy controls that are simple, sustainable and useful." },
    ],
    outcomes: [
      "More reliable processes",
      "Fewer errors and losses",
      "A sound base for your audits",
    ],
    related: ["commissariat-aux-comptes", "audit-contractuel", "digital-erp"],
  },
  {
    slug: "corporate-finance-ma",
    category: "advisory",
    icon: "chart",
    title: "Corporate Finance & M&A",
    subtitle: "Informing strategic decisions and securing transactions.",
    intro:
      "An acquisition, a sale, a fundraising or a restructuring shapes your company's future. We bring the modelling, analysis and rigour needed so that every decision is made with full knowledge of the facts.",
    forWhom: [
      "Directors preparing an acquisition or a sale",
      "Companies raising funds",
      "Groups running due diligence on a target",
      "Shareholders considering a restructuring",
    ],
    deliverables: [
      "Business and shareholding valuation",
      "Acquisition audit (financial due diligence)",
      "Business plans and financial modelling",
      "Information memoranda and investor materials",
      "Fundraising structuring",
      "Support through negotiation and closing",
    ],
    approach: [
      { title: "Understanding", text: "We analyse your business model, your figures and your strategic objectives." },
      { title: "Analysis", text: "Valuation, scenarios and due diligence are built on explicit assumptions." },
      { title: "Decision", text: "We support you through the transaction with clear, defensible documents." },
    ],
    outcomes: [
      "A substantiated valuation",
      "Secured transactions",
      "Documented strategic decisions",
    ],
    related: ["investisseurs-etrangers", "commissariat-aux-comptes", "expertise-comptable"],
  },
  {
    slug: "investisseurs-etrangers",
    category: "advisory",
    icon: "globe",
    title: "Foreign Investors",
    subtitle: "A single point of entry to establish and develop your business in Morocco.",
    intro:
      "Investing in Morocco means understanding company law, tax and exchange control at the same time. We support foreign investors from establishment through the day-to-day life of their entity, with a French- or English-speaking contact.",
    forWhom: [
      "Foreign groups setting up a subsidiary or branch",
      "Investors acquiring a business in Morocco",
      "Companies needing a local administrative relay",
      "International headquarters wishing to repatriate dividends",
    ],
    deliverables: [
      "Choice and incorporation of the local structure",
      "Formalities with the Office des Changes",
      "Repatriation of dividends and income",
      "Bank account opening and administrative formalities",
      "Coordination with your foreign advisers",
      "Ongoing local accounting, tax and payroll support",
    ],
    approach: [
      { title: "Scoping", text: "We clarify your project, target structure and regulatory constraints." },
      { title: "Establishment", text: "Formalities are sequenced in the right order, with transparent tracking." },
      { title: "Local life", text: "We remain your contact for accounting, tax and exchange control." },
    ],
    outcomes: [
      "A compliant, fast establishment",
      "Controlled financial flows",
      "A trusted local contact",
    ],
    related: ["creation", "corporate-finance-ma", "fiscalite-internationale"],
  },
  {
    slug: "digital-erp",
    category: "advisory",
    icon: "dashboard",
    title: "Digital & ERP Advisory",
    subtitle: "Faster, more reliable and auditable financial processes.",
    intro:
      "Digitalisation is more than software: it requires clear processes, clean data and appropriate controls. We help you choose, configure and adopt the tools that genuinely save your teams time.",
    forWhom: [
      "Companies wanting to digitalise their accounting",
      "Businesses required to implement e-invoicing",
      "Groups integrating or replacing an ERP",
      "Finance teams wanting to automate reporting",
    ],
    deliverables: [
      "Digitalisation of accounting flows",
      "E-invoicing implementation",
      "ERP selection, integration and configuration",
      "Finance automation and management control",
      "Data structuring and dashboards",
      "Training and change management",
    ],
    approach: [
      { title: "Assessment", text: "We map your flows and identify the tasks with the greatest automation potential." },
      { title: "Implementation", text: "The tool is configured, tested and connected to your real processes." },
      { title: "Adoption", text: "Your teams are trained and the indicators are monitored over time." },
    ],
    outcomes: [
      "Digitalised financial flows",
      "Less re-keying and fewer errors",
      "Faster, more reliable reporting",
    ],
    related: ["expertise-comptable", "controle-interne", "paie-gestion-sociale"],
  },
  {
    slug: "conformite-fiscale",
    category: "tax",
    icon: "percent",
    title: "Tax Compliance",
    subtitle: "Rigorous returns and controlled tax obligations.",
    intro:
      "In tax matters, compliance is decided in the details and the deadlines. We prepare and file your returns, monitor your deadlines and support you during inspections, so that tax remains a controlled topic rather than a source of uncertainty.",
    forWhom: [
      "Companies subject to corporate tax, income tax and VAT",
      "Businesses that have received a verification notice",
      "Groups needing to make their returns reliable",
      "Directors wanting to avoid penalties and assessments",
    ],
    deliverables: [
      "Corporate tax, income tax and VAT returns",
      "Tax calendar and deadline monitoring",
      "Finance Act monitoring and analysis",
      "Support during tax inspections",
      "Responses to administration requests",
      "Tax compliance reviews",
    ],
    approach: [
      { title: "Mapping", text: "We list your obligations and check the consistency of your returns." },
      { title: "Production", text: "Returns are prepared, checked and filed on time." },
      { title: "Defence", text: "During inspections, we support you with documented files." },
    ],
    outcomes: [
      "Compliant, up-to-date returns",
      "Penalties avoided",
      "A solid position before the administration",
    ],
    related: ["optimisation-fiscale", "fiscalite-internationale", "expertise-comptable"],
  },
  {
    slug: "optimisation-fiscale",
    category: "tax",
    icon: "percent",
    title: "Tax Advisory",
    subtitle: "Forward-looking tax advice within a fully controlled legal framework.",
    intro:
      "Optimising your tax position does not mean taking risks: it means choosing, upstream, the structure and arrangements that fit your situation. We analyse your options in light of the Finance Act and available incentives, with legal certainty as a priority.",
    forWhom: [
      "Groups and SMEs wanting to structure their tax position",
      "Companies making a significant investment",
      "Directors preparing a restructuring",
      "Businesses wishing to benefit from legal incentives",
    ],
    deliverables: [
      "Review of tax burden and available options",
      "Analysis of investment incentives",
      "Tax structuring of transactions",
      "Arbitration between regimes and legal forms",
      "Documentation of the positions adopted",
      "Monitoring of Finance Act changes",
    ],
    approach: [
      { title: "Analysis", text: "We examine your real situation and the arrangements that actually apply." },
      { title: "Scenarios", text: "Options are quantified and compared, with their risks and limits." },
      { title: "Securing", text: "The chosen solution is documented so it can withstand an inspection." },
    ],
    outcomes: [
      "A better-structured tax position",
      "Legal, lasting savings",
      "Documented, defensible positions",
    ],
    related: ["conformite-fiscale", "fiscalite-internationale", "corporate-finance-ma"],
  },
  {
    slug: "fiscalite-internationale",
    category: "tax",
    icon: "globe",
    title: "International Tax",
    subtitle: "Transfer pricing, treaties and cross-border operations.",
    intro:
      "International operations raise questions of residence, tax treaties and transfer pricing. We help you address them methodically, in coordination with your foreign advisers, to avoid unpleasant surprises.",
    forWhom: [
      "Groups with intra-group flows",
      "Companies providing cross-border services",
      "Moroccan subsidiaries of foreign groups",
      "Investors needing to document international operations",
    ],
    deliverables: [
      "Analysis of applicable tax treaties",
      "Transfer pricing policy and documentation",
      "Structuring of intra-group flows",
      "Withholding taxes and cross-border flows",
      "Coordination with foreign advisers",
      "Support during international inspections",
    ],
    approach: [
      { title: "Diagnosis", text: "We map your international flows and the associated risks." },
      { title: "Documentation", text: "Positions are supported by analyses and enforceable documents." },
      { title: "Coordination", text: "We work with your local advisers to reach a consistent position." },
    ],
    outcomes: [
      "Secured international flows",
      "Solid transfer pricing documentation",
      "Less risk of double taxation",
    ],
    related: ["conformite-fiscale", "optimisation-fiscale", "investisseurs-etrangers"],
  },
];

export const servicesDetail: Record<Locale, ServiceDetail[]> = { en, fr };

export function getService(lang: Locale, slug: string): ServiceDetail | undefined {
  return servicesDetail[lang].find((service) => service.slug === slug);
}

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const aliases: Record<string, string> = {};

function register(slug: string, labels: string[]) {
  for (const label of labels) aliases[normalize(label)] = slug;
}

register("expertise-comptable", [
  "Expertise comptable & reporting",
  "Accounting & Bookkeeping",
  "Expertise comptable",
]);
register("creation", [
  "Création d'entreprise",
  "Company Establishment",
  "Company Formation",
  "Création d'entreprise & Secrétariat juridique",
  "Corporate Legal",
]);
register("secretariat-juridique", ["Secrétariat juridique", "Company Secretarial Services"]);
register("paie-gestion-sociale", [
  "Paie & gestion sociale",
  "Payroll & Global Mobility",
  "Paie & Social",
  "Payroll & Social",
  "Externalisation de la Paie & Gestion sociale",
]);
register("commissariat-aux-comptes", [
  "Commissariat aux comptes",
  "Statutory Audit",
  "Audit & Commissariat aux comptes",
  "Statutory Audit & Assurance",
]);
register("audit-contractuel", ["Audit contractuel", "Contractual Audit"]);
register("controle-interne", ["Contrôle interne", "Internal Control"]);
register("corporate-finance-ma", [
  "Corporate Finance & M&A",
  "Corporate Finance, M&A & Due Diligence",
  "Financial Advisory",
]);
register("investisseurs-etrangers", [
  "Investisseurs étrangers",
  "Foreign Investors",
  "Support aux Investisseurs Étrangers",
  "Foreign Investor Desk",
]);
register("digital-erp", [
  "Digital & ERP",
  "Digital & ERP Advisory",
  "Digitalisation & Systèmes d'information",
]);
register("conformite-fiscale", [
  "Conformité fiscale",
  "Tax Compliance",
  "Fiscalité & Optimisation fiscale",
  "Tax Compliance & Advisory",
]);
register("optimisation-fiscale", ["Optimisation fiscale", "Tax Advisory", "Conseil fiscal"]);
register("fiscalite-internationale", ["Fiscalité internationale", "International Tax"]);
register("offshoring", ["Offshoring", "Offshoring & BPO", "Offshoring / Externalisation"]);

/** Map a menu, footer or card label (FR or EN) to its route. */
export function getServiceHref(label: string): string {
  const slug = aliases[normalize(label)];
  if (!slug) return "/services";
  if (slug === "creation") return "/creation";
  if (slug === "offshoring") return "/offshoring";
  return `/services/${slug}`;
}

export const serviceSlugs = servicesDetail.fr.map((service) => service.slug);
