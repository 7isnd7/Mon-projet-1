"use client";

import { PartyPopper, PenLine, ScanLine } from "lucide-react";
import { steps } from "@/lib/data";
import Reveal from "./Reveal";

const icons = [PartyPopper, PenLine, ScanLine];

export default function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-terracotta-dark">
            Simple comme bonjour
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Comment ça marche
          </h2>
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          <div
            className="pointer-events-none absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-charcoal/15 to-transparent md:block"
            aria-hidden
          />
          {steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={step.number} delay={i * 0.15}>
                <div className="relative flex flex-col items-center rounded-3xl bg-white p-7 text-center shadow-sm ring-1 ring-charcoal/5 sm:p-8">
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-cream-soft text-terracotta-dark">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="mt-4 font-serif text-sm font-bold text-gold">
                    Étape {step.number}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
