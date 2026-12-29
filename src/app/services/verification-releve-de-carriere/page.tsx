import type { Metadata } from "next";
import Link from "next/link";
import ServiceShell, { type ServiceMeta } from "@/components/services/ServiceShell";
import ReperageCarriere from "@/components/services/ReperageCarriere";
import { IconBadge, SearchIcon, FileTextIcon, CalculatorIcon, CompassIcon, ShieldIcon } from "@/components/icons";
import { SERVICES } from "@/lib/services";
import {
  AGE_CORRECTION_INFO_RETRAITE,
  AGE_MISE_A_JOUR_ASSURANCE_RETRAITE,
  HEURES_SMIC_PAR_TRIMESTRE,
  SALAIRE_UN_TRIMESTRE_2026,
  SALAIRE_UN_TRIMESTRE_2027,
  TRIMESTRES_MAX_PAR_AN,
} from "@/lib/calculators/releve-carriere";

const service = SERVICES["verification-releve-de-carriere"];
const EUR = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

// Chiffres de la page : seuil de validation d'un trimestre en 2026
// (150 × SMIC horaire au 1er janvier = 1 803 €, publié par service-public,
// fiche F1761), règles des périodes assimilées et âges de correction : voir
// les sources citées dans `src/lib/calculators/releve-carriere.ts`.
const UN_TRIMESTRE = EUR.format(SALAIRE_UN_TRIMESTRE_2026);
const ANNEE_PLEINE = EUR.format(SALAIRE_UN_TRIMESTRE_2026 * TRIMESTRES_MAX_PAR_AN);

