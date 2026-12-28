import type { Metadata } from "next";
import { clinic } from "@/lib/data";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Ce que le site fait de vos informations.",
};

const blocks = [
  {
    title: "Rendez-vous et messages",
    text: "Les formulaires préparent un message WhatsApp. Le site n'enregistre pas ce que vous écrivez : le message part de votre propre WhatsApp quand vous appuyez sur envoyer, et seul le cabinet le reçoit.",
  },
  {
    title: "Contenus externes",
    text: "La carte est fournie par Google Maps. La vidéo vient d'Instagram et ne se charge que si vous la lancez. Ces services peuvent déposer des cookies selon leurs propres règles.",
  },
  {
    title: "Mesure d'audience",
    text: "Le site n'utilise ni publicité ni outil de suivi.",
  },
  {
    title: "Informations médicales",
    text: "Les pages de soins sont informatives et ne remplacent pas une consultation. Évitez d'envoyer des détails médicaux sensibles par message.",
  },
];

export default function ConfidentialitePage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20 md:py-24">
      <h1 className="font-display text-4xl text-ink sm:text-5xl">Confidentialité</h1>
      {blocks.map((b) => (
        <div key={b.title} className="mt-10">
          <h2 className="font-display text-2xl text-ink">{b.title}</h2>
          <p className="mt-3 text-base leading-relaxed text-ink/75">{b.text}</p>
        </div>
      ))}
      <p className="mt-12 text-base text-ink/75">
        Une question ? Appelez le cabinet au{" "}
        <a href={clinic.phoneHref} className="text-ink underline underline-offset-2">
          {clinic.phone}
        </a>
        .
      </p>
    </section>
  );
}
