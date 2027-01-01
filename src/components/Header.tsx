import { localePath } from "@/content";
import { person } from "@/content/site";
import type { Content, Locale } from "@/content/types";
import { Flag } from "./Flag";
import styles from "./Header.module.css";
import { Logo } from "./Monogram";
import { ThemeToggle } from "./ThemeToggle";

const languages: { locale: Locale; short: string; name: string }[] = [
  { locale: "fr", short: "FR", name: "Français" },
  { locale: "en", short: "EN", name: "English" },
];

export function Header({ locale, t }: { locale: Locale; t: Content }) {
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
          <nav className={styles.languages} aria-label={t.nav.language}>
            {languages.map((l) => (
              <a
                key={l.locale}
                href={localePath[l.locale]}
                hrefLang={l.locale}
                lang={l.locale}
                aria-label={`${l.short}, ${l.name}`}
                aria-current={l.locale === locale ? "page" : undefined}
              >
                <Flag locale={l.locale} />
                {l.short}
              </a>
            ))}
          </nav>
          <ThemeToggle toDark={t.nav.toDark} toLight={t.nav.toLight} />
        </div>
      </div>
    </header>
  );
}
