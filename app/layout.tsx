import type { Metadata, Viewport } from "next";
import { Commissioner, Sansita_Swashed } from "next/font/google";
import "./globals.css";

const display = Sansita_Swashed({ subsets: ["latin", "latin-ext"], weight: ["700", "800"], variable: "--display" });
const text = Commissioner({ subsets: ["latin", "latin-ext"], variable: "--text" });

export const metadata: Metadata = {
  title: "Dadistan: pizza, burger, naggets",
  description: "Pizza, burger, naggets, kartof fri və şokoladlı kokteyl. Seçin, süfrəyə gəlsin.",
};
export const viewport: Viewport = { themeColor: "#b9151b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
