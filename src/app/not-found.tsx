import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-6 md:py-36">
      <h1 className="font-display text-4xl text-ink sm:text-5xl">
        Cette page n&apos;existe pas
      </h1>
      <p className="mt-5 max-w-md text-lg text-ink/75">
        Le lien est peut-être ancien. Retrouvez nos soins depuis l&apos;accueil.
      </p>
      <Link
        href="/"
        className="btn-soft focus-ring mt-8 inline-flex rounded-full bg-noir px-7 py-4 text-sm text-paper hover:bg-graphite"
      >
        Retour à l&apos;accueil
      </Link>
    </section>
  );
}
