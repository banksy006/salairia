import type { Metadata } from "next";
import Link from "next/link";
import GuideShell, { type GuideMeta } from "@/components/GuideShell";
import GuideCta from "@/components/guides/GuideCta";
import NewsletterForm from "@/components/NewsletterForm";
import { IconBadge, CalendarIcon, InfoIcon, ScaleIcon, CoinIcon, CalculatorIcon, AlertTriangleIcon, BriefcaseIcon, RocketIcon } from "@/components/icons";

// Sources lues le 7 décembre 2026 :
// - francetravail.fr « Le calendrier des paiements » : tableau officiel 2026,
//   dont la dernière ligne (allocation de décembre 2026 : ouverture 28/12/2026,
//   premiers virements transmis le 04/01/2027, clôture 15/01/2027) ;
// - francetravail.fr « Le paiement des allocations » : ouverture de
//   l'actualisation le 28 de chaque mois, le 26 en février ; clôture le 15 ;
//   paiement à terme échu ; mensualisation sur 30 jours depuis le 1er avril 2025 ;
//   virement transmis sous 3 jours ouvrés en moyenne, 5 au plus.
// Le calendrier officiel 2027 n'était pas publié le 7 décembre 2026. Les dates
// de virement 2027 ci-dessous sont ESTIMÉES : en 2026, les 13 dates officielles
// tombent toutes le premier jour ouvré du mois suivant ; on applique cette
// régularité aux fériés légaux de 2027. À remplacer par le tableau officiel.
const OFFICIEL_2026 = [
  { mois: "Octobre 2026", ouverture: "28 octobre 2026", virement: "lundi 2 novembre 2026", cloture: "15 novembre 2026" },
  { mois: "Novembre 2026", ouverture: "28 novembre 2026", virement: "mardi 1er décembre 2026", cloture: "15 décembre 2026" },
  { mois: "Décembre 2026", ouverture: "28 décembre 2026", virement: "lundi 4 janvier 2027", cloture: "15 janvier 2027" },
];

const FERIES = new Set([
  "2027-01-01", "2027-03-29", "2027-05-01", "2027-05-06", "2027-05-08", "2027-05-17",
  "2027-07-14", "2027-08-15", "2027-11-01", "2027-11-11", "2027-12-25", "2028-01-01",
]);
const utc = (y: number, m: number, j: number) => new Date(Date.UTC(y, m, j, 12));
const iso = (d: Date) => d.toISOString().slice(0, 10);
const ouvre = (d: Date) => d.getUTCDay() !== 0 && d.getUTCDay() !== 6 && !FERIES.has(iso(d));
function premierJourOuvre(y: number, m: number): Date {
  const d = utc(y, m, 1);
  while (!ouvre(d)) d.setUTCDate(d.getUTCDate() + 1);
  return d;
}
const fmtLong = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const fmtJour = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const fmtMois = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
// Intl écrit « 1 février » : la typographie française veut « 1er ».
const premier = (s: string) => s.replace(/(^|\s)1 /, "$11er ");

// Allocation de janvier à novembre 2027 (décembre 2026 est déjà officielle).
const ESTIMATION_2027 = Array.from({ length: 11 }, (_, m) => {
  const virement = premierJourOuvre(2027, m + 1);
  return {
    mois: cap(fmtMois.format(utc(2027, m, 1))),
    ouverture: fmtJour.format(utc(2027, m, m === 1 ? 26 : 28)),
    virement: premier(fmtLong.format(virement)),
    decale: virement.getUTCDate() !== 1,
    cloture: fmtJour.format(utc(2027, m + 1, 15)),
  };
});

