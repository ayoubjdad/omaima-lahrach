import { MessageCircle, Phone } from "lucide-react";
import { clinic } from "@/lib/data";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 md:bottom-6 md:right-6">
      <a
        href={clinic.phoneHref}
        className="btn-soft focus-ring flex h-12 w-12 items-center justify-center rounded-full bg-navy text-porcelain shadow-[0_12px_30px_-10px_rgba(12,78,140,0.55)] hover:bg-pine sm:h-14 sm:w-14"
        aria-label="Appeler le cabinet"
      >
        <Phone size={20} strokeWidth={1.75} />
      </a>
      <a
        href={clinic.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-soft focus-ring flex h-12 w-12 items-center justify-center rounded-full border border-line bg-porcelain text-ink shadow-[0_12px_30px_-10px_rgba(12,78,140,0.4)] hover:bg-linen sm:h-14 sm:w-14"
        aria-label="WhatsApp"
      >
        <MessageCircle size={20} strokeWidth={1.75} />
      </a>
    </div>
  );
}
