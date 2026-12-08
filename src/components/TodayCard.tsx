"use client";

import { useEffect, useState } from "react";
import type { MenuDay } from "@/content/cantine";
import { fr } from "@/lib/format";
import { formatDay, holidayOn, nextMeal, readToday } from "@/lib/menus";
import styles from "./Cantine.module.css";

/** Carte du hero de la page cantine : le menu du jour (ou du prochain jour de cantine). */
export default function TodayCard() {
  const [meal, setMeal] = useState<{ day: MenuDay; isToday: boolean } | null | undefined>(undefined);
  const [holidayText, setHolidayText] = useState<string | null>(null);

  useEffect(() => {
    const today = readToday();
    const holiday = holidayOn(today);
    const next = nextMeal(today);
    if (holiday && (!next || next.day.date >= holiday.until)) {
      setHolidayText(`${holiday.name} : la cantine reprend le ${formatDay(holiday.until)}.`);
      setMeal(null);
    } else {
      setMeal(next);
    }
  }, []);

  if (meal === undefined) return <div className={`${styles.todayCard} ${styles.todayEmpty}`} aria-hidden="true" />;

  return (
    <aside className={styles.todayCard} aria-label="Menu du jour">
      <p className={styles.todayKicker}>{meal?.isToday ? "Aujourd'hui à la cantine" : "Prochain repas"}</p>
      {meal ? (
        <>
          <p className={styles.todayDate}>{capitalize(formatDay(meal.day.date))}</p>
          <dl className={styles.todayCourses}>
            {meal.day.starter ? (
              <div>
                <dt>Entrée</dt>
                <dd>{fr(meal.day.starter)}</dd>
              </div>
            ) : null}
            <div>
              <dt>Plat</dt>
              <dd>
                <strong>{fr(meal.day.main)}</strong>
              </dd>
            </div>
            {meal.day.dessert ? (
              <div>
                <dt>Dessert</dt>
                <dd>{fr(meal.day.dessert)}</dd>
              </div>
            ) : null}
          </dl>
        </>
      ) : (
        <p className={styles.todayDate}>{holidayText ?? "Le prochain menu arrive bientôt."}</p>
      )}
    </aside>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
