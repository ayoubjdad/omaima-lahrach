"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { clinic, testimonials } from "@/lib/data";

export default function ReviewStrip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[index];

  return (
    <section className="border-y border-line/50 bg-white/70 backdrop-blur-sm">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-6 md:grid-cols-[0.7fr_1.3fr] md:items-center md:py-12">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center gap-1 md:justify-start">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={16}
                className="fill-mint text-mint"
                strokeWidth={0}
              />
            ))}
          </div>
          <p className="mt-2 font-display text-2xl italic text-ink">
            {clinic.reviewScore}{" "}
            <span className="not-italic text-base text-ink/50">note</span>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">
            Basée sur {clinic.reviewCount} avis · Google
          </p>
        </div>

        <blockquote
          key={t.name}
          className="anim-fade-in rounded-3xl border border-line/70 bg-porcelain/80 p-5 sm:p-6"
        >
          <p className="text-sm leading-relaxed text-ink/70 sm:text-base">
            “{t.text}”
          </p>
          <footer className="mt-4 flex items-center justify-between gap-3">
            <cite className="not-italic font-display text-base text-ink">
              {t.name}
            </cite>
            <span className="font-mono text-[11px] text-ink/40">{t.date}</span>
          </footer>
          <div className="mt-4 flex gap-1.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Avis ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-pine" : "w-1.5 bg-line"
                }`}
              />
            ))}
          </div>
        </blockquote>
      </div>
    </section>
  );
}
