/**
 * Pré-contrôle d'une fiche de paie — trois vérifications arithmétiques.
 *
 * Aucune constante propre : le SMIC horaire vient de `SMIC_DEC_2026`
 * (décrets et arrêtés cités dans `src/lib/smic-annonce.ts`), le net attendu
 * de `calculerBrutVersNet` (taux de `SALAIRE_2026`).
 *
 * Majoration des heures supplémentaires : 25 % pour les 8 premières heures
 * de la semaine, 50 % au-delà, à défaut d'accord ; un accord collectif peut
 * fixer un autre taux, jamais inférieur à 10 %. Source : Code du travail,
 * art. L3121-33 et L3121-36 (Légifrance) ; service-public.fr, fiche F2391.
 *
 * Les seuils d'écart sur le net (`ECART_NET_*`) sont une heuristique
 * d'affichage, pas une règle : la mutuelle, la prévoyance et les
 * titres-restaurant font légitimement baisser le net d'une fiche réelle.
 */
import { calculerBrutVersNet, type Statut } from "@/lib/calculators/salaire-brut-net";
import { SMIC_DEC_2026 } from "@/lib/smic-annonce";

export const PERIODES_SMIC = [
  // Inchangé au 1er janvier 2027 hors Mayotte (voir SMIC_JANVIER_2027) : la
  // même période couvre décembre 2026 et les mois de 2027.
  { id: "2026-12", label: "Depuis décembre 2026 (2027 compris)", horaire: SMIC_DEC_2026.HORAIRE_DECEMBRE },
  { id: "2026-06", label: "Juin à novembre 2026", horaire: SMIC_DEC_2026.HORAIRE_JUIN },
  { id: "2026-01", label: "Janvier à mai 2026", horaire: SMIC_DEC_2026.HORAIRE_JANVIER_2026 },
] as const;

export type PeriodeSmic = (typeof PERIODES_SMIC)[number]["id"];

// 35 h × 52 semaines / 12 mois : la durée légale mensualisée.
export const HEURES_MENSUELLES_LEGALES = (35 * 52) / 12;

export const MAJORATION_HS_PLANCHER = 0.1;
export const MAJORATION_HS_DEFAUT = 0.25;

const ECART_NET_COHERENT = 0.03;
const ECART_NET_IMPORTANT = 0.08;

const centime = (x: number) => Math.round(x * 100) / 100;

export interface ControlePaieInputs {
  periode: PeriodeSmic;
  // Salaire de base brut du mois et nombre d'heures qu'il rémunère.
  salaireBase: number;
  heures: number;
  // SMIC minoré : apprentis, contrats de professionnalisation, moins de 18 ans.
  smicMinore: boolean;
  statut: Statut;
  // Ligne « Salaire brut » (total) et net à payer avant impôt sur le revenu.
  brutTotal: number;
  netAvantImpot: number;
  // Heures supplémentaires du mois et montant brut payé pour ces heures.
  heuresSup: number;
  montantHeuresSup: number;
}

export type Niveau = "ok" | "attention" | "alerte" | "info";

export interface Constat {
  id: "smic" | "net" | "heures-sup";
  niveau: Niveau;
  titre: string;
  detail: string;
}

export interface ControlePaieResult {
  tauxHoraire: number;
  smicHoraire: number;
  netAttendu: number;
  constats: Constat[];
}

const eur = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
const pct = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 1 });

