import { Heart, Mail } from "lucide-react";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 8h-2a2 2 0 0 0-2 2v10M8 12h6" />
      <path d="M14 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9" />
    </svg>
  );
}

const columns = [
  {
    title: "Produit",
    links: [
      { label: "Le Coffret 9 Mois", href: "#calendrier" },
      { label: "Comment ça marche", href: "#comment-ca-marche" },
      { label: "Cagnotte groupée", href: "#cagnotte" },
      { label: "Futures collections", href: "#collections" },
    ],
  },
  {
    title: "Aide",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Livraison", href: "#faq" },
      { label: "Contact", href: "mailto:bonjour@9moispourelle.fr" },
    ],
  },
  {
    title: "Légal",
    links: [
      { label: "Mentions légales", href: "#" },
      { label: "CGV", href: "#" },
      { label: "Confidentialité", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-cream-soft/60">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#top"
              className="flex items-center gap-2 font-serif text-lg font-semibold text-charcoal"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta text-cream">
                <Heart className="h-4 w-4" fill="currentColor" strokeWidth={0} />
              </span>
              9 Mois Pour Elle
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal-soft">
              Le coffret cadeau collaboratif qui accompagne chaque mois de
              grossesse, à offrir seul·e ou à plusieurs.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-charcoal transition-colors hover:bg-terracotta hover:text-cream"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-charcoal transition-colors hover:bg-terracotta hover:text-cream"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href="mailto:bonjour@9moispourelle.fr"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-charcoal transition-colors hover:bg-terracotta hover:text-cream"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold text-charcoal">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-charcoal-soft transition-colors hover:text-terracotta"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-charcoal/10 pt-6 text-sm text-charcoal-soft sm:flex-row">
          <p>© {new Date().getFullYear()} 9 Mois Pour Elle. Tous droits réservés.</p>
          <p>Fait avec ♥ pour les futures mamans et leurs proches.</p>
        </div>
      </div>
    </footer>
  );
}
