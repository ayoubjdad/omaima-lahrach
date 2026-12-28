import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import Image from "next/image";
import { media, values } from "@/lib/data";

export const metadata: Metadata = {
  title: "Le cabinet",
  description:
    "Le cabinet dentaire du Dr. Omaima Lahrach à Settat : approche, valeurs et environnement de soins.",
};

export default function CabinetPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line/50">
        <div className="hero-wash pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-6 sm:py-20 md:grid-cols-[1fr_0.8fr] md:gap-14 md:py-24">
          <div>
            <p className="anim-fade-up font-mono text-xs uppercase tracking-[0.16em] text-graphite/70">
              Le cabinet
            </p>
            <h1 className="anim-fade-up anim-delay-1 mt-4 text-balance font-display text-4xl italic text-ink sm:text-5xl">
              Un cabinet dédié à votre santé bucco-dentaire
            </h1>
            <p className="anim-fade-up anim-delay-2 mt-6 max-w-lg text-balance text-base leading-relaxed text-ink/65">
              Le Dr. Omaima Lahrach met son expertise au service de votre
              sourire, avec des soins modernes dans un environnement
              professionnel et confortable.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Image
              src={media.docteure}
              alt="Le Dr Omaima Lahrach au cabinet"
              width={532}
              height={941}
              loading="eager"
              sizes="(min-width: 768px) 240px, 50vw"
              className="aspect-[3/4] w-full rounded-3xl object-cover"
            />
            <Image
              src={media.instruments}
              alt="Préparation des instruments au cabinet"
              width={532}
              height={942}
              loading="eager"
              sizes="(min-width: 768px) 240px, 50vw"
              className="mt-10 aspect-[3/4] w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
        <h2 className="font-display text-2xl italic text-ink">
          Bienvenue au cabinet
        </h2>
        <div className="mt-5 space-y-5 text-base leading-relaxed text-ink/65">
          <p>
            Bienvenue au cabinet dentaire du Dr. Omaima Lahrach, un espace
            dédié à la santé et à l&apos;esthétique du sourire à Settat.
            Le Dr. Lahrach vous accueille pour vous proposer des soins
            dentaires modernes dans un environnement professionnel et
            confortable.
          </p>
          <p>
            Le cabinet propose une large gamme de traitements&nbsp;:
            prévention bucco-dentaire, soins conservateurs, implants
            dentaires, orthodontie et esthétique du visage. Chaque patient
            bénéficie d&apos;une prise en charge personnalisée afin de
            garantir des soins adaptés et durables.
          </p>
        </div>

        <h2 className="mt-14 font-display text-2xl italic text-ink">
          Notre approche
        </h2>
        <div className="mt-5 space-y-5 text-base leading-relaxed text-ink/65">
          <p>
            Chaque patient mérite un sourire sain et harmonieux. C&apos;est
            pourquoi le cabinet met l&apos;accent sur la prévention, le
            diagnostic précis et des traitements réalisés avec des
            technologies modernes.
          </p>
          <p>
            L&apos;objectif est d&apos;offrir des soins dentaires de qualité
            tout en assurant le confort et la confiance de chaque patient, à
            chaque étape du traitement.
          </p>
        </div>
      </section>

      <section className="border-y border-line/50 bg-fog/50">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-graphite/70">
            Ce qui guide le cabinet
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="card-soft anim-fade-up rounded-3xl border border-line/80 bg-white/80 p-6 backdrop-blur-sm"
                style={{ animationDelay: `${0.08 + i * 0.07}s` }}
              >
                <h3 className="font-display text-lg text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-6 sm:py-16 md:py-20">
        <h2 className="mx-auto max-w-md text-balance font-display text-2xl italic text-ink">
          Prête à vous accueillir pour votre prochaine consultation
        </h2>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/rendez-vous"
            className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full bg-graphite px-6 py-3.5 text-sm text-paper hover:bg-ink"
          >
            <CalendarCheck size={16} strokeWidth={1.75} />
            Prendre rendez-vous
          </Link>
          <Link
            href="/contact"
            className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full border border-line/90 bg-white/50 px-6 py-3.5 text-sm text-ink/80 hover:border-graphite hover:text-graphite"
          >
            Voir les coordonnées
          </Link>
        </div>
      </section>
    </>
  );
}
