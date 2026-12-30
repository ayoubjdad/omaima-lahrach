"use client";

import { useState } from "react";
import Image from "next/image";
import type { BeforeAfter } from "@/lib/data";

export default function BeforeAfterSlider({ item }: { item: BeforeAfter }) {
  const [pos, setPos] = useState(50);

  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-rose-light focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-ink">
        <>
          <Image
            src={item.after}
            alt={`${item.title}, après`}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <Image
            src={item.before}
            alt={`${item.title}, avant`}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-porcelain"
            style={{ left: `${pos}%` }}
            aria-hidden
          >
            <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-porcelain bg-navy" />
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label={`Comparer avant et après : ${item.title}`}
            className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-navy px-3 py-1 text-xs text-porcelain">
          Avant
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-porcelain px-3 py-1 text-xs text-ink">
          Après
        </span>
      </div>
      <figcaption className="mt-3 text-base text-ink">{item.title}</figcaption>
    </figure>
  );
}
