/**
 * Thème clair / sombre.
 *
 * Le thème clair est le défaut, y compris lorsque le système du visiteur
 * est réglé en sombre : seul un choix explicite bascule la page. C'est
 * pourquoi `prefers-color-scheme` n'est consulté nulle part.
 *
 * Le choix tient dans `localStorage` et doit être réappliqué avant la
 * première peinture : rendu côté serveur, le document part toujours en
 * clair, et sans ce script un visiteur en mode sombre verrait la page
 * clignoter en clair à chaque chargement.
 */

export type Theme = "light" | "dark";

export const THEME_KEY = "pmsb-theme";

export const DARK_ATTR = "dark";

/**
 * Posé en tête de document, donc écrit à la main et sans dépendance :
 * il s'exécute avant que React n'existe. Le `try` couvre la navigation
 * privée et les navigateurs où le stockage est refusé — dans ce cas le
 * thème clair s'applique, ce qui est précisément le défaut voulu.
 */
export const themeScript = `(function(){try{if(localStorage.getItem(${JSON.stringify(
  THEME_KEY
)})===${JSON.stringify(
  DARK_ATTR
)}){document.documentElement.dataset.theme=${JSON.stringify(
  DARK_ATTR
)}}}catch(e){}})();`;
