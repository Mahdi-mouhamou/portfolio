import { content } from "@/content";
import type { Locale } from "@/content/types";
import { Contact } from "./Contact";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Education, Experience, Projects, Skills } from "./Sections";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const t = content[locale];
  return (
    <>
      <Header locale={locale} t={t} />
      <main id="main">
        <Hero t={t} />
        <Projects t={t} />
        <Experience t={t} />
        <Skills t={t} />
        <Education t={t} />
        <Contact t={t} />
      </main>
    </>
  );
}
