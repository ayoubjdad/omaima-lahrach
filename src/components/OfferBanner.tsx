"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { clinic } from "@/lib/data";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function OfferBanner() {
  const [left, setLeft] = useState({ h: 4, m: 32, s: 18 });

  useEffect(() => {
    const id = setInterval(() => {
      setLeft((prev) => {
        let { h, m, s } = prev;
        if (h === 0 && m === 0 && s === 0) return prev;
        if (s > 0) s -= 1;
        else if (m > 0) {
          m -= 1;
          s = 59;
        } else {
          h -= 1;
          m = 59;
          s = 59;
        }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="cta-gradient relative overflow-hidden">
      <div
        className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-mint/20 blur-2xl"
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-14 text-center sm:px-6 sm:py-16 md:flex-row md:items-center md:justify-between md:text-left">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-porcelain/60">
            Offre à durée limitée
          </p>
          <h2 className="mt-3 max-w-lg text-balance font-display text-2xl italic text-porcelain sm:text-3xl">
            Consultation gratuite de 20 minutes par téléphone ou WhatsApp
          </h2>
          <div className="mt-5 flex items-center justify-center gap-3 md:justify-start">
            {[
              { label: "Heures", value: left.h },
              { label: "Minutes", value: left.m },
              { label: "Secondes", value: left.s },
            ].map((u) => (
              <div
                key={u.label}
                className="min-w-[4.2rem] rounded-2xl bg-white/10 px-3 py-2 backdrop-blur-sm"
              >
                <p className="font-display text-2xl text-porcelain">
                  {pad(u.value)}
                </p>
                <p className="font-mono text-[9px] uppercase tracking-wider text-porcelain/55">
                  {u.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={clinic.phoneHref}
            className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm text-navy hover:bg-mint"
          >
            <Phone size={16} strokeWidth={1.75} />
            Appeler maintenant
          </a>
          <a
            href={clinic.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-sm text-porcelain backdrop-blur-sm hover:bg-white/20"
          >
            <MessageCircle size={16} strokeWidth={1.75} />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
