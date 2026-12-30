import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/data";

export default function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  return (
    <Link
      id={service.slug}
      href={`/soins/${service.slug}`}
      className={`card-soft anim-fade-up scroll-mt-32 group flex flex-col overflow-hidden rounded-3xl border bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
        service.category === "esthetique" ? "border-rose-dark" : "border-line"
      }`}
      style={{ animationDelay: `${0.08 + index * 0.06}s` }}
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl text-ink">{service.name}</h3>
          <ArrowUpRight
            size={18}
            strokeWidth={1.75}
            className="mt-1 shrink-0 text-ink/80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink/80">
          {service.short}
        </p>
      </div>
    </Link>
  );
}
