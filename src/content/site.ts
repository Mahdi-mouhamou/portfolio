import type { StaticImageData } from "next/image";
import business from "@/assets/business.webp";
import fibladi from "@/assets/fibladi.webp";
import job from "@/assets/job.webp";
import loubaretanche from "@/assets/loubaretanche.webp";
import shop from "@/assets/shop.webp";
import type { MapSiteId, ProjectId } from "./types";

/** Données communes aux deux langues. */

export const person = {
  name: "Mahdi Mouhamou",
  email: "mahdimouhamou6@gmail.com",
  phone: "0668 22 24 80",
  phoneHref: "tel:+213668222480",
  whatsapp: "https://wa.me/213668222480",
  linkedin: "https://www.linkedin.com/in/mahdi-mouhamou-b696581bb/",
  github: "https://github.com/Mahdi-mouhamou",
  cv: "/cv.pdf",
};

export const stages = ["Laravel", "React", "Next.js"] as const;

/**
 * Lignes de la carte des migrations.
 * `start` : index de la première station dans `stages`.
 * `planned` : dernière étape préparée (pointillés).
 * `note` : index de la réalisation affichée sous la capture.
 * Les lignes sont triées par `start` : les stations communes en dépendent.
 */
export const mapSites: {
  id: MapSiteId;
  color: string;
  start: number;
  planned: boolean;
  note: number;
  image: StaticImageData;
}[] = [
  { id: "shop", color: "var(--line-shop)", start: 0, planned: false, note: 0, image: shop },
  { id: "job", color: "var(--line-job)", start: 0, planned: false, note: 0, image: job },
  { id: "fibladi", color: "var(--line-fibladi)", start: 1, planned: false, note: 0, image: fibladi },
  { id: "business", color: "var(--line-fibladi)", start: 1, planned: true, note: 1, image: business },
];

export const projects: {
  id: ProjectId;
  domain?: string;
  url?: string;
  tech: string;
  image?: StaticImageData;
}[] = [
  { id: "shop", domain: "shop.fibladi.com", url: "https://shop.fibladi.com/", tech: "Next.js, React, TypeScript, Tailwind CSS" },
  { id: "fibladi", domain: "fibladi.com", url: "https://fibladi.com/", tech: "Next.js, React, TypeScript, Workbox" },
  { id: "job", domain: "job.fibladi.com", url: "https://job.fibladi.com/", tech: "Next.js, React, TypeScript, Tailwind CSS" },
  { id: "business", domain: "business.fibladi.com", url: "https://business.fibladi.com/", tech: "React, TypeScript, Next.js" },
  { id: "ana", domain: "ana.fibladi.com", url: "https://ana.fibladi.com/", tech: "React, Laravel, PostgreSQL, Redis, Solr" },
  { id: "crawler", tech: "Python, Scrapy, Solr, MySQL, Docker" },
  { id: "loubaretanche", domain: "loubaretanche.dz", url: "https://www.loubaretanche.dz/", tech: "WordPress, Elementor, PHP, Docker", image: loubaretanche },
];
