/**
 * Repérage des points à vérifier sur un relevé de carrière (régime général).
 *
 * Règles lues le 9 décembre 2026 :
 * - service-public.gouv.fr, fiche F1761 « Durée d'assurance retraite du salarié
 *   du secteur privé » (vérifiée le 1er janvier 2026) : un trimestre est validé
 *   pour un revenu brut égal à 150 fois le SMIC horaire en vigueur au
 *   1er janvier, soit 1 803,00 € en 2026 ; 4 trimestres au plus par année
 *   civile ; de 1972 à 2013, le seuil était de 200 heures de SMIC ; maladie :
 *   1 trimestre par période de 60 jours d'indemnités journalières ; maternité :
 *   1 trimestre par période de 90 jours ; service national : 1 trimestre pour
 *   90 jours ; activité partielle depuis le 1er mars 2020 : 1 trimestre pour
 *   220 heures indemnisées.
 * - lassuranceretraite.fr, « La prise en compte de ma carrière » et « Mes
 *   interruptions de carrière » : report des trimestres au plus tard le 31 mars
 *   de l'année suivante ; mise à jour du relevé possible depuis l'espace
 *   personnel de l'Assurance retraite à partir de 59 ans ; les majorations (enfants, congé parental…) ne sont pas reportées
 *   automatiquement ; le RSA ne valide aucun trimestre ; service national :
 *   justificatif « état signalétique et des services ».
 * - service-public.gouv.fr, fiche F16337 : la correction d'un relevé incomplet
 *   ou inexact se demande à partir de 55 ans depuis le compte Info Retraite
 *   (« Ma carrière / Corriger ma carrière »). Les deux âges coexistent sur
 *   les sites officiels : on affiche les deux, chacun avec sa source.
 */
import { SMIC_DEC_2026, SMIC_JANVIER_2027 } from "@/lib/smic-annonce";

export const HEURES_SMIC_PAR_TRIMESTRE = 150;
export const TRIMESTRES_MAX_PAR_AN = 4;
export const AGE_CORRECTION_INFO_RETRAITE = 55;
export const AGE_MISE_A_JOUR_ASSURANCE_RETRAITE = 59;

// 150 × 12,02 € = 1 803 €, le montant publié par service-public pour 2026.
export const SALAIRE_UN_TRIMESTRE_2026 = HEURES_SMIC_PAR_TRIMESTRE * SMIC_DEC_2026.HORAIRE_JANVIER_2026;
// 2027 : même règle (150 × SMIC horaire au 1er janvier), SMIC inchangé au
// 1er janvier 2027 à 12,51 € (communiqué du 18 décembre 2026), soit 1 876,50 €.
// Calcul Salairia : service-public ne l'avait pas encore publié le 28 décembre.
export const SALAIRE_UN_TRIMESTRE_2027 = HEURES_SMIC_PAR_TRIMESTRE * SMIC_JANVIER_2027.HORAIRE;

export function trimestresValides2026(salaireBrutAnnuel: number): number {
  if (!(salaireBrutAnnuel > 0)) return 0;
  return Math.min(TRIMESTRES_MAX_PAR_AN, Math.floor(salaireBrutAnnuel / SALAIRE_UN_TRIMESTRE_2026));
}

export interface PointCarriere {
  id: string;
  situation: string;
  regle: string;
  verifier: string;
  justificatif: string;
}

