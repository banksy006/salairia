import type { Metadata } from "next";
import Link from "next/link";
import GuideShell, { type GuideMeta } from "@/components/GuideShell";
import GuideCta from "@/components/guides/GuideCta";
import LicenciementCalc from "@/components/guides/LicenciementCalc";
import ServiceBouton from "@/components/services/ServiceBouton";
import { IconBadge, AlertTriangleIcon, BriefcaseIcon, CalculatorIcon, CalendarIcon, CoinIcon, EuroIcon, FileTextIcon, ScaleIcon } from "@/components/icons";
import { ANCIENNETE_MIN_MOIS, indemniteLegale } from "@/lib/calculators/indemnite-licenciement";
import { SALAIRE_2026 } from "@/lib/calculators/salaire-brut-net";
import { PASS_2027 } from "@/lib/pass-2027";

const EUR = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const EUR2 = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });

const SALAIRES = [1_900, 2_500, 3_500];
const ANCIENNETES = [1, 3, 5, 10, 15, 20, 30];

// Plafonds en vigueur pour les ruptures de 2026 : service-public F987
// (vérifiée le 20 novembre 2026) et F408 (vérifiée le 15 avril 2026).
// 96 120 € = 2 PASS 2026 ; 288 360 € = 6 PASS ; 480 600 € = 10 PASS.
const PASS_2026 = SALAIRE_2026.PASS_ANNUEL;

const meta: GuideMeta = {
  slug: "indemnite-licenciement",
  titre: "Indemnité de licenciement : calculez votre minimum légal",
  sousTitre: `Dix ans à 2 500 € : ${EUR.format(indemniteLegale(2500, 10))} au moins`,
  chapo: "Un quart de mois de salaire par année jusqu'à dix ans, un tiers ensuite. La formule tient en une ligne ; ce qui change le résultat, c'est le salaire retenu, l'ancienneté comptée et votre convention collective. Le calculateur applique la règle du Code du travail, la page explique chaque ligne.",
  filAriane: "Indemnité de licenciement",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  tocItems: [
    { id: "calcul", label: "Votre indemnité" },
    { id: "tableau", label: "Montants par ancienneté" },
    { id: "salaire", label: "Le salaire de référence" },
    { id: "anciennete", label: "L'ancienneté retenue" },
    { id: "cas", label: "Faute, inaptitude, convention" },
    { id: "impots", label: "Impôt et cotisations" },
    { id: "apres", label: "Préavis, délais, chômage" },
  ],
  faq: [
    {
      q: "Quel est le montant de l'indemnité légale de licenciement ?",
      r: `Un quart de mois de salaire brut par année d'ancienneté jusqu'à dix ans, puis un tiers de mois par année au-delà. Pour un salaire de référence de 2 500 €, cela donne ${EUR.format(indemniteLegale(2500, 5))} après 5 ans, ${EUR.format(indemniteLegale(2500, 10))} après 10 ans et ${EUR.format(indemniteLegale(2500, 20))} après 20 ans.`,
    },
    {
      q: "À partir de quelle ancienneté a-t-on droit à l'indemnité ?",
      r: `Il faut ${ANCIENNETE_MIN_MOIS} mois d'ancienneté ininterrompue chez le même employeur, appréciés à la date d'envoi de la lettre de licenciement. Une convention collective peut prévoir un seuil plus bas. En cas d'inaptitude d'origine professionnelle, aucune ancienneté minimale n'est exigée.`,
    },
    {
      q: "Une année incomplète compte-t-elle ?",
      r: `Oui, au prorata des mois complets. L'exemple de service-public.gouv.fr : avec 1 500 € de salaire de référence et 3 ans et 6 mois d'ancienneté, l'indemnité est de ${EUR2.format(indemniteLegale(1500, 3, 6))}. Les jours au-delà du dernier mois complet ne comptent pas.`,
    },
    {
      q: "Touche-t-on une indemnité en cas de faute grave ?",
      r: "Pas l'indemnité légale, ni pour une faute grave ni pour une faute lourde. Un contrat, un usage ou une convention collective peut toutefois en prévoir une. Les congés payés acquis et non pris restent dus dans tous les cas.",
    },
    {
      q: "L'indemnité de licenciement est-elle imposable ?",
      r: "Le montant légal ou conventionnel est exonéré d'impôt pour les ruptures de 2026. Le budget 2027, adopté le 18 décembre 2026 et soumis au Conseil constitutionnel, remplace ces règles par un plafond unique : l'indemnité reste exonérée tant qu'elle ne dépasse pas le plafond annuel de la Sécurité sociale, soit 48 900 € en 2027.",
    },
    {
      q: "Quelle différence avec la rupture conventionnelle ?",
      r: "Le minimum se calcule de la même façon. Mais la rupture conventionnelle se signe à deux, sans motif, et son montant se négocie ; elle n'exige pas huit mois d'ancienneté. Le licenciement est décidé par l'employeur, qui doit le motiver, et il ouvre un préavis. Les deux donnent accès au chômage si vous remplissez les autres conditions.",
    },
  ],
  sources: [
    { label: "service-public.gouv.fr — Indemnité de licenciement du salarié en CDI (F987)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F987" },
    { label: "Code du travail, art. R1234-2 — montant de l'indemnité", href: "https://code.travail.gouv.fr/code-du-travail/r1234-2" },
    { label: "Code du travail, art. R1234-4 — salaire de référence", href: "https://code.travail.gouv.fr/code-du-travail/r1234-4" },
    { label: "Code du travail, art. L1234-9 — droit à l'indemnité", href: "https://code.travail.gouv.fr/code-du-travail/l1234-9" },
    { label: "Code du travail, art. L1234-1 — préavis", href: "https://code.travail.gouv.fr/code-du-travail/l1234-1" },
    { label: "Code du travail, art. L1471-1 — délai pour agir", href: "https://code.travail.gouv.fr/code-du-travail/l1471-1" },
    { label: "service-public.gouv.fr — Ancienneté du salarié (F371)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F371" },
    { label: "service-public.gouv.fr — Inaptitude au travail (F31225)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31225" },
    { label: "service-public.gouv.fr — Indemnités de départ et impôt (F408)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F408" },
    { label: "Loi de financement de la Sécurité sociale pour 2027 — texte définitif, T.A. n° 412, art. 8 (Assemblée nationale)", href: "https://www.assemblee-nationale.fr/dyn/17/textes/l17t0412_texte-adopte-provisoire.pdf" },
    { label: "Loi de finances pour 2027 — texte définitif, T.A. n° 413, art. 2 (Assemblée nationale)", href: "https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire.pdf" },
  ],
};

