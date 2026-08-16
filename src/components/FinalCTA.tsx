"use client";

import Reveal from "./Reveal";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-terracotta py-20 sm:py-24">
      <div
        className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-charcoal/10 blur-2xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="text-balance font-serif text-3xl font-semibold text-cream sm:text-4xl">
            Prêt·e à accompagner 9 mois de bonheur ?
          </h2>
          <p className="mt-4 text-balance text-cream/90">
            Créez votre cagnotte en quelques minutes, ou offrez le coffret
            complet dès aujourd&apos;hui.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#calendrier"
              className="inline-flex items-center justify-center rounded-full bg-cream px-7 py-3.5 text-base font-semibold text-terracotta-dark shadow-lg transition-transform hover:-translate-y-0.5 hover:scale-105"
            >
              Découvrir le Coffret
            </a>
            <a
              href="#cagnotte"
              className="inline-flex items-center justify-center rounded-full border-2 border-cream/70 px-7 py-3.5 text-base font-semibold text-cream transition-all hover:-translate-y-0.5 hover:bg-cream/10"
            >
              Créer une Cagnotte Groupée
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
