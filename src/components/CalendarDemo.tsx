"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Heart, QrCode, X } from "lucide-react";
import { monthBoxes, type MonthBox } from "@/lib/data";
import Reveal from "./Reveal";

const accentBg: Record<string, string> = {
  terracotta: "bg-terracotta text-cream",
  sage: "bg-sage text-cream",
  cream: "bg-cream-soft text-charcoal",
};

const accentRing: Record<string, string> = {
  terracotta: "ring-terracotta/40 hover:ring-terracotta",
  sage: "ring-sage/40 hover:ring-sage",
  cream: "ring-charcoal/10 hover:ring-gold",
};

export default function CalendarDemo() {
  const [openMonth, setOpenMonth] = useState<MonthBox | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!openMonth) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMonth(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [openMonth]);

  return (
    <section id="calendrier" className="relative bg-cream-soft/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-sage-dark">
            Le coffret en démo
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            9 box à ouvrir, un mois à la fois
          </h2>
          <p className="mt-4 text-balance text-charcoal-soft">
            Cliquez sur une case pour découvrir ce qui attend la future maman :
            un petit cadeau, un mot doux personnalisé, et un grand cadeau
            partenaire à débloquer par QR code.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-5 md:gap-6">
          {monthBoxes.map((box, i) => (
            <Reveal key={box.month} delay={i * 0.04} y={16}>
              <motion.button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setOpenMonth(box);
                }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                className={`group relative flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-2xl sm:rounded-3xl ${accentBg[box.accent]} p-3 text-center shadow-md ring-2 transition-all ${accentRing[box.accent]} sm:p-5`}
                aria-haspopup="dialog"
              >
                <span className="font-serif text-2xl font-bold sm:text-4xl">
                  {box.month}
                </span>
                <span className="hidden text-xs font-medium leading-tight opacity-90 sm:block sm:text-sm">
                  {box.title}
                </span>
                <span className="absolute inset-x-3 bottom-2 h-[2px] origin-left scale-x-0 rounded-full bg-gold transition-transform duration-300 group-hover:scale-x-100 sm:inset-x-4" />
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openMonth && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-charcoal/60 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenMonth(null)}
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="month-modal-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 60, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-cream p-6 shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpenMonth(null)}
                aria-label="Fermer"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream-soft text-charcoal transition-colors hover:bg-terracotta hover:text-cream"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-3">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl font-serif text-xl font-bold ${accentBg[openMonth.accent]}`}
                >
                  {openMonth.month}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-sage-dark">
                    Mois {openMonth.month}
                  </p>
                  <h3
                    id="month-modal-title"
                    className="font-serif text-xl font-semibold text-charcoal"
                  >
                    {openMonth.title}
                  </h3>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-charcoal/5"
                >
                  <div className="flex items-center gap-2 text-terracotta-dark">
                    <Gift className="h-5 w-5" />
                    <p className="text-sm font-semibold">Le Petit Cadeau</p>
                  </div>
                  <p className="mt-1.5 text-charcoal-soft">
                    {openMonth.petitCadeau}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-charcoal/5"
                >
                  <div className="flex items-center gap-2 text-sage-dark">
                    <Heart className="h-5 w-5" />
                    <p className="text-sm font-semibold">
                      Le Mot Doux (personnalisable)
                    </p>
                  </div>
                  <p className="mt-2 font-handwritten text-xl leading-snug text-charcoal">
                    “{openMonth.motDoux}”
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-4 rounded-2xl bg-charcoal p-4 text-cream shadow-sm"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-cream">
                    <QrCode className="h-9 w-9 text-charcoal" />
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-gold-soft">
                      Le Gros Cadeau Partenaire
                    </p>
                    <p className="mt-1 text-sm text-cream/85">
                      {openMonth.grosCadeau} — à débloquer en scannant le QR
                      code sur la box.
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
