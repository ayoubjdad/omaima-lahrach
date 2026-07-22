"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { clinic } from "@/lib/data";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/soins", label: "Soins" },
  { href: "/cabinet", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-navy text-porcelain">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2 text-sm sm:px-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-porcelain/60 sm:text-[11px]">
            Appelle maintenant
          </p>
          <a
            href={clinic.phoneHref}
            className="focus-ring flex items-center gap-2 font-mono text-sm font-medium tracking-wide text-mint hover:text-white"
          >
            <Phone size={14} strokeWidth={2} />
            {clinic.phone}
          </a>
          <a
            href={clinic.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-soft focus-ring hidden rounded-full bg-mint px-4 py-1.5 text-xs font-medium text-navy hover:bg-white sm:inline-flex"
          >
            Rendez-vous
          </a>
        </div>
      </div>

      <div className="border-b border-line/50 bg-porcelain/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3">
          <Link href="/" className="focus-ring flex shrink-0 items-center gap-2.5">
            <Image
              src="/logo.png"
              alt={clinic.clinicName}
              width={56}
              height={72}
              className="h-12 w-auto object-contain sm:h-14"
              priority
            />
            <span className="hidden min-w-0 flex-col leading-tight lg:flex">
              <span className="font-display text-base italic text-ink">
                {clinic.doctorName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45">
                Casablanca
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="focus-ring font-body text-[15px] text-ink/70 transition-colors duration-300 hover:text-pine"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={clinic.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-soft focus-ring rounded-full bg-pine px-5 py-2.5 text-sm text-porcelain hover:bg-ink"
            >
              Prendre rendez-vous
            </a>
          </div>

          <button
            className="focus-ring rounded-full p-2 text-ink transition-colors hover:bg-linen md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="anim-menu border-t border-line/60 bg-porcelain/97 px-5 pb-6 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-1 pt-3">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring rounded-2xl px-3 py-3.5 text-ink/80 transition-colors hover:bg-linen hover:text-pine"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 flex flex-col gap-3 border-t border-line/60 pt-4">
              <a
                href={clinic.phoneHref}
                className="flex items-center gap-2 font-mono text-sm text-ink"
              >
                <Phone size={15} />
                {clinic.phone}
              </a>
              <a
                href={clinic.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-soft focus-ring rounded-full bg-pine px-5 py-3.5 text-center text-sm text-porcelain hover:bg-ink"
              >
                Prendre rendez-vous
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
