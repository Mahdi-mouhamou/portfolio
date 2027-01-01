import type { Metadata } from "next";
import { content, localePath } from "@/content";
import { person } from "@/content/site";
import type { Locale } from "@/content/types";

export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://portfolio-mahdis-projects-014bea24.vercel.app";

export function buildMetadata(locale: Locale): Metadata {
  const { title, description } = content[locale].meta;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: localePath[locale],
      languages: { fr: localePath.fr, en: localePath.en, "x-default": localePath.fr },
    },
    openGraph: {
      type: "website",
      url: localePath[locale],
      siteName: person.name,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      title,
      description,
      // À déclarer ici : sans layout racine unique, Next n'ajoute pas app/opengraph-image aux pages.
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image" },
  };
}
