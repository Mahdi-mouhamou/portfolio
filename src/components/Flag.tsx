import type { Locale } from "@/content/types";

/** Drapeaux simplifiés, lisibles à 21 × 14 px. Décoratifs : le code de langue est écrit à côté. */
const flags: Record<Locale, React.ReactNode> = {
  fr: (
    <>
      <path fill="#fff" d="M0 0h60v40H0z" />
      <path fill="#1f3a8c" d="M0 0h20v40H0z" />
      <path fill="#d5283a" d="M40 0h20v40H40z" />
    </>
  ),
  en: (
    <>
      <path fill="#1f3a7c" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#d5283a" strokeWidth="3.5" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
      <path stroke="#d5283a" strokeWidth="8" d="M30 0v40M0 20h60" />
    </>
  ),
};

export function Flag({ locale }: { locale: Locale }) {
  return (
    <svg viewBox="0 0 60 40" width="21" height="14" aria-hidden="true" focusable="false">
      {flags[locale]}
    </svg>
  );
}
