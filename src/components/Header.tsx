import { localePath } from "@/content";
import { person } from "@/content/site";
import type { Content, Locale } from "@/content/types";
import styles from "./Header.module.css";
import { Logo } from "./Monogram";
import { ThemeToggle } from "./ThemeToggle";

/** Lien vers l'autre langue, écrit dans cette langue. */
const otherLanguage: Record<Locale, { locale: Locale; name: string }> = {
  fr: { locale: "en", name: "English" },
  en: { locale: "fr", name: "Français" },
};

export function Header({ locale, t }: { locale: Locale; t: Content }) {
  const other = otherLanguage[locale];
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.skip} href="#main">
          {t.skipLink}
        </a>
        <a className={styles.logo} href={localePath[locale]} aria-label={person.name}>
          <Logo />
        </a>
        <nav className={styles.nav} aria-label={t.nav.label}>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#skills">{t.nav.skills}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className={styles.tools}>
          {/* Chaque langue a son propre layout racine : un lien simple recharge la page et l'attribut lang. */}
          <a className={styles.language} href={localePath[other.locale]} hrefLang={other.locale} lang={other.locale}>
            {other.name}
          </a>
          <ThemeToggle toDark={t.nav.toDark} toLight={t.nav.toLight} />
        </div>
      </div>
    </header>
  );
}
