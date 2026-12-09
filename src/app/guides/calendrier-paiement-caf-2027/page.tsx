import type { Metadata } from "next";
import Link from "next/link";
import GuideShell, { type GuideMeta } from "@/components/GuideShell";
import GuideCta from "@/components/guides/GuideCta";
import NewsletterForm from "@/components/NewsletterForm";
import { IconBadge, CalendarIcon, InfoIcon, ScaleIcon, CoinIcon, CalculatorIcon, EuroIcon, AlertTriangleIcon, BriefcaseIcon } from "@/components/icons";

// Calendrier officiel 2027 des versements de la Caf, publié le 27 novembre 2026
// (service-public.gouv.fr, actualité A19160) et repris ligne à ligne de la page
// « Le calendrier 2027 des paiements » de la Caf de Meurthe-et-Moselle, lue le
// 7 décembre 2026. Règle : versement le 5 du mois ; un samedi avance au
// vendredi 4, un dimanche reporte au lundi 6. Aucune date n'est calculée ici.
const CALENDRIER_2027 = [
  { droits: "Décembre 2026", versement: "mardi 5 janvier 2027", decale: false },
  { droits: "Janvier 2027", versement: "vendredi 5 février 2027", decale: false },
  { droits: "Février 2027", versement: "vendredi 5 mars 2027", decale: false },
  { droits: "Mars 2027", versement: "lundi 5 avril 2027", decale: false },
  { droits: "Avril 2027", versement: "mercredi 5 mai 2027", decale: false },
  { droits: "Mai 2027", versement: "vendredi 4 juin 2027", decale: true },
  { droits: "Juin 2027", versement: "lundi 5 juillet 2027", decale: false },
  { droits: "Juillet 2027", versement: "jeudi 5 août 2027", decale: false },
  { droits: "Août 2027", versement: "lundi 6 septembre 2027", decale: true },
  { droits: "Septembre 2027", versement: "mardi 5 octobre 2027", decale: false },
  { droits: "Octobre 2027", versement: "vendredi 5 novembre 2027", decale: false },
  { droits: "Novembre 2027", versement: "lundi 6 décembre 2027", decale: true },
  { droits: "Décembre 2027", versement: "mercredi 5 janvier 2028", decale: false },
];
const NB_DECALES = CALENDRIER_2027.filter((l) => l.decale).length;

const meta: GuideMeta = {
  slug: "calendrier-paiement-caf-2027",
  titre: "Calendrier de paiement CAF 2027 : toutes les dates de versement",
  sousTitre: `Le 5 de chaque mois, avancé au vendredi 4 ou reporté au lundi 6 quand il tombe un week-end : ${NB_DECALES} dates décalées en 2027`,
  chapo: `RSA, prime d'activité, aides au logement, allocations familiales : la Caf verse les prestations le 5 du mois, pour les droits du mois précédent. Le calendrier officiel 2027 est paru le 27 novembre 2026. Voici les treize dates de versement, de la paie des droits de décembre 2026 (mardi 5 janvier) à celle des droits de décembre 2027, ce qui explique un virement qui n'apparaît pas encore sur le compte, et les versements qui ne suivent pas ce calendrier.`,
  filAriane: "Calendrier CAF 2027",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  tocItems: [
    { id: "calendrier", label: "Le calendrier 2027" },
    { id: "decembre", label: "Décembre et janvier" },
    { id: "regle", label: "La règle du 5" },
    { id: "prestations", label: "Prestation par prestation" },
    { id: "retard", label: "Virement absent ?" },
  ],
  faq: [
    {
      q: "Quelle est la date de paiement de la CAF en janvier 2027 ?",
      r: "Le mardi 5 janvier 2027. Ce versement correspond à vos droits de décembre 2026 : la Caf paie toujours à terme échu, le mois suivant celui auquel les prestations se rapportent. Le montant est visible dans Mon Compte, rubrique Mes paiements, quelques jours avant, à partir de la fin décembre selon la Caf.",
    },
    {
      q: "Pourquoi le paiement de la CAF arrive-t-il parfois le 4 ou le 6 ?",
      r: `Parce que le 5 tombe un week-end. Quand le 5 est un samedi, la Caf verse la veille, le vendredi 4. Quand c'est un dimanche, elle verse le lundi 6. En 2027, cela arrive ${NB_DECALES} fois : le vendredi 4 juin, le lundi 6 septembre et le lundi 6 décembre. Pour les droits de novembre 2026, le versement a eu lieu le vendredi 4 décembre 2026, le 5 étant un samedi.`,
    },
    {
      q: "Le virement de la CAF n'apparaît pas sur mon compte le 5, est-ce normal ?",
      r: "Souvent, oui. La date du calendrier est celle à laquelle la Caf envoie l'argent à votre banque. Selon service-public.gouv.fr, votre compte peut être crédité jusqu'à 3 jours après, selon l'établissement. Si rien n'est arrivé au-delà, vérifiez dans Mon Compte que le paiement figure bien dans la rubrique Mes paiements et qu'aucune pièce ou déclaration n'est en attente.",
    },
    {
      q: "Le RSA, la prime d'activité et l'APL sont-ils versés le même jour ?",
      r: "Oui, ils suivent le même calendrier mensuel : la Caf les verse ensemble, à la date du tableau. Deux nuances : l'aide au logement peut être versée directement à votre propriétaire ou à l'organisme prêteur, auquel cas elle n'apparaît pas sur votre compte ; et certaines aides ponctuelles, comme la prime de Noël, ont leur propre date de versement.",
    },
    {
      q: "Les allocataires de la MSA sont-ils payés aux mêmes dates ?",
      r: "Le calendrier de cette page est celui de la Caf. Les familles et les allocataires relevant du régime agricole sont payés par la MSA, qui publie ses propres dates. Pour un foyer MSA, la date de versement se vérifie dans l'espace personnel sur msa.fr.",
    },
  ],
  sources: [
    { label: "service-public.gouv.fr — Caf : le calendrier 2027 des versements de prestations est paru (27 novembre 2026)", href: "https://www.service-public.gouv.fr/particuliers/actualites/A19160" },
    { label: "Caf de Meurthe-et-Moselle — le calendrier 2027 des paiements", href: "https://www.caf.fr/allocataires/caf-de-meurthe-et-moselle/actualites-departementales/le-calendrier-2027-des-paiements" },
    { label: "caf.fr — quand pourrez-vous voir votre prochain paiement mensuel ?", href: "https://www.caf.fr/allocataires/actualites/actualites-nationales/quand-pourrez-vous-voir-votre-prochain-paiement-mensuel" },
    { label: "Caf du Var — prime de Noël 2026 : dates et montants", href: "https://www.caf.fr/allocataires/caf-du-var/actualites-departementales/prime-de-noel-2026-etes-vous-concerne-decouvrez-les-dates-et-les-montants" },
  ],
};

