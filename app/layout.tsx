import type { Metadata, Viewport } from "next";
import { Commissioner, Sansita_Swashed } from "next/font/google";
import { introScript } from "@/lib/intro";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const display = Sansita_Swashed({ subsets: ["latin", "latin-ext"], weight: ["700", "800"], variable: "--display" });
const text = Commissioner({ subsets: ["latin", "latin-ext"], variable: "--text" });

export const metadata: Metadata = {
  title: "OZİO: onlayn market",
  description: "Restoranlar və mağazalar bir yerdə. Səbətə atın, qapıda ödəyin.",
};
export const viewport: Viewport = { themeColor: "#c9004d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az" data-scroll-behavior="smooth" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `${themeScript};${introScript}` }} /></head>
      <body>{children}</body>
    </html>
  );
}
