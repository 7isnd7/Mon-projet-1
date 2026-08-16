import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "9 Mois Pour Elle — Le coffret cadeau de grossesse à offrir à plusieurs",
  description:
    "Un coffret calendrier de 9 mois pour accompagner une future maman, box après box. Petits cadeaux, mots doux personnalisés et grandes surprises partenaires — à offrir seul·e ou en cagnotte entre proches.",
  keywords: [
    "cadeau grossesse",
    "coffret naissance",
    "calendrier grossesse",
    "cadeau future maman",
    "cagnotte grossesse",
  ],
  openGraph: {
    title: "9 Mois Pour Elle — Le coffret cadeau de grossesse à offrir à plusieurs",
    description:
      "Un coffret calendrier de 9 mois, une box par mois de grossesse, à personnaliser à plusieurs.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${jakarta.variable} ${caveat.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-sans">
        {children}
      </body>
    </html>
  );
}
