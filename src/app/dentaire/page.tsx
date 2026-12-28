import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Soins dentaires",
  description:
    "Caries, détartrage, couronnes, implants, orthodontie et soins des enfants : les actes dentaires expliqués, avec prise de rendez-vous en ligne.",
};

export default function DentairePage() {
  return <CategoryPage category="dentaire" />;
}
