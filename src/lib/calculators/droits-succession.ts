/**
 * Droits de succession par héritier, en métropole.
 *
 * Sources lues le 29 décembre 2026, service-public.gouv.fr :
 * - F35794 (vérifiée le 19 août 2026) : abattements et barèmes selon le lien.
 *   https://www.service-public.gouv.fr/particuliers/vosdroits/F35794
 * - F14198 (vérifiée le 9 février 2026) : méthode de calcul par tranche.
 *   https://www.service-public.gouv.fr/particuliers/vosdroits/F14198
 * - F32272 (vérifiée le 19 novembre 2026) : rappel des donations de moins de
 *   15 ans. https://www.service-public.gouv.fr/particuliers/vosdroits/F32272
 *
 * Le calcul redonne les exemples publiés : 8 194,35 € (enfant, base 50 000 €),
 * 6 329,35 € (enfant handicapé, part 300 000 €), 12 887,60 € (frère ou sœur,
 * part 50 000 €), 8 691,35 € (frère ou sœur handicapé, part 200 000 €),
 * 2 194,35 € (donation de 120 000 € à un enfant).
 *
 * Le texte définitif de la loi de finances 2027 (T.A. n° 413, adopté le
 * 18 décembre 2026) ne modifie ni ces abattements ni ces barèmes ; son
 * article 9 crée un régime temporaire pour les dons d'argent de 2027.
 */
export type LienHeritier = "conjoint" | "enfant" | "petit-enfant" | "frere-soeur" | "neveu-niece" | "autre";

export const ABATTEMENTS_SUCCESSION_2026: Record<Exclude<LienHeritier, "conjoint">, number> = {
  enfant: 100_000,
  "petit-enfant": 1_594,
  "frere-soeur": 15_932,
  "neveu-niece": 7_967,
  autre: 1_594,
};
export const ABATTEMENT_HANDICAP_2026 = 159_325;
export const RAPPEL_DONATIONS_ANS = 15;

export interface TrancheSuccession {
  jusqua: number;
  taux: number;
}
const LIGNE_DIRECTE_2026: readonly TrancheSuccession[] = [
  { jusqua: 8_072, taux: 0.05 },
  { jusqua: 12_109, taux: 0.1 },
  { jusqua: 15_932, taux: 0.15 },
  { jusqua: 552_324, taux: 0.2 },
  { jusqua: 902_838, taux: 0.3 },
  { jusqua: 1_805_677, taux: 0.4 },
  { jusqua: Infinity, taux: 0.45 },
];
export const BAREMES_SUCCESSION_2026: Record<Exclude<LienHeritier, "conjoint">, readonly TrancheSuccession[]> = {
  enfant: LIGNE_DIRECTE_2026,
  "petit-enfant": LIGNE_DIRECTE_2026,
  "frere-soeur": [
    { jusqua: 24_430, taux: 0.35 },
    { jusqua: Infinity, taux: 0.45 },
  ],
  "neveu-niece": [{ jusqua: Infinity, taux: 0.55 }],
  autre: [{ jusqua: Infinity, taux: 0.6 }],
};

export interface SuccessionInputs {
  lien: LienHeritier;
  // Part nette de dettes revenant à l'héritier.
  part: number;
  // Donations reçues du défunt depuis moins de 15 ans.
  donations: number;
  handicap: boolean;
}

export interface TrancheCalculee {
  de: number;
  a: number;
  taux: number;
  montant: number;
  droits: number;
}

export interface SuccessionResult {
  exonere: boolean;
  abattementTotal: number;
  abattementUtilise: number;
  base: number;
  tranches: TrancheCalculee[];
  droits: number;
  net: number;
  tauxMoyen: number;
}

export function abattementDe(lien: Exclude<LienHeritier, "conjoint">, handicap: boolean): number {
  if (!handicap) return ABATTEMENTS_SUCCESSION_2026[lien];
  // 1 594 € ne s'applique qu'à défaut d'un autre abattement : pas de cumul.
  if (lien === "petit-enfant" || lien === "autre") return ABATTEMENT_HANDICAP_2026;
  return ABATTEMENT_HANDICAP_2026 + ABATTEMENTS_SUCCESSION_2026[lien];
}

export function calculerDroitsSuccession(i: SuccessionInputs): SuccessionResult {
  const part = Math.max(0, i.part);
  if (i.lien === "conjoint") {
    return { exonere: true, abattementTotal: 0, abattementUtilise: 0, base: 0, tranches: [], droits: 0, net: part, tauxMoyen: 0 };
  }
  const donations = Math.max(0, i.donations);
  const abattementTotal = abattementDe(i.lien, i.handicap);
  // Les donations récentes consomment d'abord l'abattement, puis les
  // premières tranches du barème.
  const reste = Math.max(0, abattementTotal - donations);
  const abattementUtilise = Math.min(part, reste);
  const base = part - abattementUtilise;
  const depart = Math.max(0, donations - abattementTotal);
  const fin = depart + base;
  const tranches: TrancheCalculee[] = [];
  let de = 0;
  for (const t of BAREMES_SUCCESSION_2026[i.lien]) {
    const montant = Math.max(0, Math.min(fin, t.jusqua) - Math.max(depart, de));
    if (montant > 0) tranches.push({ de, a: t.jusqua, taux: t.taux, montant, droits: montant * t.taux });
    de = t.jusqua;
  }
  const droits = tranches.reduce((s, t) => s + t.droits, 0);
  return { exonere: false, abattementTotal, abattementUtilise, base, tranches, droits, net: part - droits, tauxMoyen: part > 0 ? droits / part : 0 };
}
