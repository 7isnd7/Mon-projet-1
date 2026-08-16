"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Sparkles, Users } from "lucide-react";
import { monthBoxes } from "@/lib/data";

const accentStyles: Record<string, string> = {
  terracotta: "bg-terracotta/90 text-cream",
  sage: "bg-sage/90 text-cream",
  cream: "bg-cream-soft text-charcoal",
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 16);
    rotateX.set(-py * 16);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const transform = useMotionTemplate`perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream pt-10 pb-20 sm:pt-16 sm:pb-28"
    >
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-sage/25 blur-3xl animate-float-slow"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 top-40 h-72 w-72 rounded-full bg-terracotta/20 blur-3xl animate-float"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-white/60 px-4 py-1.5 text-sm font-medium text-terracotta-dark"
          >
            <Sparkles className="h-4 w-4" />
            Le cadeau de grossesse qui se construit à plusieurs
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance font-serif text-4xl font-semibold leading-[1.1] text-charcoal sm:text-5xl lg:text-[3.4rem]"
          >
            9 mois de grossesse,{" "}
            <span className="gold-shimmer">9 box de douceur</span> à offrir
            ensemble
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-charcoal-soft"
          >
            Un coffret collaboratif : un petit cadeau, un mot doux personnalisé
            et une grande surprise partenaire à débloquer chaque mois. Idéal
            à offrir seul·e — ou en cagnotte à plusieurs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#calendrier"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-base font-semibold text-cream shadow-lg shadow-terracotta/25 transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-xl"
            >
              Découvrir le Coffret
              <span
                className="transition-transform group-hover:translate-x-1"
                aria-hidden
              >
                →
              </span>
            </a>
            <a
              href="#cagnotte"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-sage bg-white/50 px-7 py-3.5 text-base font-semibold text-sage-dark transition-all hover:-translate-y-0.5 hover:bg-sage hover:text-cream"
            >
              <Users className="h-5 w-5" />
              Créer une Cagnotte Groupée
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex items-center gap-6 text-sm text-charcoal-soft"
          >
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-semibold text-charcoal">
                4.9/5
              </span>
              <span>note moyenne</span>
            </div>
            <div className="h-8 w-px bg-charcoal/15" aria-hidden />
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-semibold text-charcoal">
                2 400+
              </span>
              <span>cagnottes créées</span>
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-md perspective-[1200px]">
          <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transform, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-square w-full rounded-[2.5rem] bg-white/70 p-5 shadow-2xl shadow-charcoal/10 ring-1 ring-charcoal/5 backdrop-blur-sm"
          >
            <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-2.5">
              {monthBoxes.map((box, i) => (
                <motion.div
                  key={box.month}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.05, duration: 0.4 }}
                  style={{ transform: "translateZ(20px)" }}
                  className={`flex flex-col items-center justify-center rounded-2xl ${accentStyles[box.accent]} shadow-sm`}
                >
                  <span className="font-serif text-lg font-bold sm:text-xl">
                    {box.month}
                  </span>
                </motion.div>
              ))}
            </div>
            <div
              style={{ transform: "translateZ(40px)" }}
              className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-cream text-center shadow-lg ring-4 ring-white"
            >
              <span className="font-serif text-[0.65rem] font-bold uppercase leading-tight tracking-wide text-charcoal">
                9 Mois
                <br />
                Pour Elle
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-charcoal/5 sm:-left-8"
          >
            <p className="font-handwritten text-xl text-terracotta-dark">
              On pense fort à toi 💛
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
