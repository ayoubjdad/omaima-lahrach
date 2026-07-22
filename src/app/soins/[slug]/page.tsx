import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { services } from "@/lib/data";
import { clinic } from "@/lib/data";
import ServiceCard from "@/components/ServiceCard";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} — Dr. Omaima Lahrach`,
    description: service.short,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line/50 bg-linen/50">
        <div className="hero-wash pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-16 md:py-20">
          <Link
            href="/soins"
            className="focus-ring inline-flex items-center gap-1.5 text-sm text-ink/60 transition-colors hover:text-pine"
          >
            <ArrowLeft size={15} strokeWidth={1.75} />
            Tous les soins
          </Link>
          <p className="anim-fade-up mt-8 font-mono text-xs uppercase tracking-[0.16em] text-cyan">
            Repère FDI {service.fdi}
          </p>
          <h1 className="anim-fade-up anim-delay-1 mt-3 text-balance font-display text-4xl italic text-ink sm:text-5xl">
            {service.name}
          </h1>
          <p className="anim-fade-up anim-delay-2 mt-5 max-w-xl text-balance text-base leading-relaxed text-ink/65">
            {service.short}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-4xl gap-10 px-5 py-14 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-[1.3fr_1fr] md:py-20">
        <div>
          <h2 className="font-display text-xl italic text-ink">
            En quoi consiste ce soin&nbsp;?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/65">
            {service.description}
          </p>
        </div>

        <div className="anim-fade-up rounded-3xl border border-line/80 bg-white/85 p-6 shadow-[0_24px_50px_-32px_rgba(12,78,140,0.25)] backdrop-blur-sm">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink/40">
            Ce que comprend le soin
          </p>
          <ul className="mt-4 space-y-3">
            {service.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-ink/75">
                <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-mint" />
                {p}
              </li>
            ))}
          </ul>
          <a
            href={clinic.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-soft focus-ring mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-pine py-3 text-sm text-porcelain hover:bg-ink"
          >
            <MessageCircle size={15} strokeWidth={1.75} />
            Prendre rendez-vous
          </a>
        </div>
      </section>

      <section className="border-t border-line/50 bg-linen/50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-pine/70">
            Autres soins
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {others.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
