import { Inter, Newsreader, JetBrains_Mono } from "next/font/google";

export const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

export const serif = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

export const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono", weight: ["400", "500"] });
