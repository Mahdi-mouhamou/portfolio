"use client";

import Image, { type StaticImageData } from "next/image";
import { useState, type CSSProperties } from "react";
import { stages } from "@/content/site";
import type { Content, MapSiteId } from "@/content/types";
import styles from "./MigrationMap.module.css";

export type MapRow = {
  id: MapSiteId;
  name: string;
  domain: string;
  url: string;
  kind: string;
  note: string;
  color: string;
  start: number;
  planned: boolean;
  image: StaticImageData;
};

const last = stages.length - 1;

export function MigrationMap({ rows, labels }: { rows: MapRow[]; labels: Content["map"] }) {
  const [selected, setSelected] = useState<MapSiteId>(rows[0].id);
  const active = rows.find((row) => row.id === selected) ?? rows[0];

  return (
    <section className={styles.section} aria-labelledby="map-title">
      <div className={styles.head}>
        <h2 id="map-title">{labels.title}</h2>
        <p>{labels.hint}</p>
      </div>

      <div className={styles.layout}>
        <div>
          <div className={styles.stages} aria-hidden="true">
            {stages.map((stage) => (
              <span key={stage}>{stage}</span>
            ))}
          </div>

          <div className={styles.lines}>
            {/* Stations communes : une capsule par technologie, sur toutes les lignes qui y passent */}
            <div className={styles.capsules} aria-hidden="true">
              {stages.map((stage, index) => (
                <span
                  key={stage}
                  style={{
                    gridColumn: index + 2,
                    gridRow: `1 / span ${rows.filter((row) => row.start <= index).length}`,
                  }}
                />
              ))}
            </div>

            {rows.map((row) => (
              <button
                key={row.id}
                type="button"
                className={styles.line}
                style={{ "--line": row.color } as CSSProperties}
                aria-pressed={row.id === selected}
                onClick={() => setSelected(row.id)}
              >
                <span className={styles.name}>{row.name}</span>
                <span className="visually-hidden">
                  {`: ${stages.slice(row.start).join(", ")}${row.planned ? ` (${labels.planned})` : ""}`}
                </span>
                {stages.map((stage, index) => (
                  <span
                    key={stage}
                    aria-hidden="true"
                    className={styles.stop}
                    data-stop={index >= row.start || undefined}
                    data-track={index > row.start || undefined}
                    data-planned={(row.planned && index === last) || undefined}
                  />
                ))}
              </button>
            ))}
          </div>

          <p className={styles.legend} aria-hidden="true">
            <span /> {labels.planned}
          </p>
        </div>

        <figure className={styles.figure}>
          <div className={styles.screen}>
            {rows.map((row, index) => (
              <Image
                key={row.id}
                src={row.image}
                alt={`${labels.screenshot} ${row.domain}`}
                sizes="(max-width: 60rem) 92vw, 36rem"
                loading={index === 0 ? "eager" : "lazy"}
                data-active={row.id === selected || undefined}
              />
            ))}
          </div>
          <figcaption className={styles.caption} aria-live="polite">
            <p>
              <strong translate="no">{active.domain}</strong>, {active.kind}
            </p>
            <p>{active.note}</p>
            <a href={active.url} target="_blank" rel="noopener">
              {labels.visit}
              <span className="visually-hidden"> {active.domain}</span>
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
