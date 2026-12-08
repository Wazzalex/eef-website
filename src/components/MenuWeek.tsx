"use client";

import { useEffect, useState } from "react";
import { menuSection } from "@/content/cantine";
import { fr } from "@/lib/format";
import { formatDay, formatShortDay, formatWeekRange, holidayOn, menuWeeks, readToday, toIso, weekIndexFor } from "@/lib/menus";
import styles from "./MenuWeek.module.css";

/**
 * Le menu de la semaine en cours, calculé dans le navigateur avec la date du jour :
 * le week-end, la semaine suivante ; pendant les vacances, la semaine de la reprise.
 * Les flèches permettent de voir les autres semaines publiées.
 */
export default function MenuWeek() {
  const [today, setToday] = useState<Date | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const t = readToday();
    setToday(t);
    setIndex(weekIndexFor(t).index);
  }, []);

  if (!today || index === null) {
    return <div className={styles.placeholder} aria-hidden="true" />;
  }

  const auto = weekIndexFor(today);
  const holiday = holidayOn(today);
  const todayIso = toIso(today);

  if (index < 0) {
    return (
      <div className={styles.wrap}>
        <h2 className={styles.title}>{fr(menuSection.title)}</h2>
        <p className={styles.notice}>
          {holiday ? `${holiday.name} : la cantine reprend le ${formatDay(holiday.until)}. ` : ""}
          {fr(menuSection.empty)}
        </p>
      </div>
    );
  }

  const week = menuWeeks[index];
  const isAuto = index === auto.index;
  const title = isAuto && !auto.nextWeek ? menuSection.title : isAuto ? menuSection.nextWeekTitle : "Au menu";

  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <div>
          <h2 className={styles.title}>{fr(title)}</h2>
          <p className={styles.range}>
            {formatWeekRange(week)}.
            {holiday && isAuto ? ` ${holiday.name} : reprise le ${formatDay(holiday.until)}.` : ""}
          </p>
          <p className={styles.intro}>{fr(menuSection.intro)}</p>
        </div>
        <div className={styles.nav}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => setIndex(index - 1)}
            disabled={index === 0}
            aria-label="Semaine précédente"
          >
            ‹
          </button>
          {!isAuto ? (
            <button type="button" className={styles.back} onClick={() => setIndex(auto.index)}>
              Cette semaine
            </button>
          ) : null}
          <button
            type="button"
            className={styles.arrow}
            onClick={() => setIndex(index + 1)}
            disabled={index === menuWeeks.length - 1}
            aria-label="Semaine suivante"
          >
            ›
          </button>
        </div>
      </div>

      <ol className={styles.days} aria-live="polite">
        {week.days.map((d) => {
          const isToday = d.date === todayIso;
          return (
            <li key={d.date} className={`${styles.day} ${isToday ? styles.today : ""}`}>
              <div className={styles.dayHead}>
                <span className={styles.dayName}>{formatShortDay(d.date)}</span>
                {isToday ? <span className={styles.todayBadge}>{fr(menuSection.todayBadge)}</span> : null}
                {d.veggie ? <span className={styles.veggie}>{menuSection.veggieBadge}</span> : null}
              </div>
              <dl className={styles.courses}>
                {d.starter ? (
                  <div>
                    <dt className={styles.starter}>Entrée</dt>
                    <dd>{fr(d.starter)}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className={styles.mainCourse}>Plat</dt>
                  <dd className={styles.main}>{fr(d.main)}</dd>
                </div>
                {d.dessert ? (
                  <div>
                    <dt className={styles.dessert}>Dessert</dt>
                    <dd>
                      {fr(d.dessert)}
                      {d.local ? <span className={styles.star} aria-hidden="true"> *</span> : null}
                    </dd>
                  </div>
                ) : null}
              </dl>
              {d.note ? <p className={styles.note}>{fr(d.note)}</p> : null}
            </li>
          );
        })}
      </ol>
      {week.days.some((d) => d.local) ? <p className={styles.footnote}>* {fr(menuSection.localNote)}</p> : null}
    </div>
  );
}
