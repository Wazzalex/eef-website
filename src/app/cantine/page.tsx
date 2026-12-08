import type { Metadata } from "next";
import Announcement from "@/components/Announcement";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MenuWeek from "@/components/MenuWeek";
import TodayCard from "@/components/TodayCard";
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

const icons: Record<string, React.ReactNode> = {
  maison: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  ),
  local: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 21c0-8 5-14 14-16-1 9-6 14-14 16Z" />
      <path d="M5 21 13 13" />
    </svg>
  ),
  vege: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21c-4-2-7-6-7-10a7 7 0 0 1 14 0c0 4-3 8-7 10Z" />
      <path d="M12 21V9" />
      <path d="M12 13l-3-2M12 11l3-2" />
    </svg>
  ),
  saison: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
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
              <h1 className={styles.title}>{fr(cantineHero.title)}</h1>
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
            <TodayCard />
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
