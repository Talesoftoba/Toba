import type { Metadata, Viewport } from "next";
import { DM_Mono, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { knowsAbout, sameAs, site } from "@/lib/data";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const mono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const pageTitle = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: pageTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: `${site.name} — Portfolio`,
 keywords: [
  "Toba Ayoola",
  "Toba Ayoola software engineer",
  "Toba Ayoola full-stack developer",
  "Toba Ayoola web developer",
  "Full-Stack Software Engineer",
  "Full-Stack Web Developer",
  "Web Developer",
  "Web Developer Lagos",
  "Web Developer Nigeria",
  "software engineer Lagos",
  "Next.js developer",
  "TypeScript developer",
  "Node.js developer",
  "Nigeria",
],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: pageTitle,
    description: site.description,
    siteName: `${site.name} — Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport: Viewport = {
  themeColor: "#1b2f27",
  width: "device-width",
  initialScale: 1,
};

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

/** Structured data that tells Google who "Toba Ayoola" is and which profiles belong to him. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: site.url,
      name: `${site.name} — Portfolio`,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: pageTitle,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      alternateName: site.alternateName,
      jobTitle: site.role,
      description: site.description,
      url: site.url,
      image: `${site.url}/images/portrait.jpg`,
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "Bachelor of Science in Mass Communication",
      },
      knowsAbout,
      sameAs,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "history.scrollRestoration='manual'" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}