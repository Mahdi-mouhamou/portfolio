export type Locale = "fr" | "en";

export type ProjectId =
  | "shop"
  | "fibladi"
  | "job"
  | "business"
  | "ana"
  | "crawler"
  | "loubaretanche";

export type MapSiteId = "shop" | "job" | "fibladi" | "business";

export type ProjectText = { title?: string; kind: string; points: string[] };

export type Experience = {
  period: string;
  role: string;
  place: string;
  points: string[];
};

/** Tous les textes d'une langue. Un champ oublié dans fr.ts ou en.ts bloque le build. */
export type Content = {
  meta: { title: string; description: string };
  skipLink: string;
  nav: {
    label: string;
    projects: string;
    experience: string;
    skills: string;
    contact: string;
    language: string;
    toDark: string;
    toLight: string;
  };
  hero: {
    role: string;
    intro: string;
    location: string;
    cv: string;
    write: string;
  };
  map: {
    title: string;
    hint: string;
    planned: string;
    visit: string;
    screenshot: string;
    names: Record<MapSiteId, string>;
  };
  projects: {
    title: string;
    note: string;
    items: Record<ProjectId, ProjectText>;
  };
  experience: { title: string; items: Experience[] };
  skills: { title: string; groups: { name: string; items: string }[] };
  education: {
    title: string;
    items: { degree: string; place: string }[];
    languagesTitle: string;
    languages: string;
  };
  contact: {
    title: string;
    intro: string;
    email: string;
    phone: string;
    form: {
      name: string;
      email: string;
      message: string;
      send: string;
      sending: string;
      sent: string;
      failed: string;
    };
  };
};