export const metadata: Metadata = {
  title: "Indemnité de licenciement : calcul du minimum légal",
  description:
    "Calculez votre indemnité légale de licenciement : salaire de référence, ancienneté, montants de 1 à 30 ans, inaptitude, faute grave, impôt en 2026 et 2027.",
  alternates: { canonical: `/guides/${meta.slug}` },
  openGraph: {
    title: "Indemnité de licenciement : le calcul, ligne par ligne",
    description: "Le minimum légal selon votre salaire et votre ancienneté, et ce qui peut le changer.",
    url: `/guides/${meta.slug}`,
  },
};

const lien = "text-primary underline-offset-4 hover:underline";
const h2 = "flex items-center text-2xl font-bold text-foreground sm:text-3xl";
const p = "mt-4 max-w-3xl text-base leading-relaxed text-foreground/80";

export default function Page() {
  return (
    <GuideShell meta={meta}>
      <section id="calcul" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><CalculatorIcon className="h-4 w-4" /></IconBadge>
          Votre indemnité
        </h2>
        <div className="mt-6"><LicenciementCalc /></div>
      </section>

      <section id="tableau" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><EuroIcon className="h-4 w-4" /></IconBadge>
          Les montants selon l&apos;ancienneté
        </h2>
        <p className={p}>
          Minimum légal pour trois salaires bruts mensuels, hors inaptitude
          professionnelle :
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-muted/60 text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-4 font-semibold sm:px-6">Ancienneté</th>
                {SALAIRES.map((s) => <th key={s} scope="col" className="px-4 py-4 text-right font-semibold tabular-nums sm:px-6">{EUR.format(s)}</th>)}
              </tr>
            </thead>
            <tbody>
              {ANCIENNETES.map((a) => (
                <tr key={a} className="border-t border-border">
                  <th scope="row" className="whitespace-nowrap px-4 py-3 font-semibold text-foreground sm:px-6">{a} an{a > 1 ? "s" : ""}</th>
                  {SALAIRES.map((s) => <td key={s} className="px-4 py-3 text-right tabular-nums text-foreground/80 sm:px-6">{EUR.format(indemniteLegale(s, a))}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={p}>
          Au-delà de dix ans, seules les années suivantes passent au tiers :
          les dix premières restent au quart. Pour 15 ans à 2 500 €, cela fait{" "}
          {EUR.format(indemniteLegale(2500, 10))}{" "}pour les dix premières et{" "}
          {EUR.format(indemniteLegale(2500, 15) - indemniteLegale(2500, 10))}{" "}pour
          les cinq autres. Appliquer le tiers à toute la carrière est une
          erreur courante, qui gonfle le résultat.
        </p>
        <h3 className="mt-8 text-xl font-bold text-foreground">Refaire le calcul à la main</h3>
        <p className={p}>
          Prenons 12 ans et 6 mois d&apos;ancienneté, avec une référence de
          2 500 €. Les dix premières années donnent 2 500 × 1/4 × 10, soit{" "}
          {EUR2.format(indemniteLegale(2500, 10))}. Les deux ans et demi
          restants donnent 2 500 × 1/3 × 2,5, soit{" "}
          {EUR2.format(indemniteLegale(2500, 12, 6) - indemniteLegale(2500, 10))}.
          Le total est de {EUR2.format(indemniteLegale(2500, 12, 6))}{" "}bruts.
          Si le montant proposé est plus bas, comparez d&apos;abord le salaire
          de référence et la date de fin de préavis : ce sont les deux données
          à vérifier en premier.
        </p>
      </section>

      <section id="salaire" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><FileTextIcon className="h-4 w-4" /></IconBadge>
          Le salaire de référence, là où tout se joue
        </h2>
        <p className={p}>
          La loi prévoit deux calculs, en brut, et retient le plus favorable
          pour vous :
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="border-t-4 border-primary pt-4">
            <h3 className="text-lg font-bold text-foreground">Les 12 derniers mois</h3>
            <p className="mt-2 text-base leading-relaxed text-foreground/80">La moyenne des salaires bruts des douze mois avant le licenciement, primes comprises. Si vous avez moins d&apos;un an d&apos;ancienneté, la moyenne de tous les mois travaillés.</p>
          </div>
          <div className="border-t-4 border-accent pt-4">
            <h3 className="text-lg font-bold text-foreground">Les 3 derniers mois</h3>
            <p className="mt-2 text-base leading-relaxed text-foreground/80">Le tiers des trois derniers mois. Une prime annuelle ou exceptionnelle versée dans cette période n&apos;y entre qu&apos;au prorata : un douzième par mois pour une prime annuelle.</p>
          </div>
        </div>
        <p className={p}>
          Le second est souvent plus favorable après une augmentation récente.
          Le premier l&apos;emporte quand des primes ou des heures
          supplémentaires ont gonflé l&apos;année.
        </p>
        <p className={p}>
          <strong>Après un arrêt maladie</strong>{" "}ou un temps partiel
          thérapeutique, on ne prend pas les mois où votre salaire a baissé : la
          période de référence est celle qui précède l&apos;arrêt.{" "}
          <strong>Si vous avez alterné temps plein et temps partiel</strong>,
          chaque période est calculée sur son propre salaire. L&apos;exemple
          officiel : trois ans à temps plein à 2 000 €, puis deux ans à
          mi-temps à 1 000 €, donnent{" "}
          {EUR.format(indemniteLegale(2000, 3) + indemniteLegale(1000, 2))}.
          Notre calculateur suppose un temps de travail constant : pour un
          parcours mixte, faites une opération par période.
        </p>
      </section>

      <ServiceBouton
        service="controle-fiche-de-paie"
        question="Tes dernières fiches de paie sont-elles justes ?"
        texte="L'indemnité se calcule dessus : une prime oubliée ou des heures mal payées la réduisent aussi. Le pré-contrôle est gratuit et prend une minute."
      />

      <section id="anciennete" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><CalendarIcon className="h-4 w-4" /></IconBadge>
          L&apos;ancienneté retenue
        </h2>
        <p className={p}>
          Deux dates servent, et elles sont différentes. Pour savoir si vous
          avez <strong>droit</strong>{" "}à l&apos;indemnité, on regarde votre
          ancienneté le jour de l&apos;envoi de la lettre. Pour en calculer le{" "}
          <strong>montant</strong>, on va jusqu&apos;à la fin du préavis. Deux
          mois de préavis peuvent donc ajouter deux mois d&apos;ancienneté.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <caption className="sr-only">Absences comptées ou non dans l&apos;ancienneté</caption>
            <tbody>
              {[
                ["Comptent en entier", "congés payés, maternité, paternité, adoption, accident du travail, maladie professionnelle, congé de proche aidant, CDD suivi directement d'un CDI"],
                ["Compte pour moitié", "congé parental d'éducation à temps plein"],
                ["Ne comptent pas", "arrêt maladie non professionnel, congé sans solde, congé sabbatique, grève, activité partielle, mise à pied"],
              ].map(([t, x]) => (
                <tr key={t} className="border-t border-border first:border-t-0">
                  <th scope="row" className="w-44 px-6 py-4 align-top font-semibold text-foreground">{t}</th>
                  <td className="px-6 py-4 leading-relaxed text-foreground/80">{x}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={p}>
          Là encore, votre convention collective peut être plus généreuse et
          compter, par exemple, les arrêts maladie.
        </p>
      </section>

      <section id="cas" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><ScaleIcon className="h-4 w-4" /></IconBadge>
          Faute, inaptitude, convention collective
        </h2>
        <p className={p}>
          <strong>Faute grave ou lourde.</strong> L&apos;indemnité légale
          n&apos;est pas due. Pour une faute simple ou une insuffisance
          professionnelle, elle l&apos;est.
        </p>
        <p className={p}>
          <strong>Inaptitude.</strong> Tout dépend de l&apos;origine. Après un
          accident du travail ou une maladie professionnelle,
          l&apos;indemnité est au moins le double du minimum légal, sans
          condition d&apos;ancienneté : pour 5 ans à 2 500 €,{" "}
          {EUR.format(2 * indemniteLegale(2500, 5))}{" "}au lieu de{" "}
          {EUR.format(indemniteLegale(2500, 5))}. Si l&apos;origine n&apos;est
          pas professionnelle, c&apos;est l&apos;indemnité ordinaire. Un refus
          abusif du poste de reclassement ramène aussi au montant ordinaire.
        </p>
        <p className={p}>
          <strong>Convention collective.</strong> Beaucoup de branches prévoient
          une indemnité supérieure, surtout pour les cadres et les longues
          carrières. Le salarié reçoit la plus élevée des deux ; elles ne se
          cumulent pas. Le nom de votre convention figure sur votre fiche de
          paie. Le{" "}
          <a href="https://code.travail.gouv.fr/outils/indemnite-licenciement" target="_blank" rel="noopener noreferrer" className={lien}>simulateur officiel du Code du travail numérique</a>{" "}
          intègre une partie d&apos;entre elles : c&apos;est la vérification à
          faire après ce premier calcul.
        </p>
      </section>

      <section id="impots" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><CoinIcon className="h-4 w-4" /></IconBadge>
          Impôt et cotisations : 2026 et 2027
        </h2>
        <p className={p}>
          <strong>Rupture effective en 2026.</strong> Le minimum légal ou
          conventionnel n&apos;est pas imposable, et il échappe à la CSG et aux
          cotisations dans la limite de {EUR.format(2 * PASS_2026)}. Si vous
          recevez davantage, la part en plus reste exonérée d&apos;impôt
          jusqu&apos;à un plafond, au maximum {EUR.format(6 * PASS_2026)}, mais
          elle supporte la CSG et la CRDS.
        </p>
        <p className={p}>
          <strong>Rupture à partir du 1er janvier 2027.</strong> Les deux lois
          budgétaires adoptées le 18 décembre 2026 posent une règle plus
          simple : l&apos;ensemble de l&apos;indemnité est exonéré de
          cotisations et de CSG jusqu&apos;à un plafond annuel de la Sécurité
          sociale, soit {EUR.format(PASS_2027.ANNUEL)}. Au-delà, l&apos;excédent
          est soumis, même s&apos;il correspond au minimum légal. L&apos;impôt
          suit le même plafond. Une indemnité de plus de dix plafonds est
          soumise dès le premier euro.
        </p>
        <p className={p}>
          Pour la plupart des salariés, l&apos;effet est nul ou favorable : à 2 500 €
          bruts, le minimum légal n&apos;atteint que{" "}
          {EUR.format(indemniteLegale(2500, 30))}{" "}après 30 ans. Les perdants
          sont les hauts salaires à forte ancienneté : à 7 000 € et 25 ans, le
          minimum légal est de {EUR.format(indemniteLegale(7000, 25))}, dont{" "}
          {EUR.format(indemniteLegale(7000, 25) - PASS_2027.ANNUEL)}{" "}deviendraient
          soumis.
        </p>
        <div className="mt-6 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 p-5 text-amber-900">
          <p className="flex items-start gap-3 text-sm leading-relaxed">
            <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <span>
              Au 29 décembre 2026, ces deux lois sont votées mais pas publiées :
              le Conseil constitutionnel a été saisi. Le volet social vise les
              ruptures prenant effet à compter du 1er janvier 2027, avec une
              exception pour certains plans de sauvegarde de l&apos;emploi
              validés avant cette date. Le volet fiscal ne fixe pas de date
              propre dans le texte adopté : l&apos;administration devra la
              préciser.
            </span>
          </p>
        </div>
      </section>

      <section id="apres" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><BriefcaseIcon className="h-4 w-4" /></IconBadge>
          Préavis, délais et chômage
        </h2>
        <p className={p}>
          <strong>Le préavis</strong>{" "}s&apos;ajoute à l&apos;indemnité. Hors
          faute grave, il dure au moins un mois entre six mois et deux ans
          d&apos;ancienneté, et deux mois à partir de deux ans. Avant six mois,
          la convention collective ou l&apos;usage le fixe. Les conventions
          prévoient souvent davantage pour les cadres.
        </p>
        <p className={p}>
          <strong>Le dernier versement</strong>{" "}réunit l&apos;indemnité, le
          salaire du mois et les congés payés non pris. Notre guide du{" "}
          <Link href="/guides/solde-de-tout-compte" className={lien}>solde de tout compte</Link>{" "}
          passe en revue ce qui doit y figurer, et ce que votre signature
          engage.
        </p>
        <p className={p}>
          <strong>Pour contester le licenciement</strong>, le délai est de
          douze mois à compter de sa notification. Un syndicat, un point-justice
          ou un avocat peut étudier votre dossier. Cette page donne la règle générale et un
          calcul, pas un avis sur votre situation.
        </p>
        <p className={p}>
          <strong>Le chômage</strong>{" "}est ouvert après un licenciement, même
          pour faute, si vous avez assez travaillé. Une indemnité supérieure au
          minimum légal peut décaler le premier versement.
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          Page rédigée par <Link href="/a-propos" className={lien}>Nizar Laghrifi</Link>, fondateur de Salairia. Notre formule redonne au centime les deux exemples publiés par service-public.gouv.fr.
        </p>
      </section>

      <GuideCta
        accent
        titre="Préparer la suite"
        intro="Trois pages utiles quand un contrat se termine."
        liens={[
          { href: "/guides/solde-de-tout-compte", label: "Solde de tout compte", desc: "Les lignes à contrôler avant de signer", icon: <FileTextIcon className="h-4 w-4" /> },
          { href: "/guides/indemnite-rupture-conventionnelle", label: "Rupture conventionnelle", desc: "Le même minimum, mais négociable", icon: <ScaleIcon className="h-4 w-4" /> },
          { href: "/simulateurs/salarie-ou-freelance", label: "Salarié ou freelance ?", desc: "Comparer un nouveau CDI et l'indépendance", icon: <BriefcaseIcon className="h-4 w-4" /> },
        ]}
      />
    </GuideShell>
  );
}
