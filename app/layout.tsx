import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { AppProviders } from "@/components/app-providers";
import { CookieBanner } from "@/components/cookie-banner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lumina Estates",
  description: "Premium real estate advisory portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable} h-full`}>
      <body className="min-h-full bg-[#F8F8F9] text-[#111111] antialiased">
        <AppProviders>
          <div className="relative min-h-screen overflow-hidden">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_12%,rgba(31,58,95,0.08),transparent_42%),radial-gradient(circle_at_90%_6%,rgba(201,184,166,0.12),transparent_34%),linear-gradient(180deg,#FCFCFD_0%,#F8F8F9_45%,#F4F5F7_100%)]" />
            <SiteHeader />
            <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
              {children}
            </main>
            <SiteFooter />
          </div>
          <CookieBanner />
        </AppProviders>
      </body>
    </html>
  );
}
