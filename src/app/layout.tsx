import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/standard-italic.css";
import "@fontsource-variable/fraunces";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export const metadata: Metadata = {
  title: "Centre Dentaire & d'esthétique — Dr. Omaima Lahrach | Casablanca",
  description:
    "Centre dentaire du Dr. Omaima Lahrach à Casablanca : prévention, soins, implants, orthodontie et esthétique du sourire. Appelez le 07 68 24 97 25.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C81E4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
