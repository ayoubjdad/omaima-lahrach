import Link from "next/link";
import Image from "next/image";
import {
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Clock,
  GraduationCap,
  Check,
  ArrowRight,
} from "lucide-react";
import SmileArc from "@/components/SmileArc";
import AppointmentCard from "@/components/AppointmentCard";
import ServiceCard from "@/components/ServiceCard";
import RotatingWord from "@/components/RotatingWord";
import ReviewStrip from "@/components/ReviewStrip";
import StatsBand from "@/components/StatsBand";
import OfferBanner from "@/components/OfferBanner";
import { clinic, services, values, whyUs } from "@/lib/data";

const valueIcons = [Sparkles, ShieldCheck, Clock, GraduationCap];
const featured = services.slice(0, 4);

export default function Home() {
  return (
    <>
      {/* Hero — Mariam-style: headline + rotating word + dual CTAs */}
      <section className="relative overflow-hidden border-b border-line/50">
        <div className="hero-wash pointer-events-none absolute inset-0" />
        <div
          className="anim-blob pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-mint/20 blur-3xl"
          aria-hidden
        />
        <div
          className="anim-blob pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-cyan/20 blur-3xl"
          style={{ animationDelay: "-4s" }}
          aria-hidden
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-6 sm:py-16 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:py-24">
          <div>
            <p className="anim-fade-up font-mono text-xs uppercase tracking-[0.16em] text-pine/70">
              {clinic.clinicName} · Casablanca
            </p>
            <h1 className="anim-fade-up anim-delay-1 mt-5 text-balance font-display text-[2.2rem] leading-[1.12] text-ink sm:text-5xl md:text-[3.35rem]">
              Des soins de confiance pour chaque étape de votre{" "}
              <RotatingWord />
            </h1>
            <p className="anim-fade-up anim-delay-2 mt-6 max-w-md text-balance text-base leading-relaxed text-ink/65">
              Le {clinic.doctorName} vous accompagne avec écoute, précision et
              technologies modernes — prévention, traitements, orthodontie et
              esthétique du sourire.
            </p>

            <div className="anim-fade-up anim-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <a
                href={clinic.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3.5 text-sm text-porcelain hover:bg-ink"
              >
                <MessageCircle size={16} strokeWidth={1.75} />
                Rendez-vous
              </a>
              <a
                href={clinic.phoneHref}
                className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full border border-line/90 bg-white/60 px-6 py-3.5 text-sm text-ink/80 backdrop-blur-sm hover:border-pine hover:text-pine"
              >
                <Phone size={16} strokeWidth={1.75} />
                Appeler
              </a>
            </div>

            <p className="anim-fade-up anim-delay-4 mt-6 text-sm text-ink/50">
              Urgence dentaire&nbsp;? Consultation possible le jour même —{" "}
              <a
                href={clinic.phoneHref}
                className="focus-ring font-medium text-pine underline underline-offset-2"
              >
                {clinic.phone}
              </a>
            </p>
          </div>

          <div className="anim-fade-up anim-delay-2 relative flex flex-col items-center justify-center pb-4 sm:pb-8">
            <div className="mb-4 overflow-hidden rounded-3xl bg-white/80 p-4 shadow-[0_24px_50px_-28px_rgba(12,78,140,0.3)] backdrop-blur-sm sm:mb-6 sm:p-5">
              <Image
                src="/logo.png"
                alt={clinic.clinicName}
                width={220}
                height={280}
                className="mx-auto h-40 w-auto object-contain sm:h-48"
                priority
              />
            </div>
            <SmileArc className="anim-float-sm w-full max-w-sm text-ink opacity-90" />
            <div className="relative z-10 mt-2 sm:absolute sm:-bottom-4 sm:right-0 sm:mt-0">
              <AppointmentCard />
            </div>
          </div>
        </div>
      </section>

      <ReviewStrip />

      {/* Call-out strip like Mariam's "20 min gratuites" */}
      <section className="bg-linen/70">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine/70">
              Appel à consultation
            </p>
            <h2 className="mt-2 font-display text-2xl italic text-ink">
              20 minutes gratuites pour la première séance
            </h2>
            <p className="mt-2 text-sm text-ink/60">
              Évaluez votre situation sans engagement — téléphone ou WhatsApp.
            </p>
          </div>
          <a
            href={clinic.phoneHref}
            className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm text-porcelain hover:bg-pine"
          >
            <Phone size={16} strokeWidth={1.75} />
            Appelle maintenant · {clinic.phone}
          </a>
        </div>
      </section>

      {/* About — "Permettez-moi de vous présenter" */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-line/70 bg-white/80 p-8 shadow-[0_28px_60px_-32px_rgba(12,78,140,0.28)] backdrop-blur-sm">
              <Image
                src="/logo.png"
                alt={clinic.doctorName}
                width={280}
                height={360}
                className="mx-auto h-56 w-auto object-contain sm:h-64"
              />
              <div className="mt-6 text-center">
                <p className="font-display text-xl italic text-ink">
                  {clinic.doctorName}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">
                  Fondatrice · Chirurgien-dentiste
                </p>
              </div>
            </div>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-pine/70">
              Permettez-moi de vous présenter
            </p>
            <h2 className="mt-4 text-balance font-display text-3xl italic text-ink sm:text-4xl">
              Découvrez le centre dentaire qui vous comprend
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/65">
              Dédiée à votre santé bucco-dentaire et à l&apos;esthétique de votre
              sourire, le Dr. Omaima Lahrach vous guide avec une approche
              empathique et personnalisée — pour des soins précis, confortables
              et durables.
            </p>
            <Link
              href="/cabinet"
              className="btn-soft focus-ring mt-7 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-5 py-3 text-sm text-ink hover:border-pine hover:text-pine"
            >
              À propos de moi
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services — eyebrow cards like Mariam programs */}
      <section className="border-y border-line/50 bg-linen/45">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-pine/70">
              Découvrez comment je pourrais vous aider
            </p>
            <h2 className="mt-4 text-balance font-display text-3xl italic text-ink">
              Pour prendre soin de votre sourire
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/60">
              Prévention, traitements, implants, orthodontie et esthétique —
              chaque soin est pensé pour votre bien-être.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {featured.map((s, i) => (
              <Link
                key={s.slug}
                href={`/soins/${s.slug}`}
                className="card-soft group rounded-3xl border border-line/80 bg-white/85 p-6 backdrop-blur-sm"
                style={{ animationDelay: `${0.08 + i * 0.06}s` }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
                  Pour prendre soin de soi
                </p>
                <h3 className="mt-3 font-display text-xl text-ink group-hover:text-pine">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {s.short}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-pine">
                  En savoir plus
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/soins"
              className="focus-ring text-sm text-ink/70 underline underline-offset-4 hover:text-pine"
            >
              Voir tous les soins dentaires
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(4, 7).map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <OfferBanner />

      <StatsBand />

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-pine/70">
          {clinic.doctorName}
        </p>
        <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl italic text-ink">
          Choisissez la qualité, choisissez la confiance
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {whyUs.map((item, i) => (
            <div
              key={item.title}
              className="anim-fade-up flex gap-4 rounded-3xl border border-line/70 bg-white/70 p-5 backdrop-blur-sm"
              style={{ animationDelay: `${0.08 + i * 0.07}s` }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-linen text-pine">
                <Check size={18} strokeWidth={2.25} />
              </span>
              <div>
                <h3 className="font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/60">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-line/50 bg-linen/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
          <h2 className="max-w-xl text-balance font-display text-3xl italic text-ink">
            Trois piliers&nbsp;: précision, écoute et technologies modernes
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <div key={v.title}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-cyan shadow-sm">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final contact CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
        <div className="rounded-[2rem] border border-line/70 bg-white/80 p-8 shadow-[0_28px_60px_-32px_rgba(12,78,140,0.22)] backdrop-blur-sm sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl italic text-ink">
              Contactez-nous pour un rendez-vous
            </h2>
            <p className="mt-3 text-base text-ink/60">
              Remplissez le formulaire ou écrivez-nous — nous vous écoutons en
              toute confidentialité.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full bg-pine px-7 py-3.5 text-sm text-porcelain hover:bg-ink"
              >
                Formulaire de contact
              </Link>
              <a
                href={clinic.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm text-ink hover:border-pine hover:text-pine"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
