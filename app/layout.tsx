import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { MobileCtaBar } from "@/components/landing/MobileCtaBar";
import { SiteMotion } from "@/components/site/SiteMotion";
import { plans } from "@/components/landing/offer";
import { company } from "@/lib/company";
import { offerCopy } from "@/lib/content/offer";
import { motionBootScript } from "@/lib/motion";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = { metadataBase: SITE_URL };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.brand,
  legalName: company.legalName,
  vatID: `${company.address.country}${company.vatNumber}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    postalCode: company.address.postalCode,
    addressLocality: company.address.city,
    addressCountry: company.address.country,
  },
  email: company.supportEmail,
  url: SITE_URL.href,
  logo: new URL("/logo.svg", SITE_URL).href,
};

const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: company.brand,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: "it-IT",
  offers: plans.map(({ name, price }) => ({
    "@type": "Offer", name, price, priceCurrency: "EUR", description: offerCopy.schemaDescription,
  })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: lo script di avvio delle animazioni aggiunge un attributo a <html> prima di React.
    <html lang="it" className={`${dmSans.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>
        {[organization, software].map((schema) => (
          <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        ))}
        <Header />
        {children}
        <Footer />
        <MobileCtaBar />
        <SiteMotion />
        <Analytics />
      </body>
    </html>
  );
}
