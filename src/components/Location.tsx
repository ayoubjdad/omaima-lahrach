import Link from "next/link";
import { CalendarCheck, Navigation } from "lucide-react";
import { clinic } from "@/lib/data";

export default function Location() {
  return (
    <div className="grid overflow-hidden rounded-3xl band-dentaire text-porcelain md:grid-cols-2">
      <div className="p-7 sm:p-10 md:p-12">
        <h2 className="font-display text-3xl sm:text-4xl">Venir au cabinet</h2>
        <address className="mt-5 text-base not-italic leading-relaxed text-porcelain/80">
          {clinic.address}
          <br />
          {clinic.city}, {clinic.country}
        </address>
        <dl className="mt-6 space-y-1.5 text-sm text-porcelain/80">
          {clinic.hours.map((h) => (
            <div key={h.days} className="flex max-w-sm justify-between gap-4">
              <dt>{h.days}</dt>
              <dd className="flex flex-wrap justify-end gap-x-3 text-right tabular-nums">
                {h.time.split(" / ").map((range) => (
                  <span key={range} className="whitespace-nowrap">
                    {range}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/rendez-vous"
            className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full bg-porcelain px-6 py-3.5 text-sm text-ink hover:bg-mint"
          >
            <CalendarCheck size={16} strokeWidth={1.75} />
            Prendre rendez-vous
          </Link>
          <a
            href={clinic.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full border border-porcelain/40 px-6 py-3.5 text-sm hover:border-porcelain"
          >
            <Navigation size={16} strokeWidth={1.75} />
            Itinéraire
          </a>
        </div>
      </div>
      <iframe
        src={clinic.mapEmbed}
        className="h-72 w-full border-0 md:h-full"
        loading="lazy"
        title="Localisation du cabinet à Settat"
      />
    </div>
  );
}
