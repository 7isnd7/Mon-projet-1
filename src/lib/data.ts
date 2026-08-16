export type MonthBox = {
  month: number;
  title: string;
  petitCadeau: string;
  motDoux: string;
  grosCadeau: string;
  accent: "terracotta" | "sage" | "cream";
};

export const monthBoxes: MonthBox[] = [
  {
    month: 1,
    title: "Le début de l'aventure",
    petitCadeau: "Tisane bio \"douceur du 1er trimestre\"",
    motDoux:
      "On vient d'apprendre la nouvelle et on est déjà fou/folle de vous deux. Que cette aventure soit pleine de douceur.",
    grosCadeau: "Coffret bien-être offert par notre partenaire spa",
    accent: "terracotta",
  },
  {
    month: 2,
    title: "Les premiers secrets",
    petitCadeau: "Carte à gratter \"mon premier secret\"",
    motDoux:
      "Garder le secret est difficile mais on savoure chaque instant en pensant à vous. Prenez soin de vous.",
    grosCadeau: "Séance de photographie prénatale",
    accent: "sage",
  },
  {
    month: 3,
    title: "Le soulagement",
    petitCadeau: "Huile de massage apaisante",
    motDoux:
      "Le premier trimestre touche à sa fin, quel soulagement ! On célèbre ça avec vous, de tout cœur.",
    grosCadeau: "Bon d'achat vêtements de grossesse",
    accent: "cream",
  },
  {
    month: 4,
    title: "Les premiers mouvements",
    petitCadeau: "Carnet \"petits coups de pied\"",
    motDoux:
      "Sentir bébé bouger pour la première fois doit être magique. On imagine votre sourire d'ici.",
    grosCadeau: "Coussin de grossesse ergonomique",
    accent: "terracotta",
  },
  {
    month: 5,
    title: "La moitié du chemin",
    petitCadeau: "Bougie parfumée \"cocon\"",
    motDoux:
      "À mi-chemin déjà ! Bébé grandit, et vous aussi vous vous épanouissez. Bravo pour ce beau parcours.",
    grosCadeau: "Album photo personnalisé de grossesse",
    accent: "sage",
  },
  {
    month: 6,
    title: "Le nid se prépare",
    petitCadeau: "Mini plaid tricoté pour bébé",
    motDoux:
      "On a hâte de voir la chambre de bébé prendre forme. Dites-nous si vous avez besoin d'un coup de main !",
    grosCadeau: "Bon d'achat déco chambre bébé",
    accent: "cream",
  },
  {
    month: 7,
    title: "Le compte à rebours",
    petitCadeau: "Baume anti-vergetures naturel",
    motDoux:
      "Plus que quelques semaines ! Vous êtes une maman incroyable, et bébé a beaucoup de chance.",
    grosCadeau: "Séance de préparation à l'accouchement",
    accent: "terracotta",
  },
  {
    month: 8,
    title: "La valise se prépare",
    petitCadeau: "Trousse de toilette maternité",
    motDoux:
      "Le grand jour approche à grands pas. On pense fort à vous et on sera là, quoi qu'il arrive.",
    grosCadeau: "Kit maternité premium (partenaire)",
    accent: "sage",
  },
  {
    month: 9,
    title: "L'arrivée",
    petitCadeau: "Body brodé \"bienvenue au monde\"",
    motDoux:
      "C'est le moment tant attendu ! Toute notre équipe vous envoie amour et courage pour cette dernière ligne droite.",
    grosCadeau: "Séance photo naissance offerte",
    accent: "cream",
  },
];

export type FutureCollection = {
  id: string;
  title: string;
  description: string;
  status: string;
  emoji: string;
};

