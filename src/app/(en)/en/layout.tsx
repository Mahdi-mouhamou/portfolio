import type { Viewport } from "next";
import { buildMetadata } from "@/lib/metadata";
import { themeColors, themeScript } from "@/lib/theme";
import "@/app/globals.css";

export const metadata = buildMetadata("en");
export const viewport: Viewport = { themeColor: themeColors.light };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
