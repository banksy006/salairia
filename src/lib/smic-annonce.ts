import { calculerBrutVersNet } from "@/lib/calculators/salaire-brut-net";

/**
 * SMIC au 1er décembre 2026.
 *
 * Annonce du ministre du Travail le 9 novembre 2026 (+1,6 %), puis décret
 * n° 2026-1082 du 25 novembre 2026 portant relèvement du salaire minimum de
 * croissance, JORF n° 0276 du 26 novembre 2026, texte n° 8, lu sur Légifrance
 * le 30 novembre 2026 : en métropole et dans les DROM (hors Mayotte), SMIC brut
 * horaire de 12,51 € (+1,6 %), soit 1 897,35 € mensuels pour 35 heures ;
 * Mayotte 9,71 €/h (1 472,68 €) ; minimum garanti 4,39 €. Entrée en vigueur le
 * 1er décembre 2026. Le décret précise que la hausse « résulte de l'application
 * anticipée de la formule du calcul de la revalorisation annuelle […] et
 * l'application d'un coup de pouce ».
 *
 * Les montants horaires et mensuels sont donc officiels ; seuls les nets sont
 * calculés (simulateur brut/net, salarié non cadre).
 */
export const SMIC_DEC_2026 = {
  HAUSSE: 0.016,
  DATE_ANNONCE: "2026-11-09",
  DATE_EFFET: "2026-12-01",
  DECRET_PUBLIE: true,
  DECRET: "décret n° 2026-1082 du 25 novembre 2026",
  DATE_JO: "2026-11-26",
  URL_DECRET: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055143987",
  HORAIRE_DECEMBRE: 12.51,
  MENSUEL_DECEMBRE: 1_897.35,
  HORAIRE_MAYOTTE: 9.71,
  MENSUEL_MAYOTTE: 1_472.68,
  MINIMUM_GARANTI: 4.39,
  // Arrêté du 22 mai 2026 : 12,31 €/h au 1er juin 2026 (1 867,02 €/mois).
  HORAIRE_JUIN: 12.31,
  // Valeur au 1er janvier 2026 : 12,02 €/h, soit 1 823,03 €/mois.
  HORAIRE_JANVIER_2026: 12.02,
} as const;

/**
 * SMIC au 1er janvier 2027 : pas de nouvelle hausse hors Mayotte.
 *
 * Source : communiqué du conseil des ministres sur le projet de décret portant
 * relèvement du salaire minimum de croissance à Mayotte, travail-emploi.gouv.fr,
 * publié le 18 décembre 2026, lu le 28 décembre 2026 : « La revalorisation
 * anticipée du 1er décembre ayant été supérieure à la revalorisation résultant
 * des règles légales […], le projet de décret prévoit uniquement un relèvement
 * au 1er janvier prochain pour le territoire de Mayotte. Le montant du SMIC, en
 * dehors de Mayotte, demeure donc à 12,51 € par heure travaillée (soit
 * 1 897,35 € mensuels bruts). » Mayotte : 10,03 €/h et 1 521,22 € par mois au
 * 1er janvier 2027 (+3,30 %), pour porter le SMIC net mahorais à 90 % du SMIC
 * net de l'Hexagone. Le texte du décret au Journal officiel n'a pas pu être
 * lu sur Légifrance ce jour-là (vérification anti-robot) : à relire.
 */
export const SMIC_JANVIER_2027 = {
  DATE_EFFET: "2027-01-01",
  SOURCE: "communiqué du conseil des ministres publié le 18 décembre 2026",
  URL_SOURCE:
    "https://travail-emploi.gouv.fr/communique-du-conseil-des-ministres-sur-le-projet-de-decret-portant-relevement-du-salaire-minimum-de-croissance-mayotte",
  HORAIRE: SMIC_DEC_2026.HORAIRE_DECEMBRE,
  MENSUEL: SMIC_DEC_2026.MENSUEL_DECEMBRE,
  HORAIRE_MAYOTTE: 10.03,
  MENSUEL_MAYOTTE: 1_521.22,
  HAUSSE_MAYOTTE_PCT: 3.3,
} as const;

// Durée légale mensualisée : 35 h × 52 semaines / 12 mois. C'est ce calcul,
// et non 151,67 arrondi, qui donne le mensuel officiel (12,51 → 1 897,35 €).
const HEURES_MENSUELLES = (35 * 52) / 12;
const HEURES_ANNUELLES = 35 * 52;
const centime = (x: number) => Math.round(x * 100) / 100;

const net = (brut: number) =>
  calculerBrutVersNet({ salaire: brut, mode: "brut-vers-net", periodicite: "mensuel", statut: "non-cadre", tauxPAS: 0 })
    .netAvantImpotMensuel;

function niveau(horaire: number) {
  const mensuel = centime(horaire * HEURES_MENSUELLES);
  return { horaire, mensuel, annuel: centime(horaire * HEURES_ANNUELLES), net: net(mensuel) };
}

export const smicJanvier2026 = niveau(SMIC_DEC_2026.HORAIRE_JANVIER_2026);
// SMIC du 1er juin au 30 novembre 2026. Gardé sous l'ancien nom
// `smicEnVigueur` pour les pages et la campagne de novembre qui l'importent.
export const smicJuin2026 = niveau(SMIC_DEC_2026.HORAIRE_JUIN);
export const smicEnVigueur = smicJuin2026;
export const smicDecembre2026 = niveau(SMIC_DEC_2026.HORAIRE_DECEMBRE);

export const gainSmicDecembre = {
  horaire: centime(smicDecembre2026.horaire - smicJuin2026.horaire),
  brutMensuel: centime(smicDecembre2026.mensuel - smicJuin2026.mensuel),
  netMensuel: smicDecembre2026.net - smicJuin2026.net,
  netAnnuel: (smicDecembre2026.net - smicJuin2026.net) * 12,
  // Progression du taux horaire entre le 1er janvier et le 1er décembre 2026.
  pctDepuisJanvier: (smicDecembre2026.horaire / smicJanvier2026.horaire - 1) * 100,
};
