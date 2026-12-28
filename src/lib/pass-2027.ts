/**
 * Plafond de la Sécurité sociale 2027, valeurs officielles.
 *
 * Source : arrêté du 18 novembre 2026 portant fixation du plafond de la
 * sécurité sociale pour l'année 2027 (NOR CPPS2630731A), JORF du 28 novembre
 * 2026, applicable aux cotisations dues au titre des périodes d'activité
 * courant à compter du 1er janvier 2027. Valeurs et taux lus le 14 décembre
 * 2026 sur service-public.gouv.fr (actualité A15386, mise à jour le 2 décembre
 * 2026) et entreprendre.service-public.gouv.fr (même actualité). Le texte
 * Légifrance n'a pas pu être ouvert ce jour-là (vérification anti-robot) :
 * à relire avant de s'appuyer sur ces valeurs dans un calculateur.
 *
 * Ces constantes ne remplacent pas SALAIRE_2026.PASS_MENSUEL ni
 * PORTAGE_2026.PASS_MENSUEL, qui restent les valeurs 2026 jusqu'au passage
 * des simulateurs en 2027.
 */
export const PASS_2027 = {
  ANNUEL: 48_900,
  TRIMESTRIEL: 12_225,
  MENSUEL: 4_075,
  HEBDOMADAIRE: 940,
  JOURNALIER: 224,
  HORAIRE: 30,
  MENSUEL_MAYOTTE: 3_229,
  // Hausse publiée par l'administration (le rapport brut des montants
  // annuels, arrondis à l'euro, donne une décimale différente).
  HAUSSE_OFFICIELLE_PCT: 1.74,
  HAUSSE_MAYOTTE_PCT: 6.8,
  // Valeur journalière 2026 citée par la même actualité.
  JOURNALIER_2026: 220,
  ARRETE: "arrêté du 18 novembre 2026",
  DATE_ARRETE: "2026-11-18",
  DATE_JO: "2026-11-28",
  DATE_EFFET: "2027-01-01",
} as const;

// Plafond horaire 2026 : 30 € (arrêté de décembre 2025 fixant les plafonds
// 2026), vérifié sur urssaf.fr et service-public.fr le 19 septembre 2026
// pour le guide de la gratification de stage.
export const PASS_HORAIRE_2026 = 30;

// Gratification minimale des stagiaires : 15 % du plafond horaire
// (C. éduc., art. D124-6).
export const TAUX_GRATIFICATION_STAGE = 0.15;

// Plafond mensuel applicable à une date : 4 005 € (arrêté du 22 décembre 2025)
// jusqu'au 31 décembre 2026, PASS_2027.MENSUEL ensuite. Les simulateurs
// calculent côté navigateur : le 1er janvier ils basculent seuls, sans
// redéploiement. SALAIRE_2026.PASS_MENSUEL garde la valeur 2026, que
// plusieurs pages citent pour comparer.
const DEBUT_2027 = Date.parse("2027-01-01T00:00:00+01:00");
export function passMensuelAu(date: Date = new Date()): number {
  return date.getTime() >= DEBUT_2027 ? PASS_2027.MENSUEL : 4_005;
}
