import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import Link from "next/link";
import {
  IconBadge,
  CalendarIcon,
  EuroIcon,
  InfoIcon,
  ExternalLinkIcon,
} from "@/components/icons";
import ServiceBouton from "@/components/services/ServiceBouton";
import { SALAIRE_2026 } from "@/lib/calculators/salaire-brut-net";
import { PORTAGE_2026 } from "@/lib/calculators/portage";
import {
  PASS_2027,
  PASS_HORAIRE_2026,
  TAUX_GRATIFICATION_STAGE,
} from "@/lib/pass-2027";
import data from "@/data/actualites.json";

const article = data.articles.find(
  (a) => a.slug === "plafond-securite-sociale-2027-arrete-paru",
)!;

// Montants 2027 : arrêté du 18 novembre 2026 (constantes de pass-2027.ts).
// Montants 2026 : constantes des simulateurs (SALAIRE_2026, PORTAGE_2026).
const EUR0 = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const EUR2 = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });
const PCT = (x: number, d = 1) => `${x.toFixed(d).replace(".", ",")} %`;
const dateFr = (iso: string) =>
  new Date(iso)
    .toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
    .replace(/^1 /, "1er ");

const HAUSSE_MENSUELLE = PASS_2027.MENSUEL - SALAIRE_2026.PASS_MENSUEL;
const HAUSSE_ANNUELLE = PASS_2027.ANNUEL - SALAIRE_2026.PASS_ANNUEL;

const lignes = [
  { label: "Valeur annuelle (PASS)", avant: SALAIRE_2026.PASS_ANNUEL as number | null, apres: PASS_2027.ANNUEL },
  { label: "Valeur trimestrielle", avant: null, apres: PASS_2027.TRIMESTRIEL },
  { label: "Valeur mensuelle (PMSS)", avant: SALAIRE_2026.PASS_MENSUEL, apres: PASS_2027.MENSUEL },
  { label: "Valeur hebdomadaire", avant: null, apres: PASS_2027.HEBDOMADAIRE },
  { label: "Valeur journalière", avant: PASS_2027.JOURNALIER_2026, apres: PASS_2027.JOURNALIER },
  { label: "Valeur horaire", avant: PASS_HORAIRE_2026, apres: PASS_2027.HORAIRE },
];

// Cotisation salariale vieillesse plafonnée : taux du simulateur brut/net
// appliqué au plafond mensuel, soit son montant maximal pour un salaire
// égal ou supérieur au plafond.
const VIEILLESSE_MAX_2026 = SALAIRE_2026.SAL_VIEILLESSE_PLAFONNEE * SALAIRE_2026.PASS_MENSUEL;
const VIEILLESSE_MAX_2027 = SALAIRE_2026.SAL_VIEILLESSE_PLAFONNEE * PASS_2027.MENSUEL;

// SMIC en vigueur (1er décembre 2026) rapporté au plafond 2027.
const SMIC_EN_PCT_PASS = (SALAIRE_2026.SMIC_MENSUEL_BRUT / PASS_2027.MENSUEL) * 100;

// Minima conventionnels du portage : ratios du simulateur portage.
const minimaPortage = [
  { label: "Consultant junior", ratio: PORTAGE_2026.SALAIRE_MIN_JUNIOR_RATIO },
  { label: "Consultant senior", ratio: PORTAGE_2026.SALAIRE_MIN_SENIOR_RATIO },
  { label: "Forfait jours", ratio: PORTAGE_2026.SALAIRE_MIN_FORFAIT_JOURS_RATIO },
].map((m) => ({
  ...m,
  avant: m.ratio * PORTAGE_2026.PASS_MENSUEL,
  apres: m.ratio * PASS_2027.MENSUEL,
}));

const GRATIF_2026 = PASS_HORAIRE_2026 * TAUX_GRATIFICATION_STAGE;
const GRATIF_2027 = PASS_2027.HORAIRE * TAUX_GRATIFICATION_STAGE;

const TITRE_COURT = "PASS 2027 : l'arrêté est paru";

export const metadata: Metadata = {
  title: `${TITRE_COURT}, ${EUR0.format(PASS_2027.MENSUEL)} par mois`,
  description: `L'arrêté du 18 novembre 2026 fixe le plafond de la Sécurité sociale 2027 à ${EUR0.format(PASS_2027.MENSUEL)} par mois et ${EUR0.format(PASS_2027.ANNUEL)} par an. Montants officiels et effets sur la paie.`,
  alternates: { canonical: `/actualites/${article.slug}` },
  openGraph: {
    title: TITRE_COURT,
    description: `Plafond 2027 : ${EUR0.format(PASS_2027.MENSUEL)} par mois, ${EUR0.format(PASS_2027.ANNUEL)} par an, +${PCT(PASS_2027.HAUSSE_OFFICIELLE_PCT, 2)}. Ce qui change sur la paie au 1er janvier.`,
    url: `/actualites/${article.slug}`,
    type: "article",
  },
};

