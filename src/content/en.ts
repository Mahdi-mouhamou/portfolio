import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Mahdi Mouhamou, full-stack developer",
    description:
      "Full-stack developer in Algeria. I design, migrate and optimise the Fibladi portal’s websites, from Laravel to React, then Next.js.",
  },
  skipLink: "Skip to content",
  nav: {
    label: "Main navigation",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
    language: "Language",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
  },
  hero: {
    role: "Full-stack developer",
    intro:
      "Since 2025, I have been designing, migrating and optimising the websites of Fibladi, an Algerian portal: from Laravel to React, then from React to Next.js. I work equally well in a team or on my own.",
    location: "Tidjelabine, Boumerdès, Algeria",
    cv: "Download CV (PDF, in French)",
    write: "Write to me",
  },
  map: {
    title: "Four sites, from Laravel to Next.js",
    hint: "Pick a line to see the site.",
    planned: "Migration prepared",
    visit: "Open the site",
    screenshot: "Screenshot of",
    names: { shop: "Shop", job: "Jobs", fibladi: "Fibladi", business: "Business" },
  },
  projects: {
    title: "Projects",
    note: "Development assisted by Claude (Claude Code).",
    items: {
      shop: {
        kind: "classified ads",
        points: [
          "Helped rebuild the Laravel site as a React SPA, then migrated the SPA to Next.js.",
          "Handled SEO (redirects from old URLs, server rendering for Google) and improved loading times.",
        ],
      },
      fibladi: {
        kind: "news",
        points: [
          "Migrated the React SPA to Next.js while keeping the same URLs and appearance.",
          "Handled SEO, server rendering and the ISR cache, purged as soon as an article is archived.",
        ],
      },
      job: {
        kind: "job listings",
        points: [
          "Built the React SPA that replaces the old Laravel site, then migrated the SPA to Next.js.",
          "Built the job search, with filters and suggestions.",
        ],
      },
      business: {
        kind: "business listings",
        points: [
          "Built the React SPA in French and Arabic.",
          "Prepared its migration to Next.js, with ISR caching, a company directory and PWA support.",
        ],
      },
      ana: {
        kind: "user account area",
        points: [
          "Integrated ALPAY online payments through a single gateway shared by several servers.",
          "Stored sessions in Redis and comments in PostgreSQL, and added email validation.",
        ],
      },
      crawler: {
        title: "Listings crawler",
        kind: "collection and indexing",
        points: [
          "Built the spiders that collect listings from several Algerian sites.",
          "Automated Solr indexing and the archiving of expired listings, after checking each crawl.",
        ],
      },
      loubaretanche: {
        kind: "company website, freelance project",
        points: [
          "Designed and built the site in French, English and Arabic, with 21 custom Elementor widgets.",
          "Launched the site; the client can edit its text, projects and certificates.",
        ],
      },
    },
  },
  experience: {
    title: "Experience",
    items: [
      {
        period: "06/2025 – present",
        role: "Full-stack developer",
        place: "Charikatec",
        points: [
          "Designed, built and optimised websites and APIs for the Fibladi portal.",
          "Built a Solr search with spelling correction in Laravel and integrated ALPAY payments.",
          "Built sitemap generation, image resizing and email alerts.",
        ],
      },
      {
        period: "2023 – 2024",
        role: "Software engineer",
        place: "national service",
        points: [
          "Added features to an Oracle Forms stock management application, with integration tests.",
        ],
      },
      {
        period: "11/2021 – 09/2022",
        role: "Software engineering intern",
        place: "SONATRACH",
        points: [
          "Designed the application and database of a platform for managing exploration areas.",
          "Built the back end with PHP, Laravel, Voyager and MySQL.",
        ],
      },
      {
        period: "Freelance",
        role: "Web developer",
        place: "e-learning platform",
        points: [
          "Contributed to the WordPress and Tutor LMS site, deployed it on a VPS and configured the SMTP server.",
        ],
      },
      {
        period: "2022-2023 and 2024-2025",
        role: "Mathematics teacher",
        place: "high school",
        points: [],
      },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      { name: "Languages", items: "TypeScript, JavaScript, PHP, Python, Java, C, HTML, CSS" },
      { name: "Front end", items: "React, Next.js, Tailwind CSS, Bootstrap, TanStack Query, PWA, SEO" },
      { name: "Back end", items: "Laravel, Node.js, Scrapy, WordPress, Elementor, Oracle Forms" },
      { name: "Data", items: "MySQL, PostgreSQL, MongoDB, Redis, Apache Solr" },
      { name: "AI-assisted development", items: "Proficient with Claude Code" },
      { name: "Tools and methods", items: "Git, GitLab CI, Docker, Nginx, Vercel, Linux, Windows, UML, BPMN, Merise" },
    ],
  },
  education: {
    title: "Education and languages",
    items: [
      { degree: "Master’s degree in software engineering", place: "USTHB, 2022" },
      { degree: "Bachelor’s degree in computer science", place: "USTHB, 2020" },
      { degree: "Baccalaureate in mathematics", place: "" },
    ],
    languagesTitle: "Languages",
    languages: "Arabic (native), French (good), English (fairly good)",
  },
  contact: {
    title: "Contact",
    intro: "Hiring, or have a question about a project? Write to me or give me a call.",
    email: "Email",
    phone: "Phone",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      sent: "Message sent. I will reply by email.",
      failed: "The message was not sent. Try again, or write directly to",
    },
  },
};
