import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { clinic, services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Nos soins dentaires — Dr. Omaima Lahrach",
  description:
    "Découvrez les soins dentaires proposés par le Dr. Omaima Lahrach à Casablanca : prévention, traitements, implants, orthodontie et esthétique dentaire.",
};

export default function SoinsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line/50 bg-linen/50">
        <div className="hero-wash pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
          <p className="anim-fade-up font-mono text-xs uppercase tracking-[0.16em] text-pine/70">
            Nos soins
          </p>
          <h1 className="anim-fade-up anim-delay-1 mt-4 max-w-xl text-balance font-display text-4xl italic text-ink sm:text-5xl">
            Des soins dentaires complets, à chaque étape
          </h1>
          <p className="anim-fade-up anim-delay-2 mt-5 max-w-lg text-balance text-base leading-relaxed text-ink/65">
            Prévention, traitements conservateurs, implants, orthodontie et
            esthétique du sourire — chaque acte est repéré ici par sa
            référence dentaire (nomenclature FDI), à la manière d&apos;une
            fiche de soin.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>

      <section className="cta-gradient border-t border-line/40">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-14 sm:px-6 sm:py-16 md:flex-row md:items-center">
          <h2 className="max-w-md text-balance font-display text-2xl italic text-porcelain">
            Une question sur un soin en particulier&nbsp;?
          </h2>
          <a
            href={clinic.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-soft focus-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-mint px-7 py-3.5 text-sm text-navy hover:bg-white"
          >
            <MessageCircle size={16} strokeWidth={1.75} />
            Écrire sur WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