export const metadata: Metadata = {
  title: "Calendrier paiement CAF 2027 : dates de versement RSA, APL, prime d'activité",
  description: `Les 13 dates officielles de versement de la Caf en 2027 : le 5 du mois, ${NB_DECALES} dates décalées (4 juin, 6 septembre, 6 décembre). Paiement de janvier le mardi 5 janvier 2027. RSA, prime d'activité, APL, allocations familiales, délai bancaire et prime de Noël.`,
  alternates: { canonical: `/guides/${meta.slug}` },
  openGraph: {
    title: "Calendrier de paiement CAF 2027",
    description: "Les 13 dates officielles de versement, mois par mois, et les exceptions.",
    url: `/guides/${meta.slug}`,
  },
};

export default function Page() {
  return (
    <GuideShell meta={meta}>
      <GuideCta
        titre="Vérifier tes montants"
        intro="La date est fixée ; le montant, lui, dépend de tes ressources et de ta situation."
        liens={[
          { href: "/guides/prime-activite-2027", label: "Prime d'activité 2027", desc: "Montants, gel annoncé, qui y a droit", icon: <CoinIcon className="h-4 w-4" /> },
          { href: "/guides/apl-2027", label: "APL 2027", desc: "Ce qui change pour les aides au logement", icon: <EuroIcon className="h-4 w-4" /> },
          { href: "/guides/allocations-familiales-2027", label: "Allocations familiales 2027", desc: "Montants par nombre d'enfants", icon: <CalculatorIcon className="h-4 w-4" /> },
        ]}
      />

      <section id="calendrier" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CalendarIcon className="w-4 h-4" /></IconBadge>
          Le calendrier officiel 2027, mois par mois
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Chaque ligne indique la date à laquelle la Caf <strong>verse</strong>{" "}
          les prestations d&apos;un mois de droits. Les prestations de janvier
          sont donc payées en février, celles de février en mars, et ainsi de
          suite. Les dates marquées « décalé » sont celles où le 5 tombe un
          samedi ou un dimanche.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Droits du mois de</th>
                <th className="px-5 py-4">Date de versement</th>
              </tr>
            </thead>
            <tbody>
              {CALENDRIER_2027.map((l) => (
                <tr key={l.droits} className="border-b border-border last:border-b-0">
                  <td className="px-5 py-3 font-semibold text-foreground">{l.droits}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-foreground/80">
                    {l.versement.charAt(0).toUpperCase() + l.versement.slice(1)}
                    {l.decale && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">décalé</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Ce calendrier est celui publié par la Caisse nationale des allocations
          familiales et relayé par service-public.gouv.fr le 27 novembre 2026.
          Les dates ne sont pas estimées : elles sont reprises telles quelles.
          En 2027, {NB_DECALES}{" "}versements sur 13 bougent à cause d&apos;un
          week-end, et aucun à cause d&apos;un jour férié : le lundi de Pâques
          tombe le 29 mars, loin du 5 avril.
        </p>
      </section>

      <section id="decembre" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CoinIcon className="w-4 h-4" /></IconBadge>
          Décembre 2026 et janvier 2027 : les trois versements à surveiller
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { d: "Vendredi 4 décembre 2026", t: "Droits de novembre", x: "Versement avancé d'un jour, le 5 décembre étant un samedi. Le montant était visible dans Mon Compte dès le 27 novembre." },
            { d: "À partir du 15 décembre 2026", t: "Prime de Noël", x: "Versement annoncé par la Caf pour les foyers au RSA, sous réserve de la publication du décret. Il s'ajoute au versement mensuel, il ne le remplace pas." },
            { d: "Mardi 5 janvier 2027", t: "Droits de décembre", x: "Premier versement de 2027. Selon la Caf, les droits de décembre sont visibles dans Mon Compte depuis le 1er décembre, et le montant exact fin décembre." },
          ].map((c) => (
            <div key={c.d} className="rounded-2xl border border-border bg-white p-6 shadow-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">{c.d}</p>
              <p className="mt-2 font-semibold text-foreground">{c.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{c.x}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
          Les fêtes créent un trou de trésorerie que beaucoup de foyers
          découvrent chaque année : entre le 4 décembre et le 5 janvier, il
          s&apos;écoule plus d&apos;un mois, et la prime de Noël ne concerne que
          les allocataires du RSA, de l&apos;ASS et de l&apos;AER. Les
          montants, le barème selon la composition du foyer et la liste de ceux
          qui n&apos;y ont pas droit sont détaillés dans notre guide de la{" "}
          <Link href="/guides/prime-de-noel-2026" className="text-primary underline-offset-4 hover:underline">
            prime de Noël 2026
          </Link>
          .
        </p>
      </section>

      <section id="regle" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><ScaleIcon className="w-4 h-4" /></IconBadge>
          La règle du 5, et ses deux exceptions
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="font-semibold text-foreground">Le principe : le 5, à terme échu</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              La Caf verse les prestations le 5 de chaque mois, pour les droits
              du mois écoulé. On parle de paiement « à terme échu » : vous êtes
              payé une fois le mois accompli, pas au début. C&apos;est la même
              logique que la pension de base de l&apos;Assurance retraite, payée
              le 9 du mois suivant.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="font-semibold text-foreground">Les exceptions : samedi et dimanche</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              Selon service-public.gouv.fr, si le 5 tombe un samedi, le
              versement a lieu le vendredi 4 ; si c&apos;est un dimanche, le
              lundi 6. Quand un jour férié s&apos;en mêle, la Caf retient le jour
              ouvré le plus proche : en avril 2026, le lundi de Pâques avait
              reporté le versement au mardi 7.
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
          Le montant de chaque versement est visible quelques jours avant dans
          l&apos;espace Mon Compte du site de la Caf, rubrique Mes paiements.
          C&apos;est le moyen le plus fiable de savoir ce qui va arriver, avant
          même le virement. Le montant lui-même dépend des ressources que vous
          déclarez : chaque trimestre pour le RSA et la prime d&apos;activité,
          sur les revenus récents pour les aides au logement.
        </p>
      </section>

      <section id="prestations" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><EuroIcon className="w-4 h-4" /></IconBadge>
          Prestation par prestation : ce qui suit le calendrier, ce qui n&apos;en dépend pas
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Prestation</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">À savoir</th>
              </tr>
            </thead>
            <tbody>
              {[
                { p: "RSA", d: "Calendrier mensuel", x: "Montant recalculé chaque trimestre sur la déclaration de ressources. Une déclaration non faite suspend le versement.", href: null },
                { p: "Prime d'activité", d: "Calendrier mensuel", x: "Même logique trimestrielle que le RSA. Le budget 2027 prévoit de ne pas la revaloriser en avril.", href: "/guides/prime-activite-2027" },
                { p: "Aides au logement (APL, ALF, ALS)", d: "Calendrier mensuel", x: "Peuvent être versées directement au propriétaire ou au prêteur : rien n'apparaît alors sur votre compte.", href: "/guides/apl-2027" },
                { p: "Allocations familiales, complément familial", d: "Calendrier mensuel", x: "Versées dès le deuxième enfant pour les allocations familiales, sans démarche une fois le droit ouvert.", href: "/guides/allocations-familiales-2027" },
                { p: "Prime de Noël", d: "À partir du 15 décembre 2026", x: "Versement unique, distinct du paiement mensuel, réservé au RSA, à l'ASS et à l'AER.", href: "/guides/prime-de-noel-2026" },
                { p: "Chèque énergie", d: "Pas versé par la Caf", x: "Envoyé par l'État aux foyers sous un plafond de revenu, automatiquement ou sur demande en ligne. Campagne 2027 annoncée en janvier.", href: "/guides/cheque-energie-2027" },
              ].map((l) => (
                <tr key={l.p} className="border-b border-border last:border-b-0 align-top">
                  <td className="px-5 py-3 font-semibold text-foreground">
                    {l.href ? (
                      <Link href={l.href} className="text-primary underline-offset-4 hover:underline">{l.p}</Link>
                    ) : (
                      l.p
                    )}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-foreground/80">{l.d}</td>
                  <td className="px-5 py-3 text-foreground/80">{l.x}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
          L&apos;allocation chômage n&apos;est pas versée par la Caf mais par
          France Travail, avec un calendrier différent : elle dépend de votre
          actualisation mensuelle, ouverte le 28 de chaque mois. Les dates sont
          dans notre guide{" "}
          <Link href="/guides/calendrier-paiement-france-travail-2027" className="text-primary underline-offset-4 hover:underline">
            date de paiement France Travail 2027
          </Link>
          . Les pensions de retraite ont aussi leur propre rythme, détaillé dans
          le{" "}
          <Link href="/guides/calendrier-paiement-retraite-2027" className="text-primary underline-offset-4 hover:underline">
            calendrier de paiement des retraites 2027
          </Link>
          .
        </p>
        <div className="mt-6">
          <NewsletterForm
            categorie="general"
            titre="Reçois les changements d'aides et de salaire, une fois par mois"
            texte="Revalorisations, dates qui bougent, nouvelles règles : l'essentiel de ce qui change pour ton argent, et rien d'autre."
            page="/guides/calendrier-paiement-caf-2027"
          />
        </div>
      </section>

      <section id="retard" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><AlertTriangleIcon className="w-4 h-4" /></IconBadge>
          Virement absent : les vérifications dans l&apos;ordre
        </h2>
        <ol className="mt-6 space-y-4">
          {[
            { t: "Attendre le délai bancaire", x: "La Caf transmet le virement à la date du calendrier ; votre compte peut être crédité jusqu'à 3 jours après, selon la banque. Un versement du vendredi peut n'apparaître que le lundi ou le mardi." },
            { t: "Regarder Mon Compte", x: "La rubrique Mes paiements indique si le versement a bien été émis, et pour quel montant. Un montant à zéro signale un changement de droits, pas un retard." },
            { t: "Chercher une démarche en attente", x: "Déclaration trimestrielle de ressources non faite, justificatif demandé, changement de situation non déclaré, RIB modifié récemment : chacun peut suspendre le paiement jusqu'à régularisation." },
            { t: "Contacter la Caf", x: "Si le paiement figure dans Mon Compte mais n'est pas arrivé après le délai bancaire, ou si rien n'apparaît sans explication, passez par la messagerie de Mon Compte ou par le numéro de votre Caf." },
          ].map((e, i) => (
            <li key={e.t} className="flex gap-4 rounded-2xl border border-border bg-white p-5 shadow-md">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{i + 1}</span>
              <div>
                <p className="font-semibold text-foreground">{e.t}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/80">{e.x}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex gap-3 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 p-4 text-sm text-amber-900">
          <InfoIcon className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <p>
            Méfiez-vous des SMS et des mails qui annoncent un « paiement Caf en
            attente » et demandent vos coordonnées bancaires : la Caf ne les
            demande jamais par message. Toute démarche se fait dans Mon Compte,
            sur caf.fr ou l&apos;application officielle.
          </p>
        </div>
      </section>

      <GuideCta
        titre="Tu reprends un emploi ?"
        intro="La prime d'activité complète les petits salaires ; encore faut-il savoir ce que tu toucheras vraiment."
        accent
        liens={[
          { href: "/simulateurs/salaire-brut-net", label: "Salaire brut en net", desc: "Ce que donne une fiche de paie au SMIC ou au-dessus", icon: <CalculatorIcon className="h-4 w-4" /> },
          { href: "/guides/smic-2027", label: "SMIC 2027", desc: "Le montant en vigueur depuis le 1er décembre", icon: <BriefcaseIcon className="h-4 w-4" /> },
        ]}
      />
    </GuideShell>
  );
}
