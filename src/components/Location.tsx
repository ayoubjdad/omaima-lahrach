import Link from "next/link";
import { CalendarCheck, Navigation } from "lucide-react";
import { clinic } from "@/lib/data";

export default function Location() {
  return (
    <div className="grid overflow-hidden rounded-3xl bg-noir text-paper md:grid-cols-2">
      <div className="p-7 sm:p-10 md:p-12">
        <h2 className="font-display text-3xl sm:text-4xl">Venir au cabinet</h2>
        <address className="mt-5 text-base not-italic leading-relaxed text-paper/80">
          {clinic.address}
          <br />
          {clinic.city}, {clinic.country}
        </address>
        <dl className="mt-6 space-y-1.5 text-sm text-paper/80">
          {clinic.hours.map((h) => (
            <div key={h.days} className="flex max-w-xs justify-between gap-4">
              <dt>{h.days}</dt>
              <dd className="tabular-nums">{h.time}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/rendez-vous"
            className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm text-ink hover:bg-silver"
          >
            <CalendarCheck size={16} strokeWidth={1.75} />
            Prendre rendez-vous
          </Link>
          <a
            href={clinic.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full border border-paper/40 px-6 py-3.5 text-sm hover:border-paper"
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
