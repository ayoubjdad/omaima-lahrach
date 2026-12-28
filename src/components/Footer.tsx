import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { clinic, servicesBy } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line/40 bg-noir text-paper/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 sm:py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image
            src="/logo-blanc.png"
            alt={clinic.clinicName}
            width={626}
            height={779}
            className="h-32 w-auto"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70">
            {clinic.clinicName} du {clinic.doctorName} — prévention, soins,
            implants, orthodontie et esthétique du visage à Settat.
          </p>
          <a
            href={clinic.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring mt-6 inline-flex items-center gap-2 text-sm text-paper/70 transition-colors hover:text-silver"
          >
            <InstagramIcon size={16} />
            Instagram
          </a>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/65">
            Soins
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...servicesBy("dentaire").slice(0, 4), ...servicesBy("esthetique")].map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/soins/${s.slug}`}
                  className="focus-ring text-paper/70 transition-colors hover:text-paper"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/65">
            Contactez-nous
          </p>
          <ul className="mt-4 space-y-3 text-sm text-paper/70">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-silver" />
              <span>
                {clinic.address}
                <br />
                {clinic.city}, {clinic.country}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} strokeWidth={1.75} className="shrink-0 text-steel" />
              <a href={clinic.phoneHref} className="focus-ring transition-colors hover:text-paper">
                {clinic.phone}
              </a>
            </li>
            {clinic.email && (
              <li className="flex items-center gap-2.5">
                <Mail size={16} strokeWidth={1.75} className="shrink-0 text-steel" />
                <a href={`mailto:${clinic.email}`} className="focus-ring transition-colors hover:text-paper">
                  {clinic.email}
                </a>
              </li>
            )}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/rendez-vous"
              className="btn-soft focus-ring rounded-full bg-silver px-4 py-2 text-xs font-medium text-noir hover:bg-white"
            >
              Prendre rendez-vous
            </Link>
            <a
              href={clinic.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-soft focus-ring rounded-full border border-paper/25 px-4 py-2 text-xs text-paper hover:bg-white/10"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-paper/10 px-5 py-6 sm:px-6">
        <p className="mx-auto max-w-6xl text-center font-mono text-[11px] text-paper/65">
          © {new Date().getFullYear()} {clinic.clinicName} — {clinic.doctorName}
          {" · "}
          <Link href="/confidentialite" className="underline underline-offset-2 hover:text-paper">
            Confidentialité
          </Link>
        </p>
      </div>
    </footer>
  );
}
