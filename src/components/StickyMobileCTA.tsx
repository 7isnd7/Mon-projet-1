"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-charcoal/10 bg-cream/95 p-3 backdrop-blur-md [padding-bottom:calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden"
        >
          <a
            href="#calendrier"
            className="flex-1 rounded-full bg-terracotta py-3 text-center text-sm font-semibold text-cream shadow-md"
          >
            Découvrir le Coffret
          </a>
          <a
            href="#cagnotte"
            className="flex-1 rounded-full border-2 border-sage py-3 text-center text-sm font-semibold text-sage-dark"
          >
            Créer une Cagnotte
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
