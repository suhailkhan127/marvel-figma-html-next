import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Header from "@/components/Header";
import MapAndFooter from "@/components/MapAndFooter";
import HeaderScrollReset from "@/components/HeaderScrollReset";

export const metadata: Metadata = {
  title: "Marvel Orthodontics | Orthodontist in Gordon & Hurstville, Sydney",
  description:
    "Marvel Orthodontics — Invisalign®, braces, Spark Aligners and child orthodontics in Gordon and Hurstville, Sydney. Book a consultation.",
  metadataBase: new URL("https://www.marvelorthodontics.com.au"),
  alternates: { canonical: "/" },
  icons: {
    icon: "/images/logo.svg",
    apple: "/images/logo.svg",
  },
  openGraph: {
    title: "Marvel Orthodontics | Creating Marvellous Smiles",
    description:
      "Invisalign®, braces, Spark Aligners and child orthodontics in Gordon and Hurstville, Sydney.",
    url: "https://www.marvelorthodontics.com.au/",
    siteName: "Marvel Orthodontics",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marvel Orthodontics | Creating Marvellous Smiles",
    description:
      "Invisalign®, braces, Spark Aligners and child orthodontics in Gordon and Hurstville, Sydney.",
  },
};

export const viewport: Viewport = {
  themeColor: "#C2866D",
};

// Practice JSON-LD (two Sydney locations).
const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Marvel Orthodontics",
  description:
    "Specialist orthodontic practice offering Invisalign®, braces, Spark Aligners and child orthodontics in Gordon and Hurstville, Sydney.",
  url: "https://www.marvelorthodontics.com.au/",
  email: "reception@marvelorthodontics.com.au",
  priceRange: "$$",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Ground Floor, 774 Pacific Hwy",
      addressLocality: "Gordon",
      addressRegion: "NSW",
      postalCode: "2072",
      addressCountry: "AU",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "45 Dora St",
      addressLocality: "Hurstville",
      addressRegion: "NSW",
      postalCode: "2220",
      addressCountry: "AU",
    },
  ],
  telephone: ["+61291221900", "+61295708804"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Slick carousel CSS, then the design stylesheet (served untouched from /public) */}
        <link rel="stylesheet" href="/css/vendor/slick.css" />
        <link rel="stylesheet" href="/styles.css?v=1" />
        {/* Nav tweaks, then design-conformance fixes — layered after styles.css */}
        <link rel="stylesheet" href="/nav.css?v=1" />
        <link rel="stylesheet" href="/design-fixes.css?v=1" />

        {/* jQuery + slick must exist before main.js runs — load them beforeInteractive, in order. */}
        <Script src="/js/vendor/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/js/vendor/slick.min.js" strategy="beforeInteractive" />
        {/*
          main.js drives mobile nav, dropdowns, FAQ accordion, before/after
          compare, budget calculator and slick carousels via class hooks.
          Loaded afterInteractive so it runs after hydration.
        */}
        <Script src="/main.js?v=1" strategy="afterInteractive" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>

        <HeaderScrollReset />
        <Header />

        <main id="main-content">{children}</main>

        <MapAndFooter />
      </body>
    </html>
  );
}
