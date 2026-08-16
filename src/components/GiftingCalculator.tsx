"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Users2 } from "lucide-react";
import Reveal from "./Reveal";

const BOX_PRICE = 189;
const MIN_PARTICIPANTS = 1;
const MAX_PARTICIPANTS = 20;

export default function GiftingCalculator() {
  const [participants, setParticipants] = useState(6);

  const perPerson = useMemo(
    () => Math.max(BOX_PRICE / participants, 1),
    [participants]
  );

  const trackPercent =
    ((participants - MIN_PARTICIPANTS) /
      (MAX_PARTICIPANTS - MIN_PARTICIPANTS)) *
    100;

  return (
    <section id="cagnotte" className="relative bg-sage/10 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-sage-dark">
            Cagnotte groupée
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Combien de proches participent ?
          </h2>
          <p className="mt-4 text-balance text-charcoal-soft">
            Simulez le coût par personne du coffret complet (189€) selon le
            nombre de participants à la cagnotte.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 rounded-[2rem] bg-white p-6 shadow-lg ring-1 ring-charcoal/5 sm:p-10">
            <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-stretch sm:justify-between sm:gap-10">
              <div className="flex flex-1 flex-col justify-center">
                <label
                  htmlFor="participants"
                  className="flex items-center gap-2 text-sm font-semibold text-charcoal"
                >
                  <Users2 className="h-4 w-4 text-sage-dark" />
                  Nombre de participants
                </label>

                <div className="mt-4 flex items-center gap-4">
                  <span className="w-10 shrink-0 font-serif text-2xl font-bold text-sage-dark">
                    {participants}
                  </span>
                  <div className="relative flex-1 py-2">
                    <div className="h-2 w-full rounded-full bg-cream-soft">
                      <div
                        className="h-2 rounded-full bg-sage transition-[width]"
                        style={{ width: `${trackPercent}%` }}
                      />
                    </div>
                    <input
                      id="participants"
                      type="range"
                      min={MIN_PARTICIPANTS}
                      max={MAX_PARTICIPANTS}
                      value={participants}
                      onChange={(e) => setParticipants(Number(e.target.value))}
                      className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:-translate-y-2 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-sage [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-sage [&::-moz-range-thumb]:shadow-md"
                      aria-valuemin={MIN_PARTICIPANTS}
                      aria-valuemax={MAX_PARTICIPANTS}
                      aria-valuenow={participants}
                      aria-valuetext={`${participants} participants, ${perPerson.toFixed(0)} euros par personne`}
                    />
                  </div>
                  <span className="w-10 shrink-0 text-right text-sm text-charcoal-soft">
                    {MAX_PARTICIPANTS}+
                  </span>
                </div>

                <p className="mt-4 text-sm text-charcoal-soft">
                  Prix du coffret complet :{" "}
                  <span className="font-semibold text-charcoal">
                    {BOX_PRICE}€
                  </span>
                </p>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl bg-terracotta/10 px-8 py-6 text-center">
                <span className="text-xs font-semibold uppercase tracking-widest text-terracotta-dark">
                  Coût par personne
                </span>
                <motion.span
                  key={participants}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-1 font-serif text-4xl font-bold text-terracotta"
                >
                  {perPerson.toFixed(2)}€
                </motion.span>
                <span className="mt-1 text-sm text-charcoal-soft">
                  pour {participants} participant{participants > 1 ? "s" : ""}
                </span>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <a
                href="#faq"
                className="inline-flex items-center justify-center rounded-full bg-sage px-7 py-3.5 text-base font-semibold text-cream shadow-md transition-all hover:-translate-y-0.5 hover:bg-sage-dark"
              >
                Lancer ma cagnotte
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
