import type { Metadata } from "next";
import Link from "next/link";
import { CalendarIcon, CompassIcon, FileTextIcon } from "@/components/icons";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guides pratiques 2026",
  description:
    "Guides complets et indépendants sur la rémunération en France : portage salarial, statut freelance, fiche de paie, auto-entrepreneur. Sources officielles, données 2026.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Guides pratiques 2026 · Salairia",
    description:
      "Guides complets et indépendants sur la rémunération en France.",
    url: "/guides",
  },
};

const guides = [
  {
    titre: "Portage salarial",
    desc:
      "Le portage salarial convient aux consultants, formateurs et experts qui veulent facturer leurs clients tout en gardant le statut de salarié : CDI, protection sociale complète, droit au chômage. Ce guide couvre le fonctionnement tripartite, le calcul du salaire net, les cotisations détaillées, le chômage, les contrats CDI/CDD, les missions à l'international et le comparatif avec les autres statuts freelance.",
    href: "/guides/portage-salarial",
    audience: "Consultants, formateurs, experts, managers de transition",
    lecture: "12 min",
  },
  {
    titre: "Portage salarial et chômage",
    desc:
      "Le salarié porté cotise à l'assurance chômage et ouvre de vrais droits à l'ARE — c'est l'argument numéro un du portage face à l'auto-entreprise. Ce guide détaille les conditions d'affiliation 2026, dont l'assouplissement du 1er avril pour les primo-entrants, le calcul de l'allocation, les modalités de rupture qui ouvrent des droits, et le cumul ARE-mission. Avec le point que presque personne n'explique : l'allocation se calcule sur le salaire brut, pas sur le chiffre d'affaires facturé.",
    href: "/guides/portage-salarial-chomage",
    audience: "Consultants en portage, entre deux missions ou en fin de contrat",
    lecture: "8 min",
  },
  {
    titre: "Congés payés en portage salarial",
    desc:
      "Le salarié porté acquiert 2,5 jours ouvrables par mois, comme tout salarié. L'indemnité correspond au plus avantageux entre le dixième de la rémunération brute et le maintien de salaire. Ce guide explique l'acquisition, le calcul, les deux modes de versement possibles, et la nuance propre au portage : les congés sont financés par votre propre facturation, pas par un employeur tiers.",
    href: "/guides/conges-payes-portage-salarial",
    audience: "Salariés portés, en mission ou en cours de signature",
    lecture: "5 min",
  },
  {
    titre: "Portage salarial et retraite",
    desc:
      "C'est l'argument le moins connu et le plus solide du portage : le salarié porté relève du régime général et de l'AGIRC-ARRCO, pas du régime des indépendants. Trimestres validés, points accumulés sur tout le salaire, relevé de carrière identique à celui d'un cadre. Le seuil de CA pour valider ses quatre trimestres, l'effet des frais de gestion sur vos droits futurs, et le cumul emploi-retraite.",
    href: "/guides/portage-salarial-retraite",
    audience: "Consultants en portage, indépendants qui arbitrent leur statut",
    lecture: "8 min",
  },
  {
    titre: "Contrat de portage salarial",
    desc:
      "Le portage repose sur deux contrats distincts, pas un : le contrat de travail avec la société de portage (CDI ou CDD de mission, 18 mois maximum) et le contrat commercial de prestation avec le client. Les mentions que le Code du travail impose, les minima conventionnels indexés sur le plafond Sécu, la réserve financière du CDI et les règles de rupture.",
    href: "/guides/contrat-portage-salarial",
    audience: "Consultants avant signature, salariés portés en poste",
    lecture: "8 min",
  },
  {
    titre: "Requalification du portage en CDI",
    desc:
      "Le portage est légal et encadré, mais il a une frontière : dès que le consultant travaille dans les conditions d'un salarié du client, un juge peut requalifier la relation en contrat de travail. Les six signaux qui font basculer un dossier, les activités interdites, qui peut agir et dans quels délais — et ce que la requalification coûte au client comme au consultant.",
    href: "/guides/requalification-portage-salarial",
    audience: "Consultants en mission longue, entreprises clientes, RH",
    lecture: "8 min",
  },
  {
    titre: "TVA et portage salarial",
    desc:
      "Le salarié porté n'est pas assujetti : c'est la société de portage qui facture en TTC, collecte et reverse. Votre TJM s'entend toujours HT, et votre salaire se calcule dessus. Reste un point qui vaut vraiment de l'argent et que peu de sociétés mettent en avant : qui récupère la TVA sur vos frais professionnels — 20 % sur tous vos achats.",
    href: "/guides/tva-portage-salarial",
    audience: "Salariés portés, freelances qui comparent avec la micro",
    lecture: "6 min",
  },
  {
    titre: "Portage salarial et missions à l'étranger",
    desc:
      "Trois situations que tout le monde confond : facturer un client étranger depuis la France (simple et courant), être détaché en Europe avec un certificat A1 (24 mois maximum), ou s'installer durablement à l'étranger (régime local, visa, résidence fiscale). Le portage ne délivre aucun titre de séjour — et la fiscalité suit des règles indépendantes du social.",
    href: "/guides/portage-salarial-etranger",
    audience: "Consultants à clientèle internationale, missions expatriées",
    lecture: "8 min",
  },
  {
    titre: "Portage salarial et fonction publique",
    desc:
      "Un agent public peut exercer en portage, mais le statut pose un principe d'exclusivité assorti de dérogations précises. Selon que vous êtes à temps plein, à temps partiel sous 70 %, en disponibilité ou démissionnaire, la réponse change complètement — et une activité exercée sans autorisation expose à sanction disciplinaire et reversement des sommes perçues.",
    href: "/guides/portage-salarial-fonctionnaire",
    audience: "Agents des trois fonctions publiques, enseignants, experts",
    lecture: "7 min",
  },
  {
    titre: "Arrêt maladie : ce que vous touchez",
    desc:
      "Un arrêt ne coupe pas le salaire mais le réduit fortement, et davantage qu'avant : depuis avril 2025, le plafond de calcul est passé de 1,8 à 1,4 SMIC, soit 22 % de moins sur l'indemnité maximale. Trois jours de carence, 50 % du salaire journalier, trois cas chiffrés — et le maintien de salaire employeur, qui fait toute la différence selon votre convention.",
    href: "/guides/arret-maladie-salaire",
    audience: "Tous les salariés du privé, employeurs et RH",
    lecture: "8 min",
  },
  {
    titre: "Retraite brut en net",
    desc:
      "Convertir une pension ne suit pas les règles du salaire : un retraité ne cotise plus ni à la retraite ni au chômage, seules la CSG, la CRDS et la CASA s'appliquent. L'écart brut-net va de 0 % à 9,1 % selon le revenu fiscal de référence — contre 22 % pour un actif. Les quatre taux, les seuils 2026, trois pensions calculées et les effets de seuil.",
    href: "/guides/retraite-brut-net",
    audience: "Retraités, futurs retraités, aidants familiaux",
    lecture: "7 min",
  },
  {
    titre: "Net imposable",
    desc:
      "La ligne du bulletin qui déclenche le plus de questions aux RH : pourquoi déclare-t-on plus que ce qu'on a touché ? Parce qu'une partie de la CSG et toute la CRDS sont prélevées sans être déductibles, et que la part patronale de la mutuelle y est réintégrée. Le mécanisme chiffré, les trois « nets » du bulletin, et le contrôle à faire chaque printemps.",
    href: "/guides/net-imposable",
    audience: "Tous les salariés, au moment de la déclaration",
    lecture: "7 min",
  },
  {
    titre: "Solde de tout compte",
    desc:
      "Le dernier document qu'on signe en partant, souvent trop vite : sa signature réduit le délai de contestation à six mois, contre trois ans sans elle. Les six lignes qui doivent y figurer, les oublis les plus coûteux — congés de la période en cours, contrepartie de non-concurrence, 13e mois au prorata — et la mention manuscrite qui préserve vos droits.",
    href: "/guides/solde-de-tout-compte",
    audience: "Salariés en fin de contrat, quel que soit le motif",
    lecture: "7 min",
  },
  {
    titre: "Indemnité de télétravail",
    desc:
      "Aucune loi n'oblige l'employeur à la verser, mais l'URSSAF fixe les plafonds jusqu'auxquels elle est exonérée : 2,70 € par jour télétravaillé, ou 10,70 € par mois pour chaque jour hebdomadaire régulier. Ce que ça représente sur l'année, pourquoi c'est plus efficace qu'une augmentation à coût employeur égal, et le droit aux titres-restaurant en télétravail.",
    href: "/guides/indemnite-teletravail",
    audience: "Télétravailleurs, employeurs, candidats en négociation",
    lecture: "6 min",
  },
  {
    titre: "Mutuelle d'entreprise",
    desc:
      "Obligatoire depuis 2016, financée à 50 % minimum par l'employeur — et pourtant mal comprise : l'adhésion s'impose sauf dispense limitativement prévue, la part patronale est réintégrée dans votre net imposable, et la portabilité vous couvre gratuitement jusqu'à 12 mois après le départ. Les cas de dispense, l'effet fiscal chiffré et ce qui change en devenant indépendant.",
    href: "/guides/mutuelle-entreprise",
    audience: "Salariés du privé, employeurs, futurs indépendants",
    lecture: "7 min",
  },
  {
    titre: "Transparence des salaires",
    desc:
      "La directive européenne 2023/970 va renverser le rapport de force salarial : fourchette de rémunération obligatoire dans les offres d'emploi, interdiction pour l'employeur de demander votre salaire actuel, droit d'obtenir les niveaux moyens par catégorie et par sexe, et charge de la preuve qui bascule sur l'entreprise. Où en est la transposition française et ce que ça change concrètement pour négocier.",
    href: "/guides/transparence-salaires",
    audience: "Salariés en négociation, candidats, RH et dirigeants",
    lecture: "8 min",
  },
  {
    titre: "Point d'indice de la fonction publique",
    desc:
      "Le traitement d'un fonctionnaire ne se négocie pas, il se calcule : indice majoré × 4,92278 €. Cette valeur est gelée depuis le 1er juillet 2023 — trois années consécutives, soit 8 à 10 % de pouvoir d'achat perdu pour un agent dont l'indice n'a pas bougé. La formule, six exemples chiffrés de l'IM 366 à l'IM 800, et l'état réel des discussions pour 2027.",
    href: "/guides/point-indice-fonction-publique",
    audience: "Agents des trois fonctions publiques, candidats aux concours",
    lecture: "7 min",
  },
  {
    titre: "Journée de solidarité 2027",
    desc:
      "Elle tombe le lundi 17 mai 2027 — mais uniquement par défaut : depuis 2008, l'employeur peut la placer n'importe quel autre jour, ou la déduire d'un RTT sans que vous le remarquiez. Sept heures non payées, proratisées à temps partiel, absentes du bulletin de paie. La règle exacte, le coût des deux côtés, et les cas particuliers.",
    href: "/guides/journee-de-solidarite-2027",
    audience: "Salariés du privé et du public, employeurs",
    lecture: "6 min",
  },
  {
    titre: "Ce qui change au 1er janvier 2027",
    desc:
      "Barème de l'impôt +2,2 %, retraites revalorisées pour tous, abattement des retraités limité à 1 000 €, PASS à 4 075 €, SMIC inchangé hors Mayotte, indemnités de rupture, micro-entreprise : tout ce qui bouge au 1er janvier 2027, avec le statut de chaque mesure — acquise, votée, en projet ou attendue. Mis à jour à chaque étape du budget.",
    href: "/guides/ce-qui-change-1er-janvier-2027",
    audience: "Tous — salariés, indépendants, employeurs, retraités",
    lecture: "8 min",
  },
  {
    titre: "Jours fériés 2027",
    desc:
      "Une année maigre : 4 fériés sur 11 tombent un week-end (1er mai, 8 mai, 15 août, Noël) et sont perdus pour la plupart des contrats. Le calendrier complet avec les jours de semaine calculés, les deux vrais ponts à poser — Ascension le jeudi 6 mai, Armistice le jeudi 11 novembre —, et le droit réel : férié ne veut ni dire chômé, ni payé double.",
    href: "/guides/jours-feries-2027",
    audience: "Salariés qui planifient leurs congés, RH",
    lecture: "7 min",
  },
  {
    titre: "Barème kilométrique",
    desc:
      "Le tableau complet du barème voiture en vigueur (gelé depuis 2024), la mécanique des trois tranches — une seule formule s'applique, pas un calcul par tranches successives —, la majoration de 20 % des électriques, la limite des 40 km domicile-travail, et l'arbitrage chiffré entre frais réels et déduction forfaitaire de 10 %.",
    href: "/guides/bareme-kilometrique",
    audience: "Salariés aux frais réels, dirigeants, indépendants au réel",
    lecture: "7 min",
  },
  {
    titre: "Plafonds micro-entreprise 2027",
    desc:
      "Plafonds figés jusqu'en 2028 (83 600 € services, 203 100 € vente), et ni le PLF ni le PLFSS 2027 ne touchent aux taux de cotisations ou aux seuils de TVA — le seuil à 25 000 € est abrogé. Le vrai changement de 2027 : la fin du régime simplifié de TVA et le passage aux déclarations trimestrielles.",
    href: "/guides/plafonds-micro-entreprise-2027",
    audience: "Micro-entrepreneurs, freelances en réflexion de statut",
    lecture: "7 min",
  },
  {
    titre: "Prime d'activité 2027",
    desc:
      "Plus de 4,5 millions de foyers la touchent, et environ 30 % des ayants droit ne la demandent jamais. Le calcul réel — forfait de 638,28 € + 61 % des revenus − ressources —, la revalorisation d'avril 2027 que le projet de loi de finances prévoit de supprimer, le cas des indépendants dont le CA abattu compte comme revenu, et les trois profils qui y ont droit sans le savoir.",
    href: "/guides/prime-activite-2027",
    audience: "Salariés modestes, apprentis majeurs, indépendants en démarrage",
    lecture: "7 min",
  },
  {
    titre: "Prime de Noël 2026",
    desc:
      "152,45 € de base — un montant inchangé depuis 1998 —, majorés selon la famille pour les allocataires du RSA, versés mi-décembre automatiquement. Qui la touche (RSA, ASS, AER), qui n'y a pas droit contrairement aux idées reçues (ARE, AAH, ASPA, salariés), et le repère anti-arnaque : aucun formulaire de demande n'existe.",
    href: "/guides/prime-de-noel-2026",
    audience: "Bénéficiaires de minima sociaux, travailleurs sociaux",
    lecture: "6 min",
  },
  {
    titre: "Allocations familiales 2027",
    desc:
      "152,25 € par mois pour deux enfants au taux plein, 347,32 € pour trois, modulés par deux plafonds de ressources que la page projette pour 2027. Un calculateur dans votre situation (enfants, revenus, majoration pour âge, désormais à 18 ans pour les enfants nés depuis mars 2012), et l'état exact du gel voulu par le budget 2027 : inscrit dans la trajectoire mais dans aucun article, et un texte rejeté par l'Assemblée le 23 octobre.",
    href: "/guides/allocations-familiales-2027",
    audience: "Parents de deux enfants et plus, familles proches d'un plafond",
    lecture: "9 min",
  },
  {
    titre: "Âge de départ à la retraite",
    desc:
      "De 62 à 64 ans et de 167 à 172 trimestres selon la date de naissance. Un calculateur avec votre propre nombre de trimestres, un curseur pour voir l'effet de chaque mois d'attente sur la pension de base, et les règles expliquées : décote, 67 ans, enfants, carrière longue, trimestres manquants.",
    href: "/guides/age-depart-retraite",
    audience: "Salariés du privé, à partir de 50 ans",
    lecture: "8 min",
  },
  {
    titre: "Indemnité de licenciement",
    desc:
      "Un quart de mois de salaire par année jusqu'à dix ans, un tiers ensuite : le calculateur du minimum légal, les montants de 1 à 30 ans d'ancienneté, le salaire de référence, les absences qui comptent, l'inaptitude et le régime d'impôt voté pour 2027.",
    href: "/guides/indemnite-licenciement",
    audience: "Salariés en CDI, RH, petites entreprises",
    lecture: "8 min",
  },
  {
    titre: "Droits de succession",
    desc:
      "Rien pour un conjoint, 100 000 € d'abattement par enfant et par parent, 60 % sans lien de parenté. Le calcul par tranche dans votre situation, un exemple complet avec une maison, le rappel des donations de moins de quinze ans, les délais et les frais de notaire.",
    href: "/guides/droits-de-succession",
    audience: "Héritiers, familles qui préparent une transmission",
    lecture: "8 min",
  },
  {
    titre: "ASPA 2027 (minimum vieillesse)",
    desc:
      "1 043,59 € par mois pour une personne seule, 1 620,18 € pour un couple en 2026, et une hausse estimée entre 1,7 et 1,8 % au 1er janvier 2027. Le calcul par différence dans votre situation, les ressources comptées et exclues, la récupération sur succession chiffrée au-delà de 108 585 €, et pourquoi le gel des pensions prévu par le budget ne devrait pas s'appliquer à l'ASPA.",
    href: "/guides/aspa-2027",
    audience: "Retraités à petite pension, aidants, 65 ans et plus",
    lecture: "9 min",
  },
  {
    titre: "Pension de réversion 2027 : plafond de ressources et montants",
    desc:
      "Le plafond de ressources vaut 2 080 fois le SMIC horaire du 1er janvier : 25 001,60 € en 2026 pour une personne seule, et ce qu'il deviendrait en 2027 avec la hausse du SMIC annoncée. Taux de 54 %, minimum, maximum, majorations, règles de l'Agirc-Arrco et de la fonction publique, et la demande unique.",
    href: "/guides/pension-de-reversion-2027",
    audience: "Veufs et veuves, conjoints de retraités",
    lecture: "8 min",
  },
  {
    titre: "Mutuelle à la retraite 2027 : loi Évin, C2S ou contrat individuel",
    desc:
      "Six mois pour demander le maintien de la mutuelle d'entreprise, à un tarif plafonné pendant trois ans ; la complémentaire santé solidaire, gratuite ou à 25-30 € par mois selon l'âge ; et le prix moyen d'un contrat individuel de 60 à 85 ans selon la DREES. Les règles, les plafonds en vigueur et l'ordre dans lequel décider.",
    href: "/guides/mutuelle-retraite",
    audience: "Futurs retraités et retraités",
    lecture: "8 min",
  },
  {
    titre: "Frais bancaires 2027 : plafonds légaux et prix moyens",
    desc:
      "Commissions d'intervention plafonnées à 8 € par opération et 80 € par mois, rejet de prélèvement à 20 € au plus, offre clientèle fragile à 3 € par mois : ce qu'une banque a le droit de facturer, les prix moyens relevés par l'Observatoire des tarifs bancaires, et quatre leviers pour payer moins.",
    href: "/guides/frais-bancaires",
    audience: "Salariés, retraités, budgets serrés",
    lecture: "8 min",
  },
  {
    titre: "APL 2027",
    desc:
      "Les plafonds de loyer relevés de 1,15 % au 1er octobre 2026, lus dans l'arrêté du 28 septembre : 336,97 € à Paris pour une personne seule, 293,68 € en zone 2, 275,25 € ailleurs. Le calcul de la dépense retenue dans votre situation, la mécanique de l'aide, et les deux mesures du budget 2027 : aucune revalorisation en octobre 2027 et la fin de l'APL pour les étudiants rattachés à un foyer fiscal aisé.",
    href: "/guides/apl-2027",
    audience: "Locataires, étudiants, colocataires",
    lecture: "9 min",
  },
  {
    titre: "Chèque énergie 2027",
    desc:
      "De 48 à 277 € selon le revenu fiscal par unité de consommation, sous un plafond de 11 000 € inchangé depuis 2023. Le calcul dans votre situation, la réforme qui attribue le chèque au titulaire du contrat d'électricité (et a fait perdre un bénéficiaire sur quatre), la demande en ligne, et ce qui est connu pour 2027 : une campagne annoncée en janvier et des crédits en hausse de 7 %.",
    href: "/guides/cheque-energie-2027",
    audience: "Foyers modestes, retraités, étudiants salariés",
    lecture: "8 min",
  },
  {
    titre: "Titres-restaurant",
    desc:
      "Plafond d'exonération patronale à 7,32 € par titre en 2026, valeur optimale du titre entre 12,20 et 14,64 €, 25 € d'utilisation par jour, droits du télétravailleur — et le dossier chaud de la fin d'année : la dérogation qui permet de payer toutes ses courses en titres expire le 31 décembre 2026, et la loi qui la pérenniserait a été votée par l'Assemblée le 12 octobre, en attendant le Sénat le 19 novembre.",
    href: "/guides/titres-restaurant",
    audience: "Salariés, employeurs qui calibrent leur politique d'avantages",
    lecture: "7 min",
  },
  {
    titre: "Revalorisation des retraites 2027",
    desc:
      "La règle légale donne +1,8 % au 1er janvier 2027. Le gouvernement voulait réserver cette hausse aux pensions de 1 260 € par mois au plus ; le Sénat a supprimé ce gel le 16 novembre, et le budget n'est pas encore définitif. L'Agirc-Arrco, elle, a relevé ses pensions de 1,4 % au 1er novembre. Le mécanisme exact et l'effet chiffré profil par profil.",
    href: "/guides/revalorisation-retraites-2027",
    audience: "Retraités du privé, actifs qui préparent leur départ",
    lecture: "8 min",
  },
  {
    titre: "Avance de crédits d'impôt de janvier",
    desc:
      "Le virement « AVANCE CREDIMPOT » de mi-janvier : 60 % de vos crédits récurrents — emploi à domicile, garde d'enfants, dons — calculés sur votre dernière déclaration. Le piège symétrique du trop-perçu à rembourser l'été suivant, et la fenêtre de modulation ouverte jusqu'à la mi-décembre, le réflexe de fin d'année le plus rentable.",
    href: "/guides/avance-credit-impot-janvier",
    audience: "Foyers avec emploi à domicile, garde d'enfants ou dons réguliers",
    lecture: "6 min",
  },
  {
    titre: "Calendrier des impôts 2027",
    desc:
      "L'année fiscale mois par mois : avance de janvier, déclaration du printemps, remboursements de juillet, nouveau taux au 1er septembre, solde à partir du 25 septembre, taxe foncière, CFE du 15 décembre. Sur neuf rendez-vous, trois seulement exigent une action de votre part — les autres sont automatiques, il suffit de vérifier les montants.",
    href: "/guides/calendrier-impots-2027",
    audience: "Tous les contribuables, indépendants pour les échéances propres",
    lecture: "7 min",
  },
  {
    titre: "Remboursement d'impôt",
    desc:
      "Chaque été, la DGFiP rembourse les foyers qui ont payé trop d'impôt à la source ou détiennent des crédits d'impôt : 12,6 millions de foyers en 2026, 1 057 € en moyenne, virement du 24 ou 31 juillet. Qui est concerné, le calendrier complet de l'été fiscal, comment vérifier le montant — et le régime du solde à payer, étalé d'office au-delà de 300 €.",
    href: "/guides/remboursement-impot",
    audience: "Tous les foyers fiscaux, salariés au prélèvement à la source",
    lecture: "6 min",
  },
  {
    titre: "CFE auto-entrepreneur",
    desc:
      "L'impôt local que presque tous les micro-entrepreneurs découvrent trop tard : pas de courrier, un avis déposé en silence dans l'espace professionnel impots.gouv.fr, une échéance unique le 15 décembre. Le calcul par base minimale (243 à 2 433 € selon le CA), les trois exonérations — année de création, première imposition réduite de moitié, CA sous 5 000 € — et les réflexes anti-majoration.",
    href: "/guides/cfe-auto-entrepreneur",
    audience: "Micro-entrepreneurs, créateurs récents",
    lecture: "7 min",
  },
  {
    titre: "Heures supplémentaires",
    desc:
      "Majoration d'au moins 25 %, réduction de cotisations salariales de 11,31 points, zéro impôt jusqu'à 7 500 € par an : l'heure sup est l'heure la mieux payée de votre mois, et le guide le chiffre au centime sur un cas type. Avec les plafonds (contingent de 220 h, durées maximales), le cas des heures complémentaires, et le piège du repos compensateur.",
    href: "/guides/heures-supplementaires",
    audience: "Salariés du privé, employeurs de TPE-PME",
    lecture: "8 min",
  },
  {
    titre: "Indemnité de rupture conventionnelle",
    desc:
      "Un quart de mois de salaire par année d'ancienneté jusqu'à dix ans, un tiers au-delà : la formule exacte du minimum légal, cinq cas chiffrés de 3 à 15 ans d'ancienneté, la fiscalité de chaque tranche — et le différé France Travail que déclenche toute indemnité supra-légale, jusqu'à 150 jours sans ARE. Avec le plafond unique d'exonération d'1 PASS voté dans le budget 2027, chiffré sur deux départs.",
    href: "/guides/indemnite-rupture-conventionnelle",
    audience: "Salariés en négociation de départ, RH",
    lecture: "8 min",
  },
  {
    titre: "Salaire d'un apprenti",
    desc:
      "La grille légale croisant l'âge (16-17, 18-20, 21-25, 26 et plus) et l'année de contrat, convertie en euros avec le SMIC de juin 2026 : de 504 € à 1 867 € bruts. Pourquoi le net est quasi égal au brut (exonération jusqu'à 50 % du SMIC), la règle du changement de tranche au mois suivant l'anniversaire, et l'exonération d'impôt jusqu'au SMIC annuel.",
    href: "/guides/salaire-apprenti",
    audience: "Apprentis, alternants, employeurs et CFA",
    lecture: "6 min",
  },
  {
    titre: "Prime de partage de la valeur",
    desc:
      "Jusqu'à 3 000 € — 6 000 € avec un accord d'intéressement — et une exonération totale (impôt et CSG compris) dans les entreprises de moins de 50 salariés jusqu'au 31 décembre 2026. Ce que le PLFSS 2027 prolonge (cotisations, CSG un an de plus) et ce qui disparaît (l'exonération d'impôt), l'option épargne salariale, et pourquoi une prime ne remplace jamais une augmentation.",
    href: "/guides/prime-partage-valeur",
    audience: "Salariés de TPE-PME, dirigeants employeurs",
    lecture: "7 min",
  },
  {
    titre: "13e mois",
    desc:
      "Aucune loi ne l'impose — mais dès qu'une convention, un accord, un contrat ou un usage le prévoit, c'est un droit. D'où vient le vôtre, le prorata d'année incomplète, les droits des temps partiels et des CDD, ce qu'il laisse en net, et les trois cas qui fâchent : salaire annoncé « sur 13 mois », prime substituée, condition de présence au versement.",
    href: "/guides/13e-mois",
    audience: "Salariés du privé, candidats en négociation d'embauche",
    lecture: "7 min",
  },
  {
    titre: "Seuil d'imposition 2027",
    desc:
      "Le revenu maximal sans impôt, recalculé pour six situations familiales avec le barème de la loi de finances 2027 adoptée le 18 décembre : 17 963 € pour un célibataire, 33 561 € pour un couple. Pourquoi ce n'est pas 11 855 €, l'écart avec 2026, et la traduction en salaire net mensuel.",
    href: "/guides/seuil-imposition-2027",
    audience: "Salariés modestes, temps partiels, jeunes actifs, retraités",
    lecture: "7 min",
  },
  {
    titre: "Gratification de stage 2027",
    desc:
      "15 % du plafond horaire de la Sécurité sociale : 4,50 € de l'heure en 2026, 693 € pour 22 jours. Le seuil des deux mois, la franchise de cotisations, l'exonération d'impôt — et pourquoi le montant 2027 ne peut prendre que deux valeurs : avec le PASS 2027 estimé, le plafond horaire resterait à 30 € et la gratification à 4,50 €.",
    href: "/guides/gratification-stage-2027",
    audience: "Étudiants, stagiaires, tuteurs et services RH",
    lecture: "7 min",
  },
  {
    titre: "Salaire d'un apprenti en 2027",
    desc:
      "La grille légale (27 % à 100 % du SMIC) suit mécaniquement le SMIC, qui augmente de 1,6 % dès le 1er décembre 2026. Les montants en vigueur, l'effet chiffré de chaque point de hausse case par case, le régime de cotisations et d'impôt, l'aide employeur suspendue à la loi de finances, et le calendrier jusqu'à la paie de janvier.",
    href: "/guides/salaire-apprenti-2027",
    audience: "Apprentis, parents, CFA, employeurs",
    lecture: "7 min",
  },
  {
    titre: "Calendrier de paiement des retraites 2027",
    desc:
      "Les 24 dates de versement de l'année, calculées depuis les règles des caisses : Assurance retraite le 9 du mois suivant (avancé si week-end ou férié), Agirc-Arrco le premier jour ouvré. Les dernières échéances 2026, la différence terme échu / terme d'avance, et les quatre causes d'un virement en retard.",
    href: "/guides/calendrier-paiement-retraite-2027",
    audience: "Retraités du privé, futurs retraités",
    lecture: "6 min",
  },
  {
    titre: "Calendrier de paiement CAF 2027",
    desc:
      "Les 13 dates officielles de versement de la Caf, publiées le 27 novembre 2026 : le 5 du mois, avancé au vendredi 4 ou reporté au lundi 6 en cas de week-end. RSA, prime d'activité, aides au logement, allocations familiales, la prime de Noël et les vérifications à faire quand le virement tarde.",
    href: "/guides/calendrier-paiement-caf-2027",
    audience: "Allocataires de la Caf",
    lecture: "5 min",
  },
  {
    titre: "Date de paiement France Travail 2027",
    desc:
      "Allocation de décembre 2026 versée à partir du lundi 4 janvier 2027. Actualisation du 28 au 15, virement en début de mois suivant, dates 2027 attendues en attendant le calendrier officiel, mensualisation sur 30 jours et causes d'un paiement bloqué.",
    href: "/guides/calendrier-paiement-france-travail-2027",
    audience: "Demandeurs d'emploi indemnisés",
    lecture: "6 min",
  },
  {
    titre: "Augmentation de salaire 2027",
    desc:
      "Budgets entre 2 et 3 % selon WTW, Mercer et Michael Page, mais distribués à 97 % au mérite : 17 % d'augmentations générales contre 61 % l'année précédente. Le gain net calculé pour quatre profils, ce qu'il reste après 1,7 % d'inflation, et le calendrier pour peser sur l'enveloppe avant qu'elle soit répartie.",
    href: "/guides/augmentation-salaire-2027",
    audience: "Salariés en NAO, cadres en entretien annuel, managers",
    lecture: "8 min",
  },
  {
    titre: "SMIC 2027",
    desc:
      "Hausse de 1,6 % annoncée le 9 novembre pour le 1er décembre 2026 : environ 12,51 € de l'heure, 1 897 € bruts et 1 502 € nets par mois. Ce qui est officiel et ce qui attend le décret, ce qui se passe au 1er janvier 2027, la paie de décembre, et la formule légale. Page corrigée au centime le jour de la parution au Journal officiel.",
    href: "/guides/smic-2027",
    audience: "Salariés au SMIC, employeurs, apprentis",
    lecture: "7 min",
  },
  {
    titre: "Barème de l'impôt 2027",
    desc:
      "La loi de finances adoptée le 18 décembre 2026 relève toutes les tranches de 2,2 % : 0 % jusqu'à 11 855 €, puis 11, 30, 41 et 45 %. Décote, quotient familial et taux neutre du prélèvement à la source, l'effet chiffré sur votre impôt — et ce qu'aurait coûté un gel —, l'abattement des retraités limité à 1 000 € et le calendrier jusqu'au Journal officiel.",
    href: "/guides/bareme-impot-2027",
    audience: "Tous les contribuables, salariés et indépendants",
    lecture: "7 min",
  },
  {
    titre: "Plafond de la Sécurité sociale 2027",
    desc:
      "Le paramètre le plus discret de la paie française : le PASS (4 005 €/mois en 2026, 4 075 € estimés pour 2027) borne les cotisations plafonnées, découpe les tranches AGIRC-ARRCO, fixe les minima du portage salarial et la gratification des stagiaires — et, avec le budget 2027, plafonnerait les indemnités de rupture exonérées. Tout ce qui bougera avec lui au 1er janvier.",
    href: "/guides/plafond-securite-sociale-2027",
    audience: "Cadres, salariés portés, gestionnaires de paie",
    lecture: "7 min",
  },
  {
    titre: "Simulation TJM en portage salarial",
    desc:
      "Le net réel calculé pour six niveaux de TJM, de 300 à 800 € par jour : chiffre d'affaires, brut, net avant impôt. Avec la mécanique complète du calcul — pourquoi les pourcentages se composent au lieu de s'additionner — et les trois paramètres qui changent vraiment le résultat : frais de gestion, jours facturés, frais professionnels.",
    href: "/guides/simulation-tjm-portage-salarial",
    audience: "Freelances qui évaluent le portage, consultants en négociation de TJM",
    lecture: "7 min",
  },
  {
    titre: "Fiche de paie en portage salarial",
    desc:
      "Le bulletin du salarié porté ressemble à celui d'un salarié classique, mais son brut est le résultat d'un calcul qui part de la facturation. Chaque ligne expliquée avec un exemple complet, les quatre points à contrôler chaque mois — salaire minimum conventionnel, cohérence CA-brut, frais refacturables, taux de PAS — et le rôle du relevé de compte d'activité.",
    href: "/guides/fiche-de-paie-portage-salarial",
    audience: "Salariés portés, en poste ou en cours de signature",
    lecture: "7 min",
  },
  {
    titre: "Portage salarial ou CDI",
    desc:
      "La seule comparaison honnête part du budget employeur : à dépense identique, le CDI verse davantage de net, et l'écart chiffre le prix de l'indépendance. Tableau des différences réelles — la protection sociale est identique, la garantie de revenu non —, le risque de requalification du faux portage, et les critères pour trancher selon votre situation.",
    href: "/guides/portage-salarial-ou-cdi",
    audience: "Salariés qui hésitent à se lancer, consultants qu'on veut internaliser",
    lecture: "8 min",
  },
  {
    titre: "Frais de gestion en portage : le tableau des 10 sociétés",
    desc:
      "Modèle tarifaire, frais affichés et net calculé à 5 000, 10 000 et 15 000 € de CA mensuel pour les 10 sociétés du comparatif. Les trois modèles décryptés — pourcentage simple, plafonné, abonnement fixe —, et les questions à poser avant de signer.",
    href: "/guides/frais-gestion-portage-salarial",
    audience: "Freelances qui comparent les sociétés de portage",
    lecture: "7 min",
  },
  {
    titre: "Frais professionnels en portage",
    desc:
      "Refacturables au client ou déduits du chiffre d'affaires : deux régimes aux effets très différents. 300 € de frais non refacturables ne coûtent qu'environ 150 € de net réel — le mécanisme chiffré, la récupération de TVA que peu de sociétés mettent en avant, et l'arbitrage avec vos droits futurs.",
    href: "/guides/frais-professionnels-portage-salarial",
    audience: "Salariés portés avec matériel, déplacements ou formation à financer",
    lecture: "6 min",
  },
  {
    titre: "Salaire du président de SASU",
    desc:
      "De zéro à la totalité du résultat : le président fixe librement sa rémunération, et chaque euro suit un chemin fiscal différent selon qu'il part en salaire ou en dividende. Trois scénarios calculés sur un cas type, les critères d'arbitrage — revenu régulier, retraite, couverture santé — et le piège du salaire zéro prolongé.",
    href: "/guides/salaire-president-sasu",
    audience: "Présidents de SASU, créateurs en réflexion sur leur rémunération",
    lecture: "8 min",
  },
  {
    titre: "Expert-comptable pour une SASU : combien ça coûte",
    desc:
      "Pas obligatoire, mais presque toujours pris : les obligations comptables réelles d'une SASU selon Service-Public, les prix publics des cabinets en ligne (de 69 à 179 € HT par mois), et ce que les honoraires retirent vraiment de ton net une fois déduits, calculé par notre simulateur.",
    href: "/guides/expert-comptable-sasu-prix",
    audience: "Présidents de SASU et freelances qui créent leur société",
    lecture: "8 min",
  },
  {
    titre: "SASU et chômage du dirigeant",
    desc:
      "« Assimilé salarié » ne veut pas dire assuré chômage : le président de SASU ne cotise pas à l'assurance chômage et n'ouvre aucun droit à l'ARE, quel que soit son salaire. Pourquoi, les exceptions réelles — cumul avec un contrat de travail, rescrit France Travail —, les alternatives, et la comparaison chiffrée avec le portage.",
    href: "/guides/sasu-chomage-dirigeant",
    audience: "Créateurs de SASU, dirigeants qui découvrent l'angle mort",
    lecture: "7 min",
  },
  {
    titre: "Dividendes en SASU",
    desc:
      "La flat tax de 30 % ne raconte que la moitié de l'histoire : un euro de bénéfice paie d'abord l'impôt sur les sociétés, puis le PFU — soit environ 40 % de prélèvements combinés sur la première tranche. Le trajet complet chiffré, l'option du barème avec abattement de 40 %, et la règle des 10 % du capital qui change tout en EURL.",
    href: "/guides/dividendes-sasu-ou-salaire",
    audience: "Dirigeants de SASU et d'EURL qui arbitrent leur distribution",
    lecture: "7 min",
  },
  {
    titre: "Auto-entrepreneur et chômage",
    desc:
      "Le micro-entrepreneur ne cotise pas à l'assurance chômage : pas d'ARE en cas d'arrêt. L'ATI existe — environ 600 à 800 € par mois pendant six mois — mais ses conditions excluent la plupart des candidats. Le mécanisme qui fonctionne vraiment : cumuler des droits ARE déjà acquis avec une micro-entreprise, ARE mensuelle ou ARCE en capital.",
    href: "/guides/auto-entrepreneur-chomage",
    audience: "Micro-entrepreneurs, demandeurs d'emploi qui créent leur activité",
    lecture: "7 min",
  },
  {
    titre: "Compte bancaire auto-entrepreneur 2027",
    desc:
      "Pas de compte pro obligatoire, mais un compte dédié au-delà de 10 000 € de chiffre d'affaires deux années de suite, et dès le départ pour une activité commerciale. La règle officielle, le compte personnel dédié face au compte professionnel, les offres gratuites et payantes comparées, et le droit au compte en cas de refus.",
    href: "/guides/compte-bancaire-auto-entrepreneur",
    audience: "Micro-entrepreneurs qui créent ou dépassent 10 000 € de chiffre d'affaires",
    lecture: "7 min",
  },
  {
    titre: "Logiciel de facturation électronique : comparatif 2027",
    desc:
      "Recevoir depuis le 1er septembre 2026, émettre à partir du 1er septembre 2027 : ce que la réforme impose à un auto-entrepreneur, sept outils comparés dont cinq avec une offre gratuite, leur statut de plateforme agréée, et quatre questions à poser avant de s'abonner.",
    href: "/guides/logiciel-facturation-electronique-auto-entrepreneur",
    audience: "Micro-entrepreneurs et freelances qui facturent des professionnels",
    lecture: "7 min",
  },
  {
    titre: "Cumuler salariat et micro-entreprise",
    desc:
      "Légal, sans plafond, sans autorisation — mais trois clauses à vérifier avant la première facture : exclusivité, loyauté, non-concurrence. Le revenu combiné calculé sur un cas type CDI + side business, la question des cotisations doubles, et le cas d'école du versement libératoire quand le salaire occupe déjà les tranches basses du barème.",
    href: "/guides/cumul-salarie-auto-entrepreneur",
    audience: "Salariés avec un projet parallèle, side businesses en démarrage",
    lecture: "7 min",
  },
  {
    titre: "Auto-entrepreneur",
    desc:
      "L'auto-entreprise (micro-entreprise) est le statut le plus simple et le moins coûteux pour démarrer une activité en France. Ce guide détaille la création, les quatre catégories de cotisations URSSAF (BIC vente, BIC services, BNC régime général, BNC CIPAV), l'ACRE 2026, les plafonds de chiffre d'affaires, les seuils de franchise TVA et le versement libératoire.",
    href: "/guides/auto-entrepreneur",
    audience: "Freelances qui démarrent, activités secondaires, petits CA",
    lecture: "10 min",
  },
  {
    titre: "SASU vs EURL",
    desc:
      "SASU et EURL sont les deux formes de société à un seul associé. Ce guide compare leur fonctionnement : charges sociales (assimilé-salarié vs TNS), impôt sur les sociétés, versement de dividendes, flat tax, protection sociale. Il couvre les trois scénarios types (100 % salaire, mix, 100 % dividendes) et précise le point de bascule qui avantage l'un ou l'autre selon votre situation.",
    href: "/guides/sasu-eurl",
    audience: "Dirigeants, freelances avec CA élevé, transition AE vers société",
    lecture: "11 min",
  },
  {
    titre: "Salaire brut et net",
    desc:
      "Ce guide explique ligne à ligne le passage du salaire brut au salaire net en France : cotisations salariales (sécurité sociale, retraite AGIRC-ARRCO, CSG/CRDS, APEC), tranches T1 et T2 selon le PASS, coût employeur, prélèvement à la source. Il couvre les différences cadre/non-cadre et donne les clés pour comprendre sa fiche de paie et négocier son salaire.",
    href: "/guides/salaire-brut-net",
    audience: "Salariés, candidats en négociation, dirigeants employeurs",
    lecture: "9 min",
  },
  {
    titre: "TJM freelance",
    desc:
      "Le Taux Journalier Moyen conditionne le revenu d'un freelance, son positionnement marché et sa capacité à encaisser les périodes creuses. Ce guide couvre la formule de calcul (3 méthodes), les grilles de TJM par métier en 2026 (dev, data, design, conseil), les variations par statut juridique et par zone géographique, et les leviers concrets pour négocier et augmenter son TJM.",
    href: "/guides/tjm-freelance",
    audience: "Freelances tech, consultants, designers, rédacteurs",
    lecture: "11 min",
  },
  {
    titre: "TJM développeur web freelance 2026",
    desc:
      "Le TJM d'un développeur web du junior au senior selon les baromètres 2026, le tarif qui égale un salaire de confirmé calculé par bissection, et ce que 550 € par jour deviennent en net selon le statut — micro, portage, SASU, EURL. Avec l'effet des jours facturés et les leviers propres au métier : stack, périmètre livré, contrat en direct.",
    href: "/guides/tjm-developpeur-web",
    audience: "Développeurs web et fullstack qui se lancent ou renégocient",
    lecture: "9 min",
  },
  {
    titre: "TJM data scientist freelance 2026",
    desc:
      "750 € par jour pour un data scientist confirmé : d'où vient ce chiffre, quel TJM égale le salaire du métier, et combien il reste en net selon le statut une fois le plafond micro dépassé. Mise en production, IA générative, temps partiel : les leviers qui déplacent la grille.",
    href: "/guides/tjm-data-scientist",
    audience: "Data scientists, ML engineers, analystes qui passent en freelance",
    lecture: "9 min",
  },
  {
    titre: "TJM DevOps freelance 2026",
    desc:
      "Le TJM d'un DevOps ou SRE en 2026, le tarif d'équivalence avec le salaire, le net statut par statut et la sensibilité aux jours facturés. Kubernetes, certifications cloud, astreintes facturées à part : ce qui fait monter la grille.",
    href: "/guides/tjm-devops",
    audience: "DevOps, SRE, administrateurs système en transition vers le freelance",
    lecture: "9 min",
  },
  {
    titre: "TJM product manager freelance 2026",
    desc:
      "700 € par jour pour un product manager confirmé, 500 à 600 € pour un product owner en régie : la grille 2026, le TJM qui égale le salaire du métier, et le net statut par statut. Discovery contre backlog, domaine, niveau d'interlocuteur, temps partiel : les leviers qui déplacent le tarif.",
    href: "/guides/tjm-product-manager",
    audience: "Product managers et product owners qui passent en freelance",
    lecture: "9 min",
  },
  {
    titre: "TJM designer UX/UI freelance 2026",
    desc:
      "Le TJM d'un designer UX/UI de 400 à 800 € par jour selon les baromètres, le tarif qui égale le salaire d'un confirmé, et le net en micro, portage ou SASU. Agence ou équipe produit, forfait ou journée, recherche et design system : ce qui fait monter la grille.",
    href: "/guides/tjm-designer-ux",
    audience: "Designers UX/UI indépendants ou en transition",
    lecture: "9 min",
  },
  {
    titre: "TJM chef de projet IT freelance 2026",
    desc:
      "Chef de projet, scrum master, PMO : 450 à 800 € par jour selon le niveau, le TJM d'équivalence avec le salaire, le net selon le statut et le poids des jours facturés. Chaîne d'intermédiation des ESN, secteurs réglementés, certifications : les leviers du tarif.",
    href: "/guides/tjm-chef-de-projet-it",
    audience: "Chefs de projet IT, scrum masters et PMO en régie",
    lecture: "9 min",
  },
  {
    titre: "TJM marketing digital freelance 2026",
    desc:
      "SEO, SEA, CRM, growth : 400 à 850 € par jour selon le niveau, le TJM d'équivalence avec le salaire, le net selon le statut et le poids des jours facturés. Résultat prouvé, budget média piloté, abonnement mensuel : les leviers du tarif.",
    href: "/guides/tjm-marketing-digital",
    audience: "Freelances marketing, SEO, SEA et growth",
    lecture: "9 min",
  },
  {
    titre: "TJM consultant IT freelance 2026",
    desc:
      "Consultant technique, SI, AMOA, intégrateur : 450 à 700 € par jour selon le baromètre Free-Work, le TJM d'équivalence avec le salaire, le net selon le statut et le poids des jours facturés. Spécialité éditeur, secteur, référencement direct : les leviers du tarif.",
    href: "/guides/tjm-consultant-it",
    audience: "Consultants IT en régie, en ESN ou en transition",
    lecture: "9 min",
  },
  {
    titre: "TJM architecte logiciel freelance 2026",
    desc:
      "Architecte technique, solutions, applicatif : 450 à 750 € par jour selon le baromètre, le TJM d'équivalence avec le salaire, le net selon le statut et le poids des jours facturés. Périmètre cloud, temps partagé, rôle de décision : les leviers du tarif.",
    href: "/guides/tjm-architecte-logiciel",
    audience: "Architectes logiciel et développeurs seniors qui passent architecte",
    lecture: "9 min",
  },
] as const;