const meta: ServiceMeta = {
  slug: "verification-releve-de-carriere",
  h1: "Vérifier son relevé de carrière",
  sousTitre: `Repérage gratuit, puis vérification année par année à ${service.prix}`,
  intro: [
    "Ton relevé de carrière est le document à partir duquel ta retraite sera calculée. Il se remplit tout seul, à partir de ce que déclarent tes employeurs et les organismes sociaux, et l'Assurance retraite te demande elle-même de le vérifier avant de déposer ta demande.",
    "Le repérage ci-dessous te dit où regarder selon ton parcours. La vérification complète va plus loin : on relit ton relevé année par année et on chiffre chaque écart avec la règle officielle.",
  ],
  dateModified: "2026-12-09",
  outil: { id: "reperage", label: "Repérage gratuit" },
  tocItems: [
    { id: "reperage", label: "Repérage gratuit" },
    { id: "lire", label: "Lire son relevé" },
    { id: "trimestres", label: "Valider un trimestre" },
    { id: "corriger", label: "Faire corriger son relevé" },
    { id: "verification", label: "La vérification complète" },
  ],
  limites: [
    "On compare ton relevé aux règles publiées de validation des trimestres et on te montre chaque calcul. On ne te conseille ni une date de départ ni un rachat de trimestres : ce n'est pas un bilan retraite, ni une consultation juridique.",
    "Seule ta caisse de retraite arrête ton nombre de trimestres. La correction se demande auprès d'elle, gratuitement : on ne fait pas la démarche à ta place.",
    "La vérification porte sur le régime général (salariés du privé). Pour une carrière de fonctionnaire, d'indépendant ou agricole, on indique seulement les années à faire contrôler par le régime concerné.",
    "On ne calcule pas le montant de ta future pension : les simulateurs officiels de ton compte retraite le font, à partir des mêmes données.",
  ],
  faq: [
    {
      q: "Où trouver mon relevé de carrière ?",
      r: "Dans ton espace personnel, gratuitement : sur info-retraite.fr (service « Ma carrière », qui regroupe tous tes régimes) ou sur lassuranceretraite.fr pour le régime général. Les trimestres d'une année y sont reportés au plus tard le 31 mars de l'année suivante.",
    },
    {
      q: "Combien faut-il gagner pour valider un trimestre en 2026 ?",
      r: `Il faut un salaire brut soumis à cotisations égal à ${HEURES_SMIC_PAR_TRIMESTRE} fois le SMIC horaire en vigueur au 1er janvier, soit ${UN_TRIMESTRE} en 2026 et ${EUR.format(SALAIRE_UN_TRIMESTRE_2027)} en 2027 (le SMIC horaire reste à 12,51 € au 1er janvier 2027 ; ce montant 2027 est notre calcul, en attendant sa publication par service-public). Pour 2026, quatre trimestres, le maximum par année civile, demandent donc ${ANNEE_PLEINE} sur l'année. Le nombre de trimestres dépend du salaire, pas de la durée travaillée.`,
    },
    {
      q: "À partir de quel âge peut-on faire corriger son relevé de carrière ?",
      r: `Les deux sites officiels ne donnent pas le même âge. service-public.fr indique que la correction se demande à partir de ${AGE_CORRECTION_INFO_RETRAITE} ans depuis le compte Info Retraite (« Ma carrière / Corriger ma carrière »). L'Assurance retraite indique ${AGE_MISE_A_JOUR_ASSURANCE_RETRAITE} ans pour la mise à jour depuis son propre espace personnel. Dans tous les cas, rien n'empêche de réunir tes justificatifs plus tôt.`,
    },
    {
      q: "Les périodes de chômage ou de maladie comptent-elles ?",
      r: "Oui. Le chômage indemnisé compte pour la retraite, et le chômage non indemnisé sous conditions. Un arrêt maladie valide un trimestre tous les 60 jours d'indemnités journalières, dans la limite de 4 par an. Ces trimestres apparaissent sur le relevé sans salaire en face : c'est normal.",
    },
    {
      q: "Pourquoi mes trimestres pour enfants n'apparaissent-ils pas ?",
      r: "Parce que les trimestres de majoration (enfants, congé parental) ne sont pas reportés automatiquement, et qu'ils ne sont rattachés à aucune année précise : ils figurent dans le récapitulatif en fin de relevé. Pour les faire apparaître, il faut déclarer tes enfants sur info-retraite.fr, ce qui est possible à tout âge.",
    },
    {
      q: "Quelle différence avec un bilan retraite ?",
      r: `Un bilan retraite, vendu plusieurs centaines d'euros par les cabinets spécialisés, simule des dates de départ et des stratégies. Notre vérification ne fait qu'une chose : contrôler que ton relevé reflète bien ta carrière, année par année, pour ${service.prix}. C'est l'étape qui précède tout le reste, puisque les simulateurs officiels calculent à partir de ce relevé.`,
    },
  ],
  sources: [
    { label: "service-public.fr — durée d'assurance retraite du salarié du secteur privé (F1761)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1761" },
    { label: "L'Assurance retraite — la prise en compte de ma carrière", href: "https://www.lassuranceretraite.fr/portail-info/home/actif/ma-carriere/cotisation-carriere.html" },
    { label: "L'Assurance retraite — mes interruptions de carrière", href: "https://www.lassuranceretraite.fr/portail-info/home/actif/ma-carriere/interruptions-carriere.html" },
    { label: "L'Assurance retraite — chômage et retraite", href: "https://www.lassuranceretraite.fr/portail-info/home/actif/parcours-professionnel-retraite/chomage-retraite.html" },
    { label: "service-public.fr — correction du relevé de carrière depuis le compte Info Retraite (F16337)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16337" },
    { label: "Info Retraite — mon compte retraite, tous régimes", href: "https://www.info-retraite.fr/" },
  ],
};

export const metadata: Metadata = {
  title: "Relevé de carrière : le vérifier, le faire corriger",
  description:
    "Trimestres manquants, périodes oubliées, enfants non déclarés : repérage gratuit des points à contrôler sur ton relevé de carrière, puis vérification.",
  alternates: { canonical: "/services/verification-releve-de-carriere" },
  openGraph: {
    title: "Vérifier son relevé de carrière | Salairia",
    description: "Repérage gratuit des points à contrôler, puis vérification année par année.",
    url: "/services/verification-releve-de-carriere",
  },
};

