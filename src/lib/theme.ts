export type Theme = "light" | "dark";

export const themeStorageKey = "theme";

export const themeColors: Record<Theme, string> = { light: "#ffffff", dark: "#1b1b1b" };

/** Exécuté dans <head> avant l'affichage, pour éviter un flash du mauvais thème. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${themeStorageKey}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;