export default function GuidesPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Guides Salairia 2026",
      itemListElement: guides.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}${g.href}`,
        name: g.titre,
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <nav
          aria-label="Fil d'Ariane"
          className="flex items-center gap-2 text-sm text-foreground/70"
        >
          <Link href="/" className="transition hover:text-primary">
            Accueil
          </Link>
          <span aria-hidden>›</span>
          <span className="text-foreground">Guides</span>
        </nav>

        <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-primary">
          <CalendarIcon className="h-3.5 w-3.5" />
          À jour novembre 2026
        </span>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Guides pratiques 2026
        </h1>
        <p className="mt-3 text-2xl font-semibold text-primary sm:text-3xl">
          Comprendre votre rémunération, statut par statut
        </p>

        <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-foreground/80">
          <p>
            Les guides Salairia expliquent en profondeur chacun des statuts et
            régimes de rémunération accessibles en France : portage salarial,
            auto-entreprise, SASU, EURL, salaire brut et net. Chaque guide est
            construit pour répondre à la même question sous deux angles —
            comprendre la mécanique (cotisations, plafonds, règles) et agir sur
            votre situation (choisir, simuler, comparer).
          </p>
          <p>
            Ces guides sont complémentaires de nos{" "}
            <Link href="/simulateurs" className="text-primary hover:underline">
              simulateurs
            </Link>
            . Un simulateur répond en quelques secondes à la question
            «&nbsp;combien ?&nbsp;» ; un guide répond au «&nbsp;comment ?&nbsp;»
            et au «&nbsp;pourquoi ?&nbsp;». Avant d&apos;utiliser un simulateur,
            le guide vous aide à savoir quel statut correspond à votre
            situation ; après, il vous donne les clés pour appliquer le
            résultat dans le monde réel.
          </p>
          <p>
            Tous nos guides reposent sur des sources officielles : URSSAF,
            BOSS.gouv.fr, Légifrance, Code du travail, INSEE, DARES. Les
            chiffres clés (taux de cotisations, plafonds, seuils, PASS) sont
            datés de 2026 et centralisés dans nos calculators pour garantir la
            cohérence entre chaque page.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {guides.map((g) => (
            <li key={g.titre}>
              <Link href={g.href} className="block h-full">
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-xl font-bold text-foreground">
                      {g.titre}
                    </h2>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                      <FileTextIcon className="h-3 w-3" />
                      {g.lecture}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {g.desc}
                  </p>
                  <p className="text-xs italic text-foreground/60">
                    Pour qui : {g.audience}
                  </p>
                  <span className="mt-auto pt-2 text-sm font-semibold text-primary">
                    Lire le guide →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-16 rounded-2xl border border-border bg-muted/30 p-6 sm:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold tracking-tight text-foreground">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CompassIcon className="h-4 w-4" />
            </span>
            Notre méthodologie
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/80">
            <p>
              Chaque guide Salairia est construit selon trois principes :
            </p>
            <ul className="space-y-2">
              <li>
                • <strong>Sources officielles uniquement</strong> — chaque
                chiffre (taux, plafond, seuil) provient des publications
                URSSAF, BOSS.gouv.fr, Legifrance, INSEE ou DARES. Les sources
                sont citées en bas de chaque guide.
              </li>
              <li>
                • <strong>Constantes centralisées</strong> — les taux et
                plafonds 2026 utilisés dans les guides sont les mêmes que ceux
                de nos simulateurs, garantissant la cohérence chiffre à chiffre
                entre les pages.
              </li>
              <li>
                • <strong>Revue annuelle</strong>{" "}— les guides sont relus
                chaque janvier pour intégrer les évolutions fiscales et
                sociales de l&apos;année. Les mises à jour intermédiaires sont
                faites dès publication d&apos;un texte réglementaire nouveau.
              </li>
            </ul>
            <p>
              Pour le détail complet des sources, du processus de rédaction et
              de la gestion des erreurs, voir notre{" "}
              <Link
                href="/methodologie"
                className="text-primary hover:underline"
              >
                page méthodologie
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
