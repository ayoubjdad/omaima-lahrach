import { ArrowUpRight } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { clinic } from "@/lib/data";

export default function InstagramBanner() {
  return (
    <a
      href={clinic.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className="card-soft group flex items-center justify-between gap-6 rounded-3xl border border-line bg-white p-6 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:p-8"
    >
      <span className="flex items-center gap-4">
        <InstagramIcon size={28} />
        <span className="font-display text-xl sm:text-2xl">
          Suivez le cabinet sur Instagram
        </span>
      </span>
      <ArrowUpRight
        size={22}
        strokeWidth={1.5}
        className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}
