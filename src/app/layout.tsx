import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/standard-italic.css";
import "@fontsource-variable/fraunces";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { clinic, googleReviews, openingHours } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

const title = "Dr. Omaima Lahrach, centre dentaire et esthétique à Settat";
const description =
  "Centre dentaire et d'esthétique à Settat : soins, implants, orthodontie, blanchiment, facettes, botox, filler et skinbooster. Rendez-vous en ligne ou au 07 68 24 97 25.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Dr. Omaima Lahrach, Settat" },
  description,
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "Centre dentaire Dr. Omaima Lahrach",
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
};

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Centre dentaire Dr Omaima Lahrach",
  url: siteUrl,
  image: `${siteUrl}/images/docteure.webp`,
  logo: `${siteUrl}/icon-512.png`,
  telephone: "+212768249725",
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.address,
    addressLocality: clinic.city,
    addressCountry: "MA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.lat,
    longitude: clinic.geo.lng,
  },
  openingHoursSpecification: Object.entries(openingHours).flatMap(
    ([day, ranges]) =>
      ranges.map(([opens, closes]) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: dayNames[Number(day)],
        opens,
        closes,
      }))
  ),
  sameAs: [clinic.instagram, googleReviews.url],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c4e8c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
