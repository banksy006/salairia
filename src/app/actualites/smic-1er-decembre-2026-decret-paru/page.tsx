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
import BarChart, { type BarDatum } from "@/components/charts/BarChart";
import ServiceBouton from "@/components/services/ServiceBouton";
import {
  SMIC_DEC_2026,
  smicJuin2026,
  smicDecembre2026,
  gainSmicDecembre,
} from "@/lib/smic-annonce";
import data from "@/data/actualites.json";

const article = data.articles.find(
  (a) => a.slug === "smic-1er-decembre-2026-decret-paru",
)!;

export const metadata: Metadata = {
  title: "SMIC au 1er décembre 2026 : le décret est paru",
  description:
    "Le décret n° 2026-1082 du 25 novembre 2026 fixe le nouveau SMIC horaire et mensuel au 1er décembre 2026. Montants officiels, net calculé et impact sur la paie.",
  alternates: { canonical: `/actualites/${article.slug}` },
  openGraph: {
    title: "SMIC au 1er décembre 2026 : le décret est paru",
    description:
      "Montants officiels du décret du 25 novembre 2026, net calculé et ce qui change sur la paie de décembre.",
    url: `/actualites/${article.slug}`,
    type: "article",
  },
};

// Montants horaires et mensuels : décret n° 2026-1082 (constantes de
// smic-annonce.ts). Nets : calculerBrutVersNet, non-cadre, sans PAS.
const EUR2 = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
});
const PCT = (x: number) => `${x.toFixed(1).replace(".", ",")} %`;

const dateFr = (iso: string) =>
  new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

const lignes = [
  { label: "SMIC horaire brut", avant: smicJuin2026.horaire, apres: smicDecembre2026.horaire },
  { label: "SMIC mensuel brut (35 h)", avant: smicJuin2026.mensuel, apres: smicDecembre2026.mensuel },
  { label: "SMIC annuel brut (35 h)", avant: smicJuin2026.annuel, apres: smicDecembre2026.annuel },
  { label: "SMIC mensuel net avant impôt", avant: smicJuin2026.net, apres: smicDecembre2026.net },
];

const smicChart: BarDatum[] = [
  {
    label: "SMIC net — du 1er juin au 30 novembre 2026",
    hint: `${EUR2.format(smicJuin2026.mensuel)} brut`,
    value: Math.round(smicJuin2026.net),
  },
  {
    label: "SMIC net — depuis le 1er décembre 2026",
    hint: `${EUR2.format(smicDecembre2026.mensuel)} brut`,
    value: Math.round(smicDecembre2026.net),
    highlight: true,
  },
];

