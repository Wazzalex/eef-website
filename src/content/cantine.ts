/**
 * ============================================================
 *  CONTENU DE LA PAGE « LA CANTINE »
 * ============================================================
 *
 *  L'association cantine des Adrets est l'invitée du site de l'EEF :
 *  elle a sa page (/cantine/), un bandeau « Ce midi à la cantine » sur
 *  l'accueil et ses rendez-vous dans l'agenda commun (voir `seasons`
 *  dans site.ts, champ `org: "cantine"`).
 *
 *  LES MENUS : à mettre à jour à chaque période (entre deux vacances).
 *  Le site affiche tout seul la semaine en cours, et le menu du jour
 *  sur l'accueil : il suffit d'ajouter les semaines ci-dessous.
 *   - date    : jour au format AAAA-MM-JJ (ex : "2026-12-07")
 *   - starter : entrée · main : plat · dessert : fromage / dessert
 *   - veggie  : true = repas végétarien
 *   - local   : true = laitage de la ferme de la Belle Étoile (Theys)
 *   - note    : précision (facultatif), ex : « Menu à confirmer »
 *  Écrire chaque plat simplement, avec une majuscule au début et
 *  des virgules entre les éléments (« Poulet coco, riz, brocolis »).
 */

/** Adresse e-mail de l'association cantine. Vide = les messages vont à l'EEF, qui transmet. */
export const CANTINE_EMAIL = "";

export const cantine = {
  name: "Association cantine",
  shortName: "Cantine",
  village: "Les Adrets-en-Belledonne",
};

export interface MenuDay {
  date: string;
  starter?: string;
  main: string;
  dessert?: string;
  veggie?: boolean;
  local?: boolean;
  note?: string;
}

/** Période sans cantine (vacances scolaires). */
export interface Holiday {
  name: string;
  /** Premier jour sans cantine (AAAA-MM-JJ). */
  from: string;
  /** Jour de reprise de la cantine (AAAA-MM-JJ). */
  until: string;
}

export const holidays: Holiday[] = [
  { name: "Vacances de Noël", from: "2026-12-19", until: "2027-01-04" },
];

/** Menus du 1er trimestre 2026-2027 (novembre – décembre). Source : menus de l'association cantine. */
export const menus: MenuDay[] = [
  // Semaine du 2 novembre
  { date: "2026-11-02", starter: "Endives, noix, comté", main: "Sauté de porc sauce crème aux champignons, tagliatelles", dessert: "Compote" },
  { date: "2026-11-03", starter: "Velouté de légumes", main: "Pizza végétarienne", dessert: "Fromage blanc, coulis de fruits", veggie: true },
  { date: "2026-11-05", starter: "Coleslaw", main: "Jambon braisé, pommes de terre, carottes", dessert: "Tomme de Savoie, poire" },
  { date: "2026-11-06", starter: "Salade verte, graines de courge", main: "Filet de colin sauce citronnée, riz, brocolis", dessert: "Yaourt au miel", local: true },
  // Semaine du 9 novembre
  { date: "2026-11-09", starter: "Tartine de houmous", main: "Quenelles sauce tomate, riz", dessert: "Fromage blanc, crème de marron", veggie: true },
  { date: "2026-11-10", starter: "Salade de betteraves", main: "Couscous merguez et saucisses", dessert: "Crème au chocolat" },
  { date: "2026-11-12", starter: "Velouté de courge", main: "Nuggets de poulet, pommes de terre, haricots", dessert: "Yaourt aux fruits", local: true },
  { date: "2026-11-13", starter: "Carottes râpées", main: "Calamars à la romaine, boulgour", dessert: "Fromage" },
  // Semaine du 16 novembre
  { date: "2026-11-16", starter: "Salade verte", main: "Sauté de porc, lentilles, carottes", dessert: "Banane chantilly" },
  { date: "2026-11-17", starter: "Velouté de poireaux", main: "Saumon, purée de patates douces", dessert: "Compote" },
  { date: "2026-11-19", starter: "Salade de chou chinois aux pommes", main: "Dahl de lentilles, riz, légumes au curcuma", dessert: "Fromage, fruit de saison", veggie: true },
  { date: "2026-11-20", starter: "Carottes râpées", main: "Saucisson cuit, pommes de terre sautées, haricots verts", dessert: "Yaourt aux fruits", local: true },
  // Semaine du 23 novembre
  { date: "2026-11-23", starter: "Salade de betteraves", main: "Hachis parmentier", dessert: "Fromage, fruit" },
  { date: "2026-11-24", starter: "Endives, noix, pommes", main: "Sauté de porc, jardinière de légumes", dessert: "Tarte aux pommes" },
  { date: "2026-11-26", starter: "Velouté de butternut", main: "Bruschetta jambon, sauce tomate, reblochon", dessert: "Compote" },
  { date: "2026-11-27", starter: "Mâche, maïs", main: "Chili sin carne, riz", dessert: "Fromage blanc, coulis de fruits rouges", veggie: true, local: true },
  // Semaine du 30 novembre
  { date: "2026-11-30", starter: "Salade de haricots verts", main: "Diots, polenta", dessert: "Crème vanille" },
  { date: "2026-12-01", starter: "Mâche, croûtons, noix", main: "Gratin de chou-fleur et pommes de terre", dessert: "Yaourt aux fruits", veggie: true, local: true },
  { date: "2026-12-03", starter: "Endives, noix, tomme", main: "Paella de la mer", dessert: "Compote" },
  { date: "2026-12-04", starter: "Velouté de légumes", main: "Gratin de crozets aux épinards et lardons", dessert: "Fromage, fruit de saison" },
  // Semaine du 7 décembre
  { date: "2026-12-07", starter: "Salade verte", main: "Quiche lorraine, haricots verts, pommes de terre", dessert: "Fromage, fruit" },
  { date: "2026-12-08", starter: "Velouté de butternut", main: "Poulet coco, riz, brocolis", dessert: "Crème au chocolat" },
  { date: "2026-12-10", starter: "Salade de lentilles, carottes, noix", main: "Raviolis emmental-basilic, sauce tomate", dessert: "Yaourt aux fruits", veggie: true, local: true },
  { date: "2026-12-11", starter: "Carottes râpées", main: "Brandade de poisson", dessert: "Fromage blanc, crème de marron" },
  // Semaine du 14 décembre
  { date: "2026-12-14", starter: "Salade de betteraves", main: "Pâtes à la carbonara", dessert: "Yaourt, coulis de fruits", local: true },
  { date: "2026-12-15", starter: "Salade de pois chiches et olives", main: "Feuilleté au fromage", dessert: "Mousse au chocolat", veggie: true },
  { date: "2026-12-17", starter: "Velouté de poireaux", main: "Risotto chorizo et champignons", dessert: "Fromage, fruit" },
  { date: "2026-12-18", main: "Repas de Noël", note: "Menu de fête préparé avec le chef : surprise !" },
];