const LECTURE = [
  { t: "Une ligne par année et par employeur", x: "Chaque année civile liste tes employeurs, le salaire soumis à cotisations retenu (plafonné) et le nombre de trimestres validés. Le total d'une année ne dépasse jamais 4." },
  { t: "Des trimestres sans salaire", x: "Chômage indemnisé, maladie, maternité, invalidité, service national : ces périodes dites assimilées valident des trimestres, mais aucun revenu n'est inscrit en face." },
  { t: "Un récapitulatif en fin de relevé", x: "Les trimestres de majoration, pour enfants par exemple, ne sont rattachés à aucune année. Ils s'ajoutent à ta durée d'assurance dans le récapitulatif final." },
  { t: "Une dernière année souvent absente", x: "Les trimestres d'une année sont reportés au plus tard le 31 mars de l'année suivante. Une année récente vide n'est donc pas forcément une erreur." },
];

export default function VerificationReleveCarrierePage() {
  return (
    <ServiceShell meta={meta}>
      <section id="reperage" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><SearchIcon className="h-4 w-4" /></IconBadge>
          Repérage gratuit : où regarder sur ton relevé
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Toutes les périodes d&apos;une carrière ne sont pas reportées de la même façon. Coche celles
          que tu as connues : tu obtiens, pour chacune, la règle officielle, ce qu&apos;il faut
          contrôler sur le relevé et le justificatif à retrouver.
        </p>
        <div className="mt-6">
          <ReperageCarriere />
        </div>
      </section>

      <section id="lire" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><FileTextIcon className="h-4 w-4" /></IconBadge>
          Lire son relevé de carrière
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
          Le relevé de carrière se télécharge gratuitement depuis ton compte retraite. Préfère la
          version « tous régimes » d&apos;Info Retraite si tu as changé de statut au cours de ta vie
          professionnelle. Quatre choses à savoir avant de le parcourir :
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {LECTURE.map((l) => (
            <div key={l.t} className="rounded-2xl border border-border bg-white p-6 shadow-md transition hover:shadow-lg">
              <p className="font-semibold text-foreground">{l.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{l.x}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/80">
          La bonne méthode est de lire le relevé dans l&apos;ordre, avec ton parcours en tête : pour
          chaque année, tu dois pouvoir dire où tu étais et retrouver cette situation sur la
          ligne. Une année à moins de 4 trimestres appelle toujours une explication : temps
          partiel, petite rémunération, période non déclarée ou simple oubli.
        </p>
      </section>

      <section id="trimestres" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CalculatorIcon className="h-4 w-4" /></IconBadge>
          Comment se valide un trimestre
        </h2>
        <div className="mt-6 rounded-2xl bg-primary p-8 text-primary-foreground shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-wider">Salaire brut qui valide un trimestre en 2026</p>
          <p className="mt-2 text-5xl font-bold tabular-nums">{UN_TRIMESTRE}</p>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/90">
            {HEURES_SMIC_PAR_TRIMESTRE} fois le SMIC horaire en vigueur au 1er janvier. Quatre trimestres, le
            maximum par année civile : {ANNEE_PLEINE}.
          </p>
        </div>
        <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            Un trimestre de retraite n&apos;est pas un trimestre de calendrier. Il se valide par le
            montant du salaire soumis à cotisations sur l&apos;année, pas par la durée travaillée : un
            mois d&apos;été payé au SMIC peut suffire à en valider un, et un temps partiel modeste
            peut ne pas en valider quatre.
          </p>
          <ul className="mt-5 space-y-3 text-base leading-relaxed text-foreground/80">
            <li><strong className="text-foreground">Depuis 2014 :</strong> {HEURES_SMIC_PAR_TRIMESTRE} heures de SMIC par trimestre, au taux du 1er janvier de l&apos;année.</li>
            <li><strong className="text-foreground">De 1972 à 2013 :</strong> 200 heures de SMIC par trimestre. Les petits salaires de cette période validaient donc moins facilement.</li>
            <li><strong className="text-foreground">Arrêt maladie :</strong> un trimestre par période de 60 jours d&apos;indemnités journalières.</li>
            <li><strong className="text-foreground">Congé de maternité :</strong> un trimestre par période de 90 jours d&apos;indemnités journalières.</li>
            <li><strong className="text-foreground">Service national :</strong> un trimestre par période de 90 jours.</li>
            <li><strong className="text-foreground">Activité partielle depuis mars 2020 :</strong> un trimestre pour 220 heures indemnisées.</li>
            <li><strong className="text-foreground">RSA :</strong> il ne valide aucun trimestre.</li>
          </ul>
          <p className="mt-5 text-base leading-relaxed text-foreground/80">
            Ton âge de départ selon ces trimestres se calcule dans le guide{" "}
            <Link href="/guides/age-depart-retraite" className="text-primary underline-offset-4 hover:underline">âge de départ à la retraite</Link>.
            Ces règles sont celles du régime général. Pour l&apos;effet d&apos;une activité en portage,
            vois le guide{" "}
            <Link href="/guides/portage-salarial-retraite" className="text-primary underline-offset-4 hover:underline">portage salarial et retraite</Link>
            {" "}; pour le passage du brut au net d&apos;une pension, le guide{" "}
            <Link href="/guides/retraite-brut-net" className="text-primary underline-offset-4 hover:underline">retraite brute et nette</Link>.
          </p>
        </div>
      </section>

      <section id="corriger" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><CompassIcon className="h-4 w-4" /></IconBadge>
          Faire corriger son relevé de carrière
        </h2>
        <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            La correction est gratuite et se demande en ligne, auprès de la caisse. Elle porte un
            nom : la régularisation de carrière.
          </p>
          <ol className="mt-5 space-y-4 text-base leading-relaxed text-foreground/80">
            <li><strong className="text-foreground">1. Repère les années à corriger.</strong> Note pour chacune ce qui manque : un employeur, un salaire, une période de chômage, un service national.</li>
            <li><strong className="text-foreground">2. Réunis les justificatifs.</strong> Fiches de paie, attestations France Travail, attestations d&apos;indemnités journalières, état signalétique et des services. La caisse corrige sur pièces.</li>
            <li><strong className="text-foreground">3. Dépose la demande dans ton compte retraite.</strong> service-public.fr indique {AGE_CORRECTION_INFO_RETRAITE} ans pour le service « Corriger ma carrière » d&apos;Info Retraite ; l&apos;Assurance retraite indique {AGE_MISE_A_JOUR_ASSURANCE_RETRAITE} ans pour la mise à jour depuis son espace personnel.</li>
            <li><strong className="text-foreground">4. Déclare tes enfants.</strong> Le service « Déclarer mes enfants » d&apos;Info Retraite est ouvert à tout âge et transmet l&apos;information à tous tes régimes.</li>
          </ol>
          <p className="mt-5 text-base leading-relaxed text-foreground/80">
            L&apos;Assurance retraite demande de vérifier son relevé avant d&apos;entamer les démarches de
            départ. Mieux vaut ne pas attendre les derniers mois : retrouver une fiche de paie de
            1988 ou une attestation d&apos;un employeur disparu prend du temps. Une fois à la retraite,
            les dates de versement sont dans le{" "}
            <Link href="/guides/calendrier-paiement-retraite-2027" className="text-primary underline-offset-4 hover:underline">calendrier de paiement des retraites 2027</Link>.
          </p>
        </div>
      </section>

      <section id="verification" className="scroll-mt-24">
        <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
          <IconBadge><ShieldIcon className="h-4 w-4" /></IconBadge>
          Ce que contient la vérification complète
        </h2>
        <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
          <p className="text-base leading-relaxed text-foreground/80">
            Le repérage te dit où regarder. La vérification complète est faite à la main, par une
            personne, sur ton relevé réel. Tu reçois un document écrit qui contient :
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
            Le prix est de <strong>{service.prix}</strong> {service.prixMention}, et le document part
            sous {service.delai} après réception de ton relevé. Tout ce que nous
            vérifions, tu peux le vérifier toi-même avec les règles de cette page : le service te
            fait gagner le temps de la lecture ligne à ligne, il ne remplace pas ta caisse.
          </p>
        </div>
      </section>
    </ServiceShell>
  );
}
