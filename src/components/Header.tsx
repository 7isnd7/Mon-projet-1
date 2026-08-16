"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart } from "lucide-react";

const navLinks = [
  { href: "#calendrier", label: "Le Calendrier" },
  { href: "#comment-ca-marche", label: "Comment ça marche" },
  { href: "#cagnotte", label: "Cagnotte" },
  { href: "#collections", label: "Collections" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(44,44,44,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2 font-serif text-lg font-semibold tracking-tight text-charcoal"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta text-cream">
            <Heart className="h-4 w-4" fill="currentColor" strokeWidth={0} />
          </span>
          9 Mois Pour Elle
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal-soft transition-colors hover:text-terracotta"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#calendrier"
            className="rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-cream transition-transform hover:scale-105 hover:bg-terracotta"
          >
            Découvrir le coffret
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal lg:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden bg-cream/95 backdrop-blur-md lg:hidden"
            aria-label="Navigation mobile"
          >
            <div className="flex flex-col gap-1 px-5 pb-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-charcoal-soft transition-colors hover:bg-cream-soft hover:text-terracotta"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#calendrier"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-charcoal px-5 py-3 text-center text-sm font-semibold text-cream"
              >
                Découvrir le coffret
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
