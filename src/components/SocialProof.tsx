"use client";

import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import Reveal from "./Reveal";

export default function SocialProof() {
  return (
    <section className="relative bg-charcoal py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold-soft">
            Ils/Elles nous font confiance
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-cream sm:text-4xl">
            Des moments qui comptent
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12}>
              <figure className="flex h-full flex-col rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                <div
                  className="flex gap-1 text-gold"
                  aria-label={`${t.rating} étoiles sur 5`}
                >
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-cream/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-serif text-base font-semibold text-cream">
                    {t.name}
                  </p>
                  <p className="text-sm text-cream/60">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
