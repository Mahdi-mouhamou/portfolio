import Image from "next/image";
import { projects } from "@/content/site";
import type { Content } from "@/content/types";
import styles from "./Sections.module.css";

function Points({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className={styles.points}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Projects({ t }: { t: Content }) {
  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <h2 id="projects-title">{t.projects.title}</h2>
      <p className={styles.note}>{t.projects.note}</p>
      <div className={styles.rows}>
        {projects.map(({ id, domain, url, tech, image }) => {
          const text = t.projects.items[id];
          return (
            <article key={id} className={styles.row}>
              <div>
                <h3 className={styles.project}>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener" translate="no">
                      {domain}
                    </a>
                  ) : (
                    text.title
                  )}
                </h3>
                <p>{text.kind}</p>
              </div>
              <div>
                <Points items={text.points} />
                <p className={styles.tech} translate="no">
                  {tech}
                </p>
                {image && (
                  <Image
                    className={styles.shot}
                    src={image}
                    alt={`${t.map.screenshot} ${domain}`}
                    sizes="(max-width: 52rem) 92vw, 46rem"
                  />
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Experience({ t }: { t: Content }) {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <h2 id="experience-title">{t.experience.title}</h2>
      <ol className={styles.rows}>
        {t.experience.items.map((job) => (
          <li key={`${job.period}-${job.role}`} className={styles.row}>
            <p className={styles.period}>{job.period}</p>
            <div>
              <h3 className={styles.role}>
                {job.role}, <span>{job.place}</span>
              </h3>
              <Points items={job.points} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Skills({ t }: { t: Content }) {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <h2 id="skills-title">{t.skills.title}</h2>
      <dl className={styles.list}>
        {t.skills.groups.map((group) => (
          <div key={group.name} className={styles.row}>
            <dt>{group.name}</dt>
            <dd>{group.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Education({ t }: { t: Content }) {
  return (
    <section id="education" className={styles.section} aria-labelledby="education-title">
      <h2 id="education-title">{t.education.title}</h2>
      <dl className={styles.list}>
        {t.education.items.map((item) => (
          <div key={item.degree} className={styles.row}>
            <dt>{item.degree}</dt>
            {item.place && <dd>{item.place}</dd>}
          </div>
        ))}
        <div className={styles.row}>
          <dt>{t.education.languagesTitle}</dt>
          <dd>{t.education.languages}</dd>
        </div>
      </dl>
    </section>
  );
}
