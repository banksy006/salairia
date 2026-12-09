import type { Metadata } from "next";
import Link from "next/link";
import ServiceShell, { type ServiceMeta } from "@/components/services/ServiceShell";
import PreControlePaie from "@/components/services/PreControlePaie";
import { IconBadge, CalculatorIcon, SearchIcon, FileTextIcon, CalendarIcon, ShieldIcon } from "@/components/icons";
import { SERVICES } from "@/lib/services";
import { SMIC_DEC_2026, smicDecembre2026 } from "@/lib/smic-annonce";

const service = SERVICES["controle-fiche-de-paie"];
const EUR2 = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

// Chiffres de la page : SMIC horaire 2026 (trois valeurs) et SMIC mensuel de
// décembre, tous lus dans `smic-annonce.ts` (décret n° 2026-1082 et arrêtés
// cités dans ce module). Délais de contestation et de conservation :
// service-public.gouv.fr, fiche F559, vérifiée le 1er décembre 2026.
const meta: ServiceMeta = {
  slug: "controle-fiche-de-paie",
  h1: "Vérifier sa fiche de paie",
  sousTitre: `Un pré-contrôle gratuit, puis un contrôle complet à ${service.prix}`,
  intro: [
    `En 2026, le SMIC a changé trois fois : ${EUR2.format(SMIC_DEC_2026.HORAIRE_JANVIER_2026)} de l'heure en janvier, ${EUR2.format(SMIC_DEC_2026.HORAIRE_JUIN)} en juin, ${EUR2.format(SMIC_DEC_2026.HORAIRE_DECEMBRE)} en décembre. À chaque hausse, des grilles de salaires de branche sont rattrapées, et toutes les fiches de paie ne suivent pas le mois même.`,
    "Le pré-contrôle ci-dessous vérifie en une minute trois points que tu peux lire toi-même sur ta fiche. Le contrôle complet va plus loin : on reprend ta fiche ligne par ligne et on la compare au minimum de ta convention collective.",
  ],
  dateModified: "2026-12-09",
  outil: { id: "pre-controle", label: "Pré-contrôle gratuit" },
  tocItems: [
    { id: "pre-controle", label: "Pré-contrôle gratuit" },
    { id: "erreurs", label: "Les erreurs à chercher" },
    { id: "controle", label: "Le contrôle complet" },
    { id: "delais", label: "Délais pour réclamer" },
    { id: "gratuit", label: "Les recours gratuits" },
  ],
  limites: [
    "On compare les chiffres de ta fiche aux règles et aux minima publiés, et on te montre chaque calcul. On ne qualifie pas ta situation et on ne te dit pas quelle démarche engager : ce n'est pas une consultation juridique.",
    "Pour un avis sur ta situation ou un litige avec ton employeur, adresse-toi aux représentants du personnel, au service de renseignement en droit du travail, à un syndicat ou à un avocat.",
    "On ne contrôle pas les bulletins de la fonction publique, ceux des salariés de particuliers employeurs (Cesu, Pajemploi), ni les indemnités de rupture d'un solde de tout compte.",
    "Le relevé repose sur ce que tu indiques : classification, horaires, ancienneté. Une information inexacte fausse la comparaison.",
  ],
  faq: [
    {
      q: "Comment savoir s'il y a une erreur sur ma fiche de paie ?",
      r: `Commence par trois vérifications que tu peux faire seul : ton taux horaire de base (salaire de base divisé par le nombre d'heures) doit atteindre le SMIC, soit ${EUR2.format(SMIC_DEC_2026.HORAIRE_DECEMBRE)} bruts depuis le 1er décembre 2026 ; ton net doit être cohérent avec ton brut ; tes heures supplémentaires doivent être majorées. Le pré-contrôle de cette page fait ces trois calculs. Il reste ensuite à comparer ton salaire au minimum de ta convention collective, qui dépend de ta classification.`,
    },
    {
      q: "Combien de temps ai-je pour contester une fiche de paie ?",
      r: "D'après service-public.fr, un salarié peut contester le montant ou l'exactitude de sa fiche de paie pendant 3 ans à compter de sa remise. C'est la raison pour laquelle il faut conserver ses bulletins : la fiche de paie porte d'ailleurs une mention qui invite à la garder sans limitation de durée.",
    },
    {
      q: "Mon salaire peut-il être inférieur au minimum de ma convention collective ?",
      r: "Non. L'employeur doit verser au moins le plus élevé des deux montants : le SMIC ou le salaire minimum prévu par la convention collective pour ta classification. Ce minimum conventionnel change quand la branche signe un nouvel accord de salaires, ce qui arrive souvent après une hausse du SMIC. C'est le point que le pré-contrôle ne peut pas vérifier, et le cœur du contrôle complet.",
    },
    {
      q: "Que contient exactement le contrôle complet ?",
      r: `Un relevé écrit envoyé par mail sous ${service.delai} : chaque montant de ta fiche recalculé, l'écart quand il y en a un, le minimum publié par ta convention pour la classification que tu indiques, la source officielle de chaque règle et un modèle de courrier type. Prix : ${service.prix} ${service.prixMention}.`,
    },
    {
      q: "Qui peut vérifier ma fiche de paie gratuitement ?",
      r: "Les représentants du personnel de ton entreprise (CSE, délégué syndical) et le service de renseignement en droit du travail de ta région, qui informe et oriente gratuitement les salariés. Un syndicat accompagne aussi ses adhérents. Ces interlocuteurs peuvent te donner un avis sur ta situation, ce que notre contrôle ne fait pas.",
    },
    {
      q: "Dois-je vous envoyer ma fiche de paie ?",
      r: "Pour le pré-contrôle, non : tu recopies cinq chiffres et le calcul se fait dans ton navigateur. Pour le contrôle complet, oui, par retour du mail de confirmation, après avoir masqué ton numéro de Sécurité sociale. Le document est supprimé une fois le relevé livré.",
    },
  ],
  sources: [
    { label: "service-public.fr — fiche de paie : mentions obligatoires, conservation, contestation (F559)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F559" },
    { label: `Légifrance — ${SMIC_DEC_2026.DECRET} portant relèvement du SMIC`, href: SMIC_DEC_2026.URL_DECRET },
    { label: "Légifrance — Code du travail, art. L3121-28 et suivants : heures supplémentaires", href: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000033020913/" },
    { label: "service-public.fr — heures supplémentaires d'un salarié du privé (F2391)", href: "https://www.service-public.fr/particuliers/vosdroits/F2391" },
    { label: "Code du travail numérique — contacter le service de renseignement en droit du travail", href: "https://code.travail.gouv.fr/besoin-plus-informations" },
    { label: "Légifrance — rechercher une convention collective", href: "https://www.legifrance.gouv.fr/liste/idcc" },
  ],
};

export const metadata: Metadata = {
  title: "Erreur sur la fiche de paie : comment la vérifier",
  description:
    "Pré-contrôle gratuit de ta fiche de paie en une minute : SMIC, brut/net, heures supplémentaires. Puis contrôle complet selon ta convention collective.",
  alternates: { canonical: "/services/controle-fiche-de-paie" },
  openGraph: {
    title: "Vérifier sa fiche de paie | Salairia",
    description: "Pré-contrôle gratuit en une minute, puis contrôle complet selon ta convention collective.",
    url: "/services/controle-fiche-de-paie",
  },
};

const ERREURS = [
  {
    t: "Un salaire de base resté sous le minimum",
    x: `Après une hausse du SMIC ou un nouvel accord de salaires dans la branche, le salaire de base doit suivre dès le mois d'effet. Le SMIC mensuel pour 35 heures est de ${EUR2.format(smicDecembre2026.mensuel)} bruts depuis le 1er décembre 2026. Le minimum de ta convention peut être plus haut.`,
  },
  {
    t: "Une classification qui n'a pas bougé",
    x: "Niveau, échelon, coefficient : c'est la ligne qui fixe ton minimum conventionnel. Un changement de poste, une ancienneté atteinte ou un diplôme obtenu peuvent te faire changer de case sans que la fiche soit mise à jour.",
  },
  {
    t: "Des heures supplémentaires mal majorées",
    x: "À défaut d'accord, les 8 premières heures supplémentaires de la semaine sont majorées de 25 %, les suivantes de 50 %. Un accord collectif peut prévoir un autre taux, jamais sous 10 %. Vérifie aussi que toutes les heures faites sont comptées.",
  },
  {
    t: "Une prime conventionnelle oubliée",
    x: "Prime d'ancienneté, treizième mois, prime de vacances : quand la convention collective les prévoit, elles sont dues même si le contrat n'en parle pas. Elles apparaissent sur une ligne à part.",
  },
  {
    t: "Une absence mal décomptée",
    x: "Arrêt maladie, congé sans solde, entrée ou sortie en cours de mois : la retenue se calcule selon une méthode précise, et un maintien de salaire prévu par la loi ou la convention peut compléter les indemnités journalières.",
  },
  {
    t: "Un net qui ne colle pas au brut",
    x: "Une mutuelle prélevée deux fois, une part salariale de titres-restaurant erronée, une régularisation non expliquée : un net anormalement bas par rapport au brut se retrouve presque toujours dans les lignes de retenues.",
  },
];

export default function ControleFicheDePaiePage() {
  return (
    <ServiceShell meta={meta}>
      <section id="pre-controle" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CalculatorIcon className="h-4 w-4" /></IconBadge>
          Pré-contrôle gratuit de ta fiche de paie
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Prends ta dernière fiche de paie et recopie les lignes demandées. Trois vérifications
          se lancent au fur et à mesure : le SMIC, la cohérence entre le brut et le net, la
          majoration des heures supplémentaires.
        </p>
        <div className="mt-6">
          <PreControlePaie />
        </div>
      </section>

      <section id="erreurs" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><SearchIcon className="h-4 w-4" /></IconBadge>
          Les erreurs à chercher sur une fiche de paie
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Une fiche de paie est produite par un logiciel, mais à partir de données saisies à la
          main : ta classification, tes horaires, la grille de ta branche. C&apos;est là que les
          écarts apparaissent, et ils se répètent ensuite chaque mois tant que personne ne les
          signale.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {ERREURS.map((e) => (
            <div key={e.t} className="rounded-2xl border border-border bg-white p-6 shadow-md transition hover:shadow-lg">
              <p className="font-semibold text-foreground">{e.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{e.x}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
          Pour refaire toi-même les calculs de base, tu peux passer par le{" "}
          <Link href="/simulateurs/salaire-brut-net" className="text-primary underline-offset-4 hover:underline">simulateur brut/net</Link>
          , le guide des{" "}
          <Link href="/guides/heures-supplementaires" className="text-primary underline-offset-4 hover:underline">heures supplémentaires</Link>
          , celui du{" "}
          <Link href="/guides/13e-mois" className="text-primary underline-offset-4 hover:underline">treizième mois</Link>{" "}
          et celui du{" "}
          <Link href="/guides/arret-maladie-salaire" className="text-primary underline-offset-4 hover:underline">salaire pendant un arrêt maladie</Link>
          . Les montants du SMIC, mois par mois, sont dans le guide{" "}
          <Link href="/guides/smic-2027" className="text-primary underline-offset-4 hover:underline">SMIC 2027</Link>.
        </p>
      </section>

      <section id="controle" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><FileTextIcon className="h-4 w-4" /></IconBadge>
          Ce que contient le contrôle complet
        </h2>
        <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            Le pré-contrôle s&apos;arrête là où ta convention collective commence. Le contrôle
            complet est fait à la main, par une personne, à partir de ta fiche et des réponses
            au questionnaire. Tu reçois un relevé écrit qui contient :
          </p>
          <ul className="mt-5 space-y-3 text-base leading-relaxed text-foreground/80">
            {service.livrable.map((l) => (
              <li key={l} className="flex gap-3">
                <span aria-hidden className="font-bold text-accent">✓</span>
                <span>{l}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base leading-relaxed text-foreground/80">
            Concrètement, on retrouve le texte de ta convention sur Légifrance, on y lit la grille
            en vigueur pour le mois de ta fiche, et on la compare à ton salaire de base. On refait
            ensuite le calcul des heures supplémentaires et des cotisations salariales. Chaque
            chiffre du relevé renvoie au texte qui le fonde, pour que tu puisses le vérifier toi-même
            ou le montrer à ton service paie.
          </p>
          <p className="mt-5 text-base leading-relaxed text-foreground/80">
            Le prix est de <strong>{service.prix}</strong> {service.prixMention}, et le relevé part
            sous {service.delai} après réception de ta fiche et du paiement.
          </p>
        </div>
      </section>

      <section id="delais" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CalendarIcon className="h-4 w-4" /></IconBadge>
          Combien de temps pour réclamer
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="text-3xl font-bold tabular-nums text-primary">3 ans</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              Le délai pendant lequel un salarié peut contester le montant ou l&apos;exactitude de sa
              fiche de paie, à compter de sa remise.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="text-3xl font-bold tabular-nums text-primary">5 ans</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              La durée pendant laquelle l&apos;employeur doit conserver un double de chaque fiche de
              paie.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-md">
            <p className="text-3xl font-bold text-primary">Sans limite</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              La durée de conservation conseillée au salarié : la mention figure sur la fiche de paie
              elle-même.
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
          Un écart repéré aujourd&apos;hui peut donc concerner plusieurs dizaines de fiches. C&apos;est
          aussi pour cela qu&apos;un doute sur un seul mois mérite d&apos;être levé : si la cause est une
          classification ou une grille, elle se répète sur tous les mois suivants. Au départ de
          l&apos;entreprise, pense aussi à relire ton{" "}
          <Link href="/guides/solde-de-tout-compte" className="text-primary underline-offset-4 hover:underline">solde de tout compte</Link>.
        </p>
      </section>

      <section id="gratuit" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><ShieldIcon className="h-4 w-4" /></IconBadge>
          Les recours gratuits à connaître
        </h2>
        <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            Avant de payer quoi que ce soit, sache que plusieurs interlocuteurs peuvent t&apos;aider
            sans frais, et qu&apos;ils peuvent te donner un avis sur ta situation, ce que nous ne
            faisons pas :
          </p>
          <ul className="mt-5 space-y-3 text-base leading-relaxed text-foreground/80">
            <li><strong className="text-foreground">Ton service paie ou ton employeur.</strong> Une question posée par écrit règle la plupart des écarts : beaucoup sont de simples retards de mise à jour.</li>
            <li><strong className="text-foreground">Les représentants du personnel.</strong> Le CSE ou un délégué syndical connaît la convention collective de l&apos;entreprise et ses grilles.</li>
            <li><strong className="text-foreground">Le service de renseignement en droit du travail.</strong> Présent dans chaque région, il informe et oriente gratuitement les salariés.</li>
            <li><strong className="text-foreground">Un syndicat.</strong> Il accompagne ses adhérents, y compris devant le conseil de prud&apos;hommes.</li>
          </ul>
          <p className="mt-5 text-base leading-relaxed text-foreground/80">
            Notre contrôle sert à arriver devant eux avec des chiffres : l&apos;écart, le mois, la
            ligne, le texte. C&apos;est ce qui manque le plus souvent pour être pris au sérieux.
          </p>
        </div>
      </section>
    </ServiceShell>
  );
}