export default function ActualiteSmicDecembrePage() {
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
          <span className="text-foreground">SMIC décembre 2026</span>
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
              Ce que dit le décret
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Le {SMIC_DEC_2026.DECRET}, publié au Journal officiel du{" "}
              {dateFr(SMIC_DEC_2026.DATE_JO)}, relève le salaire minimum à
              compter du <strong>{dateFr(SMIC_DEC_2026.DATE_EFFET)}</strong>.
              Il confirme le taux annoncé par le ministre du Travail le{" "}
              {dateFr(SMIC_DEC_2026.DATE_ANNONCE)}, avant même la revalorisation
              habituelle de janvier.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-foreground/80">
              <li>
                En métropole et dans les départements et collectivités
                d&apos;outre-mer (hors Mayotte) :{" "}
                <strong>{EUR2.format(SMIC_DEC_2026.HORAIRE_DECEMBRE)} brut de l&apos;heure</strong>,
                soit {EUR2.format(SMIC_DEC_2026.MENSUEL_DECEMBRE)} brut par mois
                pour 35 heures hebdomadaires.
              </li>
              <li>
                À Mayotte : {EUR2.format(SMIC_DEC_2026.HORAIRE_MAYOTTE)} brut de
                l&apos;heure, soit {EUR2.format(SMIC_DEC_2026.MENSUEL_MAYOTTE)}{" "}
                par mois.
              </li>
              <li>
                Minimum garanti : {EUR2.format(SMIC_DEC_2026.MINIMUM_GARANTI)}.
              </li>
            </ul>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Le texte précise que cette hausse résulte de l&apos;application
              anticipée de la formule de revalorisation annuelle, complétée
              d&apos;un coup de pouce. Sur l&apos;année 2026, le SMIC horaire
              aura ainsi progressé de{" "}
              <strong>{PCT(gainSmicDecembre.pctDepuisJanvier)}</strong>{" "}entre
              le 1er janvier et le 1er décembre.
            </p>
          </section>

          <section>
            <h2 className="flex items-center text-2xl font-bold text-foreground">
              <IconBadge><EuroIcon className="w-4 h-4" /></IconBadge>
              Ce que cela change sur votre salaire
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3">Montant</th>
                    <th className="px-5 py-3 text-right">Juin à novembre 2026</th>
                    <th className="px-5 py-3 text-right">Depuis le 1er décembre</th>
                  </tr>
                </thead>
                <tbody>
                  {lignes.map((l) => (
                    <tr key={l.label} className="border-b border-border last:border-b-0">
                      <td className="px-5 py-3 font-semibold text-foreground">{l.label}</td>
                      <td className="whitespace-nowrap px-5 py-3 text-right tabular-nums text-foreground/80">
                        {EUR2.format(l.avant)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3 text-right font-semibold tabular-nums text-foreground">
                        {EUR2.format(l.apres)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Pour un salarié à temps plein, la hausse représente{" "}
              <strong>{EUR2.format(gainSmicDecembre.brutMensuel)} brut par mois</strong>,
              soit{" "}
              <strong>{EUR2.format(gainSmicDecembre.netMensuel)} net par mois</strong>{" "}
              avant impôt, et {EUR2.format(gainSmicDecembre.netAnnuel)} net sur
              douze mois.
            </p>

            <div className="mt-6">
              <BarChart
                caption="SMIC net mensuel avant impôt, salarié non-cadre, 35 heures"
                data={smicChart}
                footnote="Nets calculés avec notre simulateur brut/net (taux de cotisations salariales 2026). Le net réel varie selon la convention collective, la mutuelle et la prévoyance d'entreprise."
              />
            </div>

            <div className="mt-6 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 p-4 text-amber-900">
              <p className="flex gap-2 text-sm leading-relaxed">
                <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Les montants bruts sont ceux du décret. Les montants nets sont
                  calculés, à titre indicatif : votre bulletin peut différer de
                  quelques euros selon les cotisations propres à votre entreprise.
                </span>
              </p>
            </div>
          </section>

          <section>
            <h2 className="flex items-center text-2xl font-bold text-foreground">
              <IconBadge><InfoIcon className="w-4 h-4" /></IconBadge>
              Sur la fiche de paie de décembre
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Le nouveau taux s&apos;applique aux heures travaillées à partir du
              1er décembre 2026. Le bulletin de décembre, versé en fin de mois ou
              début janvier selon les entreprises, est donc le premier qui doit
              le faire apparaître.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Si votre convention collective prévoit un salaire minimum
              inférieur au nouveau SMIC, c&apos;est le SMIC qui s&apos;applique.
              Les rémunérations calculées en pourcentage du SMIC (apprentis,
              jeunes de moins de 18 ans) suivent la même hausse : le détail par
              âge et par année figure dans notre{" "}
              <Link href="/guides/salaire-apprenti-2027" className="text-primary underline-offset-4 hover:underline">
                guide du salaire apprenti
              </Link>
              .
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Le décret présente cette hausse comme l&apos;anticipation de la
              revalorisation de janvier. Ce que cela implique pour le 1er janvier
              2027 est détaillé dans notre{" "}
              <Link href="/guides/smic-2027" className="text-primary underline-offset-4 hover:underline">
                guide SMIC 2027
              </Link>
              , mis à jour à chaque nouveau texte.
            </p>

            <div className="mt-6">
              <ServiceBouton
                service="controle-fiche-de-paie"
                question="Votre bulletin de décembre n'applique pas le nouveau taux ?"
                texte="Nous recalculons votre fiche de paie et documentons chaque écart, avec la règle et sa source."
              />
            </div>
          </section>

          <section>
            <h2 className="flex items-center text-2xl font-bold text-foreground">
              <IconBadge><EuroIcon className="w-4 h-4" /></IconBadge>
              Vérifier sur votre propre salaire
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Le simulateur brut/net applique déjà le SMIC du 1er décembre. Il
              vous permet de vérifier votre propre rémunération plutôt
              qu&apos;un cas type.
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
              Les montants bruts sont ceux du décret, les nets sont calculés par
              notre simulateur brut/net. Une erreur ?{" "}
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
