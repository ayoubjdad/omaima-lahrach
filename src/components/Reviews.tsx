import { ArrowUpRight, Star } from "lucide-react";
import { googleReviews, reviews } from "@/lib/data";

function Stars({ size }: { size: number }) {
  return (
    <span className="flex gap-1" role="img" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} className="fill-cyan text-cyan" strokeWidth={0} />
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Ce que disent les patients
          </h2>
          <div className="mt-5 flex items-center gap-4">
            <span className="font-display text-5xl text-ink">
              {googleReviews.rating}
            </span>
            <div>
              <Stars size={18} />
              <p className="mt-1.5 text-sm text-ink/80">
                {googleReviews.count} avis Google, {googleReviews.checkedOn}
              </p>
            </div>
          </div>
        </div>
        <a
          href={googleReviews.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3.5 text-sm text-ink hover:bg-navy hover:text-porcelain"
        >
          Voir tous les avis sur Google
          <ArrowUpRight size={16} strokeWidth={1.75} />
        </a>
      </div>

      <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {reviews.map((r) => (
          <li
            key={r.name}
            className="mb-5 break-inside-avoid rounded-3xl bg-linen p-6 sm:p-7"
          >
            <Stars size={14} />
            <blockquote className="mt-4 text-base leading-relaxed text-ink/85">
              {r.text}
            </blockquote>
            <p className="mt-5 text-sm font-medium text-ink">{r.name}</p>
            <p className="text-sm text-ink/80">{r.date}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
