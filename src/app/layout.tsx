import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactBar } from "@/components/layout/ContactBar";
import { services } from "@/data/services";
import { site } from "@/data/site";

const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-display",
});

const sans = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const title = "Kydevo — Product engineering for founders";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s · Kydevo" },
  description: site.description,
  authors: [{ name: site.fullName, url: site.links.linkedin }],
  creator: site.fullName,
  openGraph: {
    title,
    description: site.description,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e8",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  image: `${site.url}/opengraph-image`,
  areaServed: "Worldwide",
  founder: {
    "@type": "Person",
    name: site.fullName,
    alternateName: site.person,
    jobTitle: site.role,
    url: site.url,
    email: site.email,
    sameAs: [site.links.linkedin, site.links.github],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Alicante",
      addressCountry: "ES",
    },
  },
  contactPoint: site.phones.map((phone) => ({
    "@type": "ContactPoint",
    telephone: `+${phone.number}`,
    contactType: "sales",
    availableLanguage: ["English", "Filipino"],
  })),
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.title,
      description: service.summary,
    },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <ContactBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