export default function ActualitePass2027Page() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: article.titre,
      description: article.chapo,
      author: {
        "@type": "Person",
        name: "Nizar Laghrifi",
        url: `${SITE_URL}/a-propos`,
      },
      publisher: { "@type": "Organization", name: "Salairia", url: SITE_URL },
      datePublished: article.datePublication,
      dateModified: article.dateModification,
      inLanguage: "fr-FR",
      url: `${SITE_URL}/actualites/${article.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Actualités", item: `${SITE_URL}/actualites` },
        { "@type": "ListItem", position: 3, name: article.titre, item: `${SITE_URL}/actualites/${article.slug}` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto w-full max-w-3xl px-6 py-12">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-sm text-foreground/70">
          <Link href="/" className="transition hover:text-primary">Accueil</Link>
          <span aria-hidden>›</span>
          <Link href="/actualites" className="transition hover:text-primary">Actualités</Link>
          <span aria-hidden>›</span>
          <span className="text-foreground">PASS 2027</span>
        </nav>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
            {article.categorie}
          </span>
          <span className="inline-flex items-center gap-2 text-muted-foreground">
            <CalendarIcon className="h-3.5 w-3.5" />
            <time dateTime={article.datePublication}>{dateFr(article.datePublication)}</time>
          </span>
          <span className="text-muted-foreground">· {article.tempsLecture} min</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {article.titre}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-foreground/80">
          {article.chapo}
        </p>

        <div className="mt-10 space-y-12">
          <section>
            <h2 className="flex items-center text-2xl font-bold text-foreground">
              <IconBadge><CalendarIcon className="w-4 h-4" /></IconBadge>
              Ce que fixe l&apos;arrêté
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              L&apos;{PASS_2027.ARRETE} portant fixation du plafond de la
              sécurité sociale pour l&apos;année 2027 a été publié au Journal
              officiel du {dateFr(PASS_2027.DATE_JO)}. Il s&apos;applique aux
              cotisations dues au titre des périodes d&apos;activité courant à
              compter du <strong>{dateFr(PASS_2027.DATE_EFFET)}</strong>. Il
              confirme la valeur annoncée en octobre par le Bulletin officiel de
              la Sécurité sociale : une hausse de{" "}
              <strong>{PCT(PASS_2027.HAUSSE_OFFICIELLE_PCT, 2)}</strong> par
              rapport à 2026.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
              <table className="w-full min-w-[30rem] text-left text-sm">
                <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3">Plafond</th>
                    <th className="px-5 py-3 text-right">2026</th>
                    <th className="px-5 py-3 text-right">2027</th>
                  </tr>
                </thead>
                <tbody>
                  {lignes.map((l) => (
                    <tr key={l.label} className="border-b border-border last:border-b-0">
                      <td className="px-5 py-3 font-semibold text-foreground">{l.label}</td>
                      <td className="whitespace-nowrap px-5 py-3 text-right tabular-nums text-foreground/80">
                        {l.avant === null ? "—" : EUR0.format(l.avant)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3 text-right font-semibold tabular-nums text-foreground">
                        {EUR0.format(l.apres)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Le plafond mensuel progresse donc de{" "}
              {EUR0.format(HAUSSE_MENSUELLE)}, le plafond annuel de{" "}
              {EUR0.format(HAUSSE_ANNUELLE)}. À Mayotte, le plafond mensuel
              est fixé à {EUR0.format(PASS_2027.MENSUEL_MAYOTTE)}, en hausse
              de {PCT(PASS_2027.HAUSSE_MAYOTTE_PCT)}. La hausse suit
              l&apos;évolution du salaire moyen par tête de l&apos;année
              précédente.
            </p>
          </section>

          <section>
            <h2 className="flex items-center text-2xl font-bold text-foreground">
              <IconBadge><EuroIcon className="w-4 h-4" /></IconBadge>
              Ce que cela change sur la paie
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              <strong>Pour un salarié au SMIC, rien de visible.</strong> Le
              SMIC mensuel en vigueur depuis le 1er décembre 2026{" "}
              ({EUR2.format(SALAIRE_2026.SMIC_MENSUEL_BRUT)} brut) représente{" "}
              {PCT(SMIC_EN_PCT_PASS)} du plafond 2027 : tout le salaire reste
              en tranche 1, et les cotisations se calculent aux mêmes taux.
              C&apos;est la revalorisation du SMIC, pas celle du plafond, qui
              fera bouger son bulletin de janvier.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              <strong>Au-dessus du plafond, la répartition change.</strong> La
              cotisation vieillesse plafonnée et la tranche 1 de la retraite
              complémentaire s&apos;appliquent jusqu&apos;au plafond mensuel ;
              la tranche 2 commence au-delà. Avec le taux salarial de{" "}
              {PCT(SALAIRE_2026.SAL_VIEILLESSE_PLAFONNEE * 100, 2)} utilisé par
              notre simulateur, la cotisation vieillesse plafonnée
              maximale passe de {EUR2.format(VIEILLESSE_MAX_2026)} à{" "}
              {EUR2.format(VIEILLESSE_MAX_2027)} par mois. Les gestionnaires de
              paie doivent paramétrer la nouvelle valeur pour les périodes
              d&apos;activité de janvier 2027, y compris pour les salariés à
              temps partiel ou entrés en cours de mois, dont le plafond est
              proratisé.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              <strong>Portage salarial.</strong> La convention collective fixe
              les salaires minimaux en pourcentage du plafond mensuel. Ils
              suivent donc la hausse :
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
              <table className="w-full min-w-[30rem] text-left text-sm">
                <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3">Salaire minimum brut mensuel</th>
                    <th className="px-5 py-3 text-right">2026</th>
                    <th className="px-5 py-3 text-right">2027</th>
                  </tr>
                </thead>
                <tbody>
                  {minimaPortage.map((m) => (
                    <tr key={m.label} className="border-b border-border last:border-b-0">
                      <td className="px-5 py-3">
                        <span className="font-semibold text-foreground">{m.label}</span>
                        <span className="block text-xs text-muted-foreground">
                          {PCT(m.ratio * 100, 0)} du plafond mensuel
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3 text-right tabular-nums text-foreground/80">
                        {EUR2.format(m.avant)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3 text-right font-semibold tabular-nums text-foreground">
                        {EUR2.format(m.apres)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              <strong>Stagiaires.</strong> La gratification minimale vaut{" "}
              {PCT(TAUX_GRATIFICATION_STAGE * 100, 0)} du plafond horaire, qui vaut{" "}
              {EUR0.format(PASS_2027.HORAIRE)} en 2027 contre{" "}
              {EUR0.format(PASS_HORAIRE_2026)} en 2026. La gratification
              minimale s&apos;établit donc à {EUR2.format(GRATIF_2027)} de
              l&apos;heure en 2027
              {GRATIF_2026 === GRATIF_2027
                ? ", sans changement par rapport à 2026."
                : ` (contre ${EUR2.format(GRATIF_2026)} en 2026).`}
            </p>

            <div className="mt-6 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 p-4 text-amber-900">
              <p className="flex gap-2 text-sm leading-relaxed">
                <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Les plafonds sont ceux de l&apos;arrêté. Les cotisations et
                  les minima du portage sont calculés à titre indicatif, avec
                  les taux et ratios de nos simulateurs : votre convention
                  collective ou votre bulletin peuvent prévoir d&apos;autres
                  règles. Nos simulateurs appliquent les valeurs 2026
                  jusqu&apos;au 31 décembre 2026.
                </span>
              </p>
            </div>
          </section>

          <section>
            <h2 className="flex items-center text-2xl font-bold text-foreground">
              <IconBadge><InfoIcon className="w-4 h-4" /></IconBadge>
              Ce qui dépend encore du budget 2027
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Le plafond sert aussi de référence à des seuils que les lois de
              finances pour 2027, en cours d&apos;examen, proposent de modifier,
              au premier rang desquels l&apos;exonération des indemnités de
              rupture. Tant que ces textes ne sont pas promulgués, seule la
              valeur du plafond est acquise. Le détail de tout ce que pilote le
              plafond, ligne par ligne, figure dans notre{" "}
              <Link href="/guides/plafond-securite-sociale-2027" className="text-primary underline-offset-4 hover:underline">
                guide du PASS 2027
              </Link>
              , et la liste des changements datés du 1er janvier dans{" "}
              <Link href="/guides/ce-qui-change-1er-janvier-2027" className="text-primary underline-offset-4 hover:underline">
                ce qui change au 1er janvier 2027
              </Link>
              .
            </p>

            <div className="mt-6">
              <ServiceBouton
                service="veille-paie"
                question="Vous gérez la paie d'une petite entreprise ?"
                texte="Recevez chaque changement qui touche votre convention collective, avec sa date d'effet et sa source."
              />
            </div>
          </section>

          <section>
            <h2 className="flex items-center text-2xl font-bold text-foreground">
              <IconBadge><EuroIcon className="w-4 h-4" /></IconBadge>
              Vérifier sur votre propre salaire
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Le simulateur brut/net découpe votre salaire en tranche 1 et
              tranche 2. Il applique le plafond 2026 jusqu&apos;à la fin de
              l&apos;année.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {article.liens.map((l) => (
                <Link
                  key={l.url}
                  href={l.url}
                  className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
                >
                  {l.label} →
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h2 className="flex items-center text-2xl font-bold text-foreground">
              <IconBadge><ExternalLinkIcon className="w-4 h-4" /></IconBadge>
              Sources
            </h2>
            <ul className="mt-4 space-y-3">
              {article.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    {s.label}
                    <span aria-hidden> ↗</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs italic text-muted-foreground">
              Article publié le{" "}
              {new Date(article.datePublication).toLocaleDateString("fr-FR")}.
              Les plafonds sont ceux de l&apos;arrêté du 18 novembre 2026, tels
              que les publie service-public.gouv.fr ; les cotisations et minima
              sont calculés par nos simulateurs. Une erreur ?{" "}
              <Link href="/contact" className="text-primary underline-offset-4 hover:underline">
                Signalez-la
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
