import type { Metadata } from "next";
import Link from "next/link";
import ServiceShell, { type ServiceMeta } from "@/components/services/ServiceShell";
import { IconBadge, CalendarIcon, FileTextIcon, ScaleIcon, ShieldIcon, ZapIcon, BuildingIcon } from "@/components/icons";
import { SERVICES } from "@/lib/services";
import { SMIC_DEC_2026, smicDecembre2026, smicJuin2026 } from "@/lib/smic-annonce";

const service = SERVICES["veille-paie"];
const EUR2 = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
const dateFr = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));

// Test d'intérêt (décembre 2026) : la veille est paramétrée à la main pour les
// premiers inscrits. Décision de l'industrialiser si une trentaine de demandes
// arrivent en janvier 2027. Mesure : événement Plausible « Demande : Veille paie ».
//
// L'exemple d'alerte reprend le décret SMIC du 25 novembre 2026 : tous ses
// chiffres viennent de `smic-annonce.ts`.
const meta: ServiceMeta = {
  slug: "veille-paie",
  h1: "Veille paie",
  sousTitre: "Chaque changement qui touche tes fiches de paie, le jour J",
  intro: [
    `Tu fais la paie de ton entreprise, de tes salariés ou de tes clients ? En 2026, le SMIC a changé trois fois, et chaque hausse a entraîné des accords de salaires dans les branches. Une grille qui change sans que la paie suive, c'est un rappel de salaire à verser plus tard.`,
    "La veille paie Salairia t'envoie un mail à chaque changement qui te concerne, avec les montants prêts à saisir et la date d'effet. Elle est paramétrée selon ta convention collective : tu ne reçois pas l'actualité sociale, seulement ce qui modifie tes bulletins.",
  ],
  dateModified: "2026-12-09",
  tocItems: [
    { id: "contenu", label: "Ce que tu reçois" },
    { id: "exemple", label: "Exemple d'alerte" },
    { id: "convention", label: "Pourquoi par convention" },
    { id: "gratuit", label: "Ce qui reste gratuit" },
  ],
  limites: [
    "La veille est une information documentaire : elle signale un texte, sa date d'effet et les montants qu'il fixe. Elle ne dit pas comment l'appliquer à un salarié précis et ne remplace ni ton expert-comptable ni un conseil juridique.",
    "Toutes les conventions collectives ne sont pas suivies dès le lancement. On te confirme par mail que la tienne l'est pendant ton mois offert ; si elle ne l'est pas, l'abonnement est annulé avant tout prélèvement.",
    "Les accords d'entreprise et les usages propres à ta société ne sont pas couverts : seuls les textes publiés (lois, décrets, arrêtés, accords de branche étendus) le sont.",
    "Une alerte part le jour de la publication officielle du texte. Un accord signé mais pas encore étendu ou publié peut donc être connu de la branche avant de t'être signalé.",
  ],
  faq: [
    {
      q: "Quels changements sont suivis ?",
      r: "Les textes nationaux qui modifient un bulletin : SMIC et minimum garanti, plafond de la Sécurité sociale, taux de cotisations, limites d'exonération (titres-restaurant, frais professionnels), dispositifs comme la prime de partage de la valeur. Et, pour ta convention collective, les accords de salaires qui changent les minima par coefficient.",
    },
    {
      q: "En quoi est-ce différent d'une newsletter sociale ?",
      r: "Une newsletter t'envoie l'actualité, que tu tries ensuite. La veille ne t'écrit que lorsqu'un chiffre de tes bulletins change, et te donne ce chiffre : le nouveau minimum de chaque coefficient, la date d'effet, le lien vers le texte. Les mois sans changement, tu ne reçois rien.",
    },
    {
      q: "Combien ça coûte ?",
      r: `${service.prix} ${service.prixMention}. Le premier mois est offert : aucun prélèvement avant 30 jours, et l'abonnement est annulé avant tout prélèvement si ta convention collective n'est pas suivie. TVA non applicable, art. 293 B du CGI.`,
    },
    {
      q: "Je passe par un expert-comptable : est-ce utile ?",
      r: "Ton cabinet applique les changements, mais c'est toi qui lui transmets les éléments variables et qui réponds devant tes salariés. La veille te permet de savoir ce qui doit changer sur le bulletin du mois, et de le vérifier à réception.",
    },
    {
      q: "Je gère la paie de plusieurs entreprises : puis-je suivre plusieurs conventions ?",
      r: "Oui, indique-les toutes dans le questionnaire. Le prix affiché vaut pour une convention collective ; on te propose un tarif adapté par mail pendant ton mois offert, avant tout prélèvement.",
    },
    {
      q: "Comment arrêter ?",
      r: "Par simple mail, en répondant à n'importe quelle alerte. L'abonnement est mensuel et sans engagement : aucun mois entamé ne te lie au suivant.",
    },
  ],
  sources: [
    { label: `Légifrance — ${SMIC_DEC_2026.DECRET} portant relèvement du SMIC`, href: SMIC_DEC_2026.URL_DECRET },
    { label: "Légifrance — Journal officiel de la République française", href: "https://www.legifrance.gouv.fr/jorf/jo" },
    { label: "Légifrance — conventions collectives par numéro IDCC", href: "https://www.legifrance.gouv.fr/liste/idcc" },
    { label: "BOSS — Bulletin officiel de la Sécurité sociale", href: "https://boss.gouv.fr" },
    { label: "URSSAF — taux et barèmes", href: "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes.html" },
  ],
};

