import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsultWidget } from "@/components/ConsultWidget";
import { site } from "@/lib/site";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "MedicInChina — Advanced Medical Care in China",
    template: "%s · MedicInChina",
  },
  description:
    "MedicInChina helps international patients arrange advanced medical care in China — CAR-T, specialist treatment and check-ups, with transparent pricing.",
  openGraph: {
    title: "MedicInChina — Advanced Medical Care in China",
    description:
      "A coordination service for international patients seeking advanced care in China: CAR-T, specialist treatment, check-ups. Transparent costs, English support, end-to-end coordination.",
    url: site.domain,
    siteName: site.name,
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.domain,
  email: site.email,
  description:
    "Coordination and concierge service for international patients seeking advanced medical care in China.",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.email,
      availableLanguage: ["English"],
    },
  ],
  areaServed: "Worldwide",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ConsultWidget />
        <script
          data-goatcounter="https://xiayu.goatcounter.com/count"
          async
          src="https://gc.zgo.at/count.js"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {site.gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${site.gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
