"use client";

import { useEffect, useState } from "react";
import { lunchStrip } from "@/content/cantine";
import { asset } from "@/lib/assets";
import { fr } from "@/lib/format";
import { formatDay, holidayOn, nextMeal, readToday } from "@/lib/menus";
import styles from "./LunchStrip.module.css";

type State =
  | { kind: "meal"; label: string; text: string }
  | { kind: "holiday"; text: string }
  | { kind: "none" };

/**
 * Bandeau de l'accueil : le menu du jour (ou du prochain jour de cantine),
 * calculé dans le navigateur. Invite à la page de la cantine.
 */
export default function LunchStrip() {
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    const today = readToday();
    const holiday = holidayOn(today);
    const meal = nextMeal(today);
    if (holiday && (!meal || meal.day.date >= holiday.until)) {
      setState({ kind: "holiday", text: `${holiday.name} : la cantine reprend le ${formatDay(holiday.until)}.` });
    } else if (meal) {
      const { day, isToday } = meal;
      const label = isToday ? lunchStrip.label : `${capitalize(formatDay(day.date).split(" ")[0])} ${lunchStrip.labelOther}`;
      const text = [day.starter, day.main, day.dessert].filter(Boolean).join(" · ");
      setState({ kind: "meal", label, text });
    } else {
      setState({ kind: "none" });
    }
  }, []);

  if (state?.kind === "none") return null;

  return (
    <aside className={styles.strip} aria-label="La cantine">
      <div className={`container ${styles.inner}`}>
        {state === null ? (
          <p className={styles.text}>&nbsp;</p>
        ) : state.kind === "meal" ? (
          <p className={styles.text}>
            <span className={styles.label}>{state.label}</span>
            <span>{fr(state.text)}</span>
          </p>
        ) : (
          <p className={styles.text}>
            <span className={styles.label}>{lunchStrip.label.replace("Ce midi", "La cantine")}</span>
            <span>{fr(state.text)}</span>
          </p>
        )}
        <a className={styles.link} href={asset("/cantine/#menu")}>
          {lunchStrip.cta} <span aria-hidden="true">→</span>
        </a>
      </div>
    </aside>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
