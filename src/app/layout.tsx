import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteJsonLd } from "@/components/seo/SiteJsonLd";
import { site } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

const brand = site.profile.name ?? "Profile";

export const metadata: Metadata = {
  title: {
    default: brand,
    template: `%s · ${brand}`,
  },
  description: site.profile.promise,
  applicationName: brand,
  robots: { index: true, follow: true },
  openGraph: {
    title: brand,
    siteName: brand,
    description: site.profile.promise,
    type: "website",
    locale: "en",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      id="top"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteJsonLd />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader brand={brand} />
        {children}
        <SiteFooter brand={brand} />
      </body>
    </html>
  );
}
