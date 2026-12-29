import type { Metadata } from "next";
import Link from "next/link";
import GuideShell, { type GuideMeta } from "@/components/GuideShell";
import ServiceBouton from "@/components/services/ServiceBouton";
import { IconBadge, CalendarIcon, EuroIcon, CompassIcon, InfoIcon } from "@/components/icons";
import { SALAIRE_2026 } from "@/lib/calculators/salaire-brut-net";
import { smicDecembre2026, SMIC_JANVIER_2027 } from "@/lib/smic-annonce";
import { PASS_2027 } from "@/lib/pass-2027";

// Mise à jour du 28 décembre 2026. Lois de finances : textes définitifs
// adoptés par l'Assemblée nationale le 18 décembre 2026 (LF : T.A. n° 413 ;
// LFSS : T.A. n° 412), lus ce jour-là, pas encore promulgués. Les lignes
// marquées « Voté » ont été vérifiées dans ces textes ; les autres restent au
// statut du projet. PASS 2027 : arrêté du 18 novembre 2026 (voir pass-2027.ts),
// confirmé par la circulaire Cnav n° 2026-40 du 21 décembre 2026.
const PASS_2027_M = PASS_2027.MENSUEL;
const PASS_2027_A = PASS_2027.ANNUEL;

const EUR = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const EUR2 = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });

type Statut = "acquis" | "vote" | "projet" | "estimation" | "attente";

const STATUTS: Record<Statut, { label: string; className: string }> = {
  acquis: { label: "Acquis", className: "bg-accent/10 text-accent" },
  vote: { label: "Voté, pas encore promulgué", className: "bg-primary/10 text-primary" },
  projet: { label: "Projet de loi", className: "bg-amber-100 text-amber-900" },
  estimation: { label: "Estimation officielle", className: "bg-primary/10 text-primary" },
  attente: { label: "Texte attendu", className: "bg-muted text-muted-foreground" },
};