const meta: GuideMeta = {
  slug: "calendrier-paiement-france-travail-2027",
  titre: "Date de paiement France Travail 2027 : actualisation et virement de l'allocation chômage",
  sousTitre: "Actualisation du 28 au 15, virement en début de mois suivant : la date officielle de janvier, et les dates 2027 attendues",
  chapo: "L'allocation chômage ne tombe pas à date fixe : elle est versée après votre actualisation mensuelle, en début de mois suivant. Pour l'allocation de décembre 2026, France Travail transmet les premiers virements le lundi 4 janvier 2027. Le calendrier officiel du reste de 2027 n'est pas encore publié : voici la date confirmée, les dates attendues mois par mois, la règle qui les fixe, et ce qui peut bloquer un paiement.",
  filAriane: "Paiement France Travail 2027",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  tocItems: [
    { id: "janvier", label: "Le paiement de janvier" },
    { id: "calendrier", label: "Les dates 2027 attendues" },
    { id: "regles", label: "Actualisation et virement" },
    { id: "montant", label: "Le montant mensuel" },
    { id: "retard", label: "Paiement bloqué ?" },
  ],
  faq: [
    {
      q: "Quand l'allocation chômage de décembre 2026 sera-t-elle versée ?",
      r: "France Travail transmet les premiers virements à partir du lundi 4 janvier 2027, pour les demandeurs d'emploi qui se sont actualisés dès l'ouverture, le 28 décembre 2026. Le 1er janvier étant férié et les 2 et 3 janvier tombant un week-end, c'est le premier jour ouvré possible. L'argent apparaît ensuite sur le compte selon les délais de la banque.",
    },
    {
      q: "Quelles sont les dates d'actualisation France Travail en 2027 ?",
      r: "Selon France Travail, l'actualisation ouvre le 28 de chaque mois, sauf en février où elle ouvre le 26, et se clôture le 15 du mois suivant à minuit. Pour l'allocation de janvier 2027, la période devrait donc aller du 28 janvier au 15 février 2027. Le calendrier officiel 2027 n'était pas encore publié le 7 décembre 2026 : cette page sera mise à jour à sa parution.",
    },
    {
      q: "Pourquoi mon allocation arrive-t-elle plus tard que celle d'un autre demandeur d'emploi ?",
      r: "Parce que la date du calendrier est celle des premiers virements, pour ceux qui se sont actualisés dès l'ouverture. Si vous vous actualisez plus tard, le virement part après. France Travail indique un délai moyen de 3 jours ouvrés après l'actualisation, et au plus 5 jours ouvrés. Une reprise d'activité avec un bulletin de paie à transmettre peut aussi retarder le calcul.",
    },
    {
      q: "L'allocation est-elle plus faible en février, qui n'a que 28 jours ?",
      r: "Non, plus depuis le 1er avril 2025. L'allocation d'aide au retour à l'emploi est mensualisée sur une base forfaitaire de 30 jours, quel que soit le nombre réel de jours du mois. Avec 35 € nets par jour, vous touchez 1 050 € nets en février comme en mars, sauf jours non indemnisés (maladie, reprise d'activité). Ces jours ne sont pas perdus : ils reportent d'autant la fin de vos droits.",
    },
    {
      q: "Que se passe-t-il pour ceux qui touchent l'ASS et l'AAH ?",
      r: "Le cumul des deux allocations, maintenu à titre transitoire pour ceux qui y avaient droit fin 2016, prend fin le 31 décembre 2026. À partir du 1er janvier 2027, l'AAH devient prioritaire et le versement de l'ASS s'arrête. Selon service-public.gouv.fr, le dernier versement d'ASS arrive début janvier 2027, pour le mois de décembre 2026, après l'actualisation. Le droit et le montant de l'AAH ne changent pas.",
    },
  ],
  sources: [
    { label: "France Travail — le calendrier des paiements et de l'actualisation", href: "https://www.francetravail.fr/candidat/vos-droits-et-demarches/vos-demarches-aupres-de-FT/le-calendrier-des-paiements.html" },
    { label: "France Travail — le paiement des allocations (terme échu, mensualisation sur 30 jours)", href: "https://www.francetravail.fr/candidat/vos-droits-et-demarches/vos-demarches-aupres-de-FT/le-paiement-des-allocations.html" },
    { label: "service-public.gouv.fr — calendrier 2026 des paiements et de l'actualisation de France Travail", href: "https://www.service-public.gouv.fr/particuliers/actualites/A15359" },
    { label: "service-public.gouv.fr — AAH et ASS : le cumul prend fin en 2027", href: "https://www.service-public.gouv.fr/particuliers/actualites/A19095" },
    { label: "Code du travail, art. L3133-1 — jours fériés légaux (Légifrance)", href: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020901" },
  ],
};

export const metadata: Metadata = {
  title: "Date de paiement France Travail 2027 : actualisation et virement chômage",
  description: "Allocation de décembre 2026 versée à partir du lundi 4 janvier 2027. Actualisation du 28 au 15 (le 26 en février), virement en début de mois suivant, dates 2027 attendues mois par mois, mensualisation sur 30 jours et causes d'un paiement bloqué.",
  alternates: { canonical: `/guides/${meta.slug}` },
  openGraph: {
    title: "Date de paiement France Travail 2027",
    description: "La date officielle de janvier, les dates attendues en 2027 et la règle de l'actualisation.",
    url: `/guides/${meta.slug}`,
  },
};

export default function Page() {
  return (
    <GuideShell meta={meta}>
      <GuideCta
        titre="Préparer la suite"
        intro="L'allocation tombe en début de mois ; la reprise d'activité se prépare avant."
        liens={[
          { href: "/simulateurs/salaire-brut-net", label: "Salaire brut en net", desc: "Ce que donne une offre d'emploi une fois sur la fiche de paie", icon: <CalculatorIcon className="h-4 w-4" /> },
          { href: "/simulateurs/negociation-salariale", label: "Négocier son salaire", desc: "Préparer l'entretien avec des fourchettes de marché", icon: <BriefcaseIcon className="h-4 w-4" /> },
          { href: "/guides/prime-activite-2027", label: "Prime d'activité", desc: "Le complément de revenu en cas de reprise à temps partiel", icon: <CoinIcon className="h-4 w-4" /> },
        ]}
      />

      <section id="janvier" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CalendarIcon className="w-4 h-4" /></IconBadge>
          Le paiement de janvier 2027 : la date officielle
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Les trois dernières lignes du calendrier officiel publié par France
          Travail. La colonne « virement » donne la date à laquelle France
          Travail <strong>transmet à la banque</strong>{" "}les premiers virements,
          pour ceux qui se sont actualisés dès l&apos;ouverture.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Allocation du mois de</th>
                <th className="px-5 py-4">Ouverture de l&apos;actualisation</th>
                <th className="px-5 py-4">Virement à partir du</th>
                <th className="px-5 py-4">Clôture</th>
              </tr>
            </thead>
            <tbody>
              {OFFICIEL_2026.map((l) => (
                <tr key={l.mois} className="border-b border-border last:border-b-0">
                  <td className="px-5 py-3 font-semibold text-foreground">{l.mois}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-foreground/80">{l.ouverture}</td>
                  <td className="whitespace-nowrap px-5 py-3 font-semibold text-primary">{cap(l.virement)}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-foreground/80">{l.cloture}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Le virement de janvier part le <strong>lundi 4 janvier 2027</strong>{" "}
          et non le 1er : le jour de l&apos;an est férié et tombe un vendredi,
          suivi d&apos;un week-end. Pour un demandeur d&apos;emploi, la période
          des fêtes est donc longue : le dernier virement de l&apos;année est
          parti le 1er décembre, le suivant arrive le 4 janvier au plus tôt, et
          plus tard encore si l&apos;actualisation est faite après le 28
          décembre.
        </p>
      </section>

      <section id="calendrier" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CoinIcon className="w-4 h-4" /></IconBadge>
          Les dates 2027 attendues, mois par mois
        </h2>
        <div className="mt-4 flex gap-3 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangleIcon className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <p>
            <strong>Dates estimées.</strong>{" "}France Travail n&apos;avait pas
            publié son calendrier 2027 le 7 décembre 2026. Les dates
            d&apos;actualisation suivent la règle officielle (le 28, le 26 en
            février, clôture le 15). Les dates de virement appliquent une
            régularité constatée : en 2026, les treize dates officielles tombent
            toutes le premier jour ouvré du mois suivant. Cette page sera mise à
            jour dès la publication du calendrier officiel.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Allocation du mois de</th>
                <th className="px-5 py-4">Ouverture</th>
                <th className="px-5 py-4">Virement attendu</th>
                <th className="px-5 py-4">Clôture</th>
              </tr>
            </thead>
            <tbody>
              {ESTIMATION_2027.map((l) => (
                <tr key={l.mois} className="border-b border-border last:border-b-0">
                  <td className="px-5 py-3 font-semibold text-foreground">{l.mois}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-foreground/80">{l.ouverture}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-foreground/80">
                    {cap(l.virement)}
                    {l.decale && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">décalé</span>}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-foreground/80">{l.cloture}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Les dates marquées « décalé » sont celles où le 1er du mois tombe un
          week-end ou un jour férié : le virement part alors le premier jour
          ouvré suivant. C&apos;est le cas en mai (le 1er mai est un samedi
          férié), en août (un dimanche), en novembre (le 1er novembre est un
          lundi férié).
        </p>
        <div className="mt-6">
          <NewsletterForm
            categorie="general"
            titre="Sois prévenu quand le calendrier officiel 2027 paraît"
            texte="Les dates officielles d'actualisation et de virement, et ce qui change pour les allocations en 2027, dès leur publication."
            page="/guides/calendrier-paiement-france-travail-2027"
          />
        </div>
      </section>

      <section id="regles" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><ScaleIcon className="w-4 h-4" /></IconBadge>
          Actualisation et virement : comment se fixe la date
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="font-semibold text-foreground">L&apos;actualisation déclenche le paiement</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              Chaque mois, vous déclarez votre situation sur francetravail.fr
              ou l&apos;application, du 28 au 15 du mois suivant. Sans
              actualisation, pas de paiement : France Travail interrompt
              l&apos;inscription et bloque le versement jusqu&apos;à
              régularisation. Rien n&apos;est perdu définitivement, mais tout
              est retardé.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="font-semibold text-foreground">Le paiement à terme échu</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              L&apos;allocation d&apos;un mois est versée au début du mois
              suivant : celle d&apos;avril début mai, celle de mai début juin.
              Une fois l&apos;actualisation faite, le virement est transmis à
              la banque sous 3 jours ouvrés en moyenne, et au plus tard 5 jours
              ouvrés, selon France Travail.
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
          Concrètement, pour être payé le plus tôt possible, il faut
          s&apos;actualiser dès le 28. Un demandeur d&apos;emploi qui
          s&apos;actualise le 10 du mois suivant reçoit son virement trois à cinq
          jours ouvrés plus tard, vers le milieu du mois : près de deux semaines
          après celui qui l&apos;a fait à l&apos;ouverture. La date du calendrier n&apos;est donc pas une
          promesse individuelle : c&apos;est la date la plus tôt possible.
        </p>
      </section>

      <section id="montant" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CalculatorIcon className="w-4 h-4" /></IconBadge>
          Le montant mensuel : 30 jours, quel que soit le mois
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Depuis le 1er avril 2025, l&apos;allocation d&apos;aide au retour à
          l&apos;emploi est <strong>mensualisée sur 30 jours</strong>. Avant,
          un mois de 31 jours rapportait un jour de plus qu&apos;un mois de 30,
          et février deux ou trois de moins. Désormais, le versement mensuel est
          le même tous les mois : votre allocation journalière multipliée par 30.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Certains événements continuent de réduire le montant d&apos;un mois :
          des jours de maladie, une reprise d&apos;activité, une inscription ou
          une radiation en cours de mois. Les jours non indemnisés ne sont pas
          perdus : ils repoussent d&apos;autant la fin de vos droits. En cas de
          reprise d&apos;activité, l&apos;allocation est recalculée à partir du
          salaire déclaré, ce qui demande le bulletin de paie et peut décaler le
          virement de quelques jours.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Vous envisagez de travailler à votre compte tout en gardant une partie
          de vos allocations ? Le maintien de l&apos;allocation diffère selon le
          statut : nos guides{" "}
          <Link href="/guides/auto-entrepreneur-chomage" className="text-primary underline-offset-4 hover:underline">
            auto-entrepreneur et chômage
          </Link>{" "}
          et{" "}
          <Link href="/guides/portage-salarial-chomage" className="text-primary underline-offset-4 hover:underline">
            portage salarial et chômage
          </Link>{" "}
          comparent les deux.
        </p>
      </section>

      <section id="retard" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><InfoIcon className="w-4 h-4" /></IconBadge>
          Paiement bloqué ou en retard : les causes, dans l&apos;ordre
        </h2>
        <ol className="mt-6 space-y-4">
          {[
            { t: "Une actualisation tardive ou oubliée", x: "C'est la cause la plus fréquente selon France Travail : le virement ne part qu'après l'actualisation. Un oubli au-delà du 15 interrompt l'inscription ; la situation se régularise auprès de France Travail." },
            { t: "Un bulletin de paie manquant", x: "En cas de reprise d'activité, le calcul attend le justificatif. Le transmettre dans l'espace personnel débloque le paiement." },
            { t: "Un RIB absent ou périmé", x: "L'allocation ne peut être versée que sur un compte dont vous êtes titulaire ou cotitulaire. Un changement de banque non déclaré bloque le virement." },
            { t: "Une première demande en cours", x: "Le premier versement n'intervient qu'après la validation complète du dossier. Les motifs de blocage sont généralement indiqués dans l'espace personnel ; au-delà, le 3949." },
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
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
          En cas de difficulté financière sérieuse, France Travail indique
          qu&apos;une avance exceptionnelle peut être demandée au conseiller,
          déduite ensuite du versement suivant. Les prestations de la Caf (RSA,
          aides au logement, prime d&apos;activité) suivent un autre calendrier,
          le 5 du mois : voir notre{" "}
          <Link href="/guides/calendrier-paiement-caf-2027" className="text-primary underline-offset-4 hover:underline">
            calendrier de paiement CAF 2027
          </Link>
          .
        </p>
      </section>

      <GuideCta
        titre="Et si tu te lançais à ton compte ?"
        intro="Une partie de l'allocation peut être maintenue pendant le démarrage d'une activité indépendante."
        accent
        liens={[
          { href: "/simulateurs/auto-entrepreneur", label: "Simulateur auto-entrepreneur", desc: "Ce que rapporte un chiffre d'affaires, cotisations déduites", icon: <RocketIcon className="h-4 w-4" /> },
          { href: "/comparateurs/portage-salarial", label: "Comparateur portage salarial", desc: "Rester salarié en travaillant en freelance", icon: <BriefcaseIcon className="h-4 w-4" /> },
        ]}
      />
    </GuideShell>
  );
}
