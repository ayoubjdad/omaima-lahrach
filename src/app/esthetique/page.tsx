import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Esthétique du visage",
  description:
    "Botox, filler et skinbooster à Settat. Première consultation esthétique gratuite de 15 minutes en ligne.",
};

export default function EsthetiquePage() {
  return <CategoryPage category="esthetique" />;
}
