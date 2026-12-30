import Image from "next/image";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import InstagramBanner from "@/components/InstagramBanner";
import ServiceCard from "@/components/ServiceCard";
import VisioBanner from "@/components/VisioBanner";
import {
  beforeAfter,
  categories,
  servicesBy,
  visio,
  type Category,
} from "@/lib/data";

export default function CategoryPage({ category }: { category: Category }) {
  const c = categories[category];
  const isEsthetique = category === "esthetique";
  const gallery = beforeAfter[category];

  return (
    <>
      <section
        className={isEsthetique ? "bg-rose text-ink" : "band-dentaire text-porcelain"}
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-6 sm:py-16 md:grid-cols-[1fr_1fr] md:gap-14 md:py-20">
          <div>
            <p className="anim-fade-up text-base opacity-75">{c.label}</p>
            <h1 className="anim-fade-up anim-delay-1 mt-3 max-w-2xl text-balance font-display text-4xl sm:text-6xl">
              {c.title}
            </h1>
            <p className="anim-fade-up anim-delay-2 mt-6 max-w-lg text-lg leading-relaxed opacity-80">
              {c.intro}
            </p>
            <Link
              href={`/rendez-vous?type=${category}`}
              className={`btn-soft focus-ring mt-8 inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm ${
                isEsthetique
                  ? "bg-navy text-porcelain hover:bg-pine"
                  : "bg-porcelain text-ink hover:bg-mint"
              }`}
            >
              <CalendarCheck size={16} strokeWidth={1.75} />
              {isEsthetique
                ? `Consultation en ligne gratuite, ${visio.minutes} min`
                : "Prendre rendez-vous"}
            </Link>
          </div>
          <Image
            src={c.image}
            alt=""
            width={1200}
            height={800}
            loading="eager"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="anim-fade-up anim-delay-1 aspect-[4/3] w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className={isEsthetique ? "bg-rose-light" : undefined}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Les actes
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesBy(category).map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section>
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              Avant et après
            </h2>
            <p className="mt-4 max-w-lg text-base text-ink/80">
              Des cas traités au cabinet. Les résultats varient d&apos;une
              personne à l&apos;autre.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {gallery.map((g) => (
                <BeforeAfterSlider key={g.title} item={g} />
              ))}
            </div>
          </div>
        </section>
      )}

      {isEsthetique && <VisioBanner />}

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <InstagramBanner />
      </section>
    </>
  );
}
