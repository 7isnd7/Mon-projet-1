"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { futureCollections } from "@/lib/data";
import Reveal from "./Reveal";

export default function FutureCollections() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollBy(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 320, behavior: "smooth" });
  }

  return (
    <section id="collections" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">
              À venir
            </p>
            <h2 className="mt-3 max-w-xl text-balance font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              De nouvelles collections pour chaque grande étape
            </h2>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Voir la collection précédente"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Voir la collection suivante"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>

        <div
          ref={scrollerRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {futureCollections.map((collection, i) => (
            <Reveal
              key={collection.id}
              delay={i * 0.1}
              className="w-[85%] shrink-0 snap-start sm:w-[360px]"
            >
              <div className="flex h-full flex-col rounded-3xl bg-gradient-to-br from-white to-cream-soft p-7 shadow-sm ring-1 ring-charcoal/5">
                <span className="text-4xl" aria-hidden>
                  {collection.emoji}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">
                  {collection.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-soft">
                  {collection.description}
                </p>
                <span className="mt-5 inline-flex w-fit items-center rounded-full bg-gold/15 px-3.5 py-1.5 text-xs font-semibold text-gold">
                  {collection.status}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
