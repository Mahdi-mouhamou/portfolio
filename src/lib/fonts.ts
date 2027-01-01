import { Overpass, Source_Sans_3 } from "next/font/google";

const display = Overpass({ subsets: ["latin"], variable: "--font-overpass", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });

export const fontVariables = `${display.variable} ${body.variable}`;
