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
      href={`/soins/${service.slug}`}
      className="card-soft focus-ring group flex flex-col justify-between rounded-3xl border border-line/80 bg-white/80 p-6 backdrop-blur-sm anim-fade-up"
      style={{ animationDelay: `${0.08 + index * 0.06}s` }}
    >
      <div>
        <div className="flex items-start justify-between">
          <span
            className="font-mono text-xs text-cyan"
            title="Repère FDI"
          >
            {service.fdi}
          </span>
          <ArrowUpRight
            size={18}
            strokeWidth={1.75}
            className="text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pine"
          />
        </div>
        <h3 className="mt-4 font-display text-xl text-ink">{service.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">
          {service.short}
        </p>
      </div>
    </Link>
  );
}
