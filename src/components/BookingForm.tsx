"use client";

import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";
import {
  categories,
  clinic,
  openingHours,
  servicesBy,
  visio,
  type Category,
} from "@/lib/data";

type Mode = "cabinet" | "visio";

const field =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition-colors focus:border-ink focus:ring-1 focus:ring-ink";

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

function timeSlots(day: number, mode: Mode) {
  const step = mode === "visio" ? visio.minutes : 30;
  const slots: string[] = [];
  for (const [opens, closes] of openingHours[day]) {
    for (let min = toMinutes(opens); min + step <= toMinutes(closes); min += step) {
      slots.push(
        `${String(Math.floor(min / 60)).padStart(2, "0")}h${String(min % 60).padStart(2, "0")}`
      );
    }
  }
  return slots;
}

/** Prochains jours réservables, à partir de demain. */
function upcomingDays(today: string, mode: Mode) {
  if (!today) return [];
  const [y, m, d] = today.split("-").map(Number);
  const days: { label: string; day: number }[] = [];
  for (let i = 1; i <= 28; i++) {
    const date = new Date(y, m - 1, d + i);
    const day = date.getDay();
    if (openingHours[day].length === 0) continue;
    if (mode === "visio" && !visio.days.includes(day)) continue;
    days.push({
      day,
      label: date.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    });
  }
  return days;
}

const noSubscribe = () => () => {};
const getToday = () => {
  const n = new Date();
  return `${n.getFullYear()}-${n.getMonth() + 1}-${n.getDate()}`;
};

function Choice({
  name,
  checked,
  onChange,
  title,
  hint,
  rose = false,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  hint: string;
  rose?: boolean;
}) {
  return (
    <label
      className={`cursor-pointer rounded-2xl border border-line p-4 transition-colors hover:border-ink ${
        rose
          ? "has-checked:border-ink has-checked:bg-rose"
          : "has-checked:border-navy has-checked:bg-navy has-checked:text-porcelain"
      } has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink`}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span className="block text-base font-medium">{title}</span>
      <span className="mt-1 block text-sm opacity-75">{hint}</span>
    </label>
  );
}

export default function BookingForm() {
  const params = useSearchParams();
  const initialAct = params.get("soin") ?? "";
  const initialCategory: Category =
    params.get("type") === "esthetique" ? "esthetique" : "dentaire";

  const [category, setCategory] = useState<Category>(initialCategory);
  const [mode, setMode] = useState<Mode>(
    initialCategory === "esthetique" && !initialAct ? "visio" : "cabinet"
  );
  const [act, setAct] = useState(
    servicesBy(initialCategory).find((s) => s.slug === initialAct)?.name ?? ""
  );
  const [dayLabel, setDayLabel] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [link, setLink] = useState("");

  const today = useSyncExternalStore(noSubscribe, getToday, () => "");
  const days = upcomingDays(today, mode);
  const selected = days.find((d) => d.label === dayLabel);

  function changeCategory(next: Category) {
    setCategory(next);
    setAct("");
    changeMode(next === "esthetique" ? "visio" : "cabinet");
  }

  function changeMode(next: Mode) {
    setMode(next);
    setDayLabel("");
    setTime("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Bonjour, je souhaite prendre rendez-vous.",
      "",
      `Nom : ${name}`,
      `Téléphone : ${phone}`,
      `Pour : ${categories[category].label}${act ? `, ${act}` : ""}`,
      mode === "visio"
        ? `Format : consultation en ligne gratuite (${visio.minutes} min, vidéo WhatsApp)`
        : "Format : au cabinet",
      `Créneau souhaité : ${dayLabel} à ${time}`,
    ];
    if (note.trim()) lines.push(`Message : ${note.trim()}`);
    const url = `${clinic.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} onChange={() => setLink("")} className="space-y-8">
      <fieldset>
        <legend className="mb-3 text-base font-medium text-ink">
          Votre rendez-vous concerne
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <Choice
            name="category"
            checked={category === "dentaire"}
            onChange={() => changeCategory("dentaire")}
            title="Dentaire"
            hint="Soins, implants, bagues, enfants"
          />
          <Choice
            name="category"
            checked={category === "esthetique"}
            onChange={() => changeCategory("esthetique")}
            title="Esthétique"
            hint="Botox, filler, skinbooster"
            rose
          />
        </div>
      </fieldset>

      {category === "esthetique" && (
        <fieldset>
          <legend className="mb-3 text-base font-medium text-ink">
            Où souhaitez-vous consulter ?
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <Choice
              name="mode"
              checked={mode === "visio"}
              onChange={() => changeMode("visio")}
              title={`En ligne, ${visio.minutes} min gratuites`}
              hint={`Vidéo WhatsApp, ${visio.daysLabel}`}
              rose
            />
            <Choice
              name="mode"
              checked={mode === "cabinet"}
              onChange={() => changeMode("cabinet")}
              title="Au cabinet"
              hint="Examen sur place"
              rose
            />
          </div>
        </fieldset>
      )}

      <div>
        <label htmlFor="act" className="mb-1.5 block text-sm text-ink/80">
          Acte (facultatif)
        </label>
        <select id="act" value={act} onChange={(e) => setAct(e.target.value)} className={field}>
          <option value="">Je ne sais pas encore</option>
          {servicesBy(category).map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-[1.6fr_1fr]">
        <div>
          <label htmlFor="day" className="mb-1.5 block text-sm text-ink/80">
            Jour souhaité
          </label>
          <select
            id="day"
            required
            value={dayLabel}
            onChange={(e) => {
              setDayLabel(e.target.value);
              setTime("");
            }}
            className={field}
          >
            <option value="">Choisir un jour</option>
            {days.map((d) => (
              <option key={d.label}>{d.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="time" className="mb-1.5 block text-sm text-ink/80">
            Heure
          </label>
          <select
            id="time"
            required
            disabled={!selected}
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={`${field} disabled:bg-linen disabled:text-ink/80`}
          >
            <option value="">{selected ? "Choisir" : "Jour d'abord"}</option>
            {selected && timeSlots(selected.day, mode).map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm text-ink/80">
            Nom complet
          </label>
          <input
            id="name"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm text-ink/80">
            Téléphone (WhatsApp)
          </label>
          <input
            id="phone"
            type="tel"
            required
            autoComplete="tel"
            pattern="[0-9+ .\-]{9,}"
            title="Numéro de téléphone, par exemple 06 12 34 56 78"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={field}
          />
        </div>
      </div>

      <div>
        <label htmlFor="note" className="mb-1.5 block text-sm text-ink/80">
          Précisions (facultatif)
        </label>
        <textarea
          id="note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className={field}
        />
      </div>

      <div>
        <button
          type="submit"
          className="btn-soft focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-4 text-base text-porcelain hover:bg-pine sm:w-auto"
        >
          <MessageCircle size={17} strokeWidth={1.75} />
          Envoyer ma demande
        </button>
        <p className="mt-3 text-sm text-ink/80" role="status">
          {link ? (
            <>
              WhatsApp s&apos;ouvre avec votre demande : appuyez sur envoyer pour la
              transmettre.{" "}
              <a href={link} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">
                Rien ne s&apos;ouvre ?
              </a>
            </>
          ) : (
            "Votre demande part sur WhatsApp. Le cabinet vous confirme le créneau en réponse."
          )}
        </p>
      </div>
    </form>
  );
}
