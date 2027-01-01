import type { MetadataRoute } from "next";
import { localePath } from "@/content";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { fr: `${siteUrl}${localePath.fr}`, en: `${siteUrl}${localePath.en}` };
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}
