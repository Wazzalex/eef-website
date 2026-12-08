"use client";

import { useState } from "react";
import { hero } from "@/content/site";
import { asset } from "@/lib/assets";
import styles from "./Header.module.css";

/** Liens absolus (« /#agenda ») : ils fonctionnent aussi depuis la page de la cantine. */
const links = [
  { href: asset("/#association"), label: "L'association" },
  { href: asset("/#projets"), label: "Les projets" },
  { href: asset("/#agenda"), label: "L'année" },
  { href: asset("/cantine/"), label: "La cantine", cantine: true },
  { href: asset("/#bureau"), label: "Le bureau" },
  { href: "#contact", label: "Contact" },
];

export default function Header({ current }: { current?: "cantine" }) {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href={asset("/")} className={styles.brand} aria-label="École en Fête — retour en haut de page">
          <img src={asset("/logo.svg")} alt="" width={120} height={91} fetchPriority="high" />
        </a>

        <nav id="menu-mobile" className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Navigation principale">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={l.cantine ? styles.cantineLink : undefined}
                  aria-current={l.cantine && current === "cantine" ? "page" : undefined}
                >
                  {l.cantine ? <span className={styles.cantineDot} aria-hidden="true" /> : null}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a className="btn btn--sun btn--small" href={asset("/#agenda")}>
            {hero.primaryCta}
          </a>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
