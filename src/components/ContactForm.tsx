"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { clinic } from "@/lib/data";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = encodeURIComponent(
      `Bonjour, je suis ${name || "un(e) patient(e)"}.\n\n${message}`
    );
    window.open(`${clinic.whatsapp}?text=${text}`, "_blank");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-ink/70">
          Nom
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="focus-ring w-full rounded-2xl border border-line/80 bg-porcelain/60 px-4 py-3 text-sm text-ink transition-colors placeholder:text-ink/30 focus:border-pine/40 focus:bg-white"
          placeholder="Votre nom"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-ink/70">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          className="focus-ring w-full rounded-2xl border border-line/80 bg-porcelain/60 px-4 py-3 text-sm text-ink transition-colors placeholder:text-ink/30 focus:border-pine/40 focus:bg-white"
          placeholder="vous@exemple.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-ink/70">
          Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={4}
          className="focus-ring w-full rounded-2xl border border-line/80 bg-porcelain/60 px-4 py-3 text-sm text-ink transition-colors placeholder:text-ink/30 focus:border-pine/40 focus:bg-white"
          placeholder="Décrivez votre demande…"
        />
      </div>
      <button
        type="submit"
        className="btn-soft focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-pine px-6 py-3.5 text-sm text-porcelain hover:bg-ink sm:w-auto"
      >
        <Send size={15} strokeWidth={1.75} />
        Envoyer via WhatsApp
      </button>
      {sent && (
        <p className="text-sm text-pine">
          WhatsApp s&apos;ouvre dans un nouvel onglet avec votre message pré-rempli.
        </p>
      )}
    </form>
  );
}