export function controlerPaie(i: ControlePaieInputs): ControlePaieResult {
  const smicHoraire = PERIODES_SMIC.find((p) => p.id === i.periode)?.horaire ?? SMIC_DEC_2026.HORAIRE_DECEMBRE;
  const tauxHoraire = i.heures > 0 ? centime(i.salaireBase / i.heures) : 0;
  const constats: Constat[] = [];

  if (i.salaireBase > 0 && i.heures > 0) {
    if (i.smicMinore) {
      constats.push({
        id: "smic",
        niveau: "info",
        titre: "SMIC minoré : contrôle à faire à part",
        detail: `Ton taux horaire de base est de ${eur.format(tauxHoraire)}. En apprentissage, en contrat de professionnalisation ou avant 18 ans, le minimum est un pourcentage du SMIC qui dépend de ton âge et de ton année de contrat : la comparaison directe avec ${eur.format(smicHoraire)} ne s'applique pas.`,
      });
    } else if (tauxHoraire < smicHoraire) {
      const manque = centime((smicHoraire - tauxHoraire) * i.heures);
      constats.push({
        id: "smic",
        niveau: "alerte",
        titre: "Taux horaire de base sous le SMIC",
        detail: `Ton salaire de base donne ${eur.format(tauxHoraire)} de l'heure, alors que le SMIC horaire brut est de ${eur.format(smicHoraire)} sur cette période. L'écart représente ${eur.format(manque)} bruts sur le mois. Certaines primes comptent dans la comparaison avec le SMIC : c'est le premier point à vérifier.`,
      });
    } else {
      constats.push({
        id: "smic",
        niveau: "ok",
        titre: "Taux horaire de base au-dessus du SMIC",
        detail: `Ton salaire de base donne ${eur.format(tauxHoraire)} de l'heure, pour un SMIC horaire brut de ${eur.format(smicHoraire)} sur cette période. Reste à le comparer au minimum de ta convention collective, souvent plus élevé que le SMIC.`,
      });
    }
  }

  let netAttendu = 0;
  if (i.brutTotal > 0) {
    netAttendu = centime(
      calculerBrutVersNet({ salaire: i.brutTotal, mode: "brut-vers-net", periodicite: "mensuel", statut: i.statut, tauxPAS: 0 })
        .netAvantImpotMensuel,
    );
    if (i.netAvantImpot > 0) {
      const ecart = centime(netAttendu - i.netAvantImpot);
      const part = netAttendu > 0 ? ecart / netAttendu : 0;
      const base = `Pour ${eur.format(i.brutTotal)} bruts, notre simulateur donne environ ${eur.format(netAttendu)} nets avant impôt. Ta fiche indique ${eur.format(i.netAvantImpot)}`;
      if (Math.abs(part) <= ECART_NET_COHERENT) {
        constats.push({ id: "net", niveau: "ok", titre: "Net cohérent avec le brut", detail: `${base}, soit un écart de ${pct.format(Math.abs(part))} : c'est dans la marge habituelle.` });
      } else if (part > ECART_NET_IMPORTANT) {
        constats.push({ id: "net", niveau: "alerte", titre: "Net nettement plus bas qu'attendu", detail: `${base}, soit ${eur.format(ecart)} de moins (${pct.format(part)}). La mutuelle, la prévoyance ou les titres-restaurant n'expliquent pas toujours un écart de cette taille : il faut regarder les retenues une par une.` });
      } else if (part > 0) {
        constats.push({ id: "net", niveau: "attention", titre: "Net un peu plus bas qu'attendu", detail: `${base}, soit ${eur.format(ecart)} de moins (${pct.format(part)}). C'est souvent la mutuelle, la prévoyance ou les titres-restaurant ; à confirmer sur les lignes de retenues.` });
      } else {
        constats.push({ id: "net", niveau: "info", titre: "Net plus élevé qu'attendu", detail: `${base}, soit ${eur.format(-ecart)} de plus. C'est fréquent avec des heures supplémentaires (cotisations réduites), des remboursements de frais ou une prime exonérée.` });
      }
    }
  }

  if (i.heuresSup > 0 && i.montantHeuresSup > 0 && tauxHoraire > 0) {
    const plancher = centime(i.heuresSup * tauxHoraire * (1 + MAJORATION_HS_PLANCHER));
    const defaut = centime(i.heuresSup * tauxHoraire * (1 + MAJORATION_HS_DEFAUT));
    const base = `${i.heuresSup} h supplémentaires sur un taux de base de ${eur.format(tauxHoraire)} : ${eur.format(defaut)} bruts avec la majoration légale de 25 %, ${eur.format(plancher)} avec le plancher de 10 % qu'un accord peut prévoir. Ta fiche indique ${eur.format(i.montantHeuresSup)}`;
    if (i.montantHeuresSup < plancher - 0.5) {
      constats.push({ id: "heures-sup", niveau: "alerte", titre: "Heures supplémentaires payées sous le plancher légal", detail: `${base}, soit moins que le minimum possible. Vérifie si une partie est compensée en repos.` });
    } else if (i.montantHeuresSup < defaut - 0.5) {
      constats.push({ id: "heures-sup", niveau: "attention", titre: "Majoration inférieure à 25 %", detail: `${base}. C'est régulier seulement si ta convention ou un accord d'entreprise prévoit un taux entre 10 % et 25 %.` });
    } else {
      constats.push({ id: "heures-sup", niveau: "ok", titre: "Heures supplémentaires majorées d'au moins 25 %", detail: `${base}. Au-delà de 8 heures supplémentaires dans une même semaine, la majoration légale passe à 50 % : ce point se vérifie semaine par semaine.` });
    }
  }

  return { tauxHoraire, smicHoraire, netAttendu, constats };
}
