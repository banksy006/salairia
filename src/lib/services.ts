// Offres payantes de Salairia (9 décembre 2026). Un seul moule pour toutes :
// page d'offre → questionnaire → paiement Stripe Checkout → dossier transmis
// à l'équipe par le webhook → livraison. Aucune demande n'arrive sans paiement.
// Le traitement est manuel tant qu'une offre n'a pas prouvé qu'elle se vend ;
// on n'automatise que ce qui se vend. Ajouter une offre = ajouter une entrée
// ici et une page sous /services.
//
// Ce fichier est importé côté client (formulaire) et côté serveur (route
// /api/services/demande, qui valide les réponses contre ces mêmes champs).
//
// Prix : micro-entreprise en franchise de TVA (art. 293 B du CGI, voir les
// mentions légales). Le prix affiché est le prix payé, sans TVA à ajouter.

export type ChampType = "texte" | "choix" | "cases" | "long";

export interface Champ {
  id: string;
  label: string;
  type: ChampType;
  aide?: string;
  placeholder?: string;
  options?: readonly string[];
  requis?: boolean;
}

export interface Service {
  slug: string;
  nom: string;
  // Libellé court pour les cartes, le pied de page et les boutons.
  court: string;
  cible: string;
  accroche: string;
  // Prix affiché et sa valeur pour les données structurées.
  prix: string;
  prixValeur: number;
  prixMention: string;
  delai: string;
  livrable: readonly string[];
  // Ce que le demandeur doit envoyer en réponse au mail de confirmation.
  pieces: string;
  // Montant facturé par Stripe, en centimes. Doit correspondre à prixValeur.
  montantCentimes: number;
  // Abonnement mensuel (veille) : période d'essai en jours avant le premier
  // prélèvement. Absent pour un paiement unique.
  abonnement?: { essaiJours: number };
  champs: readonly Champ[];
}

const SITUATIONS_CARRIERE = [
  "Jobs d'été ou petits boulots étudiants",
  "Apprentissage ou alternance",
  "Service national",
  "Chômage",
  "Arrêt maladie long ou accident du travail",
  "Maternité ou enfants élevés",
  "Congé parental",
  "Activité partielle (chômage partiel) depuis 2020",
  "Invalidité",
  "Travail à l'étranger",
  "Plusieurs régimes (fonction publique, indépendant, agricole)",
] as const;

