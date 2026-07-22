import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { clinic, services } from "@/lib/data";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line/40 bg-navy text-porcelain/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 sm:py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image
            src="/logo.png"
            alt={clinic.clinicName}
            width={120}
            height={150}
            className="h-24 w-auto rounded-2xl bg-white object-contain p-2"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-porcelain/70">
            {clinic.clinicName} du {clinic.doctorName} — prévention, soins,
            implants, orthodontie et esthétique du sourire à Casablanca.
          </p>
          <a
            href={clinic.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring mt-6 inline-flex items-center gap-2 text-sm text-porcelain/70 transition-colors hover:text-mint"
          >
            <InstagramIcon size={16} />
            Instagram
          </a>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-porcelain/50">
            Soins
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/soins/${s.slug}`}
                  className="focus-ring text-porcelain/70 transition-colors hover:text-porcelain"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-porcelain/50">
            Contactez-nous
          </p>
          <ul className="mt-4 space-y-3 text-sm text-porcelain/70">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-mint" />
              <span>
                {clinic.address}
                <br />
                {clinic.city}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} strokeWidth={1.75} className="shrink-0 text-cyan" />
              <a href={clinic.phoneHref} className="focus-ring transition-colors hover:text-porcelain">
                {clinic.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} strokeWidth={1.75} className="shrink-0 text-cyan" />
              <a href={`mailto:${clinic.email}`} className="focus-ring transition-colors hover:text-porcelain">
                {clinic.email}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={clinic.phoneHref}
              className="btn-soft focus-ring rounded-full bg-mint px-4 py-2 text-xs font-medium text-navy hover:bg-white"
            >
              Appelez
            </a>
            <a
              href={clinic.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-soft focus-ring rounded-full border border-porcelain/25 px-4 py-2 text-xs text-porcelain hover:bg-white/10"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-porcelain/10 px-5 py-6 sm:px-6">
        <p className="mx-auto max-w-6xl text-center font-mono text-[11px] text-porcelain/40">
          © {new Date().getFullYear()} {clinic.clinicName} — {clinic.doctorName}
        </p>
      </div>
    </footer>
  );
}
