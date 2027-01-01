import type { Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { buildMetadata } from "@/lib/metadata";
import "@/app/globals.css";

export const metadata = buildMetadata("fr");
export const viewport: Viewport = { themeColor: "#edf2f5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