export const futureCollections: FutureCollection[] = [
  {
    id: "futur-papa",
    title: "Futur Papa",
    description:
      "Un coffret complice pensé pour accompagner les futurs papas, mois après mois, jusqu'au jour J.",
    status: "Bientôt disponible",
    emoji: "🤍",
  },
  {
    id: "premiere-annee",
    title: "1ère Année de Bébé",
    description:
      "12 box pour célébrer chaque mois de la première année de bébé, entre souvenirs et petites surprises.",
    status: "En préparation",
    emoji: "🌿",
  },
  {
    id: "mariage",
    title: "Compte à Rebours Mariage",
    description:
      "Un calendrier collaboratif pour accompagner les futurs mariés jusqu'à leur grand jour.",
    status: "À venir en 2026",
    emoji: "💍",
  },
];

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    question: "Combien de temps prend la livraison du coffret ?",
    answer:
      "Le coffret principal est livré en 3 à 5 jours ouvrés partout en France métropolitaine. Les grands cadeaux partenaires (débloqués via QR code) sont ensuite expédiés directement par nos partenaires, généralement sous 5 à 10 jours après activation.",
  },
  {
    question: "Comment fonctionne la cagnotte groupée ?",
    answer:
      "Vous créez une cagnotte en quelques clics, la partagez avec la famille et les amis par lien ou QR code, et chacun contribue le montant de son choix. Une fois l'objectif atteint (ou à la date choisie), le coffret et les mots doux personnalisés sont automatiquement préparés et expédiés.",
  },
  {
    question: "Quelle est la qualité des cadeaux partenaires ?",
    answer:
      "Tous nos partenaires sont sélectionnés avec soin pour leur qualité et leur engagement (produits français, artisanaux ou éco-responsables). Chaque grand cadeau est testé et validé par notre équipe avant d'intégrer une box.",
  },
  {
    question: "Peut-on personnaliser les mots doux après l'achat ?",
    answer:
      "Oui, tant que la box du mois correspondant n'a pas encore été scellée pour expédition. Chaque contributeur reçoit un lien privé pour rédiger ou modifier son message à tout moment via son espace personnel.",
  },
  {
    question: "Que se passe-t-il si la grossesse a déjà commencé ?",
    answer:
      "Aucun souci ! Vous pouvez démarrer le calendrier au mois en cours : les box précédentes peuvent être groupées et envoyées en \"rattrapage\" avec le premier envoi, pour que rien ne soit manqué.",
  },
  {
    question: "Les paiements groupés sont-ils sécurisés ?",
    answer:
      "Oui, tous les paiements transitent par un prestataire certifié PCI-DSS. Chaque contributeur reçoit une confirmation immédiate, et l'organisateur de la cagnotte a une vue transparente sur les montants collectés.",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Camille & les copines",
    role: "Cagnotte à 8 personnes",
    quote:
      "On a organisé la cagnotte à 8 en 10 minutes. Ma sœur a pleuré en ouvrant chaque box, c'était le cadeau parfait à plusieurs.",
    rating: 5,
  },
  {
    name: "Julien",
    role: "Futur papa, offert par ses parents",
    quote:
      "Les messages personnalisés chaque mois ont vraiment marqué ma femme. Un cadeau qui dure dans le temps, pas juste un jour.",
    rating: 5,
  },
  {
    name: "Léa",
    role: "Future maman",
    quote:
      "Recevoir une box par mois avec les mots de mes proches, c'était exactement le soutien dont j'avais besoin pendant ma grossesse.",
    rating: 5,
  },
];

export const steps = [
  {
    number: "01",
    title: "Choisissez ou créez la cagnotte",
    description:
      "Sélectionnez le coffret 9 mois et invitez famille et amis à contribuer, chacun à son rythme et selon son budget.",
  },
  {
    number: "02",
    title: "Personnalisez les mots doux",
    description:
      "Chaque contributeur écrit un message pour un ou plusieurs mois, à découvrir en même temps que la box correspondante.",
  },
  {
    number: "03",
    title: "La future maman scanne ses QR codes",
    description:
      "Chaque mois, elle ouvre sa box, lit ses mots doux et scanne le QR code pour révéler et recevoir le grand cadeau partenaire.",
  },
];
