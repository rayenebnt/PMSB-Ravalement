"use client";

import { useEffect, useState } from "react";
import { DARK_ATTR, THEME_KEY, type Theme } from "./theme";
import s from "./ThemeToggle.module.css";

/**
 * Bascule du thème.
 *
 * L'icône n'est pas pilotée par l'état React mais par l'attribut déjà
 * posé sur `<html>` : elle est donc juste dès la première peinture,
 * avant même l'hydratation. L'état ne sert qu'à `aria-pressed`, que le
 * rendu serveur ne peut pas connaître.
 */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === DARK_ATTR);
  }, []);

  const toggle = () => {
    const next: Theme = dark ? "light" : "dark";
    setDark(!dark);

    const root = document.documentElement;
    if (next === "dark") root.dataset.theme = DARK_ATTR;
    else delete root.dataset.theme;

    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* Stockage refusé : le choix vaut pour la durée de la visite. */
    }
  };

  return (
    <button
      type="button"
      className={s.toggle}
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Mode sombre"
    >
      {/* L'icône annonce la destination, pas l'état courant. */}
      <svg className={s.moon} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.7 14.6A8.6 8.6 0 0 1 9.4 3.3a1 1 0 0 0-1.3-1.2 10.6 10.6 0 1 0 13.8 13.8 1 1 0 0 0-1.2-1.3Z"
        />
      </svg>
      <svg className={s.sun} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.4" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <path d="M12 2.4v2.3M12 19.3v2.3M2.4 12h2.3M19.3 12h2.3M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" />
        </g>
      </svg>
    </button>
  );
}