export const SERVICES = {
  "controle-fiche-de-paie": {
    slug: "controle-fiche-de-paie",
    nom: "Contrôle de ta fiche de paie",
    court: "Contrôle de fiche de paie",
    cible: "Salariés",
    accroche: "On reprend ta fiche de paie ligne par ligne : SMIC, minimum de ta convention collective, heures supplémentaires, cotisations.",
    prix: "19 €",
    prixValeur: 19,
    montantCentimes: 1900,
    prixMention: "par fiche de paie contrôlée",
    delai: "48 h ouvrées",
    livrable: [
      "Un relevé écrit, ligne par ligne : chaque montant de ta fiche recalculé, avec l'écart quand il y en a un",
      "Le minimum publié par ta convention collective pour la classification que tu indiques, avec le lien vers le texte",
      "La source officielle de chaque règle utilisée, et un modèle de courrier type à adapter",
    ],
    pieces: "ta fiche de paie (PDF ou photo lisible), après avoir masqué ton numéro de Sécurité sociale",
    champs: [
      { id: "mois", label: "Mois de la fiche de paie à contrôler", type: "texte", placeholder: "Novembre 2026", requis: true },
      { id: "convention", label: "Convention collective", type: "texte", aide: "Elle figure en haut de ta fiche de paie (nom ou numéro IDCC). Laisse vide si tu ne la trouves pas.", placeholder: "Ex. : Hôtels, cafés, restaurants (IDCC 1979)" },
      { id: "poste", label: "Poste et classification", type: "texte", aide: "L'intitulé du poste et, si tu les as, le niveau, l'échelon ou le coefficient.", placeholder: "Ex. : serveur, niveau II échelon 1", requis: true },
      { id: "temps", label: "Temps de travail", type: "choix", options: ["Temps plein (35 h)", "Temps plein avec heures supplémentaires régulières", "Temps partiel", "Forfait jours", "Je ne sais pas"], requis: true },
      { id: "doutes", label: "Ce qui te fait douter", type: "cases", options: ["Salaire de base", "Heures supplémentaires", "Primes", "Congés payés", "Absence ou arrêt maladie", "Net à payer", "Je veux juste une vérification complète"] },
      { id: "message", label: "Précisions utiles", type: "long", aide: "Ancienneté, changement récent de poste ou d'horaires, question précise…" },
    ],
  },
  "veille-paie": {
    slug: "veille-paie",
    nom: "Veille paie selon ta convention collective",
    court: "Veille paie",
    cible: "Employeurs et gestionnaires de paie",
    accroche: "Une alerte par mail à chaque changement qui touche tes fiches de paie : SMIC, plafond de la Sécurité sociale, cotisations et minima de ta branche.",
    prix: "9,90 €",
    prixValeur: 9.9,
    montantCentimes: 990,
    abonnement: { essaiJours: 30 },
    prixMention: "par mois, sans engagement, premier mois offert",
    delai: "le jour de la publication officielle",
    livrable: [
      "Une alerte le jour où un texte paraît au Journal officiel, avec sa date d'effet",
      "Les montants prêts à saisir : nouveau minimum par coefficient, SMIC, plafonds, taux",
      "Le lien vers le texte officiel, pour chaque chiffre",
    ],
    pieces: "rien de plus : ton questionnaire suffit pour paramétrer ta veille",
    champs: [
      { id: "convention", label: "Convention collective appliquée", type: "texte", aide: "Nom ou numéro IDCC. Plusieurs conventions ? Indique-les toutes.", placeholder: "Ex. : Bâtiment ouvriers jusqu'à 10 salariés (IDCC 1596)", requis: true },
      { id: "effectif", label: "Nombre de salariés", type: "choix", options: ["1 à 10", "11 à 49", "50 et plus", "Je gère la paie de plusieurs entreprises"], requis: true },
      { id: "outil", label: "Comment la paie est-elle faite aujourd'hui ?", type: "choix", options: ["Logiciel de paie", "Expert-comptable", "Tableur ou à la main", "Autre"], requis: true },
      { id: "particularites", label: "Ce qui te concerne", type: "cases", options: ["Salariés au SMIC ou proches du SMIC", "Apprentis ou contrats de professionnalisation", "Temps partiel", "Cadres au forfait jours", "Alsace-Moselle", "Titres-restaurant"] },
      { id: "message", label: "Ce que tu veux absolument ne pas rater", type: "long" },
    ],
  },
  "verification-releve-de-carriere": {
    slug: "verification-releve-de-carriere",
    nom: "Vérification de ton relevé de carrière",
    court: "Vérification du relevé de carrière",
    cible: "Futurs retraités",
    accroche: "On relit ton relevé de carrière année par année : trimestres manquants, périodes oubliées, justificatifs à réunir avant de demander ta retraite.",
    prix: "39 €",
    prixValeur: 39,
    montantCentimes: 3900,
    prixMention: "par relevé de carrière vérifié",
    delai: "48 h ouvrées",
    livrable: [
      "Un tableau année par année : trimestres reportés, trimestres que donne la règle officielle, écart",
      "Pour chaque écart : la règle citée avec sa source et le type de justificatif que demandent les caisses",
      "La procédure officielle de mise à jour du relevé, étape par étape",
    ],
    pieces: "ton relevé de carrière (téléchargeable gratuitement sur info-retraite.fr), après avoir masqué ton numéro de Sécurité sociale",
    champs: [
      { id: "naissance", label: "Année de naissance", type: "texte", placeholder: "1966", requis: true },
      { id: "depart", label: "Départ à la retraite envisagé", type: "choix", options: ["Dans moins d'un an", "Dans 1 à 3 ans", "Dans plus de 3 ans", "Je ne sais pas encore"], requis: true },
      { id: "situations", label: "Les situations que tu as connues", type: "cases", options: SITUATIONS_CARRIERE },
      { id: "message", label: "Ce que tu as déjà repéré", type: "long", aide: "Années vides, employeur absent, salaire qui te semble faux…" },
    ],
  },
} as const satisfies Record<string, Service>;

export type ServiceSlug = keyof typeof SERVICES;

export const SERVICES_LISTE: readonly Service[] = Object.values(SERVICES);

export function isServiceSlug(v: unknown): v is ServiceSlug {
  return typeof v === "string" && v in SERVICES;
}

export { SITUATIONS_CARRIERE };
