import { mapSites, person, projects } from "@/content/site";
import type { Content } from "@/content/types";
import styles from "./Hero.module.css";
import { MigrationMap, type MapRow } from "./MigrationMap";
import { Monogram } from "./Monogram";

export function Hero({ t }: { t: Content }) {
  const rows: MapRow[] = mapSites.map((site) => {
    const project = projects.find((p) => p.id === site.id)!;
    const text = t.projects.items[site.id];
    return {
      id: site.id,
      color: site.color,
      start: site.start,
      planned: site.planned,
      image: site.image,
      name: t.map.names[site.id],
      domain: project.domain!,
      url: project.url!,
      kind: text.kind,
      note: text.points[site.note],
    };
  });

  return (
    <div className={styles.hero}>
      <div className={styles.intro}>
        <h1 className={styles.title}>
          {person.name}, <span>{t.hero.role}</span>
        </h1>
        <Monogram className={styles.monogram} />
        <div className={styles.text}>
          <p>{t.hero.intro}</p>
          <p className={styles.location}>{t.hero.location}</p>
          <p className={styles.actions}>
            <a className={styles.cv} href={person.cv} download="CV-Mahdi-Mouhamou.pdf">
              {t.hero.cv}
            </a>
            <a href="#contact">{t.hero.write}</a>
          </p>
        </div>
      </div>
      <MigrationMap rows={rows} labels={t.map} />
    </div>
  );
}
