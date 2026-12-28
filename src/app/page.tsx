import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Phone, Star } from "lucide-react";
import InstagramBanner from "@/components/InstagramBanner";
import Location from "@/components/Location";
import Reviews from "@/components/Reviews";
import ServiceCard from "@/components/ServiceCard";
import VideoPresentation from "@/components/VideoPresentation";
import {
  categories,
  clinic,
  googleReviews,
  media,
  practical,
  servicesBy,
  type Category,
} from "@/lib/data";

const featured = [
  "implants-dentaires",
  "orthodontie",
  "blanchiment-dentaire",
  "facettes-dentaires",
  "couronnes-dentaires",
  "detartrage-et-prevention",
].flatMap((slug) => servicesBy("dentaire").filter((s) => s.slug === slug));

const doors: {
  category: Category;
  note: string;
  image: string;
  style: string;
}[] = [
  {
    category: "dentaire",
    note: "Soins, implants, bagues, enfants",
    image: "/images/orthodontie.webp",
    style: "bg-noir text-paper",
  },
  {
    category: "esthetique",
    note: "Botox, filler, skinbooster",
    image: "/images/skinbooster.webp",
    style: "bg-beige text-ink",
  },
];

export default function Home() {
  return (
    <>
      {/* 1. La docteure au cabinet + choix Dentaire / Esthétique */}
      <section className="bg-noir text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-10 pt-10 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:pb-14 md:pt-14">
          <div className="flex flex-col justify-center">
            <h1 className="anim-fade-up text-balance font-display text-[2.6rem] leading-[1.06] sm:text-6xl">
              {clinic.doctorName}
            </h1>
            <p className="anim-fade-up anim-delay-1 mt-5 max-w-md text-lg leading-relaxed text-paper/85">
              {clinic.clinicName} à {clinic.city}. Des soins expliqués, à votre
              rythme.
            </p>
            <div className="anim-fade-up anim-delay-2 mt-8 flex flex-wrap gap-3">
              <Link
                href="/rendez-vous"
                className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full bg-paper px-7 py-4 text-sm text-ink hover:bg-beige"
              >
                <CalendarCheck size={16} strokeWidth={1.75} />
                Prendre rendez-vous
              </Link>
              <a
                href={clinic.phoneHref}
                className="btn-soft focus-ring inline-flex items-center gap-2 rounded-full border border-paper/40 px-7 py-4 text-sm hover:border-paper"
              >
                <Phone size={16} strokeWidth={1.75} />
                {clinic.phone}
              </a>
            </div>
            <a
              href={googleReviews.url}
              target="_blank"
              rel="noopener noreferrer"
              className="anim-fade-up anim-delay-3 focus-ring mt-9 inline-flex items-center gap-2.5 self-start text-sm text-paper/85 hover:text-paper"
            >
              <Star
                size={16}
                className="fill-beige text-beige"
                strokeWidth={0}
              />
              {googleReviews.rating} sur Google, {googleReviews.count} avis
            </a>
          </div>
          <div className="anim-fade-up anim-delay-1 relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-[5/6]">
            <Image
              src={media.docteure}
              alt="Le Dr Omaima Lahrach avec une patiente, dans son cabinet à Settat"
              fill
              preload
              sizes="(min-width: 768px) 460px, 100vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-4 px-5 pb-10 sm:grid-cols-2 sm:gap-5 sm:px-6 md:pb-14">
          {doors.map((d) => (
            <Link
              key={d.category}
              href={`/${d.category}`}
              className={`group overflow-hidden rounded-3xl border border-paper/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper ${d.style}`}
            >
              <span className="relative block aspect-[2/1] overflow-hidden">
                <Image
                  src={d.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </span>
              <span className="flex items-end justify-between gap-6 p-6 sm:p-8">
                <span>
                  <span className="block font-display text-3xl sm:text-4xl">
                    {categories[d.category].label}
                  </span>
                  <span className="mt-1.5 block text-base opacity-80">
                    {d.note}
                  </span>
                </span>
                <ArrowRight
                  size={28}
                  strokeWidth={1.25}
                  className="mb-1 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Vidéo du cabinet */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-6 sm:py-20 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)] md:gap-10 lg:gap-16 md:py-28">
        <VideoPresentation />
        <div>
          <h2 className="text-balance font-display text-3xl text-ink sm:text-4xl lg:text-5xl">
            Faites connaissance avant de venir
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/75">
            Un cabinet moderne et lumineux, au centre de Settat. Le{" "}
            {clinic.doctorName} écoute, explique, puis soigne à votre rythme.
          </p>
          <Link
            href="/cabinet"
            className="focus-ring mt-7 inline-flex items-center gap-2 text-base text-ink underline underline-offset-4 hover:no-underline"
          >
            Découvrir le cabinet
          </Link>
        </div>
      </section>

      {/* 3. Description des actes */}
      <section className="bg-fog">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              Les soins dentaires
            </h2>
            <Link
              href="/dentaire"
              className="focus-ring text-base text-ink underline underline-offset-4 hover:no-underline"
            >
              Voir les {servicesBy("dentaire").length} actes
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-beige-light">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              L&apos;esthétique du visage
            </h2>
            <Link
              href="/esthetique"
              className="focus-ring text-base text-ink underline underline-offset-4 hover:no-underline"
            >
              Découvrir l&apos;esthétique
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesBy("esthetique").map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Adresse, localisation, rendez-vous */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-28">
        <Location />
      </section>

      {/* 5. Services */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 md:py-28">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Nos services
          </h2>
          <dl className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {practical.map((p) => (
              <div key={p.title}>
                <dt className="font-display text-xl text-ink">{p.title}</dt>
                <dd className="mt-2 max-w-sm text-base leading-relaxed text-ink/70">
                  {p.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 6. Avis */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl space-y-14 px-5 py-16 sm:px-6 sm:py-20 md:py-28">
          <Reviews />
          <InstagramBanner />
        </div>
      </section>
    </>
  );
}
