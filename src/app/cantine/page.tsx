import type { Metadata } from "next";
import Announcement from "@/components/Announcement";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MenuWeek from "@/components/MenuWeek";
import TodayCard from "@/components/TodayCard";
import Assiette from "@/components/illustrations/Assiette";
import styles from "@/components/Cantine.module.css";
import { cantineBoard, cantineHero, commitments, menuSection, prices, twoAssociations } from "@/content/cantine";
import { fr } from "@/lib/format";

export const metadata: Metadata = {
  title: "La cantine des Adrets — menus, tarifs et bénévoles",
  description:
    "Le menu de la semaine de la cantine de l'école des Adrets, les tarifs 2026-2027 et comment rejoindre l'association cantine, gérée par des parents.",
  alternates: { canonical: "/cantine/" },
  openGraph: {
    title: "La cantine de l'école des Adrets",
    description: "Des repas faits maison, gérés par des parents : le menu de la semaine, les tarifs et le conseil d'administration.",
    url: "/cantine/",
    locale: "fr_FR",
    type: "website",
  },
};

/** Icônes des engagements, dans l'univers de la cuisine. */
const icons: Record<string, React.ReactNode> = {
  /* marmite */
  maison: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z" />
      <path d="M2 10h20" />
      <path d="M9 7c0-1 1-1 1-2M14 7c0-1 1-1 1-2" />
    </svg>
  ),
  /* carotte */
  local: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15 9 4 20c-.5.5 0 1 .5.5L20 9c1-2-3-6-5-5Z" />
      <path d="M15 5c0-2 1-3 2-3M19 9c2 0 3-1 3-2M17 7l3-3" />
      <path d="M9 14l1.5 1.5M12 11l1.5 1.5" />
    </svg>
  ),
  /* cosse de petits pois */
  vege: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 17C7 9 13 5 21 4c-1 8-5 14-13 17-3 1-6-1-5-4Z" />
      <circle cx="9" cy="15" r="1.6" />
      <circle cx="12.5" cy="11.5" r="1.6" />
      <circle cx="16" cy="8" r="1.6" />
    </svg>
  ),
  /* pomme */
  saison: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 7c-2-1.5-7-1.5-8 3s2 11 5 11c1.5 0 2-.7 3-.7s1.5.7 3 .7c3 0 6-6.5 5-11s-6-4.5-8-3Z" />
      <path d="M12 7c0-2 1-4 3-5" />
      <path d="M12 6c-1.5-2-3.5-2-4.5-1.5" />
    </svg>
  ),
};

export default function CantinePage() {
  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Announcement />
      <Header current="cantine" />
      <main id="contenu">
        {/* Hero */}
        <section className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <span className={`kicker ${styles.kicker}`}>{fr(cantineHero.kicker)}</span>
              <h1 className={styles.title}>
                {cantineHero.title.includes(cantineHero.highlight) ? (
                  <>
                    {fr(cantineHero.title.split(cantineHero.highlight)[0])}
                    <mark className={styles.mark}>{cantineHero.highlight}</mark>
                    {fr(cantineHero.title.split(cantineHero.highlight)[1])}
                  </>
                ) : (
                  fr(cantineHero.title)
                )}
              </h1>
              <p className={styles.heroText}>{fr(cantineHero.text)}</p>
              <div className={styles.ctas}>
                <a className={`btn ${styles.btnCoral}`} href="#menu">
                  {cantineHero.primaryCta}
                </a>
                <a className={`btn ${styles.btnGhostCoral}`} href="#tarifs">
                  {cantineHero.secondaryCta}
                </a>
              </div>
            </div>
            <div className={styles.heroSide}>
              <Assiette className={styles.assiette} />
              <TodayCard />
            </div>
          </div>

          <div className={`container ${styles.assocs}`}>
            {twoAssociations.map((a) => (
              <article key={a.org} className={`${styles.assoc} ${a.org === "cantine" ? styles.assocCantine : ""}`}>
                <span className={`${styles.assocTag} ${a.org === "cantine" ? styles.assocTagCantine : ""}`}>
                  {a.org === "cantine" ? "Cantine" : "École en Fête"}
                </span>
                <h2 className={styles.assocTitle}>{a.title}</h2>
                <p>{fr(a.text)}</p>
              </article>
            ))}
          </div>
        </section>
        <div className={styles.vichy} aria-hidden="true" />

        {/* Menu de la semaine */}
        <section id="menu" className="section">
          <div className="container">
            <span className="kicker">{menuSection.kicker}</span>
            <MenuWeek />
          </div>
        </section>

        {/* Engagements */}
        <section className={`section ${styles.soft}`}>
          <div className="container">
            <div className="section-head">
              <span className="kicker">{commitments.kicker}</span>
              <h2>{fr(commitments.title)}</h2>
            </div>
            <div className={styles.commitGrid}>
              {commitments.items.map((c) => (
                <article key={c.title} className={`card ${styles.commit}`}>
                  <div className={styles.icon}>{icons[c.icon]}</div>
                  <h3>{fr(c.title)}</h3>
                  <p>{fr(c.text)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Tarifs */}
        <div className={styles.vichy} aria-hidden="true" />
        <section id="tarifs" className={styles.prices}>
          <div className={`container ${styles.pricesGrid}`}>
            <div>
              <span className={`kicker ${styles.kicker}`}>{prices.kicker}</span>
              <h2>{fr(prices.title)}</h2>
              <p className={styles.pricesText}>{fr(prices.text)}</p>
              {prices.helloAssoUrl ? (
                <a className={`btn ${styles.btnCoral}`} href={prices.helloAssoUrl} target="_blank" rel="noopener noreferrer">
                  Inscrire mon enfant sur HelloAsso
                </a>
              ) : null}
            </div>
            <ul className={styles.priceList}>
              {prices.items.map((p) => (
                <li key={p.label} className={styles.price}>
                  <span className={styles.priceValue}>{p.value}</span>
                  <span className={styles.priceLabel}>{p.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Conseil d'administration et bureau */}
        <section className={styles.board}>
          <div className="container">
            <div className={styles.boardHead}>
              <div>
                <span className={`kicker ${styles.kickerSun}`}>{cantineBoard.kicker}</span>
                <h2>{fr(cantineBoard.title)}</h2>
                <p className={styles.boardText}>{fr(cantineBoard.text)}</p>
              </div>
              <a className={`btn ${styles.btnCoral}`} href="#contact" data-event={cantineBoard.contactEvent}>
                {cantineBoard.cta}
              </a>
            </div>
            <h3 className={styles.bureauTitle}>{cantineBoard.bureauTitle}</h3>
            <ul className={styles.bureau}>
              {cantineBoard.bureau.map((m) => (
                <li key={m.name}>
                  <span className={styles.bureauName}>{m.name}</span>
                  <span className={styles.bureauRole}>{m.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
