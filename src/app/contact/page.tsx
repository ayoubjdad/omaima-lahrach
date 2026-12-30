import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { clinic } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez le cabinet du Dr. Omaima Lahrach à Settat : adresse, horaires et prise de rendez-vous.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line/50 bg-linen/50">
        <div className="hero-wash pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
          <p className="anim-fade-up font-mono text-xs uppercase tracking-[0.16em] text-pine/70">
            Contact
          </p>
          <h1 className="anim-fade-up anim-delay-1 mt-4 max-w-xl text-balance font-display text-4xl italic text-ink sm:text-5xl">
            Une question, une douleur&nbsp;? Écrivez-nous.
          </h1>
          <p className="anim-fade-up anim-delay-2 mt-5 max-w-lg text-balance text-base leading-relaxed text-ink/80">
            L&apos;équipe du cabinet est à votre écoute pour répondre à vos
            questions et vous accompagner dans vos soins dentaires.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:gap-14 sm:px-6 sm:py-20 md:grid-cols-[1fr_1.1fr] md:py-24">
        <div>
          <ul className="space-y-6">
            <li className="flex items-start gap-3.5">
              <MapPin
                size={19}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0 text-pine"
              />
              <div>
                <p className="text-sm text-ink/80">Adresse</p>
                <p className="mt-1 text-base text-ink">
                  {clinic.address}
                  <br />
                  {clinic.city}, {clinic.country}
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3.5">
              <Phone
                size={19}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0 text-pine"
              />
              <div>
                <p className="text-sm text-ink/80">Téléphone</p>
                <a
                  href={clinic.phoneHref}
                  className="focus-ring mt-1 block text-base text-ink transition-colors hover:text-pine"
                >
                  {clinic.phone}
                </a>
              </div>
            </li>
            {clinic.email && (
              <li className="flex items-start gap-3.5">
                <Mail
                  size={19}
                  strokeWidth={1.75}
                  className="mt-0.5 shrink-0 text-pine"
                />
                <div>
                  <p className="text-sm text-ink/80">E-mail</p>
                  <a
                    href={`mailto:${clinic.email}`}
                    className="focus-ring mt-1 block text-base text-ink transition-colors hover:text-pine"
                  >
                    {clinic.email}
                  </a>
                </div>
              </li>
            )}
            <li className="flex items-start gap-3.5">
              <Clock
                size={19}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0 text-pine"
              />
              <div>
                <p className="text-sm text-ink/80">Horaires</p>
                {clinic.hours.map((h) => (
                  <p key={h.days} className="mt-1 flex text-base text-ink">
                    <span className="w-20 shrink-0 sm:w-24">{h.days}</span>
                    <span className="flex flex-wrap gap-x-3 tabular-nums">
                      {h.time.split(" / ").map((range) => (
                        <span key={range} className="min-[360px]:whitespace-nowrap">
                          {range}
                        </span>
                      ))}
                    </span>
                  </p>
                ))}
              </div>
            </li>
          </ul>

          <div className="mt-10 overflow-hidden rounded-3xl border border-line/80 shadow-[0_20px_50px_-30px_rgba(12,78,140,0.25)]">
            <iframe
              src={clinic.mapEmbed}
              width="100%"
              height="320"
              style={{ border: 0 }}
              loading="lazy"
              title="Localisation du cabinet"
            />
          </div>
        </div>

        <div className="anim-fade-up rounded-3xl border border-line/80 bg-white/85 p-6 shadow-[0_24px_50px_-32px_rgba(12,78,140,0.28)] backdrop-blur-sm sm:p-9">
          <h2 className="font-display text-xl italic text-ink">
            Posez-nous une question
          </h2>
          <p className="mt-2 text-sm text-ink/80">
            Votre message est transmis directement par WhatsApp à l&apos;équipe
            du cabinet.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
