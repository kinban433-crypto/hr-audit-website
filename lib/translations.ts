export type Lang = "fr" | "en";

/**
 * Single source of truth for every visible string.
 * French is the default; English mirrors it section by section.
 */
export const translations: Record<Lang, any> = {
  fr: {
    meta: {
      title: "HR AUDIT — Audit, Expertise comptable, Fiscalité & Offshoring à Casablanca",
      description:
        "Cabinet indépendant d'audit, d'expertise comptable, de conseil fiscal, de création d'entreprise et d'offshoring à Aïn Chock, Casablanca. Depuis 2017 : RC 375243, IF 20773043, ICE 001907040000042.",
    },
    links: {
      whatsapp: "https://wa.me/212522000000",
      maps: "https://www.google.com/maps/search/?api=1&query=Lotissement+Mandarona+Rue+25+Ain+Chock+20470+Casablanca",
      email: "info@hrauditconseil.com",
      phone: "05 22 00 00 00",
      phoneIntl: "+212 5 22 00 00 00",
      site: "www.hrauditconseil.com",
    },
    utility: {
      tagline: "Audit · Conseil · Comptabilité · Création d'entreprise · Offshoring",
      whatsapp: "WhatsApp",
      rfp: "RFP / Devis",
      clock: "Casablanca",
    },
    nav: {
      services: "Services",
      creation: "Création d'Entreprise",
      offshoring: "Offshoring",
      careers: "Carrières",
      industries: "Secteurs",
      insights: "Perspectives",
      about: "À Propos",
      contact: "Contactez-nous",
      menu: "Menu",
      close: "Fermer",
      home: "Accueil",
    },
    menus: {
      servicesGroups: [
        {
          title: "Business Services",
          items: [
            { label: "Expertise comptable & reporting", desc: "Comptabilité, états financiers, tableaux de bord", target: "services" },
            { label: "Création d'entreprise", desc: "Formalités complètes au Maroc", target: "creation" },
            { label: "Secrétariat juridique", desc: "Statuts, AG et opérations sur le capital", target: "services" },
            { label: "Paie & gestion sociale", desc: "Bulletins, CNSS, contrats de travail", target: "services" },
          ],
        },
        {
          title: "Audit",
          items: [
            { label: "Commissariat aux comptes", desc: "Audit légal des états de synthèse", target: "services" },
            { label: "Audit contractuel", desc: "Procédures convenues et revue ESG", target: "services" },
            { label: "Contrôle interne", desc: "Évaluation et renforcement des processus", target: "services" },
          ],
        },
        {
          title: "Advisory",
          items: [
            { label: "Corporate Finance & M&A", desc: "Évaluation, due diligence, levée de fonds", target: "services" },
            { label: "Investisseurs étrangers", desc: "Implantation et rapatriement des dividendes", target: "services" },
            { label: "Digital & ERP", desc: "Facturation électronique et automatisation", target: "services" },
          ],
        },
        {
          title: "Tax",
          items: [
            { label: "Conformité fiscale", desc: "IS, IR, TVA et déclarations", target: "services" },
            { label: "Optimisation fiscale", desc: "Loi de Finances et incitations à l'investissement", target: "services" },
            { label: "Fiscalité internationale", desc: "Prix de transfert et conventions", target: "services" },
          ],
        },
      ],
      contact: {
        title: "Échanger avec le cabinet",
        email: "Par e-mail",
        whatsapp: "Sur WhatsApp",
        details: "Nos coordonnées",
        subtitle: "Une réponse sous 24 h ouvrées.",
      },
      viewAll: "Voir toutes les expertises →",
    },

    hero: {
      eyebrow: "HR AUDIT • Votre cabinet comptable et d'audit à Aïn Chock, Casablanca",
      title: "Une équipe près de vous à Casablanca, une rigueur internationale pour faire grandir votre entreprise au Maroc.",
      subtitle:
        "Vous avez un projet, une société à structurer ou des comptes à reprendre ? Depuis 2017, nous accompagnons les dirigeants, les PME et les investisseurs étrangers à Casablanca — de la création de la société au commissariat aux comptes, de la fiscalité à la paie. Un seul interlocuteur, et des réponses claires.",
      ctaPrimary: "Créer mon entreprise au Maroc",
      ctaSecondary: "Discuter de votre projet sur WhatsApp",
      note: "Cabinet immatriculé au Registre du Commerce de Casablanca — RC 375243",
      idsLabel: "Identifiants officiels",
    },

    firm: {
      eyebrow: "À propos du cabinet",
      title: "Indépendant par conviction, international par méthode, proche par choix.",
      p1: "Nous sommes un cabinet indépendant, installé à Aïn Chock à Casablanca depuis 2017. Nous travaillons avec des PME marocaines, des groupes et des filiales étrangères — toujours avec la même exigence et la même discrétion, quel que soit la taille du dossier.",
      p2: "Nos méthodes suivent les normes marocaines et internationales, et notre réseau en Europe, en Afrique et au Moyen-Orient nous aide sur les projets transfrontaliers. Mais nous restons un cabinet à taille humaine : vous nous appelez, nous vous répondons, et nous connaissons votre dossier.",
      metrics: [
        { value: "2017", label: "Immatriculé à Casablanca (RC 375243)" },
        { value: "5–10 Jours", label: "Création de société clé en main au Maroc" },
        { value: "10+", label: "Domaines d'expertise comptable, fiscale & juridique" },
        { value: "100%", label: "Accompagnement dédié PME & investisseurs étrangers" },
      ],
    },

    services: {
      eyebrow: "Nos expertises",
      title: "Une couverture complète des besoins financiers, fiscaux et juridiques.",
      subtitle: "De la comptabilité du quotidien aux projets à l'international, nous traitons chaque dossier comme s'il était le nôtre — avec méthode et attention.",
      filters: [
        { id: "all", label: "Tout voir" },
        { id: "business", label: "Business Services & Paie" },
        { id: "audit", label: "Audit & Commissariat" },
        { id: "advisory", label: "Advisory & M&A" },
        { id: "tax", label: "Fiscalité & Juridique" },
      ],
      items: [
        {
          cat: "business",
          icon: "ledger",
          title: "Expertise comptable & Reporting",
          en: "Accounting & Bookkeeping",
          desc: "Une information financière fiable, produite dans les délais et conforme aux normes en vigueur.",
          bullets: ["Tenue et surveillance comptable", "États financiers annuels et liasses fiscales", "Situations intermédiaires et reporting", "Normes marocaines et IFRS · tableaux de bord dirigeants"],
        },
        {
          cat: "audit",
          icon: "shield",
          title: "Audit & Commissariat aux comptes",
          en: "Statutory Audit & Assurance",
          desc: "Certifier, vérifier et sécuriser l'information financière au service de la confiance des parties prenantes.",
          bullets: ["Audit légal des états de synthèse", "Audit contractuel et procédures convenues", "Évaluation du contrôle interne", "Revue ESG et mission d'assurance"],
        },
        {
          cat: "tax",
          icon: "building",
          title: "Création d'entreprise & Secrétariat juridique",
          en: "Corporate Legal",
          desc: "De la constitution à la vie sociale de votre société, avec des actes juridiques adaptés.",
          bullets: ["Constitution SARL, SARL AU, SAS et SA", "Opérations sur le capital social", "Modifications statutaires et clôtures d'exercice", "Tenue des assemblées générales"],
        },
        {
          cat: "tax",
          icon: "percent",
          title: "Fiscalité & Optimisation fiscale",
          en: "Tax Compliance & Advisory",
          desc: "Conformité rigoureuse et conseil fiscal anticipé, dans un cadre légal parfaitement maîtrisé.",
          bullets: ["Déclarations IS, IR et TVA", "Veille et analyse de la Loi de Finances", "Assistance lors des contrôles fiscaux", "Fiscalité internationale et prix de transfert"],
        },
        {
          cat: "business",
          icon: "users",
          title: "Externalisation de la Paie & Gestion sociale",
          en: "Payroll & Global Mobility",
          desc: "Une paie fiable et des obligations sociales maîtrisées, y compris pour les équipes expatriées.",
          bullets: ["Établissement des bulletins de paie", "Déclarations CNSS, AMO et IR", "Contrats de travail et audit social", "Mobilité des expatriés et expatriation"],
        },
        {
          cat: "advisory",
          icon: "chart",
          title: "Corporate Finance, M&A & Due Diligence",
          en: "Financial Advisory",
          desc: "Éclairer les décisions stratégiques et sécuriser les transactions.",
          bullets: ["Évaluation d'entreprise", "Audit d'acquisition (Due Diligence)", "Business plans et modélisation financière", "Restructuration et levée de fonds"],
        },
        {
          cat: "advisory",
          icon: "globe",
          title: "Support aux Investisseurs Étrangers",
          en: "Foreign Investor Desk",
          desc: "Un guichet unique pour implanter et développer votre activité au Maroc.",
          bullets: ["Implantation de filiales et succursales", "Régime des changes (Office des Changes)", "Rapatriement des dividendes", "Formalités bancaires et administratives"],
        },
        {
          cat: "advisory",
          icon: "dashboard",
          title: "Digitalisation & Systèmes d'information",
          en: "Digital & ERP Advisory",
          desc: "Des processus financiers plus rapides, fiables et auditables.",
          bullets: ["Dématérialisation comptable", "Facturation électronique", "Intégration ERP et paramétrage", "Automatisation financière et contrôle de gestion"],
        },
      ],
      cta: "Parler de votre projet",
    },

    formation: {
      eyebrow: "Création d'entreprise au Maroc",
      title: "Créez votre société au Maroc, sans zone d'ombre.",
      subtitle: "Du choix de la forme juridique à la publication légale, chaque étape est cadrée et sécurisée.",
      why: {
        title: "Pourquoi confier votre création d'entreprise à un expert-comptable ?",
        p1: "Les choix faits le jour de la création — forme juridique, capital, régime fiscal, statut du dirigeant — vous suivent pendant des années. Les poser correctement dès le départ, c'est éviter des corrections coûteuses plus tard.",
        p2: "Nous prenons le temps de comprendre votre projet, nous vous recommandons la structure qui vous ressemble, puis nous rédigeons vos statuts et suivons chaque formalité. Vous vous occupez de votre activité ; nous nous occupons du reste.",
      },
      comparator: {
        title: "Quelle forme juridique choisir ?",
        subtitle: "Cliquez sur une forme pour comparer les règles marocaines et identifier la structure adaptée à votre projet.",
        columns: ["Nombre d'associés", "Capital social", "Gouvernance & statut du dirigeant", "Commissaire aux comptes", "Profil idéal"],
        tabs: [
          { id: "sarl", label: "SARL" },
          { id: "sarl-au", label: "SARL AU" },
          { id: "sas", label: "SAS / SASU" },
          { id: "sa", label: "SA" },
        ],
        entities: {
          sarl: {
            members: "2 à 50 associés — responsabilité limitée aux apports",
            capital: "Librement fixé par les associés ; aucun minimum légal",
            governance: "Gérant majoritaire ou minoritaire, mandaté par les statuts",
            auditor: "Obligatoire au franchissement des seuils légaux (notamment 50 M DH de CA HT)",
            ideal: "PME, commerces, services et projets entre partenaires",
          },
          "sarl-au": {
            members: "1 associé unique — personne physique ou morale",
            capital: "Librement fixé par l'associé unique",
            governance: "Gérant unique, associé ou tiers, nommé aux statuts",
            auditor: "Obligatoire au franchissement des seuils légaux de chiffre d'affaires",
            ideal: "Entrepreneur seul, filiale locale, investisseur unique",
          },
          sas: {
            members: "SASU : 1 associé unique · SAS : associés libres",
            capital: "Librement fixé par les associés",
            governance: "Président dont les pouvoirs et l'organisation sont librement définis par les statuts",
            auditor: "Obligatoire au franchissement des seuils légaux ; recommandé pour les levées de fonds",
            ideal: "Startups, holdings, joint-ventures, projets à croissance rapide",
          },
          sa: {
            members: "Au moins 5 actionnaires (SA à associé unique possible)",
            capital: "300 000 DH minimum pour une SA sans appel public à l'épargne",
            governance: "Conseil d'administration ou directoire ; dirigeants soumis à des règles strictes",
            auditor: "Obligatoire dès la constitution de la société",
            ideal: "Grands projets industriels, groupes structurés, levées de fonds",
          },
        },
        footnote: "Seuils et règles donnés à titre indicatif : ils sont validés avec vous au regard de la législation marocaine en vigueur.",
      },
      roadmap: {
        title: "Les 5 étapes de l'immatriculation",
        subtitle: "Un dossier complet est immatriculé en 5 à 10 jours ouvrés.",
        duration: "5 à 10 jours ouvrés",
        steps: [
          { n: "01", title: "Certificat Négatif (OMPIC)", desc: "Recherche d'antériorité et réservation de la dénomination sociale auprès de l'OMPIC." },
          { n: "02", title: "Siège Social (Bail ou Domiciliation)", desc: "Choix de l'adresse professionnelle au Maroc et enregistrement du contrat de bail ou de domiciliation." },
          { n: "03", title: "Rédaction & Enregistrement des Statuts", desc: "Rédaction sur-mesure des statuts et actes juridiques par nos experts, puis enregistrement." },
          { n: "04", title: "Immatriculation (Taxe Professionnelle, RC & CNSS)", desc: "Obtention des identifiants fiscaux (IF / ICE), inscription au Registre du Commerce et affiliation CNSS." },
          { n: "05", title: "Publications Légales (JAL & BO)", desc: "Insertion de l'avis de constitution dans un Journal d'Annonces Légales et au Bulletin Officiel." },
        ],
      },
      pillars: {
        title: "Notre accompagnement, en 4 piliers",
        items: [
          { n: "01", title: "Conseil", desc: "Forme juridique, gouvernance, clauses statutaires et régime fiscal adaptés à votre projet." },
          { n: "02", title: "Statuts sur-mesure", desc: "Rédaction des statuts et de l'ensemble des actes juridiques nécessaires à la constitution." },
          { n: "03", title: "Formalités complètes", desc: "Prise en charge de toutes les démarches : OMPIC, enregistrement, RC, IF, ICE et CNSS." },
          { n: "04", title: "Démarrage comptable, fiscal & paie", desc: "Mise en place de la comptabilité, des déclarations fiscales et de la paie dès le premier jour." },
        ],
      },
      badge: "Maroc · 20470 Casablanca",
      cta: "Démarrer mon projet de création",
    },

    offshoring: {
      eyebrow: "Offshoring & BPO Finance • Casablanca",
      title: "Entreprises et cabinets étrangers : externalisez vos fonctions support financières au Maroc.",
      subtitle:
        "Comptabilité, fournisseurs, clients, paie et reporting : une équipe dédiée à Casablanca, qui travaille avec vos méthodes, vos outils et vos délais.",
      benefits: [
        "Réduction des coûts opérationnels",
        "Équipes francophones & anglophones qualifiées",
        "Fuseau horaire aligné Europe",
        "Supervision par un cabinet d'audit",
      ],
      cta: "Découvrir nos solutions d'Offshoring",
      note: "Le formulaire de demande s'ouvre avec le sujet « Offshoring / Externalisation » présélectionné.",
      whyEyebrow: "Externalisation",
      whyTitle: "Pourquoi externaliser vos fonctions finance au Maroc",
      whyItems: [
        { title: "Réduction des coûts", desc: "Un centre de services à Casablanca réduit les charges opérationnelles tout en conservant un haut niveau de qualité et de conformité." },
        { title: "Équipes qualifiées et multilingues", desc: "Des équipes francophones et anglophones, formées à vos méthodes et à vos outils, intégrées à votre organisation." },
        { title: "Fuseau horaire aligné", desc: "Le même fuseau horaire que l'Europe facilite les échanges quotidiens et les clôtures en temps réel." },
        { title: "Supervision par un cabinet d'audit", desc: "Un contrôle qualité et une traçabilité assurés par un cabinet d'audit, gage de fiabilité et de conformité." },
      ],
      scopeEyebrow: "Périmètre BPO",
      scopeTitle: "Un périmètre BPO Finance complet",
      scopeSubtitle: "De la chaîne d'achat à la chaîne de trésorerie, en passant par la comptabilité générale et le reporting.",
      scopeItems: [
        { name: "Purchase-to-Pay", desc: "Traitement des factures fournisseurs, rapprochements, échéanciers et décaissements dans le respect de vos règles d'engagement." },
        { name: "Order-to-Cash", desc: "Facturation clients, suivi des encaissements, relances et rapprochements bancaires pour accélérer votre trésorerie." },
        { name: "General Ledger", desc: "Tenue de la comptabilité générale et auxiliaire, écritures, rapprochements et production des états financiers." },
        { name: "Payroll & Reporting", desc: "Préparation de la paie, déclarations sociales (CNSS, AMO) et reporting de gestion récurrent." },
      ],
      processEyebrow: "Méthode",
      processTitle: "Une mise en place structurée",
      processSteps: [
        { n: "01", title: "Cadrage", desc: "Analyse de vos processus, de vos outils et de vos volumes pour définir le périmètre et les livrables." },
        { n: "02", title: "Paramétrage", desc: "Adaptation de vos méthodes et de vos outils, définition des contrôles et des indicateurs de suivi." },
        { n: "03", title: "Transition", desc: "Reprise des dossiers, montée en charge progressive et validation des premiers livrables." },
        { n: "04", title: "Exploitation", desc: "Production récurrente, supervision qualité et reporting continu avec un interlocuteur dédié." },
      ],
      ctaTitle: "Parlons de votre projet d'externalisation",
      ctaSubtitle: "Décrivez vos besoins : un interlocuteur dédié vous répond rapidement.",
      ctaLabel: "Demander une proposition",
    },

    careers: {
      eyebrow: "Carrières • Rejoindre HR AUDIT",
      title: "Envoyez-nous votre CV",
      intro:
        "Nous examinons attentivement chaque candidature reçue. Les candidats présélectionnés sont ensuite contactés pour engager le processus de recrutement.",
      subject: "Objet de votre candidature",
      subjectPlaceholder: "Sélectionnez dans la liste déroulante",
      subjects: [
        "Expert-comptable",
        "Commissaire aux comptes",
        "Audit & conseil",
        "Fiscalité",
        "Paie & gestion sociale",
        "Offshoring / BPO Finance",
        "Stage ou alternance",
        "Autre candidature",
      ],
      name: "Nom",
      email: "E-mail",
      phone: "Téléphone",
      cv: "CV",
      chooseFile: "Choisir un fichier",
      noFile: "Aucun fichier sélectionné",
      send: "Envoyer",
      note: "Votre messagerie s'ouvrira avec votre candidature : veuillez joindre votre CV avant l'envoi.",
      validation: "Merci d'indiquer l'objet, votre nom, un e-mail valide et de sélectionner votre CV.",
      sentTitle: "Votre candidature est prête.",
      sentText: "Le message a été préparé dans votre messagerie. N'oubliez pas de joindre le fichier sélectionné avant l'envoi.",
      again: "Modifier ma candidature",
      cityLabel: "Casablanca, Maroc",
      cityNote: "Un cabinet à taille humaine, au cœur d'Aïn Chock.",
      cityTag: "Aïn Chock · 20470",
      photoTag: "Rejoindre HR AUDIT",
      photoLabel: "Une équipe à taille humaine",
      photoNote: "Des dossiers variés, des méthodes exigeantes et un interlocuteur à chaque étape.",
      photoAlt: "Équipe travaillant sur des ordinateurs portables dans un espace de travail lumineux",
    },

    differentiators: {
      eyebrow: "Pourquoi HR AUDIT ?",
      title: "Quatre raisons de nous confier votre dossier.",
      items: [
        { n: "01", title: "Rigueur & Conformité Légale", desc: "Application stricte des normes comptables, fiscales et d'audit marocaines et internationales." },
        { n: "02", title: "Proximité & Réactivité", desc: "Un cabinet à taille humaine à Aïn Chock avec un interlocuteur unique dédié à votre dossier." },
        { n: "03", title: "Accompagnement de A à Z", desc: "De la création de votre société jusqu'à l'audit légal, la paie et le conseil stratégique." },
        { n: "04", title: "Ouverture Internationale", desc: "Accompagnement fluide des entrepreneurs marocains, filiales étrangères et groupes internationaux." },
      ],
    },

    industries: {
      eyebrow: "Secteurs d'intervention",
      title: "Une connaissance fine des réalités de chaque secteur.",
      subtitle: "Industries, services et projets transfrontaliers : nous adaptons nos méthodes à votre environnement.",
      prev: "Précédent",
      next: "Suivant",
      items: [
        { title: "Industrie & Manufacturing", desc: "Contrôle de gestion, coûts de production et audit industriel.", icon: "building" },
        { title: "Services Financiers & Banque", desc: "Audit, conformité et reporting pour les acteurs régulés.", icon: "shield" },
        { title: "Technologies, IT & Offshoring", desc: "Scalabilité, facturation récurrente et back-office financier.", icon: "dashboard" },
        { title: "Immobilier, BTP & Infrastructures", desc: "Suivi de chantier, comptabilité par projet et fiscalité sectorielle.", icon: "chart" },
        { title: "Commerce International, Retail & Export", desc: "TVA, douanes, prix de transfert et gestion multi-sites.", icon: "globe" },
        { title: "Santé & Pharmaceutique", desc: "Conformité réglementaire et pilotage des marges.", icon: "users" },
        { title: "Énergies Renouvelables & ESG", desc: "Financement de projets, reporting extra-financier et incitations.", icon: "spark" },
        { title: "Hôtellerie & Tourisme", desc: "Gestion des flux, paie saisonnière et performance par établissement.", icon: "clock" },
      ],
    },

    insights: {
      eyebrow: "Perspectives & veille",
      title: "Des analyses utiles aux décisions des dirigeants.",
      subtitle: "Droit des sociétés, fiscalité, audit et offshoring : nos regards sur l'actualité marocaine et internationale.",
      category: "Catégorie",
      read: "Lire l'article",
      close: "Fermer",
      featured: {
        category: "Droit des sociétés",
        date: "12 Novembre 2026",
        readTime: "6 min de lecture",
        title: "Créer sa société au Maroc : comparatif stratégique entre SARL, SARL AU et SAS",
        excerpt: "Forme juridique, capital, gouvernance et obligations d'audit : les critères qui déterminent le bon choix à la constitution.",
        body: [
          "Au Maroc, le choix de la forme juridique conditionne la gouvernance, la fiscalité et les obligations de certification des comptes. La SARL reste la structure la plus courante pour les PME : le capital y est librement fixé et la responsabilité des associés est limitée à leurs apports.",
          "La SARL AU (associé unique) convient à l'entrepreneur seul ou à une filiale détenue à 100 % : elle offre une personnalité morale distincte tout en conservant une gestion simple. La SAS, et la SASU lorsqu'il n'y a qu'un associé, offre une souplesse contractuelle maximale dans la rédaction des statuts.",
          "La SA, enfin, s'impose pour les projets de plus grande envergure : capital minimum de 300 000 DH sans appel public à l'épargne, gouvernance structurée et commissaire aux comptes dès la constitution. Dans tous les cas, une analyse en amont permet d'éviter une restructuration coûteuse quelques mois plus tard.",
        ],
      },
      items: [
        {
          category: "Fiscalité",
          date: "28 Octobre 2026",
          readTime: "5 min de lecture",
          title: "Loi de Finances Maroc : mesures fiscales clés et incitations à l'investissement",
          excerpt: "Ce que les dirigeants et investisseurs doivent anticiper pour la prochaine échéance fiscale.",
          body: [
            "La Loi de Finances annuelle redessine régulièrement les paramètres de l'impôt sur les sociétés, de la TVA et des régimes d'investissement. Une veille active permet d'identifier les incitations applicables aux secteurs prioritaires et aux projets d'exportation.",
            "Pour les groupes, l'attention se porte également sur les prix de transfert, la documentation exigible et les conventions fiscales applicables aux flux transfrontaliers.",
            "Notre recommandation : traduire ces évolutions en scénarios chiffrés avant la clôture, afin d'ajuster les décisions d'investissement et de distribution en connaissance de cause.",
          ],
        },
        {
          category: "Audit",
          date: "09 Octobre 2026",
          readTime: "7 min de lecture",
          title: "Commissariat aux comptes et audit interne : sécuriser la croissance des PME marocaines",
          excerpt: "Au-delà de l'obligation légale, le contrôle interne devient un levier de pilotage et de confiance.",
          body: [
            "Le commissariat aux comptes devient obligatoire lorsque les seuils légaux sont franchis, et dès la création pour les sociétés anonymes. Mais l'intérêt de l'audit dépasse largement la conformité : il améliore la fiabilité de l'information financière et la qualité des décisions.",
            "Pour une PME en croissance, cartographier les processus clés — ventes, achats, paie, trésorerie — permet d'identifier les risques avant qu'ils ne deviennent des pertes.",
            "Un dispositif d'audit interne proportionné, associé à une mission de commissariat aux comptes rigoureuse, rassure également les banques, les investisseurs et les partenaires étrangers.",
          ],
        },
        {
          category: "Offshoring",
          date: "22 Septembre 2026",
          readTime: "5 min de lecture",
          title: "Externalisation comptable et Offshoring à Casablanca : structurer un back-office performant",
          excerpt: "Purchase-to-Pay, Order-to-Cash et reporting : comment organiser une équipe dédiée au Maroc.",
          body: [
            "Externaliser les fonctions support financières au Maroc permet de réduire les coûts tout en conservant un haut niveau de qualité, à condition de cadrer les processus, les contrôles et les livrables.",
            "Une équipe dédiée, francophone et anglophone, travaillant dans le même fuseau horaire que l'Europe, facilite la collaboration quotidienne avec les directions financières internationales.",
            "La supervision par un cabinet d'audit garantit le respect des standards du groupe et la traçabilité des traitements, deux conditions essentielles pour une relation d'externalisation durable.",
          ],
        },
      ],
    },

    faq: {
      eyebrow: "Questions fréquentes",
      title: "Les réponses à vos questions, avant de vous lancer.",
      subtitle: "Création de société, capital, investissement étranger, commissariat aux comptes et suivi comptable.",
      items: [
        {
          q: "Combien de temps faut-il pour créer une société au Maroc ?",
          a: "5 à 10 jours ouvrés une fois le dossier complet. Ce délai couvre la préparation des statuts, l'obtention des identifiants fiscaux (IF / ICE), l'immatriculation au Registre du Commerce et les publications légales.",
        },
        {
          q: "Y a-t-il un capital minimum pour créer une SARL ou SARL AU ?",
          a: "Non. Le capital social d'une SARL et d'une SARL AU est librement fixé par les associés. Il doit néanmoins rester cohérent avec le projet et peut être augmenté ultérieurement. La SA requiert en revanche un capital minimum de 300 000 DH hors appel public à l'épargne.",
        },
        {
          q: "Un investisseur étranger peut-il créer une société à 100 % au Maroc ?",
          a: "Oui, dans la quasi-totalité des secteurs d'activité, avec liberté de rapatriement des bénéfices. Nous accompagnons la structuration juridique, les formalités de change et l'ouverture des comptes bancaires.",
        },
        {
          q: "Quand la nomination d'un Commissaire aux Comptes est-elle obligatoire ?",
          a: "Dès le franchissement des seuils légaux de chiffre d'affaires, notamment 50 millions de DH HT pour les SARL/SAS, ou dès la constitution pour les SA. Les statuts peuvent également rendre la nomination obligatoire avant ces seuils.",
        },
        {
          q: "Proposez-vous la domiciliation et la tenue comptable après la création ?",
          a: "Oui. Nous assurons un accompagnement complet : tenue comptable, déclarations fiscales, paie et déclarations CNSS, ainsi que le secrétariat juridique annuel de votre société.",
        },
      ],
    },

    contact: {
      eyebrow: "Get in touch / Demande de devis",
      title: "Parlons de votre projet et de vos échéances.",
      subtitle: "Racontez-nous votre projet en quelques lignes. Nous vous répondons sous 24 h ouvrées, par e-mail ou sur WhatsApp.",
      fields: {
        help: "Comment pouvons-nous vous aider ? *",
        helpPlaceholder: "Sélectionnez un sujet",
        helpOptions: [
          "Création d'entreprise au Maroc",
          "Expertise comptable & Paie",
          "Audit & Commissariat aux comptes",
          "Conseil fiscal",
          "Offshoring / Externalisation",
          "Demande de devis (RFP)",
        ],
        name: "Nom complet *",
        email: "E-mail professionnel *",
        company: "Entreprise / Projet *",
        phone: "Téléphone / WhatsApp *",
        message: "Message *",
        messagePlaceholder: "Présentez votre projet, votre calendrier et vos attentes…",
        source: "Comment nous avez-vous connus ? *",
        sourceOptions: ["Recherche Google", "LinkedIn", "Recommandation", "Autre"],
        consent: "J'accepte que HR AUDIT traite mes données personnelles pour répondre à ma demande et selon sa politique de confidentialité. *",
        characters: "caractères",
      },
      buttons: { send: "Envoyer la demande", whatsapp: "Envoyer sur WhatsApp" },
      sentTitle: "Votre demande est prête.",
      sentText: "Le message a été préparé pour votre messagerie. Vous pouvez également le transmettre immédiatement sur WhatsApp.",
      again: "Modifier ma demande",
      validation: "Merci de compléter tous les champs obligatoires et d'accepter le traitement de vos données.",
      note: "Vos données restent confidentielles et ne sont jamais cédées à un tiers.",
      mailSubject: "Demande de consultation — HR AUDIT",
      whatsappIntro: "Bonjour, je souhaite échanger au sujet de :",
    },

    location: {
      eyebrow: "Notre adresse à Casablanca",
      title: "Lotissement Mandarona, Rue 25, N° 34, Aïn Chock, 20470 Casablanca, Maroc",
      button: "Ouvrir l'itinéraire sur Google Maps",
      hoursTitle: "Horaires",
      hours: "Lundi – Vendredi · 09h00 – 18h00",
      notes: "Entretiens sur rendez-vous et en visioconférence",
      mapLabel: "Emplacement du cabinet HR AUDIT à Aïn Chock, Casablanca",
      pin: "HR AUDIT",
    },

    footer: {
      tagline:
        "Audit, comptabilité, fiscalité, création d'entreprise et offshoring — avec un interlocuteur qui connaît vraiment votre dossier.",
      servicesTitle: "Expertises",
      services: [
        "Expertise comptable",
        "Commissariat aux comptes",
        "Création d'entreprise",
        "Conseil fiscal",
        "Paie & Social",
        "Offshoring",
      ],
      contactTitle: "Contact Casablanca",
      legalTitle: "Mentions légales",
      legalForm: "HR AUDIT — SARL AU (Société à Responsabilité Limitée à Associé Unique) au capital de 100 000 DH",
      formation: "Créée en 2017 — immatriculée le 20 avril 2017 au Tribunal de Commerce de Casablanca",
      identification: "RC : 375243 (Casablanca) · IF : 20773043 · ICE : 001907040000042",
      legalLine: "© 2026 HR AUDIT SARL AU (HR AUDIT) • Capital social : 100 000 DH • RC : 375243 (Casablanca) • IF : 20773043 • ICE : 001907040000042",
      legalEntity:
        "HR AUDIT SARL AU • Capital social : 100 000 DH • RC : 375243 (Casablanca) • IF : 20773043 • ICE : 001907040000042 • Siège social : Lotissement Mandarona, Rue 25, N° 34, Aïn Chock, 20470 Casablanca • Tél / WhatsApp : 05 22 00 00 00 • E-mail : info@hrauditconseil.com",
      whatsapp: "Chat WhatsApp",
      careers: "Carrières — Envoyer un CV",
      top: "Retour en haut",
      regulatory: "Mentions légales",
      privacy: "Confidentialité",
      cookies: "Cookies",
      emailDisclaimer: "Avis e-mails",
    },

    legal: {
      navTitle: "Documents légaux",
      updated: "Dernière mise à jour : 30 novembre 2026",
      back: "Retour à l'accueil",
      question: "Une question sur ce document ?",
      questionText: "Écrivez au cabinet, nous vous répondons sous 24 h ouvrées.",
      close: "Fermer",
      docs: [
        { id: "mentions-legales", label: "Mentions légales" },
        { id: "confidentialite", label: "Politique de confidentialité" },
        { id: "cookies", label: "Politique des cookies" },
        { id: "avis-emails", label: "Avis de non-responsabilité des e-mails" },
      ],
      notices: {
        label: "Cabinet membre / Mentions légales",
        title: "Mentions légales",
        subtitle: "Identité, immatriculation et informations officielles du cabinet HR AUDIT.",
        sections: [
          {
            heading: "Entité légale",
            paragraphs: [
              "HR AUDIT — Société à Responsabilité Limitée à Associé Unique (SARL AU) au capital social de 100 000 DH, exerçant sous la dénomination commerciale HR AUDIT.",
            ],
          },
          {
            heading: "Immatriculation et identifiants",
            paragraphs: [
              "Inscrite au Registre du Commerce de Casablanca sous le n° 375243 (immatriculée le 20 avril 2017) | Identifiant Fiscal (IF) : 20773043 | Identifiant Commun de l'Entreprise (ICE) : 001907040000042.",
            ],
          },
          {
            heading: "Siège social",
            paragraphs: ["Lotissement Mandarona, Rue 25, N° 34, Aïn Chock, 20470 Casablanca, Maroc."],
          },
          {
            heading: "Contact officiel",
            paragraphs: [
              "Tél. 05 22 00 00 00 | E-mail : info@hrauditconseil.com | Site : www.hrauditconseil.com.",
            ],
          },
          {
            heading: "Statut et indépendance",
            paragraphs: [
              "HR AUDIT est un cabinet indépendant d'expertise comptable, de commissariat aux comptes et de conseil opérant selon les normes légales et déontologiques applicables au Royaume du Maroc.",
            ],
          },
        ],
      },
      privacy: {
        label: "Politique de confidentialité",
        title: "Politique de confidentialité",
        subtitle: "Loi marocaine n° 09-08 / CNDP et Règlement général sur la protection des données (RGPD).",
        sections: [
          {
            heading: "Responsable du traitement",
            paragraphs: [
              "HR AUDIT SARL AU, Lotissement Mandarona, Rue 25, N° 34, Aïn Chock, 20470 Casablanca, est responsable du traitement des données personnelles collectées via ce site.",
            ],
          },
          {
            heading: "Données collectées et finalités",
            paragraphs: [
              "Les informations transmises via nos formulaires de contact, demandes de création d'entreprise, demandes de devis (RFP) ou échanges WhatsApp (nom, société, téléphone, e-mail, nature du projet) sont strictement utilisées pour répondre à vos demandes d'accompagnement comptable, fiscal, juridique ou d'audit, et ne font l'objet d'aucune cession commerciale à des tiers.",
            ],
          },
          {
            heading: "Confidentialité et secret professionnel",
            paragraphs: [
              "Toutes les pièces et données financières communiquées au cabinet sont protégées par le secret professionnel et des mesures de sécurité techniques et organisationnelles strictes.",
            ],
          },
          {
            heading: "Droits d'accès et de rectification (Loi 09-08)",
            paragraphs: [
              "Conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, vous disposez d'un droit d'accès, de rectification et d'opposition en écrivant à info@hrauditconseil.com.",
            ],
          },
          {
            heading: "CNDP et conformité internationale",
            paragraphs: [
              "Le cabinet respecte les prescriptions de la Commission Nationale de Contrôle de la Protection des Données à caractère personnel (CNDP) et applique, lorsque cela est pertinent, les principes du RGPD aux traitements impliquant des personnes situées dans l'Union européenne.",
            ],
          },
        ],
      },
      cookies: {
        label: "Politique des cookies",
        title: "Politique des cookies",
        subtitle: "Catégories de cookies utilisés sur www.hrauditconseil.com et gestion de vos préférences.",
        intro:
          "Vous pouvez accepter, refuser ou personnaliser les cookies non essentiels à tout moment. Votre choix est conservé sur cet appareil et peut être modifié depuis cette page ou depuis le bandeau de consentement.",
        categoriesTitle: "Catégories de cookies",
        categories: [
          {
            id: "necessary",
            title: "Cookies strictement nécessaires",
            badge: "Toujours actifs",
            always: true,
            description:
              "Indispensables au fonctionnement du site, à la mémorisation de la langue choisie (FR / EN) et à la sécurité des formulaires.",
          },
          {
            id: "analytics",
            title: "Cookies de mesure d'audience",
            badge: "Optionnels",
            always: false,
            description:
              "Permettent d'analyser anonymement la fréquentation et la performance des pages afin d'améliorer l'expérience utilisateur.",
          },
          {
            id: "functional",
            title: "Cookies fonctionnels",
            badge: "Optionnels",
            always: false,
            description:
              "Facilitent l'accès aux cartes interactives (localisation Aïn Chock) et aux liens de contact direct WhatsApp.",
          },
        ],
        save: "Enregistrer mes préférences",
        acceptAll: "Tout accepter",
        rejectAll: "Tout refuser",
        saved: "Vos préférences ont été enregistrées.",
      },
      emails: {
        label: "Avis de non-responsabilité des e-mails",
        title: "Avis de non-responsabilité des e-mails",
        subtitle: "Confidentialité, portée contractuelle et intégrité numérique des correspondances électroniques.",
        sections: [
          {
            heading: "Confidentialité des correspondances",
            paragraphs: [
              "Tout courrier électronique envoyé depuis le domaine @hrauditconseil.com ainsi que ses pièces jointes sont strictement confidentiels et destinés exclusivement à leur(s) destinataire(s) désigné(s). Si vous avez reçu un message par erreur, merci d'en informer immédiatement l'expéditeur (info@hrauditconseil.com) et de le supprimer définitivement.",
            ],
          },
          {
            heading: "Absence d'engagement contractuel non validé",
            paragraphs: [
              "Les informations, notes fiscales ou simulations transmises par voie électronique ont un caractère purement indicatif et ne sauraient engager la responsabilité de HR AUDIT SARL AU en dehors d'une lettre de mission dûment signée entre le cabinet et le client.",
            ],
          },
          {
            heading: "Intégrité numérique",
            paragraphs: [
              "Bien que le cabinet applique des mesures de sécurité adaptées, il appartient au destinataire de vérifier l'absence de tout logiciel malveillant avant ouverture des pièces jointes.",
            ],
          },
        ],
      },
    },

    cookieBanner: {
      title: "Vos préférences de confidentialité",
      text: "Nous utilisons des cookies nécessaires au fonctionnement du site et, avec votre accord, des cookies de mesure d'audience et des cookies fonctionnels.",
      accept: "Tout accepter",
      reject: "Tout refuser",
      customize: "Personnaliser",
      settings: "Gérer les préférences",
    },
  },

  en: {
    meta: {
      title: "HR AUDIT — Audit, Accounting, Tax & Offshoring in Casablanca",
      description:
        "Independent audit, chartered accountancy, tax advisory, company formation and offshoring firm in Aïn Chock, Casablanca. Since 2017: RC 375243, IF 20773043, ICE 001907040000042.",
    },
    links: {
      whatsapp: "https://wa.me/212522000000",
      maps: "https://www.google.com/maps/search/?api=1&query=Lotissement+Mandarona+Rue+25+Ain+Chock+20470+Casablanca",
      email: "info@hrauditconseil.com",
      phone: "05 22 00 00 00",
      phoneIntl: "+212 5 22 00 00 00",
      site: "www.hrauditconseil.com",
    },
    utility: {
      tagline: "Audit · Advisory · Accounting · Company Formation · Offshoring",
      whatsapp: "WhatsApp",
      rfp: "RFP / Quote",
      clock: "Casablanca",
    },
    nav: {
      services: "Services",
      creation: "Company Formation",
      offshoring: "Offshoring",
      careers: "Careers",
      industries: "Industries",
      insights: "Insights",
      about: "About",
      contact: "Contact us",
      menu: "Menu",
      close: "Close",
      home: "Home",
    },
    menus: {
      servicesGroups: [
        {
          title: "Business Services",
          items: [
            { label: "Accounting & Bookkeeping", desc: "Accounts, financial statements, management reports", target: "services" },
            { label: "Company Establishment", desc: "Complete incorporation formalities in Morocco", target: "creation" },
            { label: "Company Secretarial Services", desc: "Articles, AGMs and capital operations", target: "services" },
            { label: "Payroll & Global Mobility", desc: "Payslips, CNSS, employment contracts", target: "services" },
          ],
        },
        {
          title: "Audit",
          items: [
            { label: "Statutory Audit", desc: "Audit of financial statements", target: "services" },
            { label: "Contractual Audit", desc: "Agreed-upon procedures and ESG review", target: "services" },
            { label: "Internal Control", desc: "Assessment and strengthening of processes", target: "services" },
          ],
        },
        {
          title: "Advisory",
          items: [
            { label: "Corporate Finance & M&A", desc: "Valuation, due diligence, fundraising", target: "services" },
            { label: "Foreign Investors", desc: "Establishment and dividend repatriation", target: "services" },
            { label: "Digital & ERP", desc: "E-invoicing and finance automation", target: "services" },
          ],
        },
        {
          title: "Tax",
          items: [
            { label: "Tax Compliance", desc: "CIT, PIT, VAT and returns", target: "services" },
            { label: "Tax Advisory", desc: "Finance Act and investment incentives", target: "services" },
            { label: "International Tax", desc: "Transfer pricing and treaties", target: "services" },
          ],
        },
      ],
      contact: {
        title: "Talk to the firm",
        email: "By email",
        whatsapp: "On WhatsApp",
        details: "Our details",
        subtitle: "A reply within one business day.",
      },
      viewAll: "See all expertise →",
    },

    hero: {
      eyebrow: "HR AUDIT • Your accounting and audit firm in Aïn Chock, Casablanca",
      title: "A team close to you in Casablanca, international rigour to grow your business in Morocco.",
      subtitle:
        "Starting a business, restructuring a company or catching up on accounts? Since 2017, we've supported business owners, SMEs and foreign investors in Casablanca — from incorporation to statutory audit, tax and payroll. One point of contact, and straight answers.",
      ctaPrimary: "Set up my company in Morocco",
      ctaSecondary: "Discuss your project on WhatsApp",
      note: "Firm registered with the Casablanca Trade Registry — RC 375243",
      idsLabel: "Official identifiers",
    },

    firm: {
      eyebrow: "About the firm",
      title: "Independent by conviction, international by method, close by choice.",
      p1: "We're an independent firm in Aïn Chock, Casablanca, here since 2017. We work with Moroccan SMEs, groups and foreign subsidiaries — with the same care and the same discretion, whatever the size of the brief.",
      p2: "Our methods meet Moroccan and international standards, and our network in Europe, Africa and the Middle East helps on cross-border projects. But we're still a human-scale firm: you call, we pick up, and we know your file.",
      metrics: [
        { value: "2017", label: "Registered in Casablanca (RC 375243)" },
        { value: "5–10 Days", label: "Turnkey company formation in Morocco" },
        { value: "10+", label: "Accounting, tax and legal practice areas" },
        { value: "100%", label: "Dedicated support for SMEs & foreign investors" },
      ],
    },

    services: {
      eyebrow: "Our expertise",
      title: "Complete coverage of your financial, tax and legal needs.",
      subtitle: "From everyday accounting to cross-border projects, we treat every file as if it were our own — with method and real attention.",
      filters: [
        { id: "all", label: "View all" },
        { id: "business", label: "Business Services & Payroll" },
        { id: "audit", label: "Audit & Statutory Audit" },
        { id: "advisory", label: "Advisory & M&A" },
        { id: "tax", label: "Tax & Legal" },
      ],
      items: [
        {
          cat: "business",
          icon: "ledger",
          title: "Accounting & Bookkeeping",
          en: "Expertise comptable & Reporting",
          desc: "Reliable financial information, delivered on time and in line with applicable standards.",
          bullets: ["Bookkeeping and accounting oversight", "Annual financial statements and tax returns", "Interim accounts and management reporting", "Moroccan standards and IFRS · management dashboards"],
        },
        {
          cat: "audit",
          icon: "shield",
          title: "Statutory Audit & Assurance",
          en: "Audit & Commissariat aux comptes",
          desc: "Certifying and verifying financial information in the interest of stakeholder trust.",
          bullets: ["Statutory audit of financial statements", "Contractual audit and agreed-upon procedures", "Internal control assessment", "ESG review and assurance engagements"],
        },
        {
          cat: "tax",
          icon: "building",
          title: "Corporate Legal",
          en: "Création d'entreprise & Secrétariat juridique",
          desc: "From incorporation to the ongoing legal life of your company, with tailored documentation.",
          bullets: ["SARL, SARL AU, SAS and SA incorporation", "Share capital transactions", "Amendments to articles and legal secretariat", "General meetings and corporate records"],
        },
        {
          cat: "tax",
          icon: "percent",
          title: "Tax Compliance & Advisory",
          en: "Fiscalité & Optimisation fiscale",
          desc: "Strict compliance and forward-looking tax advice within a fully controlled legal framework.",
          bullets: ["Corporate tax, PIT and VAT returns", "Finance Act monitoring and analysis", "Support during tax inspections", "International tax and transfer pricing"],
        },
        {
          cat: "business",
          icon: "users",
          title: "Payroll & Global Mobility",
          en: "Externalisation de la Paie & Gestion sociale",
          desc: "Accurate payroll and controlled social obligations, including for expatriate teams.",
          bullets: ["Payslip preparation", "CNSS, AMO and income tax declarations", "Employment contracts and social audits", "Expatriate mobility and assignment support"],
        },
        {
          cat: "advisory",
          icon: "chart",
          title: "Financial Advisory",
          en: "Corporate Finance, M&A & Due Diligence",
          desc: "Informing strategic decisions and securing transactions.",
          bullets: ["Business valuation", "Acquisition audit (due diligence)", "Business plans and financial modelling", "Restructuring and fundraising"],
        },
        {
          cat: "advisory",
          icon: "globe",
          title: "Foreign Investor Desk",
          en: "Support aux Investisseurs Étrangers",
          desc: "A single point of entry to establish and develop your business in Morocco.",
          bullets: ["Subsidiary and branch establishment", "Exchange control (Office des Changes)", "Dividend repatriation", "Banking and administrative formalities"],
        },
        {
          cat: "advisory",
          icon: "dashboard",
          title: "Digital & ERP Advisory",
          en: "Digitalisation & Systèmes d'information",
          desc: "Faster, more reliable and auditable financial processes.",
          bullets: ["Accounting digitalisation", "Electronic invoicing", "ERP integration and configuration", "Finance automation and management control"],
        },
      ],
      cta: "Discuss your project",
    },

    formation: {
      eyebrow: "Company formation in Morocco",
      title: "Set up your company in Morocco, with no blind spots.",
      subtitle: "From choosing the legal form to legal publication, every step is scoped and secured.",
      why: {
        title: "Why entrust your company formation to a chartered accountant?",
        p1: "The choices you make on incorporation day — legal form, capital, tax regime, manager status — stay with you for years. Getting them right early saves expensive corrections later.",
        p2: "We take time to understand your project, recommend the structure that fits, then draft your articles and handle every formality. You get on with your business; we take care of the rest.",
      },
      comparator: {
        title: "Which legal form should you choose?",
        subtitle: "Click a form to compare Moroccan rules and identify the structure that fits your project.",
        columns: ["Shareholders", "Share capital", "Governance & manager status", "Statutory auditor", "Ideal for"],
        tabs: [
          { id: "sarl", label: "SARL" },
          { id: "sarl-au", label: "SARL AU" },
          { id: "sas", label: "SAS / SASU" },
          { id: "sa", label: "SA" },
        ],
        entities: {
          sarl: {
            members: "2 to 50 shareholders — liability limited to contributions",
            capital: "Freely set by the shareholders; no statutory minimum",
            governance: "Majority or minority manager appointed under the articles",
            auditor: "Mandatory once legal thresholds are reached (notably MAD 50m revenue excl. VAT)",
            ideal: "SMEs, retail, services and partner-led ventures",
          },
          "sarl-au": {
            members: "One sole shareholder — individual or legal entity",
            capital: "Freely set by the sole shareholder",
            governance: "A single manager, shareholder or third party, named in the articles",
            auditor: "Mandatory once statutory revenue thresholds are reached",
            ideal: "Solo entrepreneurs, local subsidiaries, single investors",
          },
          sas: {
            members: "SASU: one sole shareholder · SAS: shareholders freely agreed",
            capital: "Freely set by the shareholders",
            governance: "President whose powers and organisation are freely defined in the articles",
            auditor: "Mandatory above legal thresholds; recommended for fundraising",
            ideal: "Startups, holdings, joint ventures and fast-growing projects",
          },
          sa: {
            members: "At least 5 shareholders (single-shareholder SA possible)",
            capital: "MAD 300,000 minimum for an SA without a public offering",
            governance: "Board of directors or management board; strict rules for officers",
            auditor: "Mandatory from incorporation",
            ideal: "Large industrial projects, structured groups, fundraising",
          },
        },
        footnote: "Thresholds and rules are indicative and are validated with you against Moroccan law in force.",
      },
      roadmap: {
        title: "The five steps to registration",
        subtitle: "A complete file is registered within 5 to 10 business days.",
        duration: "5 to 10 business days",
        steps: [
          { n: "01", title: "Negative Certificate (OMPIC)", desc: "Availability search and reservation of the company name with OMPIC." },
          { n: "02", title: "Registered Office (Lease or Domiciliation)", desc: "Choice of business address in Morocco and registration of the lease or domiciliation agreement." },
          { n: "03", title: "Drafting & Registration of Articles", desc: "Tailor-drafted articles and legal documents prepared by our experts, then registered." },
          { n: "04", title: "Registration (Business Tax, RC & CNSS)", desc: "Tax identifiers (IF / ICE), Trade Registry registration and CNSS enrolment." },
          { n: "05", title: "Legal Publications (JAL & BO)", desc: "Incorporation notice in a Legal Gazette (JAL) and the Official Bulletin (BO)." },
        ],
      },
      pillars: {
        title: "Our support, built on four pillars",
        items: [
          { n: "01", title: "Advice", desc: "Legal form, governance, articles and tax regime tailored to your project." },
          { n: "02", title: "Tailored Articles", desc: "Drafting of the articles and all legal documents required for incorporation." },
          { n: "03", title: "Complete Formalities", desc: "Handling of every step: OMPIC, registration, RC, IF, ICE and CNSS." },
          { n: "04", title: "Accounting, Tax & Payroll Start-up", desc: "Accounting, tax returns and payroll set up from day one." },
        ],
      },
      badge: "Morocco · 20470 Casablanca",
      cta: "Start my formation project",
    },

    offshoring: {
      eyebrow: "Offshoring & BPO Finance • Casablanca",
      title: "Foreign companies and firms: outsource your finance support functions to Morocco.",
      subtitle:
        "Accounting, payables, receivables, payroll and reporting: a dedicated team in Casablanca working with your methods, your tools and your deadlines.",
      benefits: [
        "Lower operating costs",
        "Qualified French- and English-speaking teams",
        "Time zone aligned with Europe",
        "Supervision by an audit firm",
      ],
      cta: "Explore our Offshoring solutions",
      note: "The inquiry form opens with “Offshoring / Outsourcing” pre-selected.",
      whyEyebrow: "Outsourcing",
      whyTitle: "Why outsource your finance functions to Morocco",
      whyItems: [
        { title: "Lower operating costs", desc: "A service center in Casablanca reduces operating expenses while preserving a high level of quality and compliance." },
        { title: "Qualified, multilingual teams", desc: "French- and English-speaking teams trained on your methods and tools, embedded within your organization." },
        { title: "Aligned time zone", desc: "The same time zone as Europe makes daily exchanges and real-time closes straightforward." },
        { title: "Supervision by an audit firm", desc: "Quality control and traceability guaranteed by an audit firm, a mark of reliability and compliance." },
      ],
      scopeEyebrow: "BPO scope",
      scopeTitle: "A complete Finance BPO scope",
      scopeSubtitle: "From purchase to cash, through general ledger and reporting.",
      scopeItems: [
        { name: "Purchase-to-Pay", desc: "Supplier invoice processing, reconciliations, payment schedules and disbursements in line with your engagement rules." },
        { name: "Order-to-Cash", desc: "Client invoicing, collections follow-up, reminders and bank reconciliations to accelerate your cash flow." },
        { name: "General Ledger", desc: "General and subsidiary ledger bookkeeping, entries, reconciliations and production of financial statements." },
        { name: "Payroll & Reporting", desc: "Payroll preparation, social filings (CNSS, AMO) and recurring management reporting." },
      ],
      processEyebrow: "Method",
      processTitle: "A structured rollout",
      processSteps: [
        { n: "01", title: "Scoping", desc: "Review of your processes, tools and volumes to define the scope and deliverables." },
        { n: "02", title: "Setup", desc: "Adaptation of your methods and tools, definition of controls and tracking indicators." },
        { n: "03", title: "Transition", desc: "File handover, gradual ramp-up and validation of the first deliverables." },
        { n: "04", title: "Run", desc: "Recurring production, quality supervision and continuous reporting with a dedicated contact." },
      ],
      ctaTitle: "Let's talk about your outsourcing project",
      ctaSubtitle: "Describe your needs: a dedicated contact will get back to you quickly.",
      ctaLabel: "Request a proposal",
    },

    careers: {
      eyebrow: "Careers • Join HR AUDIT",
      title: "Send us your CV",
      intro:
        "We carefully review every application we receive. Shortlisted candidates are then contacted to begin the recruitment process.",
      subject: "Subject of your application",
      subjectPlaceholder: "Select from the drop-down list",
      subjects: [
        "Chartered Accountant",
        "Statutory Auditor",
        "Audit & Advisory",
        "Tax",
        "Payroll & HR",
        "Offshoring / BPO Finance",
        "Internship or apprenticeship",
        "Other application",
      ],
      name: "Name",
      email: "Email",
      phone: "Phone",
      cv: "CV",
      chooseFile: "Choose File",
      noFile: "No file chosen",
      send: "Send",
      note: "Your email client will open with your application: please attach your CV before sending.",
      validation: "Please select a subject, enter your name and a valid email address, and choose your CV.",
      sentTitle: "Your application is ready.",
      sentText: "The message has been prepared in your email client. Remember to attach the selected file before sending.",
      again: "Edit my application",
      cityLabel: "Casablanca, Morocco",
      cityNote: "A human-scale firm in the heart of Aïn Chock.",
      cityTag: "Aïn Chock · 20470",
      photoTag: "Join HR AUDIT",
      photoLabel: "A human-scale team",
      photoNote: "Varied work, rigorous methods and one point of contact at every step.",
      photoAlt: "Team working on laptops in a bright workspace",
    },

    differentiators: {
      eyebrow: "Why HR AUDIT?",
      title: "Four reasons to trust us with your file.",
      items: [
        { n: "01", title: "Rigour & Legal Compliance", desc: "Strict application of Moroccan and international accounting, tax and audit standards." },
        { n: "02", title: "Proximity & Responsiveness", desc: "A human-scale firm in Aïn Chock with one dedicated point of contact for your file." },
        { n: "03", title: "End-to-End Support", desc: "From company formation to statutory audit, payroll and strategic advisory." },
        { n: "04", title: "International Outlook", desc: "Seamless support for Moroccan entrepreneurs, foreign subsidiaries and international groups." },
      ],
    },

    industries: {
      eyebrow: "Industries served",
      title: "A precise understanding of every sector's realities.",
      subtitle: "Industry, services and cross-border projects: we adapt our methods to your environment.",
      prev: "Previous",
      next: "Next",
      items: [
        { title: "Industry & Manufacturing", desc: "Management control, production costs and industrial audit.", icon: "building" },
        { title: "Financial Services & Banking", desc: "Audit, compliance and reporting for regulated entities.", icon: "shield" },
        { title: "Technology, IT & Offshoring", desc: "Scalability, recurring billing and finance back-office.", icon: "dashboard" },
        { title: "Real Estate, Construction & Infrastructure", desc: "Project tracking, project accounting and sector tax.", icon: "chart" },
        { title: "International Trade, Retail & Export", desc: "VAT, customs, transfer pricing and multi-site management.", icon: "globe" },
        { title: "Healthcare & Pharmaceuticals", desc: "Regulatory compliance and margin management.", icon: "users" },
        { title: "Renewable Energy & ESG", desc: "Project finance, sustainability reporting and incentives.", icon: "spark" },
        { title: "Hospitality & Tourism", desc: "Cash-flow management, seasonal payroll and site performance.", icon: "clock" },
      ],
    },

    insights: {
      eyebrow: "Insights & regulatory watch",
      title: "Analysis that helps business leaders decide.",
      subtitle: "Company law, tax, audit and offshoring: our perspective on Moroccan and international developments.",
      category: "Category",
      read: "Read article",
      close: "Close",
      featured: {
        category: "Company Law",
        date: "12 November 2026",
        readTime: "6 min read",
        title: "Setting up a company in Morocco: a strategic comparison of SARL, SARL AU and SAS",
        excerpt: "Legal form, capital, governance and audit obligations: the criteria that determine the right choice at incorporation.",
        body: [
          "In Morocco, the legal form determines governance, tax treatment and financial statement audit obligations. The SARL remains the most common structure for SMEs: capital is freely set and shareholders' liability is limited to their contributions.",
          "A SARL AU (single-member SARL) suits a solo entrepreneur or a wholly owned subsidiary: it provides a separate legal personality while keeping administration simple. A SAS — or SASU with one shareholder — offers maximum contractual flexibility in the articles.",
          "The SA, finally, is suited to larger projects: minimum capital of MAD 300,000 without a public offering, structured governance and a statutory auditor from incorporation. In every case, upstream analysis helps avoid a costly restructuring a few months later.",
        ],
      },
      items: [
        {
          category: "Tax",
          date: "28 October 2026",
          readTime: "5 min read",
          title: "Morocco Finance Act: key tax measures and investment incentives",
          excerpt: "What business owners and investors should anticipate for the next tax deadline.",
          body: [
            "The annual Finance Act regularly reshapes corporate tax, VAT and investment regime parameters. Active monitoring helps identify incentives available to priority sectors and export-oriented projects.",
            "For groups, attention also turns to transfer pricing, required documentation and tax treaties applicable to cross-border flows.",
            "Our recommendation: translate these changes into quantified scenarios before the year-end close, so investment and distribution decisions are made with full visibility.",
          ],
        },
        {
          category: "Audit",
          date: "9 October 2026",
          readTime: "7 min read",
          title: "Statutory audit and internal audit: securing the growth of Moroccan SMEs",
          excerpt: "Beyond the legal requirement, internal control becomes a steering and confidence lever.",
          body: [
            "A statutory auditor becomes mandatory once legal thresholds are reached, and from incorporation for companies limited by shares. But the value of audit goes well beyond compliance: it improves the reliability of financial information and the quality of decisions.",
            "For a growing SME, mapping key processes — sales, purchases, payroll, cash — identifies risks before they turn into losses.",
            "A proportionate internal audit system, combined with a rigorous statutory audit, also reassures banks, investors and foreign partners.",
          ],
        },
        {
          category: "Offshoring",
          date: "22 September 2026",
          readTime: "5 min read",
          title: "Accounting outsourcing and Offshoring in Casablanca: building a high-performing back office",
          excerpt: "Purchase-to-Pay, Order-to-Cash and reporting: how to organise a dedicated team in Morocco.",
          body: [
            "Outsourcing finance support functions to Morocco reduces costs while maintaining high quality, provided processes, controls and deliverables are clearly scoped.",
            "A dedicated, French- and English-speaking team working in the same time zone as Europe makes daily collaboration with international finance teams straightforward.",
            "Supervision by an audit firm ensures compliance with group standards and traceable processes — two conditions for a sustainable outsourcing relationship.",
          ],
        },
      ],
    },

    faq: {
      eyebrow: "Frequently asked questions",
      title: "Answers before you take the first step.",
      subtitle: "Company formation, capital, foreign investment, statutory audit and ongoing accounting.",
      items: [
        {
          q: "How long does it take to set up a company in Morocco?",
          a: "5 to 10 business days once the file is complete. This covers preparation of the articles, issuance of tax identifiers (IF / ICE), Trade Registry registration and legal publications.",
        },
        {
          q: "Is there a minimum capital for a SARL or SARL AU?",
          a: "No. The share capital of a SARL and a SARL AU is freely set by the shareholders. It should nevertheless match the project and can be increased later. An SA, by contrast, requires minimum capital of MAD 300,000 without a public offering.",
        },
        {
          q: "Can a foreign investor set up a 100%-owned company in Morocco?",
          a: "Yes, in nearly all sectors, with freedom to repatriate profits. We support legal structuring, exchange control formalities and bank account opening.",
        },
        {
          q: "When is a statutory auditor mandatory?",
          a: "Once statutory revenue thresholds are reached — notably MAD 50m excluding VAT for SARLs/SASs — or from incorporation for companies limited by shares (SA). The articles of association can also require an auditor below those thresholds.",
        },
        {
          q: "Do you provide domiciliation and bookkeeping after incorporation?",
          a: "Yes. We provide full support: bookkeeping, tax returns, payroll and CNSS declarations, as well as annual company secretarial services.",
        },
      ],
    },

    contact: {
      eyebrow: "Get in touch / Request a quote",
      title: "Let's discuss your project and your deadlines.",
      subtitle: "Tell us your story in a few lines. We'll get back to you within one business day, by email or on WhatsApp.",
      fields: {
        help: "How can we help? *",
        helpPlaceholder: "Select a topic",
        helpOptions: [
          "Company formation in Morocco",
          "Accounting & Payroll",
          "Audit & Statutory Audit",
          "Tax advisory",
          "Offshoring / Outsourcing",
          "Request for Quote (RFP)",
        ],
        name: "Full name *",
        email: "Business email *",
        company: "Company / Project *",
        phone: "Phone / WhatsApp *",
        message: "Message *",
        messagePlaceholder: "Describe your project, timeline and expectations…",
        source: "How did you hear about us? *",
        sourceOptions: ["Google Search", "LinkedIn", "Referral", "Other"],
        consent: "I agree that HR AUDIT may process my personal data to answer my enquiry and in line with its privacy policy. *",
        characters: "characters",
      },
      buttons: { send: "Send request", whatsapp: "Send on WhatsApp" },
      sentTitle: "Your request is ready.",
      sentText: "The message has been prepared for your email client. You can also send it immediately on WhatsApp.",
      again: "Edit my request",
      validation: "Please complete all required fields and accept the processing of your data.",
      note: "Your data remains confidential and is never shared with third parties.",
      mailSubject: "Consultation request — HR AUDIT",
      whatsappIntro: "Hello, I would like to discuss:",
    },

    location: {
      eyebrow: "Our Casablanca office",
      title: "Lotissement Mandarona, Rue 25, No. 34, Aïn Chock, 20470 Casablanca, Morocco",
      button: "Open route in Google Maps",
      hoursTitle: "Opening hours",
      hours: "Monday – Friday · 09:00 – 18:00",
      notes: "Meetings by appointment and by video call",
      mapLabel: "Location of HR AUDIT in Aïn Chock, Casablanca",
      pin: "HR AUDIT",
    },

    footer: {
      tagline:
        "Audit, accounting, tax, company formation and offshoring — with someone who actually knows your file.",
      servicesTitle: "Expertise",
      services: [
        "Accounting & Bookkeeping",
        "Statutory Audit",
        "Company Formation",
        "Tax Advisory",
        "Payroll & Social",
        "Offshoring",
      ],
      contactTitle: "Casablanca contact",
      legalTitle: "Legal information",
      legalForm: "HR AUDIT — SARL AU (Société à Responsabilité Limitée à Associé Unique) with share capital of MAD 100,000",
      formation: "Founded in 2017 — registered on 20 April 2017 with the Casablanca Commercial Court",
      identification: "RC: 375243 (Casablanca) · IF: 20773043 · ICE: 001907040000042",
      legalLine: "© 2026 HR AUDIT SARL AU (HR AUDIT) • Share capital: MAD 100,000 • RC: 375243 (Casablanca) • IF: 20773043 • ICE: 001907040000042",
      legalEntity:
        "HR AUDIT SARL AU • Share capital: MAD 100,000 • RC: 375243 (Casablanca) • IF: 20773043 • ICE: 001907040000042 • Registered office: Lotissement Mandarona, Rue 25, No. 34, Aïn Chock, 20470 Casablanca • Tel / WhatsApp: 05 22 00 00 00 • Email: info@hrauditconseil.com",
      whatsapp: "WhatsApp chat",
      careers: "Careers — Send your CV",
      top: "Back to top",
      regulatory: "Legal notice",
      privacy: "Privacy",
      cookies: "Cookies",
      emailDisclaimer: "Email disclaimer",
    },

    legal: {
      navTitle: "Legal documents",
      updated: "Last updated: 30 November 2026",
      back: "Back to home",
      question: "A question about this document?",
      questionText: "Write to the firm — we reply within one business day.",
      close: "Close",
      docs: [
        { id: "mentions-legales", label: "Legal notice" },
        { id: "confidentialite", label: "Privacy policy" },
        { id: "cookies", label: "Cookie policy" },
        { id: "avis-emails", label: "Email disclaimer" },
      ],
      notices: {
        label: "Member firm & Legal notice",
        title: "Legal notice",
        subtitle: "Identity, registration and official information for HR AUDIT.",
        sections: [
          {
            heading: "Legal entity",
            paragraphs: [
              "HR AUDIT — Société à Responsabilité Limitée à Associé Unique (SARL AU) with share capital of MAD 100,000, trading under the commercial name HR AUDIT.",
            ],
          },
          {
            heading: "Registration and identifiers",
            paragraphs: [
              "Registered with the Casablanca Trade Registry under number 375243 (incorporated on 20 April 2017) | Tax Identifier (IF): 20773043 | Common Corporate Identifier (ICE): 001907040000042.",
            ],
          },
          {
            heading: "Registered office",
            paragraphs: ["Lotissement Mandarona, Rue 25, No. 34, Aïn Chock, 20470 Casablanca, Morocco."],
          },
          {
            heading: "Official contact",
            paragraphs: [
              "Tel. 05 22 00 00 00 | Email: info@hrauditconseil.com | Website: www.hrauditconseil.com.",
            ],
          },
          {
            heading: "Status and independence",
            paragraphs: [
              "HR AUDIT is an independent chartered accountancy, statutory audit and advisory firm operating in accordance with the legal and professional standards applicable in the Kingdom of Morocco.",
            ],
          },
        ],
      },
      privacy: {
        label: "Privacy policy",
        title: "Privacy policy",
        subtitle: "Moroccan Act No. 09-08 / CNDP and the General Data Protection Regulation (GDPR).",
        sections: [
          {
            heading: "Data controller",
            paragraphs: [
              "HR AUDIT SARL AU, Lotissement Mandarona, Rue 25, No. 34, Aïn Chock, 20470 Casablanca, is responsible for processing personal data collected through this website.",
            ],
          },
          {
            heading: "Data collected and purposes",
            paragraphs: [
              "Information submitted through our contact forms, company formation requests, requests for quote (RFP) or WhatsApp exchanges (name, company, phone, email, nature of the project) is used strictly to respond to your accounting, tax, legal or audit support requests and is never commercially transferred to third parties.",
            ],
          },
          {
            heading: "Confidentiality and professional secrecy",
            paragraphs: [
              "All documents and financial data shared with the firm are protected by professional secrecy and strict technical and organisational security measures.",
            ],
          },
          {
            heading: "Access and rectification rights (Act 09-08)",
            paragraphs: [
              "In accordance with Moroccan Act No. 09-08 on the protection of individuals with regard to the processing of personal data, you have a right of access, rectification and objection by writing to info@hrauditconseil.com.",
            ],
          },
          {
            heading: "CNDP and international compliance",
            paragraphs: [
              "The firm complies with the requirements of the Commission Nationale de Contrôle de la Protection des Données à caractère personnel (CNDP) and applies GDPR principles where relevant to processing involving individuals in the European Union.",
            ],
          },
        ],
      },
      cookies: {
        label: "Cookie policy",
        title: "Cookie policy",
        subtitle: "Categories of cookies used on www.hrauditconseil.com and management of your preferences.",
        intro:
          "You can accept, reject or customise non-essential cookies at any time. Your choice is stored on this device and can be changed on this page or via the consent banner.",
        categoriesTitle: "Cookie categories",
        categories: [
          {
            id: "necessary",
            title: "Strictly necessary cookies",
            badge: "Always active",
            always: true,
            description:
              "Essential to the operation of the site, to remembering your language choice (FR / EN) and to form security.",
          },
          {
            id: "analytics",
            title: "Audience measurement cookies",
            badge: "Optional",
            always: false,
            description:
              "Allow anonymous analysis of traffic and page performance in order to improve the user experience.",
          },
          {
            id: "functional",
            title: "Functional cookies",
            badge: "Optional",
            always: false,
            description:
              "Facilitate access to interactive maps (Aïn Chock location) and direct WhatsApp contact links.",
          },
        ],
        save: "Save my preferences",
        acceptAll: "Accept all",
        rejectAll: "Reject all",
        saved: "Your preferences have been saved.",
      },
      emails: {
        label: "Email disclaimer",
        title: "Email disclaimer",
        subtitle: "Confidentiality, contractual scope and digital integrity of electronic correspondence.",
        sections: [
          {
            heading: "Confidentiality of correspondence",
            paragraphs: [
              "Any email sent from the @hrauditconseil.com domain and its attachments are strictly confidential and intended solely for their designated recipient(s). If you received a message in error, please notify the sender immediately (info@hrauditconseil.com) and delete it permanently.",
            ],
          },
          {
            heading: "No contractual commitment without validation",
            paragraphs: [
              "Information, tax notes or simulations transmitted electronically are purely indicative and cannot engage the liability of HR AUDIT SARL AU outside a formally signed engagement letter between the firm and the client.",
            ],
          },
          {
            heading: "Digital integrity",
            paragraphs: [
              "Although the firm applies appropriate security measures, recipients are responsible for checking for malware before opening attachments.",
            ],
          },
        ],
      },
    },

    cookieBanner: {
      title: "Your privacy preferences",
      text: "We use cookies required for the site to work and, with your consent, audience measurement and functional cookies.",
      accept: "Accept all",
      reject: "Reject optional",
      customize: "Customise",
      settings: "Manage preferences",
    },
  },
};

export function getContent(lang: Lang) {
  return translations[lang];
}