export const POINTS_CARRIERE: readonly PointCarriere[] = [
  {
    id: "jobs",
    situation: "Jobs d'été ou petits boulots étudiants",
    regle: "Un trimestre dépend du salaire soumis à cotisations, pas de la durée travaillée. Jusqu'en 2013, il fallait 200 heures de SMIC pour en valider un ; depuis 2014, 150 heures.",
    verifier: "Chaque année travaillée pendant tes études doit apparaître avec un salaire, même faible. Un mois d'été au SMIC peut suffire à valider un trimestre.",
    justificatif: "Fiches de paie ou attestation de l'employeur de l'époque.",
  },
  {
    id: "apprentissage",
    situation: "Apprentissage ou alternance",
    regle: "Ces périodes sont des périodes salariées : elles doivent figurer sur le relevé comme n'importe quel emploi.",
    verifier: "Compare le nombre de trimestres reportés à la durée réelle de ton contrat, année par année. Les années d'apprentissage anciennes sont celles où l'on trouve le plus souvent moins de 4 trimestres.",
    justificatif: "Contrat d'apprentissage et fiches de paie.",
  },
  {
    id: "service",
    situation: "Service national",
    regle: "Un trimestre est validé par période de 90 jours d'incorporation, dans la limite de 4 par année civile, à condition d'avoir cotisé avant ou après.",
    verifier: "La période n'est pas toujours reportée automatiquement : cherche la ligne « service national » sur les années concernées.",
    justificatif: "État signalétique et des services, à demander en ligne aux archives du ministère des Armées.",
  },
  {
    id: "chomage",
    situation: "Chômage",
    regle: "Les périodes de chômage indemnisé comptent pour la retraite. Le chômage non indemnisé peut aussi compter, sous conditions.",
    verifier: "Chaque période d'indemnisation doit apparaître en « période assimilée », sans salaire en face. Regarde en particulier les années où tu as alterné emploi et chômage.",
    justificatif: "Attestations de périodes indemnisées, disponibles dans ton espace France Travail.",
  },
  {
    id: "maladie",
    situation: "Arrêt maladie long ou accident du travail",
    regle: "Un trimestre est reporté tous les 60 jours d'indemnités journalières, dans la limite de 4 par année civile. Le report est en principe automatique.",
    verifier: "Sur une année d'arrêt long, le total salaire + maladie doit atteindre 4 trimestres. Sinon, la période d'arrêt a pu être mal transmise.",
    justificatif: "Attestation de paiement des indemnités journalières (compte ameli).",
  },
  {
    id: "enfants",
    situation: "Maternité ou enfants élevés",
    regle: "Le congé de maternité valide un trimestre par période de 90 jours d'indemnités journalières. Des trimestres de majoration s'y ajoutent pour chaque enfant, mais ils ne sont pas reportés automatiquement.",
    verifier: "Les trimestres pour enfants apparaissent dans le récapitulatif en fin de relevé, pas sur une année précise. S'ils n'y sont pas, tes enfants ne sont pas déclarés.",
    justificatif: "Livret de famille ; la déclaration se fait en ligne sur info-retraite.fr (« Déclarer mes enfants »), à tout âge.",
  },
  {
    id: "parental",
    situation: "Congé parental",
    regle: "Un congé parental peut ouvrir droit à une majoration de trimestres. Elle n'est pas reportée automatiquement.",
    verifier: "Les années de congé parental apparaissent souvent vides. La majoration se demande lors d'une régularisation de carrière.",
    justificatif: "Attestation de l'employeur ou courrier d'acceptation du congé parental.",
  },
  {
    id: "activite-partielle",
    situation: "Activité partielle (chômage partiel) depuis 2020",
    regle: "Depuis le 1er mars 2020, les périodes d'activité partielle indemnisées valident un trimestre pour 220 heures indemnisées.",
    verifier: "Si ton salaire de 2020 ou 2021 n'a pas suffi à valider 4 trimestres, vérifie que les heures indemnisées ont bien été ajoutées.",
    justificatif: "Fiches de paie mentionnant les heures d'activité partielle.",
  },
  {
    id: "invalidite",
    situation: "Invalidité",
    regle: "Un trimestre est validé pour chaque trimestre civil comprenant 3 mensualités de pension d'invalidité. Le report est automatique, dans la limite de 4 par an.",
    verifier: "Ces trimestres apparaissent sans salaire. Contrôle surtout l'année de début et l'année de fin de la pension.",
    justificatif: "Notification d'attribution de la pension d'invalidité.",
  },
  {
    id: "etranger",
    situation: "Travail à l'étranger",
    regle: "Les périodes travaillées à l'étranger peuvent compter selon le pays et l'accord de sécurité sociale applicable. Elles ne figurent pas d'office sur le relevé français.",
    verifier: "Une année passée à l'étranger apparaît vide sur le relevé. Il faut la signaler à ta caisse, qui interroge le régime du pays concerné.",
    justificatif: "Contrats, fiches de paie et relevé du régime de retraite étranger.",
  },
  {
    id: "regimes",
    situation: "Plusieurs régimes (fonction publique, indépendant, agricole)",
    regle: "Chaque régime tient son propre compte. Le maximum reste de 4 trimestres par année civile, tous régimes confondus.",
    verifier: "Télécharge le relevé « tous régimes » sur info-retraite.fr plutôt que celui d'une seule caisse, et contrôle les années de changement de statut.",
    justificatif: "Arrêtés de nomination, attestations d'affiliation, avis d'appel de cotisations.",
  },
];