export const metadata: Metadata = {
  title: "Veille paie par convention collective",
  description:
    "SMIC, plafond de la Sécurité sociale, cotisations, minima de ta convention collective : une alerte mail le jour de la publication, montants à saisir.",
  alternates: { canonical: "/services/veille-paie" },
  openGraph: {
    title: "Veille paie Salairia",
    description: "Chaque changement qui touche tes fiches de paie, le jour de sa publication.",
    url: "/services/veille-paie",
  },
};

const CONTENU = [
  { icon: <ZapIcon className="h-5 w-5" />, t: "Le jour de la publication", x: "Décret SMIC, arrêté du plafond de la Sécurité sociale, loi de finances, accord de salaires étendu : l'alerte part le jour où le texte paraît, pas une semaine après." },
  { icon: <FileTextIcon className="h-5 w-5" />, t: "Les montants prêts à saisir", x: "Pas un résumé juridique : le nouveau minimum de chaque coefficient, les nouveaux plafonds et taux, tels qu'ils doivent figurer dans ton logiciel ou ton tableur." },
  { icon: <CalendarIcon className="h-5 w-5" />, t: "La date d'effet", x: "Le premier bulletin concerné, et s'il faut un rappel sur les mois précédents quand un texte s'applique rétroactivement." },
  { icon: <ShieldIcon className="h-5 w-5" />, t: "La source à chaque fois", x: "Chaque chiffre renvoie au texte officiel (Légifrance, BOSS, URSSAF), comme sur le reste de Salairia. Pas de chiffre sans origine." },
];