/* ------------------------------------------------------------
 *  TEXTES DE LA PAGE
 * ------------------------------------------------------------ */
export const cantineHero = {
  kicker: "La cantine · une page de l'association cantine des Adrets",
  title: "À la cantine, des repas faits maison et gérés par des parents.",
  /** Passage du titre surligné « au marqueur » (recopié à l'identique). */
  highlight: "faits maison",
  text: "L'association cantine choisit les menus avec le cuisinier, les fournisseurs et le prix du repas. L'an dernier, 17 465 repas ont été cuisinés sur place pour les enfants de l'école.",
  primaryCta: "Le menu de la semaine",
  secondaryCta: "Tarifs et inscriptions",
};

/** Qui fait quoi : les deux associations de parents de l'école. */
export const twoAssociations = [
  {
    org: "eef" as const,
    title: "École en Fête",
    text: "Organise les fêtes du village et finance les projets des classes : cirque, livres, sorties, classe verte.",
  },
  {
    org: "cantine" as const,
    title: "Association cantine",
    text: "Gère les repas de midi avec le cuisinier et anime l'année : semaine du goût, Halloween, Noël, Chandeleur, barbecue.",
  },
];

export const menuSection = {
  kicker: "Les menus",
  title: "Au menu cette semaine",
  nextWeekTitle: "Au menu la semaine prochaine",
  intro: "Fait maison, bio et local dès que possible, un repas végétarien chaque semaine.",
  veggieBadge: "Végétarien",
  todayBadge: "Aujourd'hui",
  localNote: "Laitage de la ferme de la Belle Étoile, à Theys",
  empty: "Le menu de cette semaine n'est pas encore en ligne : il arrive bientôt.",
};

export const commitments = {
  kicker: "Dans l'assiette",
  title: "Ce que l'association demande au cuisinier",
  items: [
    { icon: "maison", title: "Fait maison", text: "Des plats préparés sur place avec des produits de base : moins de sel, de colorants et de conservateurs." },
    { icon: "local", title: "Bio et local", text: "Dès que c'est possible. Les yaourts viennent de la ferme de la Belle Étoile, à Theys." },
    { icon: "vege", title: "Un repas végétarien", text: "Chaque semaine, comme le prévoit la loi EGAlim, avec légumes secs et céréales." },
    { icon: "saison", title: "Frais et de saison", text: "À chaque repas, au moins un fruit ou un légume frais et de saison." },
  ],
};

export const prices = {
  kicker: "Tarifs 2026-2027",
  title: "Le prix du repas",
  text: "Voté chaque année en juin par le conseil d'administration. Inscriptions et paiement en ligne sur HelloAsso.",
  items: [
    { value: "3,10 €", label: "Repas enfant" },
    { value: "4,10 €", label: "Repas enfant majoré" },
    { value: "5,00 €", label: "Adultes et extérieurs" },
  ],
  /** Lien HelloAsso de l'association cantine (vide = pas de bouton). */
  helloAssoUrl: "",
};

export const cantineBoard = {
  kicker: "Le conseil d'administration",
  title: "Rejoindre le CA de la cantine, sans obligation",
  text: "Une réunion tous les deux mois, à la cantine. Venez quand vous pouvez, et votez les grandes décisions, comme le prix du repas. Il manque encore une ou deux personnes pour le pointage des repas.",
  cta: "Je me propose",
  /** Titre de l'événement présélectionné dans le formulaire de contact. */
  contactEvent: "Conseil d'administration de la cantine",
  bureauTitle: "Le bureau 2026-2027",
  bureau: [
    { name: "Charlotte Gilleron", role: "Présidente" },
    { name: "Sylvain Becquet", role: "Vice-président" },
    { name: "Virginie Brunet Manquat", role: "Trésorière" },
    { name: "Claire Iemfre", role: "Vice-trésorière" },
    { name: "Laetitia Lesseur", role: "Secrétaire" },
    { name: "Gisèle Picholet", role: "Vice-secrétaire" },
  ],
};

/** Bandeau de l'accueil. */
export const lunchStrip = {
  label: "Ce midi à la cantine",
  labelOther: "à la cantine",
  cta: "Le menu de la semaine",
};
