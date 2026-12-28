import type { Metadata } from "next";
import Link from "next/link";
import GuideShell, { type GuideMeta } from "@/components/GuideShell";
import GuideCta from "@/components/guides/GuideCta";
import NewsletterForm from "@/components/NewsletterForm";
import SondageProfil from "@/components/SondageProfil";
import ServiceBouton from "@/components/services/ServiceBouton";
import { IconBadge, CalendarIcon, CalculatorIcon, PercentIcon, InfoIcon, BarChartIcon, TargetIcon, ScaleIcon, CompassIcon, AlertTriangleIcon, ReceiptIcon } from "@/components/icons";
import { SMIC_DEC_2026, SMIC_JANVIER_2027, smicJanvier2026, smicEnVigueur, smicDecembre2026, gainSmicDecembre } from "@/lib/smic-annonce";

// Montants « au 1er décembre » : décret n° 2026-1082 du 25 novembre 2026 (voir
// src/lib/smic-annonce.ts). Horaire et mensuel officiels ; nets calculés par
// notre simulateur brut/net.
const avant = smicEnVigueur;
const apres = smicDecembre2026;
const gain = gainSmicDecembre;

const EUR = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const EUR2 = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });
const PCT1 = (x: number) => x.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const HAUSSE = PCT1(SMIC_DEC_2026.HAUSSE * 100);
// Durée légale mensualisée (35 h × 52 / 12), pour ramener le net mensuel à l'heure.
const HEURES_MOIS = (35 * 52) / 12;

// Apprenti de 18 à 20 ans en première année : 43 % du SMIC (grille légale,
// détaillée dans le guide salaire-apprenti-2027).
const PCT_APPRENTI = 0.43;

