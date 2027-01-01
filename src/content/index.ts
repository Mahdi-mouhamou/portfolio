import { en } from "./en";
import { fr } from "./fr";
import type { Content, Locale } from "./types";

export const content: Record<Locale, Content> = { fr, en };
export const localePath: Record<Locale, string> = { fr: "/", en: "/en" };
