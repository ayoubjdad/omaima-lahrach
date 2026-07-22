import { CalendarCheck, MessageCircle } from "lucide-react";
import { clinic } from "@/lib/data";

export default function AppointmentCard() {
  return (
    <div className="anim-float w-[min(280px,85vw)] rounded-3xl border border-line/70 bg-white/90 p-5 shadow-[0_30px_60px_-28px_rgba(12,78,140,0.3)] backdrop-blur-sm sm:w-[300px]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">
          Fiche de rendez-vous
        </span>
        <CalendarCheck size={16} strokeWidth={1.75} className="text-cyan" />
      </div>

      <p className="mt-4 font-display text-lg italic text-pine">
        Prochain créneau
      </p>
      <p className="mt-1 text-sm text-ink/60">
        Consultation le jour même pour les urgences dentaires.
      </p>

      <div className="mt-4 flex items-center justify-between rounded-2xl bg-linen/80 px-4 py-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink/40">
            Horaires
          </p>
          <p className="text-sm text-ink/80">Lun–Ven · 09h–19h</p>
        </div>
        <div className="h-8 w-px bg-line/80" />
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink/40">
            Samedi
          </p>
          <p className="text-sm text-ink/80">09h–14h</p>
        </div>
      </div>

      <a
        href={clinic.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-soft focus-ring anim-pulse-soft mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-pine py-2.5 text-sm text-porcelain hover:bg-ink"
      >
        <MessageCircle size={15} strokeWidth={1.75} />
        Réserver sur WhatsApp
      </a>
    </div>
  );
}
