"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { media } from "@/lib/data";

/** La vidéo Instagram ne se charge qu'au clic : rien n'est envoyé à Instagram avant. */
export default function VideoPresentation() {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`${media.reel}embed/`}
        title="Vidéo du cabinet sur Instagram"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="h-[620px] w-full rounded-3xl border border-line bg-porcelain"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block h-[620px] w-full overflow-hidden rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      aria-label="Lire la vidéo du cabinet"
    >
      <Image
        src={media.instruments}
        alt=""
        fill
        sizes="(min-width: 768px) 420px, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-navy/25" />
      <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-porcelain text-ink transition-transform duration-300 group-hover:scale-110">
        <Play size={28} className="translate-x-0.5 fill-ink" strokeWidth={0} />
      </span>
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-6 pt-16 text-left text-base text-porcelain">
        Le cabinet en vidéo
      </span>
    </button>
  );
}
