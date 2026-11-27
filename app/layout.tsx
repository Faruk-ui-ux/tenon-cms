import type { Metadata } from "next";
import { Bitter, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bitter = Bitter({ variable: "--font-bitter", subsets: ["latin"], weight: ["400", "600", "700"] });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jb", subsets: ["latin"], weight: ["500"] });

export const metadata: Metadata = {
  title: { default: "TENON — handmade furniture", template: "%s — TENON" },
  description: "Solid oak, hand-cut joints and every dimension published before you buy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bitter.variable} ${instrument.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
