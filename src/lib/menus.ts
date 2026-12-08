import { holidays, menus, type Holiday, type MenuDay } from "@/content/cantine";

/**
 * Outils de date pour les menus de la cantine.
 * Le site est statique : le choix de la semaine se fait dans le navigateur,
 * avec la date du jour du visiteur (et non celle de la mise en ligne).
 */

/** "2026-12-07" → date locale à minuit. */
export function parseDay(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** Date → "2026-12-07". */
export function toIso(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

/** Lundi de la semaine d'une date. */
export function mondayOf(d: Date): Date {
  const day = d.getDay(); // 0 = dimanche
  return addDays(new Date(d.getFullYear(), d.getMonth(), d.getDate()), day === 0 ? -6 : 1 - day);
}

export interface MenuWeek {
  /** Lundi de la semaine, "AAAA-MM-JJ". */
  monday: string;
  days: MenuDay[];
}

/** Les menus regroupés par semaine, dans l'ordre. */
export const menuWeeks: MenuWeek[] = (() => {
  const map = new Map<string, MenuDay[]>();
  for (const day of [...menus].sort((a, b) => a.date.localeCompare(b.date))) {
    const key = toIso(mondayOf(parseDay(day.date)));
    map.set(key, [...(map.get(key) ?? []), day]);
  }
  return [...map.entries()].map(([monday, days]) => ({ monday, days }));
})();

/** Les vacances en cours à cette date (le jour de reprise exclu). */
export function holidayOn(d: Date): Holiday | undefined {
  const iso = toIso(d);
  return holidays.find((h) => iso >= h.from && iso < h.until);
}

/**
 * La semaine à montrer : la semaine en cours (ou la suivante le week-end),
 * sinon la prochaine semaine qui a un menu (après des vacances par exemple).
 * Renvoie l'index dans `menuWeeks` (-1 s'il n'y a aucun menu à venir).
 */
export function weekIndexFor(today: Date): { index: number; nextWeek: boolean } {
  const weekend = today.getDay() === 6 || today.getDay() === 0;
  const target = toIso(weekend ? addDays(mondayOf(today), 7) : mondayOf(today));
  const exact = menuWeeks.findIndex((w) => w.monday === target);
  if (exact >= 0) return { index: exact, nextWeek: weekend };
  const later = menuWeeks.findIndex((w) => w.monday > target);
  return { index: later, nextWeek: later >= 0 };
}

/** Le menu du jour, ou du prochain jour de cantine (au plus tard dans 7 jours). */
export function nextMeal(today: Date): { day: MenuDay; isToday: boolean } | null {
  const iso = toIso(today);
  const limit = toIso(addDays(today, 7));
  const day = menus.find((m) => m.date >= iso && m.date <= limit);
  if (!day) return null;
  return { day, isToday: day.date === iso };
}

const dayFormat = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });
const shortFormat = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric" });

/** "lundi 7 décembre" */
export function formatDay(iso: string): string {
  return dayFormat.format(parseDay(iso));
}

/** "Lundi 7" */
export function formatShortDay(iso: string): string {
  const s = shortFormat.format(parseDay(iso));
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** "Du lundi 7 au vendredi 11 décembre" */
export function formatWeekRange(week: MenuWeek): string {
  const first = parseDay(week.days[0].date);
  const last = parseDay(week.days[week.days.length - 1].date);
  const sameMonth = first.getMonth() === last.getMonth();
  const from = sameMonth ? shortFormat.format(first) : dayFormat.format(first);
  return `Du ${from} au ${dayFormat.format(last)}`;
}

/**
 * Date du jour du visiteur. Pour tester une autre date sur la préprod :
 * ajouter ?date=2026-12-14 à l'adresse de la page.
 */
export function readToday(): Date {
  const param = new URLSearchParams(window.location.search).get("date");
  if (param && /^\d{4}-\d{2}-\d{2}$/.test(param)) return parseDay(param);
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}