export default function VeillePaiePage() {
  return (
    <ServiceShell meta={meta}>
      <section id="contenu" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><ZapIcon className="h-4 w-4" /></IconBadge>
          Ce que tu reçois
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {CONTENU.map((c) => (
            <div key={c.t} className="rounded-2xl border border-border bg-white p-6 shadow-md transition hover:shadow-lg">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">{c.icon}</span>
              <p className="mt-3 font-semibold text-foreground">{c.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{c.x}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="exemple" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><FileTextIcon className="h-4 w-4" /></IconBadge>
          Exemple d&apos;alerte : le SMIC du 1er décembre 2026
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Voici ce qu&apos;un abonné aurait reçu le {dateFr(SMIC_DEC_2026.DATE_JO)}, jour de la parution
          du décret au Journal officiel :
        </p>
        <div className="mt-6 rounded-2xl border border-border bg-white shadow-md">
          <div className="border-b border-border px-6 py-4 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Alerte paie</p>
            <p className="mt-1 text-lg font-bold text-foreground">
              SMIC : {EUR2.format(SMIC_DEC_2026.HORAIRE_DECEMBRE)}{" "}
              de l&apos;heure à partir du 1er décembre 2026
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {SMIC_DEC_2026.DECRET}, Journal officiel du {dateFr(SMIC_DEC_2026.DATE_JO)}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-3 font-semibold sm:px-8">À saisir</th>
                  <th className="px-6 py-3 font-semibold">Avant</th>
                  <th className="px-6 py-3 font-semibold">À partir du 1er décembre</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="px-6 py-4 font-semibold text-foreground sm:px-8">SMIC horaire brut</td>
                  <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">{EUR2.format(smicJuin2026.horaire)}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-lg font-bold text-foreground">{EUR2.format(smicDecembre2026.horaire)}</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-6 py-4 font-semibold text-foreground sm:px-8">SMIC mensuel brut (35 h)</td>
                  <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">{EUR2.format(smicJuin2026.mensuel)}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-lg font-bold text-foreground">{EUR2.format(smicDecembre2026.mensuel)}</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-foreground sm:px-8">Minimum garanti</td>
                  <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">—</td>
                  <td className="whitespace-nowrap px-6 py-4 text-lg font-bold text-foreground">{EUR2.format(SMIC_DEC_2026.MINIMUM_GARANTI)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="border-t border-border px-6 py-4 text-sm leading-relaxed text-foreground/80 sm:px-8">
            <p>
              <strong className="text-foreground">Premier bulletin concerné :</strong> la paie de décembre 2026.
              Les salaires de base inférieurs au nouveau SMIC doivent être relevés, y compris quand
              le minimum de la convention collective est resté en dessous.
            </p>
            <p className="mt-2">
              <strong className="text-foreground">Pour ta convention :</strong>{" "}
              la liste des coefficients
              dont le minimum conventionnel passe sous le SMIC, à suivre jusqu&apos;au prochain accord de
              salaires.
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Le détail de cette hausse est en accès libre dans le guide{" "}
          <Link href="/guides/smic-2027" className="text-primary underline-offset-4 hover:underline">SMIC 2027</Link>.
        </p>
      </section>

      <section id="convention" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><ScaleIcon className="h-4 w-4" /></IconBadge>
          Pourquoi une veille par convention collective
        </h2>
        <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            Le SMIC, tout le monde en entend parler. Ce qui échappe aux petites structures, ce sont
            les changements propres à leur branche. Un employeur doit verser au moins le plus élevé
            des deux montants : le SMIC ou le salaire minimum que sa convention collective prévoit
            pour la classification du salarié.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            Or ces minima bougent à leur propre rythme. Chaque branche négocie ses accords de
            salaires, parfois plusieurs dans l&apos;année, avec une date d&apos;effet qui lui est propre et
            parfois un effet rétroactif. L&apos;accord s&apos;applique d&apos;abord aux entreprises adhérentes
            des organisations signataires, puis à toute la branche une fois étendu par arrêté. Deux
            entreprises voisines, de conventions différentes, n&apos;ont donc ni les mêmes montants ni
            les mêmes dates.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            Une veille générale ne peut pas te dire cela. Une veille paramétrée sur ta convention
            te donne la grille à jour, coefficient par coefficient, le jour où elle change. C&apos;est
            aussi ce que tes salariés regardent : ils peuvent faire{" "}
            <Link href="/services/controle-fiche-de-paie" className="text-primary underline-offset-4 hover:underline">contrôler leur fiche de paie</Link>
            {" "}et contester un bulletin pendant trois ans.
          </p>
        </div>
      </section>

      <section id="gratuit" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><BuildingIcon className="h-4 w-4" /></IconBadge>
          Ce qui reste gratuit sur Salairia
        </h2>
        <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            Les changements nationaux restent expliqués en accès libre, et tu peux en recevoir
            l&apos;essentiel par la{" "}
            <Link href="/newsletter" className="text-primary underline-offset-4 hover:underline">newsletter gratuite</Link> :
          </p>
          <ul className="mt-5 space-y-3 text-base leading-relaxed text-foreground/80">
            <li>
              <Link href="/guides/ce-qui-change-1er-janvier-2027" className="text-primary underline-offset-4 hover:underline">Ce qui change au 1er janvier 2027</Link>
              {" "}: tous les textes attendus pour la paie de janvier.
            </li>
            <li>
              <Link href="/guides/plafond-securite-sociale-2027" className="text-primary underline-offset-4 hover:underline">Plafond de la Sécurité sociale 2027</Link>
              {" "}: le montant et tout ce qu&apos;il fait bouger.
            </li>
            <li>
              <Link href="/simulateurs/salaire-brut-net" className="text-primary underline-offset-4 hover:underline">Simulateur brut/net</Link>
              {" "}: pour recalculer un bulletin et le coût employeur.
            </li>
          </ul>
          <p className="mt-5 text-base leading-relaxed text-foreground/80">
            La veille payante ajoute deux choses : le suivi de ta convention collective, et la
            traduction de chaque texte en montants à saisir. Si tu n&apos;as besoin que des grands
            chiffres nationaux, la version gratuite te suffit.
          </p>
        </div>
      </section>
    </ServiceShell>
  );
}
