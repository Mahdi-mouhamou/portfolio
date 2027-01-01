import type { Content } from "./types";

export const fr: Content = {
  meta: {
    title: "Mahdi Mouhamou, développeur full-stack",
    description:
      "Développeur full-stack en Algérie. Je conçois, migre et optimise les sites du portail Fibladi, de Laravel vers React, puis Next.js.",
  },
  skipLink: "Aller au contenu",
  nav: {
    label: "Navigation principale",
    projects: "Projets",
    experience: "Parcours",
    skills: "Compétences",
    contact: "Contact",
    language: "Langue",
    toDark: "Passer en mode sombre",
    toLight: "Passer en mode clair",
  },
  hero: {
    role: "Développeur full-stack",
    intro:
      "Depuis 2025, je conçois, migre et optimise les sites du portail algérien Fibladi\u00a0: de Laravel vers React, puis de React vers Next.js. Je travaille aussi bien en équipe qu’en autonomie.",
    location: "Tidjelabine, Boumerdès, Algérie",
    cv: "Télécharger le CV (PDF)",
    write: "M’écrire",
  },
  map: {
    title: "Quatre sites, de Laravel à Next.js",
    hint: "Choisissez une ligne pour voir le site.",
    planned: "Migration préparée",
    visit: "Ouvrir le site",
    screenshot: "Capture d’écran de",
    names: { shop: "Shop", job: "Emploi", fibladi: "Fibladi", business: "Business" },
  },
  projects: {
    title: "Projets",
    note: "Développement assisté par Claude (Claude Code).",
    items: {
      shop: {
        kind: "petites annonces",
        points: [
          "Contribué à la refonte du site Laravel en SPA React, puis migré la SPA vers Next.js.",
          "Géré le SEO (redirection des anciennes URL, rendu serveur pour Google) et optimisé le chargement.",
        ],
      },
      fibladi: {
        kind: "actualités",
        points: [
          "Migré la SPA React vers Next.js en conservant les URL et le rendu.",
          "Géré le SEO, le rendu serveur et le cache ISR, purgé dès qu’un article est archivé.",
        ],
      },
      job: {
        kind: "offres d’emploi",
        points: [
          "Développé la SPA React qui remplace l’ancien site Laravel, puis migré la SPA vers Next.js.",
          "Développé la recherche d’offres avec filtres et suggestions.",
        ],
      },
      business: {
        kind: "annonces professionnelles",
        points: [
          "Développé la SPA React en français et en arabe.",
          "Préparé sa migration vers Next.js, avec cache ISR, annuaire des sociétés et PWA.",
        ],
      },
      ana: {
        kind: "espace utilisateur",
        points: [
          "Intégré le paiement en ligne ALPAY via une passerelle unique pour plusieurs serveurs.",
          "Stocké les sessions sur Redis et les commentaires sur PostgreSQL, ajouté la validation d’e-mail.",
        ],
      },
      crawler: {
        title: "Crawler d’annonces",
        kind: "collecte et indexation",
        points: [
          "Développé les spiders qui collectent les annonces de plusieurs sites algériens.",
          "Automatisé l’indexation dans Solr et l’archivage des annonces périmées, après contrôle de chaque crawl.",
        ],
      },
      loubaretanche: {
        kind: "site vitrine, mission freelance",
        points: [
          "Conçu et développé le site en français, anglais et arabe, avec 21 widgets Elementor sur mesure.",
          "Mis en ligne le site, dont le client peut modifier les textes, projets et certificats.",
        ],
      },
    },
  },
  experience: {
    title: "Parcours",
    items: [
      {
        period: "06/2025 – aujourd’hui",
        role: "Développeur full-stack",
        place: "Charikatec",
        points: [
          "Conçu, développé et optimisé des sites et des API du portail Fibladi.",
          "Développé en Laravel une recherche Solr avec correction orthographique et intégré le paiement ALPAY.",
          "Développé la génération des sitemaps, le redimensionnement d’images et les alertes e-mail.",
        ],
      },
      {
        period: "2023 – 2024",
        role: "Ingénieur logiciel",
        place: "service national",
        points: [
          "Ajouté des fonctionnalités à un logiciel de gestion de stock sous Oracle Forms, avec tests d’intégration.",
        ],
      },
      {
        period: "11/2021 – 09/2022",
        role: "Ingénieur logiciel stagiaire",
        place: "SONATRACH",
        points: [
          "Conçu l’application et la base de données d’une plateforme de gestion des périmètres d’exploration.",
          "Développé le back-end avec PHP, Laravel, Voyager et MySQL.",
        ],
      },
      {
        period: "Freelance",
        role: "Développeur web",
        place: "plateforme e-learning",
        points: [
          "Contribué au site sous WordPress et Tutor LMS, déployé sur un VPS et configuré le serveur SMTP.",
        ],
      },
      {
        period: "2022-2023 et 2024-2025",
        role: "Enseignant de mathématiques",
        place: "lycée",
        points: [],
      },
    ],
  },
  skills: {
    title: "Compétences",
    groups: [
      { name: "Langages", items: "TypeScript, JavaScript, PHP, Python, Java, C, HTML, CSS" },
      { name: "Front-end", items: "React, Next.js, Tailwind CSS, Bootstrap, TanStack Query, PWA, SEO" },
      { name: "Back-end", items: "Laravel, Node.js, Scrapy, WordPress, Elementor, Oracle Forms" },
      { name: "Données", items: "MySQL, PostgreSQL, MongoDB, Redis, Apache Solr" },
      { name: "Développement assisté par IA", items: "Maîtrise de Claude Code" },
      { name: "Outils et méthodes", items: "Git, GitLab CI, Docker, Nginx, Vercel, Linux, Windows, UML, BPMN, Merise" },
    ],
  },
  education: {
    title: "Formation et langues",
    items: [
      { degree: "Master 2 Ingénierie du logiciel", place: "USTHB, 2022" },
      { degree: "Licence informatique académique", place: "USTHB, 2020" },
      { degree: "Baccalauréat mathématiques", place: "" },
    ],
    languagesTitle: "Langues",
    languages: "Arabe (langue maternelle), français (bon), anglais (assez bon)",
  },
  contact: {
    title: "Contact",
    intro: "Un poste à pourvoir ou une question sur un projet\u00a0? Écrivez-moi ou appelez-moi.",
    email: "E-mail",
    phone: "Téléphone",
    form: {
      name: "Nom",
      email: "E-mail",
      message: "Message",
      send: "Envoyer le message",
      sending: "Envoi en cours…",
      sent: "Message envoyé. Je vous répondrai par e-mail.",
      failed: "L’envoi a échoué. Réessayez, ou écrivez directement à",
    },
  },
};
