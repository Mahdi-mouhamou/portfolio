import { Alegreya_Sans } from "next/font/google";

const alegreyaSans = Alegreya_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-alegreya-sans",
  display: "swap",
});

export const fontVariables = alegreyaSans.variable;
