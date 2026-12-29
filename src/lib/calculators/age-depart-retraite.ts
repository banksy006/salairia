/**
 * Âge légal, durée d'assurance requise et effet de la date de départ sur la
 * retraite de base (régime général, salariés du privé).
 *
 * Sources lues le 29 décembre 2026, service-public.gouv.fr :
 * - F14044 (vérifiée le 14 août 2026) : âge légal et trimestres requis par date
 *   de naissance. https://www.service-public.gouv.fr/particuliers/vosdroits/F14044
 *   C'est le calendrier issu de la suspension de la réforme de 2023 (loi
 *   n° 2025-1403 du 30 décembre 2025, montée en charge décalée d'une génération).
 *   Le texte définitif de la LFSS 2027 (T.A. n° 412) ne modifie pas ce tableau.
 * - F19666 (vérifiée le 1er janvier 2026) : décote de 0,625 point par trimestre
 *   manquant, 20 au plus ; trimestres manquants = le plus petit des deux écarts
 *   (jusqu'à 67 ans, ou jusqu'à la durée requise), arrondi au supérieur.
 *   https://www.service-public.gouv.fr/particuliers/vosdroits/F19666
 * - F19643 (vérifiée le 1er janvier 2026) : surcote de 1,25 % par trimestre
 *   civil entier travaillé après l'âge légal et au-delà de la durée requise.
 *   https://www.service-public.gouv.fr/particuliers/vosdroits/F19643
 * - F21552 (vérifiée le 1er septembre 2026) : formule de la pension de base.
 *   https://www.service-public.gouv.fr/particuliers/vosdroits/F21552
 *
 * Non pris en compte : carrière longue, inaptitude, handicap, surcote
 * parentale, minimum contributif, retraite complémentaire Agirc-Arrco.
 */

export const TAUX_PLEIN = 0.5;
export const DECOTE_PAR_TRIMESTRE = 0.00625;
export const DECOTE_TRIMESTRES_MAX = 20;
export const SURCOTE_PAR_TRIMESTRE = 0.0125;
export const AGE_TAUX_PLEIN_AUTO_MOIS = 67 * 12;

// Trimestres saisis « à fin 2026 » : la projection démarre au 1er janvier 2027.
// À avancer d'un an chaque mois de janvier.
export const ANNEE_RELEVE = 2026;
const DEBUT_PROJECTION = (ANNEE_RELEVE + 1) * 12;

export const NAISSANCE_MIN = 1960;
export const NAISSANCE_MAX = 1995;

export interface Generation {
  label: string;
  // Premier mois de naissance concerné, en mois absolus (année × 12 + mois 0-11).
  debut: number;
  ageLegalMois: number;
  trimestresRequis: number;
}

const m = (annee: number, mois: number) => annee * 12 + (mois - 1);

export const GENERATIONS: readonly Generation[] = [
  { label: "1958 à 1960", debut: m(1958, 1), ageLegalMois: 62 * 12, trimestresRequis: 167 },
  { label: "Janvier à août 1961", debut: m(1961, 1), ageLegalMois: 62 * 12, trimestresRequis: 168 },
  { label: "Septembre à décembre 1961", debut: m(1961, 9), ageLegalMois: 62 * 12 + 3, trimestresRequis: 169 },
  { label: "1962", debut: m(1962, 1), ageLegalMois: 62 * 12 + 6, trimestresRequis: 169 },
  { label: "1963, 1964 et janvier à mars 1965", debut: m(1963, 1), ageLegalMois: 62 * 12 + 9, trimestresRequis: 170 },
  { label: "Avril à décembre 1965", debut: m(1965, 4), ageLegalMois: 63 * 12, trimestresRequis: 171 },
  { label: "1966", debut: m(1966, 1), ageLegalMois: 63 * 12 + 3, trimestresRequis: 172 },
  { label: "1967", debut: m(1967, 1), ageLegalMois: 63 * 12 + 6, trimestresRequis: 172 },
  { label: "1968", debut: m(1968, 1), ageLegalMois: 63 * 12 + 9, trimestresRequis: 172 },
  { label: "1969 et après", debut: m(1969, 1), ageLegalMois: 64 * 12, trimestresRequis: 172 },
];

