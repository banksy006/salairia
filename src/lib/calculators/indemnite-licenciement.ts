/**
 * Indemnité légale de licenciement (CDI, secteur privé).
 *
 * Sources lues le 29 décembre 2026 :
 * - Code du travail, art. R1234-2 : 1/4 de mois de salaire par année jusqu'à
 *   dix ans, 1/3 à partir de dix ans.
 *   https://code.travail.gouv.fr/code-du-travail/r1234-2
 * - Art. R1234-4 : salaire de référence, le plus favorable entre la moyenne des
 *   12 derniers mois et celle des 3 derniers.
 *   https://code.travail.gouv.fr/code-du-travail/r1234-4
 * - Art. L1234-9 : 8 mois d'ancienneté ininterrompus, sauf faute grave.
 * - service-public.gouv.fr F987 (vérifiée le 20 novembre 2026) : année
 *   incomplète proratisée au nombre de mois complets ; exemples 1 500 € × 3 ans
 *   6 mois = 1 312,50 € et 1 500 € × 12 ans 9 mois = 5 125 €, retrouvés ici.
 *   https://www.service-public.gouv.fr/particuliers/vosdroits/F987
 * - F31225 (vérifiée le 11 août 2025) : inaptitude d'origine professionnelle,
 *   indemnité spéciale au moins double, sans condition d'ancienneté.
 *   https://www.service-public.gouv.fr/particuliers/vosdroits/F31225
 */
export const FRACTION_JUSQUA_10_ANS = 1 / 4;
export const FRACTION_APRES_10_ANS = 1 / 3;
export const SEUIL_ANNEES = 10;
export const ANCIENNETE_MIN_MOIS = 8;

export type MotifLicenciement = "ordinaire" | "inaptitude-pro" | "faute-grave";

export interface LicenciementInputs {
  salaire12Mois: number;
  salaire3Mois: number;
  annees: number;
  mois: number;
  motif: MotifLicenciement;
}

export interface LicenciementResult {
  salaireReference: number;
  methode: "12 derniers mois" | "3 derniers mois";
  ancienneteAnnees: number;
  partJusqua10: number;
  partApres10: number;
  multiplicateur: number;
  indemnite: number;
  enMoisDeSalaire: number;
  droit: boolean;
}

export function calculerIndemniteLicenciement(i: LicenciementInputs): LicenciementResult {
  const salaireReference = Math.max(0, i.salaire12Mois, i.salaire3Mois);
  const methode = i.salaire3Mois > i.salaire12Mois ? "3 derniers mois" : "12 derniers mois";
  const totalMois = Math.max(0, Math.floor(i.annees)) * 12 + Math.max(0, Math.floor(i.mois));
  const ancienneteAnnees = totalMois / 12;
  const droit =
    i.motif === "inaptitude-pro" || (i.motif === "ordinaire" && totalMois >= ANCIENNETE_MIN_MOIS);
  const multiplicateur = !droit ? 0 : i.motif === "inaptitude-pro" ? 2 : 1;
  const partJusqua10 = salaireReference * Math.min(ancienneteAnnees, SEUIL_ANNEES) * FRACTION_JUSQUA_10_ANS;
  const partApres10 = salaireReference * Math.max(0, ancienneteAnnees - SEUIL_ANNEES) * FRACTION_APRES_10_ANS;
  const indemnite = (partJusqua10 + partApres10) * multiplicateur;
  return {
    salaireReference,
    methode,
    ancienneteAnnees,
    partJusqua10,
    partApres10,
    multiplicateur,
    indemnite,
    enMoisDeSalaire: salaireReference > 0 ? indemnite / salaireReference : 0,
    droit,
  };
}

export const indemniteLegale = (salaire: number, annees: number, mois = 0) =>
  calculerIndemniteLicenciement({ salaire12Mois: salaire, salaire3Mois: 0, annees, mois, motif: "ordinaire" }).indemnite;
