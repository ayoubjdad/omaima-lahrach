import { MessageCircle, Phone } from "lucide-react";
import { clinic } from "@/lib/data";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 md:bottom-6 md:right-6">
      <a
        href={clinic.phoneHref}
        className="btn-soft focus-ring flex h-12 w-12 items-center justify-center rounded-full bg-noir text-paper shadow-[0_12px_30px_-10px_rgba(0,0,0,0.55)] hover:bg-graphite sm:h-14 sm:w-14"
        aria-label="Appeler le cabinet"
      >
        <Phone size={20} strokeWidth={1.75} />
      </a>
      <a
        href={clinic.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-soft focus-ring flex h-12 w-12 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-[0_12px_30px_-10px_rgba(0,0,0,0.4)] hover:bg-fog sm:h-14 sm:w-14"
        aria-label="WhatsApp"
      >
        <MessageCircle size={20} strokeWidth={1.75} />
      </a>
    </div>
  );
}