export function generationDe(annee: number, mois: number): Generation {
  const n = m(annee, mois);
  return [...GENERATIONS].reverse().find((g) => n >= g.debut) ?? GENERATIONS[0];
}

/** Taux de la pension pour un départ à un âge donné, avec un nombre de trimestres donné. */
export function tauxPension(ageDepartMois: number, trimestres: number, requis: number) {
  const jusquaDuree = Math.max(0, requis - trimestres);
  const jusqua67 = Math.max(0, Math.ceil((AGE_TAUX_PLEIN_AUTO_MOIS - ageDepartMois) / 3));
  const manquants = Math.min(jusquaDuree, jusqua67, DECOTE_TRIMESTRES_MAX);
  return { manquants, taux: TAUX_PLEIN - manquants * DECOTE_PAR_TRIMESTRE };
}

export interface DepartInputs {
  annee: number;
  mois: number;
  trimestresReleve: number;
  // Quatre trimestres validés par an jusqu'au départ.
  continueActivite: boolean;
}

export interface Depart {
  ageMois: number;
  // Mois absolu du premier jour de retraite possible à cet âge.
  date: number;
  trimestres: number;
  manquants: number;
  taux: number;
  trimestresSurcote: number;
  // Pension de base rapportée à une pension à taux plein et durée complète,
  // à revenu annuel moyen identique.
  indice: number;
}

export function simulerDepart(i: DepartInputs, ageMois: number): Depart {
  const g = generationDe(i.annee, i.mois);
  const naissance = m(i.annee, i.mois);
  // La pension part le premier jour d'un mois : le mois qui suit l'anniversaire.
  const date = naissance + ageMois + 1;
  const acquis = i.continueActivite ? Math.max(0, Math.floor((date - DEBUT_PROJECTION) / 3)) : 0;
  const trimestres = i.trimestresReleve + acquis;
  const { manquants, taux } = tauxPension(ageMois, trimestres, g.trimestresRequis);
  const depuisAgeLegal = Math.max(0, Math.floor((ageMois - g.ageLegalMois) / 3));
  const trimestresSurcote = i.continueActivite
    ? Math.min(Math.max(0, trimestres - g.trimestresRequis), depuisAgeLegal)
    : 0;
  const proratisation = Math.min(1, trimestres / g.trimestresRequis);
  const indice = (taux / TAUX_PLEIN) * proratisation * (1 + trimestresSurcote * SURCOTE_PAR_TRIMESTRE);
  return { ageMois, date, trimestres, manquants, taux, trimestresSurcote, indice };
}

export interface ReperesRetraite {
  generation: Generation;
  // Premier âge simulable : l'âge légal, ou l'âge au 1er janvier 2027 s'il est passé.
  ageMinMois: number;
  ageLegalPasse: boolean;
  auPlusTot: Depart;
  // Premier âge où la durée requise est atteinte (null si elle ne l'est pas avant 67 ans).
  ageDureeMois: number | null;
  ageTauxPleinMois: number;
}

export function reperesRetraite(i: DepartInputs): ReperesRetraite {
  const generation = generationDe(i.annee, i.mois);
  const ageActuel = DEBUT_PROJECTION - m(i.annee, i.mois);
  const ageMinMois = Math.max(generation.ageLegalMois, ageActuel);
  let ageDureeMois: number | null = null;
  for (let a = ageMinMois; a <= AGE_TAUX_PLEIN_AUTO_MOIS; a++) {
    if (simulerDepart(i, a).trimestres >= generation.trimestresRequis) {
      ageDureeMois = a;
      break;
    }
  }
  return {
    generation,
    ageMinMois,
    ageLegalPasse: ageActuel > generation.ageLegalMois,
    auPlusTot: simulerDepart(i, ageMinMois),
    ageDureeMois,
    ageTauxPleinMois: Math.max(ageMinMois, ageDureeMois ?? AGE_TAUX_PLEIN_AUTO_MOIS),
  };
}

export function formaterAge(mois: number): string {
  const a = Math.floor(mois / 12);
  const r = mois % 12;
  return r === 0 ? `${a} ans` : `${a} ans et ${r} mois`;
}

const NOMS_MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
export function formaterDate(moisAbsolu: number): string {
  return `${NOMS_MOIS[moisAbsolu % 12]} ${Math.floor(moisAbsolu / 12)}`;
}
export const MOIS = NOMS_MOIS;
