import Link from "next/link";
import { Video } from "lucide-react";
import { visio } from "@/lib/data";

export default function VisioBanner() {
  return (
    <section className="bg-beige-dark text-ink">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-14 sm:px-6 sm:py-16 md:flex-row md:items-center">
        <div>
          <h2 className="max-w-xl text-balance font-display text-2xl sm:text-3xl">
            {visio.minutes} minutes de consultation esthétique en ligne, gratuites
          </h2>
          <p className="mt-3 max-w-lg text-base text-ink/80">
            En appel vidéo WhatsApp, le {visio.daysLabel}. Vous expliquez
            ce qui vous gêne et vous posez vos questions, sans engagement. Un
            examen au cabinet reste nécessaire avant toute injection.
          </p>
        </div>
        <Link
          href="/rendez-vous?type=esthetique"
          className="btn-soft focus-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-noir px-7 py-3.5 text-sm text-paper hover:bg-graphite"
        >
          <Video size={16} strokeWidth={1.75} />
          Réserver ma visio
        </Link>
      </div>
    </section>
  );
}
