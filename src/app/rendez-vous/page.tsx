import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import { clinic } from "@/lib/data";

export const metadata: Metadata = {
  title: "Prendre rendez-vous",
  description:
    "Demandez votre rendez-vous en ligne, au cabinet ou en visio pour l'esthétique.",
};

export default function RendezVousPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 sm:py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
      <div>
        <h1 className="text-balance font-display text-4xl text-ink sm:text-5xl">
          Prendre rendez-vous
        </h1>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-ink/80">
          Choisissez le jour et l&apos;heure qui vous arrangent. Pour une
          urgence, appelez directement le cabinet.
        </p>
        <a
          href={clinic.phoneHref}
          className="btn-soft focus-ring mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3.5 text-sm text-ink hover:bg-navy hover:text-porcelain"
        >
          <Phone size={16} strokeWidth={1.75} />
          {clinic.phone}
        </a>
      </div>
      <div className="rounded-3xl border border-line bg-white p-6 sm:p-9">
        <Suspense fallback={<p className="text-ink/80">Chargement du formulaire…</p>}>
          <BookingForm />
        </Suspense>
      </div>
    </section>
  );
}
