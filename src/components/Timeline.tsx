"use client";

import { useState } from "react";
import { seasons, timelineSection, type EventOrg } from "@/content/site";
import { formatEuro, fr, joinNames } from "@/lib/format";
import styles from "./Timeline.module.css";

/** Petite flèche « lien externe » affichée dans le bouton d'inscription. */
function ExternalIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ marginLeft: 8 }}
    >
      <path d="M14 4h6v6" />
      <path d="M20 4 10 14" />
      <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
    </svg>
  );
}

const kindLabel = {
  event: "Événement",
  meeting: "Réunion",
  gift: "Offert aux enfants",
} as const;

/** "Toute l'année" → "toute-l-annee" (identifiant HTML). */
function slug(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

type Filter = "all" | "eef" | "cantine";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: timelineSection.filterAll },
  { id: "eef", label: timelineSection.orgLabels.eef },
  { id: "cantine", label: timelineSection.orgLabels.cantine },
];

function matches(org: EventOrg | undefined, filter: Filter) {
  const o = org ?? "eef";
  return filter === "all" || o === "both" || o === filter;
}

/** Étiquette(s) « qui organise » : École en Fête, Cantine, ou les deux. */
function OrgTags({ org }: { org?: EventOrg }) {
  const o = org ?? "eef";
  return (
    <>
      {o !== "cantine" ? <span className={`${styles.org} ${styles.orgEef}`}>{timelineSection.orgLabels.eef}</span> : null}
      {o !== "eef" ? <span className={`${styles.org} ${styles.orgCantine}`}>{timelineSection.orgLabels.cantine}</span> : null}
    </>
  );
}

export default function Timeline() {
  const [filter, setFilter] = useState<Filter>("all");
  const visibleSeasons = seasons
    .map((s) => ({ ...s, events: s.events.filter((e) => matches(e.org, filter)) }))
    .filter((s) => s.events.length > 0);

  return (
    <section id="agenda" className="section">
      <div className="container">
        <div className="section-head">
          <span className="kicker">{timelineSection.kicker}</span>
          <h2>{fr(timelineSection.title)}</h2>
          <p className="lead">{fr(timelineSection.intro)}</p>
        </div>

        <div className={styles.filters} role="group" aria-label={timelineSection.filterLabel}>
          <span className={styles.filtersLabel}>{timelineSection.filterLabel}</span>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`${styles.filter} ${filter === f.id ? styles.filterOn : ""} ${f.id === "cantine" ? styles.filterCantine : ""}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className={styles.timeline}>
          {visibleSeasons.map((season) => (
            <section key={season.name} className={styles.season} aria-labelledby={`saison-${slug(season.name)}`}>
              <h3 id={`saison-${slug(season.name)}`} className={styles.seasonTitle}>
                {season.name}
              </h3>
              <ol className={styles.list}>
                {season.events.map((ev) => {
                  const showDate = ev.date ?? ev.month;
                  const toConfirm = ev.kind !== "gift" && ev.dateConfirmed === false;
                  return (
                    <li
                      key={ev.id}
                      className={`${styles.item} ${styles[ev.kind]} ${ev.org === "cantine" ? styles.cantine : ""} ${ev.featured ? styles.featured : ""} ${ev.done ? styles.done : ""}`}
                    >
                      <span className={styles.dot} aria-hidden="true" />
                      <article className={styles.card}>
                        <div className={styles.meta}>
                          <span className={styles.month}>{showDate}</span>
                          <OrgTags org={ev.org} />
                          {toConfirm ? <span className={styles.toConfirm}>{timelineSection.toConfirm}</span> : null}
                          {ev.done ? (
                            <span className={styles.doneBadge}>{fr(timelineSection.doneBadge)}</span>
                          ) : ev.featured ? (
                            <span className={styles.featuredBadge}>{timelineSection.featuredBadge}</span>
                          ) : (
                            <span className={styles.badge}>{kindLabel[ev.kind]}</span>
                          )}
                          {ev.signupUrl ? <span className={styles.openBadge}>{timelineSection.signupOpen}</span> : null}
                        </div>
                        <h4 className={styles.title}>{fr(ev.title)}</h4>
                        <p className={styles.text}>{fr(ev.description)}</p>

                        {ev.help ? (
                          <p className={styles.help}>
                            <strong>{timelineSection.helpLabel}</strong> {fr(ev.help)}
                          </p>
                        ) : null}

                        {ev.leads && ev.leads.length > 0 ? (
                          <p className={styles.leads}>
                            <strong>{timelineSection.leadsLabel}</strong> {joinNames(ev.leads)}
                          </p>
                        ) : null}
                        {ev.leadWanted ? <p className={styles.leadWanted}>{fr(timelineSection.leadWanted)}</p> : null}

                        {ev.done && ev.resultNote ? <p className={styles.resultNote}>{fr(ev.resultNote)}</p> : null}

                        <div className={styles.foot}>
                          {ev.result ? (
                            <p className={`${styles.raised} ${styles.result}`}>
                              <span className={styles.raisedLabel}>{timelineSection.resultLabel}</span>
                              <span className={styles.raisedValue}>
                                {ev.result.approx ? "près de " : ""}
                                {formatEuro(ev.result.amount)} pour les enfants
                              </span>
                            </p>
                          ) : ev.raised ? (
                            <p className={styles.raised}>
                              <span className={styles.raisedLabel}>{timelineSection.raisedLabel}</span>
                              <span className={styles.raisedValue}>{formatEuro(ev.raised)} pour les enfants</span>
                            </p>
                          ) : (
                            <span />
                          )}
                          {ev.signupUrl ? (
                            <a
                              className="btn btn--sun"
                              href={ev.signupUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${timelineSection.signupCta} — ${ev.title} (nouvel onglet)`}
                            >
                              {timelineSection.signupCta}
                              <ExternalIcon />
                            </a>
                          ) : ev.kind !== "gift" && !ev.done ? (
                            <a
                              className="btn btn--primary btn--small"
                              href="#contact"
                              data-event={ev.title}
                              aria-label={`${timelineSection.cta} — ${ev.title}`}
                            >
                              {timelineSection.cta}
                            </a>
                          ) : null}
                        </div>
                        {ev.signupUrl && ev.signupNote ? <p className={styles.signupNote}>{fr(ev.signupNote)}</p> : null}
                      </article>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