const meta: GuideMeta = {
  slug: "ce-qui-change-1er-janvier-2027",
  titre: "Ce qui change pour votre argent au 1er janvier 2027",
  sousTitre: "Impôt, retraites, plafond Sécu, PPV, indemnités, micro-entreprise : ce que disent les textes adoptés le 18 décembre, vérifiés texte par texte",
  chapo: "Chaque 1er janvier, une dizaine de paramètres qui pilotent votre paie, vos cotisations et votre impôt sont refixés. Pour 2027, les deux lois budgétaires ont été définitivement adoptées le 18 décembre 2026 : barème de l'impôt relevé de 2,2 %, pensions de base revalorisées pour tous, abattement fiscal des retraités limité à 1 000 €, plafond unique pour les indemnités de rupture. Le plafond de la Sécurité sociale est fixé à 4 075 € par mois et le SMIC ne bouge pas au 1er janvier, sauf à Mayotte. Cette page distingue ce qui est acquis, ce qui est voté mais pas encore promulgué, et ce qui reste à publier — avec un lien vers notre analyse détaillée de chaque sujet.",
  filAriane: "1er janvier 2027",
  datePublished: "2026-08-25",
  dateModified: "2026-12-28",
  tocItems: [
    { id: "salaries", label: "Pour les salariés" },
    { id: "independants", label: "Pour les indépendants" },
    { id: "impots", label: "Impôts, retraites, prestations" },
    { id: "calendrier", label: "Le calendrier des annonces" },
  ],
  faq: [
    {
      q: "Que contient le budget 2027 adopté le 18 décembre 2026 ?",
      r: "Pour les ménages, d'après les textes définitifs adoptés par l'Assemblée nationale : l'indexation de 2,2 % du barème de l'impôt sur le revenu (2,1 % dans le projet), la revalorisation de toutes les pensions de base (le gel prévu au-delà de 1 260 € par mois a été supprimé), l'abattement de 10 % des retraités limité à 1 000 € au titre des pensions de retraite (3 000 € dans le projet), et l'imposition, au-delà du plafond de la Sécurité sociale, des indemnités de rupture. Les deux lois ne sont pas encore promulguées : le Conseil constitutionnel peut encore censurer des articles.",
    },
    {
      q: "Quels changements sont déjà certains au 1er janvier 2027 ?",
      r: "Sont acquis : le SMIC, inchangé à 12,51 € de l'heure au 1er janvier 2027 hors Mayotte (communiqué du conseil des ministres du 18 décembre), le plafond de la Sécurité sociale à 4 075 € par mois (arrêté du 18 novembre 2026), la fin du régime simplifié de TVA (loi de finances pour 2025) et le maintien des plafonds de la micro-entreprise jusqu'en 2028. Sont votés mais pas encore promulgués : le barème de l'impôt, la revalorisation des retraites, l'abattement des retraités et les indemnités de rupture. Le reste — prime de partage de la valeur, titres-restaurant, prime d'activité — figure ici au statut que nous avons pu vérifier.",
    },
    {
      q: "Mon salaire net va-t-il changer au 1er janvier 2027 ?",
      r: `Trois mécanismes peuvent le faire bouger sans que rien ne change sur votre contrat : une modification des cotisations ou de leurs assiettes (aucune hausse de taux salariale n'est prévue dans le PLFSS 2027), le déplacement de la frontière tranche 1 / tranche 2 avec le nouveau plafond de la Sécurité sociale — ${EUR.format(PASS_2027_M)} par mois en 2027 selon l'arrêté du 18 novembre 2026, contre ${EUR.format(SALAIRE_2026.PASS_MENSUEL)} — et les grilles de taux neutre du prélèvement à la source, relevées par la loi de finances adoptée le 18 décembre, si votre employeur n'a pas de taux personnalisé. Votre taux de PAS personnalisé, lui, ne change pas en janvier : il a été fixé en septembre.`,
    },
    {
      q: "Les plafonds et les taux de la micro-entreprise changent-ils en 2027 ?",
      r: "Non. Les plafonds de chiffre d'affaires sont figés pour 2026-2028 (83 600 € pour les services et professions libérales, 203 100 € pour la vente), le PLFSS 2027 ne contient aucune mesure sur les taux de cotisations, et les seuils de franchise de TVA ont été pérennisés par une loi du 3 novembre 2025 — le seuil unique à 25 000 € est abandonné. Le changement concret est déclaratif : les micro-entrepreneurs qui facturent la TVA passent à des déclarations trimestrielles au 1er janvier 2027.",
    },
    {
      q: "Et pour les retraités ?",
      r: "Deux rendez-vous distincts. La complémentaire Agirc-Arrco est revalorisée de 1,4 % au 1er novembre 2026, par décision des partenaires sociaux du 14 octobre. Pour les pensions de base du 1er janvier 2027, le texte définitif de la loi de financement de la Sécurité sociale ne contient plus le gel prévu au-delà de 1 260 € : toutes suivent la règle légale, +1,8 % selon notre calcul, coefficient officiel attendu de la CNAV. Côté impôt, la loi de finances limite à 1 000 € par foyer l'abattement de 10 % au titre des pensions de retraite, dès les revenus 2026, sauf pour les foyers qui n'étaient pas imposables sur 2025. Enfin, la même loi de financement remplace, à une date fixée par décret, la récupération de l'ASPA sur la succession par une réduction forfaitaire pour les bénéficiaires propriétaires de leur logement ou logés gratuitement.",
    },
    {
      q: "Quand tous les montants seront-ils connus ?",
      r: "Presque tous le sont : SMIC, plafond de la Sécurité sociale, barème de l'impôt et abattement des retraités figurent dans des textes publiés ou adoptés. Restent la promulgation des deux lois de finances, après un éventuel contrôle du Conseil constitutionnel, et la circulaire de la CNAV qui fixe le coefficient de revalorisation des pensions et les montants de l'ASPA. Cette page est mise à jour à chaque publication au Journal officiel.",
    },
  ],
  sources: [
    { label: "Loi de finances pour 2027 — texte définitif adopté le 18 décembre 2026, T.A. n° 413 (Assemblée nationale)", href: "https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire.pdf" },
    { label: "Loi de financement de la Sécurité sociale pour 2027 — texte définitif adopté le 18 décembre 2026, T.A. n° 412 (Assemblée nationale)", href: "https://www.assemblee-nationale.fr/dyn/17/textes/l17t0412_texte-adopte-provisoire.pdf" },
    { label: "Circulaire Cnav n° 2026-40 du 21 décembre 2026 — plafond de la Sécurité sociale 2027", href: "https://legislation.lassuranceretraite.fr/Documents/Circulaires/Pdf/circulaire_cnav_2026_40_21122026.pdf" },
    { label: "Ministère du Travail — communiqué du conseil des ministres : SMIC au 1er janvier 2027, relèvement à Mayotte (18 décembre 2026)", href: SMIC_JANVIER_2027.URL_SOURCE },
    { label: "Décret n° 2026-1082 du 25 novembre 2026 portant relèvement du salaire minimum de croissance, JO du 26 novembre 2026 (Légifrance)", href: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055143987" },
    { label: "Public Sénat — budget 2027 de la Sécurité sociale : échec de la commission mixte paritaire (26 novembre 2026)", href: "https://www.publicsenat.fr/actualites/politique/budget-2027-de-la-securite-sociale-echec-de-la-tentative-de-compromis-entre-deputes-et-senateurs" },
    { label: "Projet de loi de finances pour 2027, n° 3210 (Assemblée nationale)", href: "https://www.assemblee-nationale.fr/dyn/17/textes/l17b3210_projet-loi.pdf" },
    { label: "Projet de loi de financement de la Sécurité sociale pour 2027, n° 3211 (Assemblée nationale)", href: "https://www.assemblee-nationale.fr/dyn/17/textes/l17b3211_projet-loi" },
    { label: "impots.gouv.fr — le régime simplifié de TVA est supprimé à compter du 1er janvier 2027", href: "https://www.impots.gouv.fr/actualite/le-regime-simplifie-dimposition-la-tva-est-supprime-compter-du-1er-janvier-2027" },
    { label: "Légifrance — Journal officiel (décrets et arrêtés de fin d'année)", href: "https://www.legifrance.gouv.fr/" },
    { label: "URSSAF — taux et barèmes", href: "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes.html" },
  ],
};

export const metadata: Metadata = {
  title: "Ce qui change au 1er janvier 2027 : impôt, retraites, PASS, PPV, micro",
  description: "Le récapitulatif de ce qui bouge au 1er janvier 2027, d'après les textes adoptés le 18 décembre : barème de l'impôt +2,2 %, retraites +1,8 % pour tous, abattement des retraités limité à 1 000 €, PASS à 4 075 €, SMIC inchangé hors Mayotte, indemnités de rupture, micro-entreprise. Ce qui est acquis, ce qui est voté, ce qui reste à publier.",
  alternates: { canonical: `/guides/${meta.slug}` },
  openGraph: {
    title: "Ce qui change pour votre argent au 1er janvier 2027",
    description: "Impôt, retraites, PASS, SMIC, micro : ce que disent les textes adoptés le 18 décembre, et ce qui est déjà acquis.",
    url: `/guides/${meta.slug}`,
  },
};

interface Ligne {
  quoi: string;
  statut: Statut;
  actuel: string;
  prevu: string;
  href: string;
  lien: string;
}

function Tableau({ lignes }: { lignes: Ligne[] }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
      <table className="w-full min-w-[46rem] text-left text-sm">
        <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-5 py-4">Paramètre</th>
            <th className="px-5 py-4">Aujourd&apos;hui</th>
            <th className="px-5 py-4">Ce qui est prévu pour 2027</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((l) => (
            <tr key={l.quoi} className="border-b border-border align-top last:border-b-0">
              <td className="px-5 py-4 font-semibold text-foreground">
                {l.quoi}
                <span className={`mt-2 block w-fit rounded-full px-2 py-0.5 text-xs font-semibold ${STATUTS[l.statut].className}`}>
                  {STATUTS[l.statut].label}
                </span>
                <Link href={l.href} className="mt-2 block text-xs font-semibold text-primary underline-offset-4 hover:underline">
                  {l.lien} →
                </Link>
              </td>
              <td className="px-5 py-4 tabular-nums text-foreground/80">{l.actuel}</td>
              <td className="px-5 py-4 text-foreground/80">{l.prevu}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <GuideShell meta={meta}>
      <div className="flex flex-wrap gap-2 text-xs">
        {(Object.keys(STATUTS) as Statut[]).map((s) => (
          <span key={s} className={`rounded-full px-2 py-0.5 font-semibold ${STATUTS[s].className}`}>
            {STATUTS[s].label}
          </span>
        ))}
        <span className="self-center text-muted-foreground">
          — « projet de loi » : mesure du PLF ou du PLFSS 2027 déposés le 1er octobre 2026, modifiable jusqu&apos;au vote.
        </span>
      </div>

      <section id="salaries" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><EuroIcon className="w-4 h-4" /></IconBadge>
          Pour les salariés
        </h2>
        <Tableau lignes={[
          {
            quoi: "SMIC",
            statut: "acquis",
            actuel: `${EUR2.format(smicDecembre2026.mensuel)} bruts/mois (${EUR2.format(smicDecembre2026.horaire)}/h) depuis le 1er décembre 2026, décret du 25 novembre`,
            prevu: `Inchangé au 1er janvier 2027 : la hausse de 1,6 % du 1er décembre a dépassé la revalorisation légale de janvier (communiqué du conseil des ministres du 18 décembre 2026). Seule Mayotte est relevée, à ${EUR2.format(SMIC_JANVIER_2027.HORAIRE_MAYOTTE)} de l'heure.`,
            href: "/guides/smic-2027",
            lien: "Notre analyse SMIC 2027",
          },
          {
            quoi: "Plafond de la Sécurité sociale",
            statut: "acquis",
            actuel: `${EUR.format(SALAIRE_2026.PASS_MENSUEL)}/mois — ${EUR.format(SALAIRE_2026.PASS_ANNUEL)}/an`,
            prevu: `${EUR.format(PASS_2027_M)}/mois et ${EUR.format(PASS_2027_A)}/an au 1er janvier 2027, fixés par l'arrêté du 18 novembre 2026 (JO du 28 novembre). Nos simulateurs brut/net et portage basculent le 1er janvier.`,
            href: "/guides/plafond-securite-sociale-2027",
            lien: "Notre analyse PASS 2027",
          },
          {
            quoi: "Indemnités de rupture",
            statut: "vote",
            actuel: "Exonérées de cotisations jusqu'à 2 PASS et d'impôt jusqu'à 6 PASS (selon conditions) ; CSG due au-delà du montant légal",
            prevu: "Impôt : seule la part au-delà du plafond de la Sécurité sociale en vigueur au versement devient imposable (loi de finances adoptée, art. 2, avec des exceptions). Cotisations et CSG : même plafond unique pour les ruptures prenant effet à compter du 1er janvier 2027 (loi de financement adoptée, art. 8), sauf certains plans de sauvegarde de l'emploi validés avant.",
            href: "/guides/indemnite-rupture-conventionnelle",
            lien: "Notre guide rupture conventionnelle",
          },
          {
            quoi: "Prime de partage de la valeur",
            statut: "projet",
            actuel: "Exonérée de cotisations jusqu'à 3 000 € (6 000 € avec intéressement) ; exonération totale, CSG et impôt compris, sous 3 SMIC dans les entreprises de moins de 50 salariés, jusqu'au 31 décembre 2026",
            prevu: "PLFSS (art. 7) : exonération de cotisations pérennisée, plafond fixé par décret dans la limite d'1/15 du PASS. Dans les moins de 50 salariés, CSG-CRDS toujours exonérée pour les primes versées en 2027 — mais l'exonération d'impôt n'est pas prolongée.",
            href: "/guides/prime-partage-valeur",
            lien: "Notre guide PPV",
          },
          {
            quoi: "Titres-restaurant",
            statut: "projet",
            actuel: "Exonération patronale jusqu'à 7,32 €/titre ; courses alimentaires autorisées jusqu'au 31 décembre 2026",
            prevu: "Proposition de loi n° 2892 adoptée par l'Assemblée le 12 octobre 2026 (première lecture, sans voix contre) : courses autorisées sur 2027 puis pérennisées, titre dématérialisé en 2028. Le Sénat l'a adoptée à l'unanimité le 19 novembre dans une version modifiée (double plafond journalier, pas d'extension au dimanche) : commission mixte paritaire avant la fin de l'année. Sans promulgation d'ici le 31 décembre, fin de l'usage en supermarché au 1er janvier.",
            href: "/guides/titres-restaurant",
            lien: "Notre guide titres-restaurant",
          },
          {
            quoi: "Indemnités journalières",
            statut: "projet",
            actuel: "CSG à 6,2 % ; IJ d'affection de longue durée exonérées d'impôt, IJ d'accident du travail imposables à 50 %",
            prevu: "PLF (art. 2) : CSG à 9,2 % sur les IJ versées à compter du 1er janvier 2027 ; IJ d'ALD imposables à 50 % et IJ d'AT/MP à 100 %, dès les revenus 2026.",
            href: "/guides/arret-maladie-salaire",
            lien: "Arrêt maladie : ce que vous touchez",
          },
        ]} />
      </section>

      <ServiceBouton service="veille-paie" question="Employeur ou gestionnaire de paie ?" texte="Reçois chaque changement de paie le jour J, avec les montants à saisir." />

      <section id="independants" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CompassIcon className="w-4 h-4" /></IconBadge>
          Pour les indépendants
        </h2>
        <Tableau lignes={[
          {
            quoi: "Micro-entreprise : plafonds, taux, TVA",
            statut: "acquis",
            actuel: "83 600 € (services/BNC) et 203 100 € (vente) — taux 12,3 / 21,2 / 25,6 % — franchise TVA 37 500 / 85 000 €",
            prevu: "Rien ne bouge : plafonds figés jusqu'en 2028, aucune mesure sur les taux dans le PLFSS 2027, seuils de TVA pérennisés par la loi du 3 novembre 2025 (le seuil à 25 000 € est abrogé).",
            href: "/guides/plafonds-micro-entreprise-2027",
            lien: "Ce que le budget change, et ce qu'il ne change pas",
          },
          {
            quoi: "Déclarations de TVA",
            statut: "acquis",
            actuel: "Régime simplifié : une déclaration annuelle CA12 et deux acomptes",
            prevu: "Régime simplifié supprimé au 1er janvier 2027 (LF 2025, art. 38) : déclarations CA3 trimestrielles sous 1 M€ de CA, bascule automatique. Dernière CA12 au plus tard le 4 mai 2027.",
            href: "/guides/plafonds-micro-entreprise-2027",
            lien: "Le détail pour les micro-entrepreneurs",
          },
          {
            quoi: "Facturation électronique",
            statut: "acquis",
            actuel: "Depuis le 1er septembre 2026 : obligation de pouvoir recevoir des factures électroniques",
            prevu: "1er septembre 2027 : obligation d'émettre pour les TPE, PME et micro-entreprises. L'année 2027 est celle du choix d'une plateforme agréée.",
            href: "/actualites/facturation-electronique-1er-septembre-2026",
            lien: "Notre article sur la réforme",
          },
          {
            quoi: "Barème kilométrique",
            statut: "attente",
            actuel: "Barème inchangé depuis 2024 (5 CV : d × 0,636 jusqu'à 5 000 km) ; +20 % pour les électriques",
            prevu: "Arrêté publié vers mars 2027, pour la déclaration des revenus 2026. Gel reconduit ou revalorisation : notre page est mise à jour à la publication.",
            href: "/guides/bareme-kilometrique",
            lien: "Le barème et son calcul",
          },
        ]} />
      </section>

      <section id="impots" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><InfoIcon className="w-4 h-4" /></IconBadge>
          Impôts, retraites et prestations
        </h2>
        <Tableau lignes={[
          {
            quoi: "Barème de l'impôt sur le revenu",
            statut: "vote",
            actuel: "Tranches à 0/11/30/41/45 % : 11 600 € / 29 579 € / 84 577 € / 181 917 €",
            prevu: "Loi de finances adoptée le 18 décembre (art. 2) : +2,2 % sur toutes les tranches — 11 855 € / 30 230 € / 86 438 € / 185 919 € ; décote à 915 € (personne seule) et 1 513 € (couple) ; quotient familial à 1 847 € par demi-part ; grilles du taux neutre relevées.",
            href: "/guides/bareme-impot-2027",
            lien: "Le barème proposé, chiffré",
          },
          {
            quoi: "Abattement de 10 % des retraités",
            statut: "vote",
            actuel: "Plafonné à 4 439 € par foyer",
            prevu: "Loi de finances adoptée (art. 7) : 1 000 € au maximum au titre des pensions de retraite, dès les revenus 2026 (3 000 € dans le projet). Le plafond est atteint dès 10 000 € de pensions par an. Les foyers retraités non imposables sur 2025 gardent l'ancienne règle pour 2026.",
            href: "/guides/revalorisation-retraites-2027",
            lien: "Retraites : ce qui change en 2027",
          },
          {
            quoi: "Pensions de retraite de base",
            statut: "vote",
            actuel: "Revalorisation annuelle automatique sur l'inflation (novembre à octobre)",
            prevu: "+1,8 % pour toutes les pensions de base selon la règle légale (calcul Salairia sur les indices INSEE) : le gel prévu au-dessus de 1 260 €/mois a été supprimé du texte définitif. Coefficient officiel attendu de la CNAV. L'Agirc-Arrco a décidé +1,4 % au 1er novembre 2026.",
            href: "/guides/revalorisation-retraites-2027",
            lien: "Les deux revalorisations",
          },
          {
            quoi: "ASPA (minimum vieillesse)",
            statut: "vote",
            actuel: "Sommes versées récupérables sur la succession au-delà d'un seuil",
            prevu: "Loi de financement adoptée (art. 59) : la récupération sur succession est remplacée par une réduction forfaitaire de l'allocation pour les bénéficiaires propriétaires de leur logement ou logés gratuitement, à une date fixée par décret, au plus tard neuf mois après la promulgation. Les bénéficiaires actuels pourront choisir de garder l'ancien régime.",
            href: "/guides/aspa-2027",
            lien: "Notre guide ASPA 2027",
          },
          {
            quoi: "Prime d'activité",
            statut: "projet",
            actuel: `Montant forfaitaire ${EUR2.format(638.28)} depuis avril 2026`,
            prevu: "PLF (art. 74) : pas de revalorisation en 2027, sauf décret contraire. Le RSA, l'AAH et l'ASPA restent indexés sur l'inflation.",
            href: "/guides/prime-activite-2027",
            lien: "Montants et conditions",
          },
          {
            quoi: "Avance de crédits d'impôt",
            statut: "acquis",
            actuel: "60 % des crédits récurrents versés mi-janvier, calculés sur la dernière déclaration",
            prevu: "Versement autour du 15 janvier 2027. Modulable à la baisse jusqu'à mi-décembre 2026 si vos dépenses ont chuté — sous peine de remboursement l'été suivant.",
            href: "/guides/avance-credit-impot-janvier",
            lien: "Le mécanisme de l'avance",
          },
        ]} />
      </section>

      <section id="calendrier" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CalendarIcon className="w-4 h-4" /></IconBadge>
          Le calendrier des annonces, semaine par semaine
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <tbody>
              {[
                ["1er octobre 2026 ✓", "Dépôt du PLF 2027 et du PLFSS 2027 à l'Assemblée nationale : premiers chiffres officiels."],
                ["Début octobre 2026 ✓", "Rapport de la Commission des comptes de la Sécurité sociale : PASS 2027 estimé à 4 075 € par mois."],
                ["12 octobre 2026 ✓", "Titres-restaurant : proposition de loi adoptée par l'Assemblée en première lecture."],
                ["14 octobre 2026 ✓", "Agirc-Arrco : +1,4 % au 1er novembre, après vingt mois de gel du point."],
                ["23 octobre 2026 ✓", "PLFSS 2027 rejeté par l'Assemblée en première lecture (partie recettes, 115 voix contre 1), partie dépenses non examinée ; le Sénat s'en saisit à partir du 9 novembre."],
                ["4 novembre 2026 ✓", "PLF 2027 : l'Assemblée rejette la partie recettes (458 voix contre, 0 pour). Le texte initial du gouvernement, avec le barème relevé de 2,1 %, est transmis au Sénat."],
                ["13 novembre 2026 ✓", "Inflation d'octobre publiée par l'INSEE : la règle légale de revalorisation des retraites donne +1,8 % (calcul Salairia)."],
                ["16-18 novembre 2026 ✓", "Sénat : gel des pensions supprimé (329 voix pour, 0 contre), texte adopté le 18 novembre."],
                ["19 novembre 2026 ✓", "Titres-restaurant : le Sénat adopte la proposition de loi à l'unanimité (344 voix), dans une version modifiée ; commission mixte paritaire avant la fin de l'année."],
                ["26 novembre 2026 ✓", "PLFSS 2027 : échec de la commission mixte paritaire. Nouvelle lecture à l'Assemblée nationale, puis au Sénat ; l'Assemblée aura le dernier mot."],
                ["9 novembre 2026 ✓", "SMIC : hausse de 1,6 % annoncée pour le 1er décembre 2026, en avance sur la revalorisation de janvier."],
                ["26 novembre 2026 ✓", "SMIC : décret n° 2026-1082 publié au Journal officiel, 12,51 € de l'heure et 1 897,35 € par mois au 1er décembre."],
                ["Fin novembre 2026", "Rapport du groupe d'experts sur le SMIC : chiffrage de la revalorisation mécanique de janvier."],
                ["1er décembre 2026", "Entrée en vigueur du nouveau SMIC."],
                ["28 novembre 2026 ✓", "Arrêté PASS au Journal officiel : 4 075 € par mois en 2027."],
                ["Mi-décembre 2026", "Date limite pour moduler l'avance de crédits d'impôt."],
                ["18 décembre 2026 ✓", "Lois de finances et de financement de la Sécurité sociale 2027 définitivement adoptées par l'Assemblée nationale. SMIC : communiqué du conseil des ministres, pas de hausse au 1er janvier hors Mayotte."],
                ["Fin décembre – janvier", "Promulgation des deux lois, après un éventuel contrôle du Conseil constitutionnel ; circulaire CNAV sur la revalorisation des pensions."],
                ["1er janvier 2027", "Entrée en vigueur. Cette page bascule des « prévus » aux montants définitifs, et les constantes de nos simulateurs sont mises à jour le même jour."],
              ].map(([d, t]) => (
                <tr key={d} className="border-b border-border last:border-b-0">
                  <td className="w-48 whitespace-nowrap px-5 py-3 font-semibold text-foreground">{d}</td>
                  <td className="px-5 py-3 text-foreground/80">{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Pour mesurer l&apos;effet de ces changements sur votre situation
          plutôt que dans l&apos;absolu, nos simulateurs appliquent toujours
          les valeurs en vigueur :{" "}
          <Link href="/simulateurs/salaire-brut-net" className="text-primary underline-offset-4 hover:underline">brut/net</Link>,{" "}
          <Link href="/simulateurs/net-apres-impot" className="text-primary underline-offset-4 hover:underline">net après impôt</Link>,{" "}
          <Link href="/simulateurs/auto-entrepreneur" className="text-primary underline-offset-4 hover:underline">auto-entrepreneur</Link>{" "}
          et{" "}
          <Link href="/simulateurs/portage-salarial" className="text-primary underline-offset-4 hover:underline">portage salarial</Link>.
        </p>
      </section>
    </GuideShell>
  );
}
