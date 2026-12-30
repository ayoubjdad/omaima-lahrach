import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, CalendarCheck } from "lucide-react";
import { injector, services, servicesBy } from "@/lib/data";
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
    title: service.name,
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

  // Les trois actes suivants, pour ne pas proposer toujours les mêmes.
  const list = servicesBy(service.category);
  const index = list.findIndex((s) => s.slug === slug);
  const others = [...list.slice(index + 1), ...list.slice(0, index)].slice(
    0,
    3,
  );
  const backHref = `/${service.category}#${service.slug}`;
  const backLabel =
    service.category === "esthetique"
      ? "Retour à l'esthétique"
      : "Retour aux soins dentaires";

  const isEsthetique = service.category === "esthetique";

  return (
    <>
      <section
        className={`relative overflow-hidden ${isEsthetique ? "bg-rose" : "bg-linen"}`}
      >
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-6 sm:py-14 md:grid-cols-2 md:gap-14">
          <div>
            <Link
              href={backHref}
              className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full border border-ink/25 bg-white/70 px-5 py-2.5 text-sm text-ink hover:border-ink"
            >
              <ArrowLeft size={15} strokeWidth={1.75} />
              {backLabel}
            </Link>
            <h1 className="anim-fade-up anim-delay-1 mt-8 text-balance font-display text-4xl italic text-ink sm:text-5xl">
              {service.name}
            </h1>
            <p className="anim-fade-up anim-delay-2 mt-5 max-w-xl text-balance text-base leading-relaxed text-ink/80">
              {service.short}
            </p>
          </div>
          <Image
            src={service.image}
            alt={service.imageAlt}
            width={1200}
            height={800}
            loading="eager"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="anim-fade-up anim-delay-1 aspect-[3/2] w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-[1.3fr_1fr] md:py-20">
        <div>
          <h2 className="font-display text-xl italic text-ink">
            En quoi consiste ce soin&nbsp;?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/80">
            {service.description}
          </p>

          <h2 className="mt-10 font-display text-xl italic text-ink">
            Comment ça se passe&nbsp;?
          </h2>
          <ol className="mt-4 space-y-4">
            {service.steps.map((step, i) => (
              <li
                key={step}
                className="flex gap-4 text-base leading-relaxed text-ink/80"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink text-sm tabular-nums text-ink">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          {service.precautions && (
            <div className="mt-10 rounded-3xl bg-rose-light p-6">
              <h2 className="font-display text-xl italic text-ink">
                À savoir avant l&apos;injection
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink/80">
                {service.precautions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {injector && (
                <p className="mt-4 text-base text-ink">
                  Injections réalisées par {injector}.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="anim-fade-up self-start rounded-3xl border border-line/80 bg-white/85 p-6 shadow-[0_24px_50px_-32px_rgba(12,78,140,0.25)] backdrop-blur-sm">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink/80">
            Ce que comprend le soin
          </p>
          <ul className="mt-4 space-y-3">
            {service.points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-2.5 text-sm text-ink/80"
              >
                <Check
                  size={16}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-ink"
                />
                {p}
              </li>
            ))}
          </ul>
          <Link
            href={`/rendez-vous?type=${service.category}&soin=${service.slug}`}
            className="btn-soft focus-ring mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-pine py-3 text-sm text-porcelain hover:bg-ink"
          >
            <CalendarCheck size={15} strokeWidth={1.75} />
            Prendre rendez-vous
          </Link>
        </div>
      </section>

      <section className={isEsthetique ? "bg-rose-light" : "bg-linen"}>
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-pine/70">
            Autres soins
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {others.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              href={backHref}
              className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 text-sm text-white hover:bg-pine"
            >
              <ArrowLeft size={16} strokeWidth={1.75} />
              {backLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
