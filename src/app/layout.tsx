import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import BetaAnalytics from "@/components/BetaAnalytics";
import { SITE_URL } from "@/lib/beta";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(process.env.VERCEL_ENV !== "production" ? { robots: { index: false, follow: false } } : {}),
  title: "BanterBox — Two Players. Zero Chill.",
  description: "Ridiculously fun mini-games for you and your favorite person. Play three free mini-games solo or in private two-player rooms.",
  openGraph: { title: "BanterBox — Two Players. Zero Chill.", description: "Good games. Better company. Play three mini-games in our free public beta.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" data-scroll-behavior="smooth"><body className={jakarta.variable}>{children}<BetaAnalytics /></body></html>;
}
