import type { Viewport } from "next";
import { buildMetadata } from "@/lib/metadata";
import "@/app/globals.css";

export const metadata = buildMetadata("en");
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