const meta: GuideMeta = {
  slug: "smic-2027",
  titre: `SMIC 2027 : ${EUR2.format(apres.horaire)} brut de l'heure, ${EUR.format(apres.net)} net par mois`,
  sousTitre: `Les montants du SMIC au 1er décembre 2026 et en 2027, fixés par le décret du 25 novembre (+${HAUSSE} %) : horaire, mensuel, annuel, brut et net`,
  chapo: `Le SMIC passe à ${EUR2.format(apres.horaire)} brut de l'heure au 1er décembre 2026, soit ${EUR2.format(apres.mensuel)} brut par mois pour 35 heures et environ ${EUR.format(apres.net)} net. Ce montant reste en vigueur au 1er janvier 2027, comme l'a confirmé le communiqué du conseil des ministres publié le 18 décembre : la revalorisation de janvier est arrivée un mois plus tôt. Annoncée le 9 novembre, la hausse de ${HAUSSE} % a été fixée par le décret n° 2026-1082 du 25 novembre 2026, publié au Journal officiel le 26 novembre. Le salaire minimum passe de ${EUR2.format(avant.mensuel)} à ${EUR2.format(apres.mensuel)} bruts par mois, soit près de ${EUR.format(apres.net)} nets : le SMIC franchit pour la première fois les 1 500 € nets.`,
  filAriane: "SMIC 2027",
  datePublished: "2026-08-23",
  dateModified: "2026-12-28",
  tocItems: [
    { id: "montants", label: "Les nouveaux montants" },
    { id: "officiel", label: "Ce qui est officiel" },
    { id: "janvier", label: "Et au 1er janvier 2027 ?" },
    { id: "paie", label: "Sur votre fiche de paie" },
    { id: "annee", label: "Trois hausses en 2026" },
    { id: "formule", label: "La formule légale" },
    { id: "effets", label: "Ce que la hausse déclenche" },
  ],
  faq: [
    {
      q: "Quel est le montant du SMIC au 1er décembre 2026 ?",
      r: `${EUR2.format(apres.horaire)} bruts de l'heure en métropole, soit ${EUR2.format(apres.mensuel)} bruts par mois pour 35 heures, selon le décret n° 2026-1082 du 25 novembre 2026 publié au Journal officiel le 26 novembre. C'est une hausse de ${HAUSSE} % par rapport au taux de ${EUR2.format(avant.horaire)} en vigueur depuis le 1er juin. En net, cela représente environ ${EUR.format(apres.net)} par mois avant impôt d'après notre simulateur. À Mayotte, le SMIC passe à ${EUR2.format(SMIC_DEC_2026.HORAIRE_MAYOTTE)} de l'heure.`,
    },
    {
      q: "Quel sera le SMIC au 1er janvier 2027 ?",
      r: `Le même qu'au 1er décembre 2026, hors Mayotte : ${EUR2.format(SMIC_JANVIER_2027.HORAIRE)} bruts de l'heure, soit ${EUR2.format(SMIC_JANVIER_2027.MENSUEL)} bruts par mois pour 35 heures. Le communiqué du conseil des ministres publié le 18 décembre 2026 l'écrit en toutes lettres : la hausse anticipée de décembre ayant dépassé ce que la formule légale aurait donné au 1er janvier, seul le SMIC de Mayotte est relevé à cette date, à ${EUR2.format(SMIC_JANVIER_2027.HORAIRE_MAYOTTE)} de l'heure (${EUR2.format(SMIC_JANVIER_2027.MENSUEL_MAYOTTE)} par mois).`,
    },
    {
      q: "Combien gagne-t-on en plus avec la hausse du SMIC de décembre 2026 ?",
      r: `Pour un temps plein de 35 heures : environ ${EUR2.format(gain.brutMensuel)} bruts de plus par mois, soit près de ${EUR.format(gain.netMensuel)} nets, ou ${EUR.format(gain.netAnnuel)} nets sur douze mois. En 2026, un seul mois est concerné : décembre. À temps partiel, le gain est proportionnel aux heures travaillées, à raison de ${EUR2.format(gain.horaire)} bruts de plus par heure.`,
    },
    {
      q: "Quand la hausse apparaîtra-t-elle sur ma fiche de paie ?",
      r: "Sur le bulletin de décembre 2026, versé selon les entreprises entre la fin décembre et les premiers jours de janvier. Le nouveau taux s'applique aux heures travaillées à compter du 1er décembre : le salaire de novembre, lui, reste calculé sur l'ancien taux, même s'il est payé début décembre.",
    },
    {
      q: "Mon salaire est juste au-dessus du SMIC : vais-je être augmenté ?",
      r: `Pas automatiquement. Seuls les salaires qui passeraient sous le nouveau minimum sont relevés : si vous gagnez moins de ${EUR2.format(apres.mensuel)} bruts pour 35 heures, votre employeur doit vous aligner au 1er décembre. Au-dessus, rien n'est dû par décret. C'est la négociation, dans l'entreprise ou dans la branche, qui répercute la hausse sur le reste de la grille.`,
    },
    {
      q: "S'agit-il d'un coup de pouce du gouvernement ?",
      r: `En partie, oui. La notice du décret du 25 novembre 2026 indique que le relèvement de ${HAUSSE} % résulte de l'application anticipée de la formule de revalorisation annuelle, sur la base de l'inflation prévue pour la fin d'année, et de l'application d'un coup de pouce. Elle ne chiffre pas la part de chacun. C'est le premier coup de pouce depuis juillet 2012.`,
    },
  ],
  sources: [
    { label: "Décret n° 2026-1082 du 25 novembre 2026 portant relèvement du salaire minimum de croissance, JO du 26 novembre 2026 (Légifrance)", href: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055143987" },
    { label: "Ministère du Travail — communiqué du conseil des ministres sur le relèvement du SMIC à Mayotte au 1er janvier 2027 (18 décembre 2026)", href: SMIC_JANVIER_2027.URL_SOURCE },
    { label: "franceinfo — SMIC : une hausse à 1 502 euros net dès le 1er décembre (9 novembre 2026)", href: "https://www.franceinfo.fr/economie/pouvoir-achat/smic-une-hausse-a-1-502-euros-net-des-le-1er-decembre-les-syndicats-reclament-davantage_8274533.html" },
    { label: "Business France — Revalorisation du Smic au 1er décembre 2026", href: "https://welcome.businessfrance.fr/actualites/19339/" },
    { label: "Service-Public.fr — SMIC : montants en vigueur (vérifié le 1er juin 2026)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2300" },
    { label: "Arrêté du 22 mai 2026 portant relèvement du SMIC (Légifrance)", href: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054126589" },
    { label: "Code du travail, art. L3231-4 à L3231-12 — modalités de fixation du SMIC (Légifrance)", href: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000006177908/" },
  ],
};

export const metadata: Metadata = {
  title: `SMIC 2027 : ${EUR2.format(apres.horaire)} brut de l'heure, ${EUR.format(apres.net)} net (dès décembre 2026)`,
  description: `SMIC au 1er décembre 2026 et en 2027 : ${EUR2.format(apres.horaire)} brut de l'heure, ${EUR2.format(apres.mensuel)} brut par mois, environ ${EUR.format(apres.net)} net, après la hausse de ${HAUSSE} % fixée par décret, annoncée le 9 novembre. Montants horaire, mensuel et annuel, paie de décembre, et ce qui attend encore le décret.`,
  alternates: { canonical: `/guides/${meta.slug}` },
  openGraph: {
    title: `SMIC 2027 : ${EUR2.format(apres.horaire)} brut de l'heure, ${EUR.format(apres.net)} net par mois`,
    description: "Les montants officiels du décret, le net, et la paie de décembre.",
    url: `/guides/${meta.slug}`,
  },
};

export default function Page() {
  return (
    <GuideShell meta={meta}>
      <GuideCta
        titre="Et dans ta situation ?"
        intro="Le SMIC est un plancher. Trois outils pour passer du chiffre officiel à ta fiche de paie."
        liens={[
          { href: "/simulateurs/salaire-brut-net", label: "Ton brut en net", desc: "Cotisations détaillées, cadre ou non-cadre", icon: <CalculatorIcon className="h-4 w-4" /> },
          { href: "/simulateurs/ou-se-situe-mon-salaire", label: "Où se situe ton salaire ?", desc: "Ton percentile parmi les salariés français", icon: <BarChartIcon className="h-4 w-4" /> },
          { href: "/simulateurs/net-apres-impot", label: "Ton net après impôt", desc: "Avec le prélèvement à la source", icon: <PercentIcon className="h-4 w-4" /> },
        ]}
      />

      <section id="montants" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CalculatorIcon className="w-4 h-4" /></IconBadge>
          Les nouveaux montants au 1er décembre 2026
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { v: EUR2.format(apres.horaire), l: "bruts de l'heure", d: `+ ${EUR2.format(gain.horaire)}` },
            { v: EUR2.format(apres.mensuel), l: "bruts par mois (35 h)", d: `+ ${EUR2.format(gain.brutMensuel)}` },
            { v: `≈ ${EUR.format(apres.net)}`, l: "nets par mois avant impôt", d: `+ ${EUR.format(gain.netMensuel)} environ` },
          ].map((c) => (
            <div key={c.l} className="rounded-2xl border border-border bg-white p-6 text-center shadow-md">
              <p className="text-3xl font-bold tabular-nums text-primary">{c.v}</p>
              <p className="mt-2 text-sm text-muted-foreground">{c.l}</p>
              <p className="mt-2 text-sm font-semibold tabular-nums text-accent">{c.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-4">SMIC, temps plein</th>
                <th className="px-5 py-4 text-right">Jusqu&apos;au 30 novembre</th>
                <th className="px-5 py-4 text-right">Au 1er décembre 2026</th>
                <th className="px-5 py-4 text-right">Écart</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Horaire brut", EUR2.format(avant.horaire), EUR2.format(apres.horaire), `+ ${EUR2.format(gain.horaire)}`],
                ["Horaire net avant impôt", `≈ ${EUR2.format(avant.net / HEURES_MOIS)}`, `≈ ${EUR2.format(apres.net / HEURES_MOIS)}`, `+ ${EUR2.format((apres.net - avant.net) / HEURES_MOIS)} environ`],
                ["Mensuel brut (35 h)", EUR2.format(avant.mensuel), EUR2.format(apres.mensuel), `+ ${EUR2.format(gain.brutMensuel)}`],
                ["Annuel brut", EUR2.format(avant.annuel), EUR2.format(apres.annuel), `+ ${EUR2.format(apres.annuel - avant.annuel)}`],
                ["Mensuel net avant impôt", EUR2.format(avant.net), `≈ ${EUR.format(apres.net)}`, `+ ${EUR.format(gain.netMensuel)} environ`],
              ].map(([l, a, b, e]) => (
                <tr key={l} className="border-b border-border last:border-b-0">
                  <td className="px-5 py-3 font-semibold text-foreground">{l}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-muted-foreground">{a}</td>
                  <td className="px-5 py-3 text-right text-base font-bold tabular-nums text-foreground">{b}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-accent whitespace-nowrap">{e}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs italic text-muted-foreground">
          Horaire et mensuel bruts : décret n° 2026-1082 du 25 novembre 2026.
          Les nets sont calculés avec notre simulateur brut/net, pour un
          salarié non cadre à temps plein.
        </p>
      </section>

      <SondageProfil page="/guides/smic-2027" question="Tu consultes le SMIC en tant que…" />

      <section id="officiel" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><InfoIcon className="w-4 h-4" /></IconBadge>
          Ce que dit le décret
        </h2>
        <div className="mt-4 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            L&apos;annonce a été faite le <strong>lundi 9 novembre 2026</strong>{" "}
            par le ministre du Travail, Jean-Pierre Farandou, à l&apos;issue de
            la conférence sociale réunie à Matignon sur les salaires et le
            pouvoir d&apos;achat. Selon le ministre, le SMIC aura ainsi
            progressé de 5,3 % sur l&apos;ensemble de l&apos;année 2026, soit
            75 € nets de plus : un chiffre qui inclut la revalorisation du 1er
            janvier 2026, en plus de celles de juin et de décembre.
          </p>
          <ul className="mt-5 space-y-3 text-base text-foreground/80">
            <li className="flex gap-3">
              <span aria-hidden className="text-accent">✅</span>
              <span><strong>Métropole et outre-mer (hors Mayotte)</strong> : {EUR2.format(apres.horaire)}{" "}bruts de l&apos;heure, soit {EUR2.format(apres.mensuel)}{" "}bruts par mois pour 35 heures, à compter du 1er décembre 2026.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="text-accent">✅</span>
              <span><strong>Mayotte</strong> : {EUR2.format(SMIC_DEC_2026.HORAIRE_MAYOTTE)}{" "}de l&apos;heure, soit {EUR2.format(SMIC_DEC_2026.MENSUEL_MAYOTTE)}{" "}par mois. <strong>Minimum garanti</strong> : {EUR2.format(SMIC_DEC_2026.MINIMUM_GARANTI)}.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="text-primary">→</span>
              <span><strong>Calculé par Salairia</strong> : le net d&apos;environ {EUR.format(apres.net)}{" "}par mois, qui dépend des cotisations ; le décret ne fixe que le brut. La notice indique que la hausse combine l&apos;application anticipée de la formule annuelle et un coup de pouce, sans chiffrer la part de chacun.</span>
            </li>
          </ul>
        </div>
        <div className="mt-4 flex gap-3 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            <strong>Le décret est paru</strong>{" "}au Journal officiel du
            26 novembre 2026 (décret n° 2026-1082 du 25 novembre). Le nouveau
            taux s&apos;applique aux heures travaillées à partir du 1er
            décembre 2026. Les nets affichés sur cette page restent des
            estimations : votre net réel dépend de votre mutuelle, de votre
            convention collective et de votre taux de prélèvement à la source.
          </p>
        </div>
        <div className="mt-6">
          <NewsletterForm
            categorie="smic"
            titre="Reçois la prochaine hausse du SMIC par mail"
            texte="Le taux horaire publié au Journal officiel, le net calculé par notre simulateur et le lien vers le texte, le jour même de la prochaine revalorisation."
            page="/guides/smic-2027"
          />
        </div>
      </section>

      <section id="janvier" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CalendarIcon className="w-4 h-4" /></IconBadge>
          Et au 1er janvier 2027 ?
        </h2>
        <div className="mt-4 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            C&apos;est confirmé : <strong>pas de nouvelle hausse au 1er janvier
            2027</strong>, sauf à Mayotte. Selon le communiqué du conseil des
            ministres publié le 18 décembre 2026, la revalorisation anticipée
            du 1er décembre a été supérieure à celle que la formule légale
            aurait donnée au 1er janvier. Le SMIC reste donc à{" "}
            {EUR2.format(SMIC_JANVIER_2027.HORAIRE)}{" "}bruts de l&apos;heure,
            soit {EUR2.format(SMIC_JANVIER_2027.MENSUEL)}{" "}bruts par mois pour
            35 heures, en métropole et dans les autres outre-mer.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            À <strong>Mayotte</strong>, le SMIC brut passe au 1er janvier 2027
            à {EUR2.format(SMIC_JANVIER_2027.HORAIRE_MAYOTTE)}{" "}de l&apos;heure,
            contre {EUR2.format(SMIC_DEC_2026.HORAIRE_MAYOTTE)}{" "}depuis le 1er
            décembre, soit {EUR2.format(SMIC_JANVIER_2027.MENSUEL_MAYOTTE)}{" "}
            par mois (+{SMIC_JANVIER_2027.HAUSSE_MAYOTTE_PCT.toLocaleString("fr-FR", { minimumFractionDigits: 2 })}{" "}%).
            Ce relèvement poursuit la convergence engagée en 2026 : il porte le
            SMIC net mahorais à 90 % du SMIC net de l&apos;Hexagone, avec un
            objectif d&apos;alignement d&apos;ici 2031.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <tbody>
              {[
                ["9 novembre 2026", `Annonce de la hausse de ${HAUSSE} % à l'issue de la conférence sociale.`],
                ["26 novembre 2026 ✓", "Décret n° 2026-1082 du 25 novembre publié au Journal officiel : 12,51 € de l'heure, 1 897,35 € par mois."],
                ["Fin novembre 2026", "Rapport annuel du groupe d'experts sur le SMIC."],
                ["1er décembre 2026", "Entrée en vigueur du nouveau SMIC, répercussion immédiate sur la grille des apprentis."],
                ["18 décembre 2026 ✓", "Communiqué du conseil des ministres : pas de hausse au 1er janvier 2027 hors Mayotte."],
                ["1er janvier 2027", "SMIC inchangé à 12,51 € de l'heure ; Mayotte passe à 10,03 €."],
              ].map(([d, t]) => (
                <tr key={d} className="border-b border-border last:border-b-0">
                  <td className="w-48 whitespace-nowrap px-5 py-3 font-semibold text-foreground">{d}</td>
                  <td className="px-5 py-3 text-foreground/80">{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ServiceBouton service="veille-paie" question="Tu fais la paie de salariés au SMIC ?" texte="Reçois chaque changement de paie le jour J, avec les montants à saisir." />

      <section id="paie" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><ReceiptIcon className="w-4 h-4" /></IconBadge>
          Ce que cela change sur votre fiche de paie
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="font-semibold text-foreground">Vous êtes payé au SMIC</p>
            <p className="mt-2 text-base leading-relaxed text-foreground/80">
              Votre bulletin de décembre affiche {EUR2.format(apres.horaire)}{" "}de
              l&apos;heure. À temps plein, environ {EUR.format(gain.netMensuel)}{" "}
              nets de plus, soit {EUR.format(gain.netAnnuel)}{" "}sur douze mois.
              Rien à demander : l&apos;alignement est une obligation de
              l&apos;employeur.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="font-semibold text-foreground">Vous êtes à temps partiel</p>
            <p className="mt-2 text-base leading-relaxed text-foreground/80">
              Le gain suit vos heures : {EUR2.format(gain.horaire)}{" "}bruts de
              plus par heure travaillée. Pour 24 heures par semaine, cela
              représente environ {EUR2.format(gain.horaire * 24 * 52 / 12)}{" "}
              bruts de plus par mois.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="font-semibold text-foreground">Vous êtes apprenti</p>
            <p className="mt-2 text-base leading-relaxed text-foreground/80">
              Votre rémunération est un pourcentage du SMIC : elle suit le même
              jour. À 43 % du SMIC (18 à 20 ans, première année), on passe de{" "}
              {EUR.format(avant.mensuel * PCT_APPRENTI)}{" "}à{" "}
              {EUR.format(apres.mensuel * PCT_APPRENTI)}{" "}bruts. La grille
              complète est dans notre{" "}
              <Link href="/guides/salaire-apprenti-2027" className="text-primary underline-offset-4 hover:underline">guide du salaire apprenti</Link>.
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
          Le nouveau taux vaut pour les heures travaillées à partir du 1er
          décembre. La paie de novembre, même versée début décembre, reste
          calculée sur {EUR2.format(avant.horaire)}. Pour vérifier un bulletin
          ou partir d&apos;un autre brut, le{" "}
          <Link href="/simulateurs/salaire-brut-net" className="text-primary underline-offset-4 hover:underline">simulateur brut/net</Link>{" "}
          détaille chaque cotisation.
        </p>
      </section>

      <section id="annee" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><BarChartIcon className="w-4 h-4" /></IconBadge>
          Trois niveaux de SMIC en 2026
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Avec la hausse de décembre, le SMIC aura connu trois niveaux dans la
          même année. Entre le 1er janvier et le 1er décembre 2026, le taux
          horaire progresse de {PCT1(gain.pctDepuisJanvier)} %.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-4">À compter du</th>
                <th className="px-5 py-4 text-right">Horaire brut</th>
                <th className="px-5 py-4 text-right">Mensuel brut</th>
                <th className="px-5 py-4 text-right">Net estimé</th>
                <th className="px-5 py-4">Origine</th>
              </tr>
            </thead>
            <tbody>
              {[
                { d: "1er janvier 2026", n: smicJanvier2026, o: "Revalorisation annuelle", est: false },
                { d: "1er juin 2026", n: avant, o: "Hausse automatique (inflation supérieure à 2 %)", est: false },
                { d: "1er décembre 2026", n: apres, o: `Hausse de ${HAUSSE} %, décret du 25 novembre 2026`, est: true },
              ].map((r) => (
                <tr key={r.d} className={`border-b border-border last:border-b-0 ${r.est ? "bg-accent/5" : ""}`}>
                  <td className={`px-5 py-3 font-semibold text-foreground whitespace-nowrap ${r.est ? "border-l-4 border-accent" : ""}`}>{r.d}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{EUR2.format(r.n.horaire)}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{EUR2.format(r.n.mensuel)}</td>
                  <td className="px-5 py-3 text-right font-bold tabular-nums">≈ {EUR.format(r.n.net)}</td>
                  <td className="px-5 py-3 text-foreground/80">{r.o}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs italic text-muted-foreground">
          Bruts officiels. Nets avant impôt estimés par
          notre simulateur avec les taux de cotisations 2026, pour un salarié
          non cadre à temps plein.
        </p>
      </section>

      <section id="formule" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><PercentIcon className="w-4 h-4" /></IconBadge>
          La formule légale, et ce que le gouvernement y ajoute
        </h2>
        <div className="mt-4 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            La revalorisation annuelle du SMIC n&apos;est pas discrétionnaire :
            le Code du travail impose un plancher, auquel le gouvernement peut
            ajouter ce qu&apos;il veut.
          </p>
          <ul className="mt-4 space-y-3 text-base text-foreground/80">
            <li className="flex gap-3">
              <span aria-hidden className="text-primary">1.</span>
              <span><strong>L&apos;inflation des ménages modestes</strong> : l&apos;évolution de l&apos;indice des prix à la consommation (hors tabac) des 20 % de ménages aux revenus les plus faibles, plus sensible à l&apos;alimentation et à l&apos;énergie que l&apos;indice général.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="text-primary">2.</span>
              <span><strong>+ la moitié du gain de pouvoir d&apos;achat du salaire ouvrier et employé</strong>, pour que le SMIC suive les progrès salariaux généraux et pas seulement les prix.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="text-primary">3.</span>
              <span><strong>± le « coup de pouce »</strong> : la part que le gouvernement ajoute au-delà du minimum. Aucun n&apos;avait été accordé depuis juillet 2012.</span>
            </li>
          </ul>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            La hausse de juin 2026 avait déjà « consommé » une partie de
            l&apos;inflation de l&apos;année : la revalorisation mécanique de
            janvier 2027 se calcule depuis juin, pas depuis janvier 2026.
            C&apos;est ce qui explique que plusieurs médias situent la part
            automatique autour de 1 %, le reste des {HAUSSE} % relevant de la
            décision du gouvernement. Le décret confirme ce mélange de
            formule anticipée et de coup de pouce, sans publier la répartition.
          </p>
        </div>
      </section>

      <section id="effets" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><InfoIcon className="w-4 h-4" /></IconBadge>
          Ce que la hausse déclenche, et ce qu&apos;elle ne déclenche pas
        </h2>
        <div className="mt-4 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <ul className="space-y-3 text-base text-foreground/80">
            <li className="flex gap-3">
              <span aria-hidden className="text-accent">✅</span>
              <span><strong>Relèvement automatique</strong> des salaires inférieurs au nouveau minimum, de la <Link href="/guides/salaire-apprenti" className="text-primary underline-offset-4 hover:underline">grille des apprentis</Link> (pourcentages du SMIC) et des seuils exprimés en multiples du SMIC. Côté employeur, la paie n&apos;est pas la seule obligation : dès le premier salarié, il faut aussi tenir à jour <a href="https://creer-mon-duerp.fr/obligation-duerp" className="text-primary underline-offset-4 hover:underline">le document unique d&apos;évaluation des risques (DUERP)</a>.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="text-destructive">❌</span>
              <span><strong>Aucun effet automatique</strong> sur les salaires au-dessus du minimum : un salarié à 1 950 € bruts ne gagne rien de plus par décret. C&apos;est la négociation, individuelle ou de branche, qui répercute ou non.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="text-primary">→</span>
              <span><strong>Le tassement des grilles</strong> : à chaque hausse, des minima de branche passent sous le SMIC et doivent être renégociés. Si votre salaire s&apos;est fait rattraper par le SMIC en quelques années, c&apos;est un argument objectif de négociation. Notre <Link href="/simulateurs/negociation-salariale" className="text-primary underline-offset-4 hover:underline">simulateur de négociation</Link> vous aide à le chiffrer, et <Link href="/simulateurs/ou-se-situe-mon-salaire" className="text-primary underline-offset-4 hover:underline">« où se situe mon salaire »</Link> à le situer dans la distribution française.</span>
            </li>
          </ul>
        </div>
      </section>
      <GuideCta
        titre="Freelance ou indépendant ?"
        intro="Si tu factures, le SMIC ne te concerne pas directement : ce qui compte, c'est ton TJM et ton statut."
        accent
        liens={[
          { href: "/simulateurs/tjm-freelance", label: "Calculer ton TJM", desc: "Le tarif journalier pour viser un net donné", icon: <TargetIcon className="h-4 w-4" /> },
          { href: "/comparateurs/portage-salarial", label: "Comparer les sociétés de portage", desc: "Frais de gestion et net estimé, 10 sociétés", icon: <ScaleIcon className="h-4 w-4" /> },
          { href: "/simulateurs/salarie-ou-freelance", label: "Salarié ou freelance ?", desc: "Même net, deux statuts comparés", icon: <CompassIcon className="h-4 w-4" /> },
        ]}
      />
    </GuideShell>
  );
}
