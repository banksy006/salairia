import type { Metadata } from "next";
import Link from "next/link";
import GuideShell, { type GuideMeta } from "@/components/GuideShell";
import GuideCta from "@/components/guides/GuideCta";
import DepartRetraiteCalc from "@/components/guides/DepartRetraiteCalc";
import NewsletterForm from "@/components/NewsletterForm";
import ServiceBouton from "@/components/services/ServiceBouton";
import { IconBadge, CalculatorIcon, CalendarIcon, CoinIcon, CompassIcon, FileTextIcon, ScaleIcon, UserIcon } from "@/components/icons";
import {
  DECOTE_TRIMESTRES_MAX,
  GENERATIONS,
  formaterAge,
  simulerDepart,
  tauxPension,
} from "@/lib/calculators/age-depart-retraite";
import { SALAIRE_UN_TRIMESTRE_2026, SALAIRE_UN_TRIMESTRE_2027 } from "@/lib/calculators/releve-carriere";

const EUR = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });
const PCT = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 3 });
const PCT1 = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 1 });

// Exemple fil rouge : née en mai 1966, 150 trimestres à fin 2026, en emploi
// jusqu'au départ. Tout sort de simulerDepart.
const EX = { annee: 1966, mois: 5, trimestresReleve: 150, continueActivite: true };
const EX_AGES = [63 * 12 + 3, 64 * 12 + 3, 65 * 12 + 3, 67 * 12].map((a) => simulerDepart(EX, a));
const EX_TOT = EX_AGES[0];
const EX_DIX = tauxPension(64 * 12, 162, 172);

const meta: GuideMeta = {
  slug: "age-depart-retraite",
  titre: "Âge de départ à la retraite : le vôtre, selon votre naissance",
  sousTitre: "De 62 à 64 ans, et 167 à 172 trimestres pour le taux plein",
  chapo: "Deux dates comptent : celle où vous avez le droit de partir, et celle où vous partez sans décote. La première dépend de votre naissance, la seconde de vos trimestres. Entrez les deux, puis déplacez le curseur : vous voyez ce que chaque mois d'attente change à votre pension de base.",
  filAriane: "Âge de départ à la retraite",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  tocItems: [
    { id: "calcul", label: "Votre âge de départ" },
    { id: "tableau", label: "Tableau par naissance" },
    { id: "decote", label: "Partir avant le taux plein" },
    { id: "trimestres", label: "Les trimestres qui comptent" },
    { id: "avant", label: "Partir avant l'âge légal" },
    { id: "manquants", label: "S'il en manque" },
  ],
  faq: [
    {
      q: "À quel âge puis-je partir à la retraite si je suis né en 1965 ?",
      r: "Cela dépend du mois. Né entre janvier et mars 1965 : 62 ans et 9 mois, avec 170 trimestres pour le taux plein. Né à partir d'avril 1965 : 63 ans, avec 171 trimestres. La coupure en cours d'année vient de la suspension de la réforme de 2023, qui a décalé son calendrier d'une génération.",
    },
    {
      q: "Combien de trimestres faut-il pour une retraite à taux plein ?",
      r: "Entre 167 et 172 selon la date de naissance : 170 pour les personnes nées en 1963, 1964 et jusqu'en mars 1965, 171 pour avril à décembre 1965, et 172, soit 43 ans, à partir de 1966. À 67 ans, le taux plein est accordé quel que soit le nombre de trimestres.",
    },
    {
      q: "La réforme des retraites de 2023 est-elle annulée ?",
      r: "Non, elle est suspendue. La loi de financement de la Sécurité sociale pour 2026 a décalé sa montée en charge d'une génération : chaque année de naissance garde un âge un peu plus bas que prévu, mais l'âge de 64 ans reste inscrit pour les personnes nées à partir de 1969. Le budget de la Sécurité sociale pour 2027, adopté le 18 décembre 2026, ne touche pas à ce tableau. Une nouvelle loi pourrait le modifier.",
    },
    {
      q: "Que se passe-t-il si je pars à l'âge légal sans avoir tous mes trimestres ?",
      r: `Votre pension de base est réduite deux fois. Le taux baisse de 0,625 point par trimestre manquant, dans la limite de ${DECOTE_TRIMESTRES_MAX}. Et la pension est calculée au prorata de votre durée d'assurance. Cette réduction est définitive : elle ne disparaît pas à 67 ans si vous êtes déjà parti.`,
    },
    {
      q: "Est-ce que je touche une retraite complète à 67 ans ?",
      r: "À 67 ans, la décote disparaît : le taux est de 50 %, même avec une carrière courte. Mais la pension reste proportionnelle aux trimestres validés. Avec 120 trimestres sur 172, elle est calculée à 120/172e. « Taux plein » ne veut pas dire « pension complète ».",
    },
    {
      q: "Les trimestres pour enfants avancent-ils l'âge légal ?",
      r: "En principe non : ils augmentent la durée d'assurance, donc ils rapprochent le taux plein, pas l'âge légal. Dans le secteur privé, un enfant donne jusqu'à 8 trimestres : 4 pour la maternité ou l'adoption et 4 pour l'éducation, avec un partage possible entre les parents pour les enfants nés depuis 2010.",
    },
  ],
  sources: [
    { label: "service-public.gouv.fr — Âge de départ et trimestres pour le taux plein (F14044)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14044" },
    { label: "service-public.gouv.fr — Décote sur la retraite de base (F19666)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19666" },
    { label: "service-public.gouv.fr — Surcote (F19643)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19643" },
    { label: "service-public.gouv.fr — Calcul de la retraite de base (F21552)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F21552" },
    { label: "service-public.gouv.fr — Trimestres pour enfants (F16336)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16336" },
    { label: "service-public.gouv.fr — Départ anticipé pour carrière longue (F13845)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13845" },
    { label: "Info Retraite — Racheter des trimestres", href: "https://www.info-retraite.fr/portail-info/sites/PortailInformationnel/home/future-retraite/age-montant-retraite/rachat-de-trimestres.html" },
    { label: "Loi de financement de la Sécurité sociale pour 2027 — texte définitif, T.A. n° 412 (Assemblée nationale)", href: "https://www.assemblee-nationale.fr/dyn/17/textes/l17t0412_texte-adopte-provisoire.pdf" },
  ],
};

export const metadata: Metadata = {
  title: "Âge de départ à la retraite selon la date de naissance",
  description:
    "Âge légal, trimestres requis et effet d'un départ avant le taux plein : le tableau par date de naissance et un calculateur avec vos propres trimestres.",
  alternates: { canonical: `/guides/${meta.slug}` },
  openGraph: {
    title: "À quel âge pouvez-vous partir à la retraite ?",
    description: "Votre âge légal, vos trimestres et l'effet de la date de départ sur la pension de base.",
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
          Votre âge de départ
        </h2>
        <div className="mt-6"><DepartRetraiteCalc /></div>
        <p className={p}>
          Votre nombre de trimestres figure sur votre relevé de carrière,
          gratuit sur{" "}
          <a href="https://www.info-retraite.fr/" target="_blank" rel="noopener noreferrer" className={lien}>info-retraite.fr</a>.
          Prenez le total « tous régimes » : c&apos;est lui qui sert à
          vérifier le taux plein, même si vous avez été salarié, puis
          indépendant ou fonctionnaire.
        </p>
      </section>

      <section id="tableau" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><CalendarIcon className="h-4 w-4" /></IconBadge>
          Âge légal et trimestres, par date de naissance
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-muted/60 text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-4 font-semibold sm:px-6">Vous êtes né en</th>
                <th scope="col" className="px-4 py-4 font-semibold sm:px-6">Départ possible à</th>
                <th scope="col" className="px-4 py-4 text-right font-semibold sm:px-6">Trimestres requis</th>
              </tr>
            </thead>
            <tbody>
              {GENERATIONS.map((g) => (
                <tr key={g.label} className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-semibold text-foreground sm:px-6">{g.label}</th>
                  <td className="px-4 py-3 text-foreground/80 sm:px-6">{formaterAge(g.ageLegalMois)}</td>
                  <td className="px-4 py-3 text-right font-bold tabular-nums text-primary sm:px-6">{g.trimestresRequis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={p}>
          Ce calendrier est celui de la réforme de 2023, décalé d&apos;une
          génération par la loi de financement de la Sécurité sociale pour
          2026. Si vous aviez noté un âge avant cette date, il a pu baisser
          de quelques mois. Le texte adopté pour 2027 le laisse inchangé.
          Pour les générations encore loin du départ, gardez une réserve :
          l&apos;âge de 64 ans est la règle en vigueur, pas une garantie.
        </p>
        <p className={p}>
          L&apos;âge légal est un droit, pas une obligation. Vous pouvez
          partir plus tard, et rien n&apos;est automatique : la retraite se
          demande, y compris à 67 ans.
        </p>
      </section>

      <section id="decote" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><ScaleIcon className="h-4 w-4" /></IconBadge>
          Ce que coûte un départ avant le taux plein
        </h2>
        <p className={p}>
          La retraite de base du secteur privé tient dans une
          multiplication : <strong>revenu annuel moyen × taux × durée
          d&apos;assurance ÷ durée requise</strong>. Le revenu moyen porte sur
          vos 25 meilleures années (24 ou 23 pour les parents qui bénéficient
          de trimestres pour enfants, selon leur nombre). Partir tôt agit sur
          les deux autres termes à la fois.
        </p>
        <p className={p}>
          Prenons une salariée née en mai 1966, avec 150 trimestres à la fin
          de 2026, qui continue à travailler jusqu&apos;à son départ. Il lui en
          faut 172.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-muted/60 text-muted-foreground">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Départ à</th>
                <th scope="col" className="px-6 py-4 text-right font-semibold">Trimestres</th>
                <th scope="col" className="px-6 py-4 text-right font-semibold">Taux</th>
                <th scope="col" className="px-6 py-4 text-right font-semibold">Part d&apos;une pension complète</th>
              </tr>
            </thead>
            <tbody>
              {EX_AGES.map((d) => (
                <tr key={d.ageMois} className="border-t border-border">
                  <th scope="row" className="px-6 py-4 font-semibold text-foreground">{formaterAge(d.ageMois)}</th>
                  <td className="px-6 py-4 text-right tabular-nums">{d.trimestres} / 172</td>
                  <td className="px-6 py-4 text-right tabular-nums">{PCT.format(d.taux)}</td>
                  <td className="px-6 py-4 text-right text-lg font-bold tabular-nums text-primary">{PCT1.format(d.indice)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={p}>
          À l&apos;âge légal, il lui manque {EX_TOT.manquants}{" "}trimestres. Son
          taux passe de 50 % à {PCT.format(EX_TOT.taux)}{" "}et sa durée est
          incomplète : sa pension de base vaut {PCT1.format(EX_TOT.indice)}{" "}de
          ce qu&apos;elle serait avec une carrière complète, au même revenu
          moyen. La différence est acquise pour toute la durée de la retraite.
        </p>
        <h3 className="mt-8 text-xl font-bold text-foreground">Comment se comptent les trimestres manquants</h3>
        <p className={p}>
          La caisse compare deux écarts et retient <strong>le plus
          petit</strong>{" "}: les trimestres qui vous séparent de vos 67 ans, et
          ceux qui vous séparent de la durée requise. Partir à 64 ans avec 162
          trimestres sur 172, c&apos;est 12 trimestres avant 67 ans mais 10
          avant la durée complète : la caisse en compte {EX_DIX.manquants}, et
          le taux est de {PCT.format(EX_DIX.taux)}. La décote s&apos;arrête à{" "}
          {DECOTE_TRIMESTRES_MAX}{" "}trimestres, soit un taux plancher de 37,5 %.
        </p>
        <h3 className="mt-8 text-xl font-bold text-foreground">Et après le taux plein ?</h3>
        <p className={p}>
          Chaque trimestre civil entier travaillé après l&apos;âge légal et
          au-delà de la durée requise augmente la pension de base de 1,25 %.
          Les deux conditions vont ensemble : des trimestres en plus gagnés
          avant l&apos;âge légal ne donnent pas de surcote, sauf la surcote
          parentale, réservée aux parents nés à partir d&apos;avril 1965 qui
          ont atteint leur durée avant l&apos;âge légal, et plafonnée à 5 %.
        </p>
      </section>

      <section id="trimestres" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><FileTextIcon className="h-4 w-4" /></IconBadge>
          Les trimestres qui comptent
        </h2>
        <p className={p}>
          Un trimestre de retraite ne se gagne pas en travaillant trois mois,
          mais en cotisant sur un montant : {EUR.format(SALAIRE_UN_TRIMESTRE_2026)}{" "}
          bruts en 2026, et {EUR.format(SALAIRE_UN_TRIMESTRE_2027)}{" "}en 2027
          d&apos;après notre calcul (150 heures de SMIC). Quatre au maximum par année civile, même si vous cumulez deux
          emplois.
        </p>
        <ul className="mt-6 max-w-3xl divide-y divide-border border-y border-border text-base leading-relaxed text-foreground/80">
          <li className="py-4"><strong className="text-foreground">Le travail salarié</strong>, y compris les jobs d&apos;été, l&apos;apprentissage et le temps partiel, dès que le salaire atteint le seuil.</li>
          <li className="py-4"><strong className="text-foreground">Le chômage indemnisé et les arrêts maladie</strong> : ils valident des trimestres sans salaire en face. Un arrêt en donne un tous les 60 jours d&apos;indemnités.</li>
          <li className="py-4"><strong className="text-foreground">La maternité et l&apos;éducation des enfants</strong> : jusqu&apos;à 8 trimestres par enfant. Pour un enfant né avant 2010, ils reviennent en principe à la mère. Depuis 2010, une partie des trimestres d&apos;éducation peut être partagée.</li>
          <li className="py-4"><strong className="text-foreground">Le service national</strong> : un trimestre pour 90 jours.</li>
          <li className="py-4"><strong className="text-foreground">Le RSA</strong>, lui, n&apos;en valide aucun.</li>
        </ul>
        <p className={p}>
          Un trimestre oublié pèse deux fois, sur le taux et sur la durée.
          C&apos;est pourquoi la vérification du relevé vient avant toute
          simulation : si le total de départ est faux, la date affichée
          l&apos;est aussi.
        </p>
      </section>

      <ServiceBouton
        service="verification-releve-de-carriere"
        question="Ton total de trimestres est-il juste ?"
        texte="Commence par le repérage gratuit : il te dit quelles périodes contrôler selon ton parcours. Si tu préfères, on relit ensuite ton relevé année par année."
      />

      <section id="avant" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><UserIcon className="h-4 w-4" /></IconBadge>
          Partir avant l&apos;âge légal
        </h2>
        <p className={p}>
          Trois situations principales permettent un départ plus tôt. Notre
          calculateur ne les couvre pas, parce que chacune demande un examen
          de la caisse.
        </p>
        <p className={p}>
          <strong>La carrière longue.</strong> Elle concerne les personnes qui
          ont commencé à travailler avant 16, 18, 20 ou 21 ans. Il faut avoir
          validé 5 trimestres avant la fin de l&apos;année de cet
          anniversaire (4 pour les natifs d&apos;octobre à décembre), et un
          nombre suffisant de trimestres cotisés. Le départ est possible au
          plus tôt à 58 ans. Tous les trimestres ne sont pas retenus : le
          chômage, la maladie et le service national sont plafonnés à 4
          chacun.
        </p>
        <p className={p}>
          <strong>L&apos;inaptitude au travail.</strong> Reconnue par la
          caisse, elle donne le taux plein dès 62 ans.
        </p>
        <p className={p}>
          <strong>Le handicap ou l&apos;incapacité permanente.</strong> Un
          départ est possible à partir de 55 ans pour les assurés handicapés
          qui remplissent les conditions, et de 60 ans en cas
          d&apos;incapacité d&apos;origine professionnelle d&apos;au moins 10 %.
        </p>
      </section>

      <section id="manquants" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><CompassIcon className="h-4 w-4" /></IconBadge>
          S&apos;il vous manque des trimestres
        </h2>
        <p className={p}>
          <strong>Vérifier d&apos;abord.</strong> Une année à moins de quatre
          trimestres a toujours une explication, et c&apos;est parfois un
          oubli : employeur qui n&apos;a pas transmis, période de chômage
          absente, enfants non déclarés. La correction est gratuite et se
          demande à la caisse, avec des justificatifs. Notre page sur la{" "}
          <Link href="/services/verification-releve-de-carriere" className={lien}>vérification du relevé de carrière</Link>{" "}
          détaille les étapes à suivre seul.
        </p>
        <p className={p}>
          <strong>Le rachat.</strong> On peut racheter jusqu&apos;à 12
          trimestres, pour des années d&apos;études supérieures ou des années
          incomplètes, avant d&apos;avoir pris sa retraite. Deux options
          existent : améliorer le taux seulement, ou le taux et la durée, plus
          cher. Le coût dépend de l&apos;âge, des revenus et de l&apos;option,
          et le choix est définitif. Demandez une évaluation à votre caisse
          avant tout paiement : un rachat ne sert à rien si vous partez de
          toute façon à 67 ans et que seul le taux est concerné.
        </p>
        <p className={p}>
          <strong>La complémentaire.</strong> Tout ce qui précède porte sur la
          retraite de base. L&apos;Agirc-Arrco, qui s&apos;y ajoute pour les
          salariés du privé, fonctionne par points et a ses propres règles.
          Votre compte sur info-retraite.fr propose un simulateur officiel qui
          réunit les deux et donne un montant en euros. Cette page vous aide à
          comprendre son résultat ; elle ne remplace ni ce simulateur ni un
          rendez-vous avec votre caisse, qui est gratuit.
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          Page rédigée par <Link href="/a-propos" className={lien}>Nizar Laghrifi</Link>, fondateur de Salairia. Les règles sont relues à la source chaque fois qu&apos;une loi les modifie.
        </p>
      </section>

      <NewsletterForm
        categorie="retraite"
        titre="Sois prévenu si ton âge de départ change"
        texte="Un mail quand une loi modifie l'âge légal, les trimestres ou le montant des pensions. Rien d'autre."
        page="/guides/age-depart-retraite"
      />

      <GuideCta
        accent
        titre="Et le montant ?"
        intro="Une fois la date connue, trois pages pour comprendre ce qui arrivera sur ton compte."
        liens={[
          { href: "/guides/retraite-brut-net", label: "Pension brute en net", desc: "CSG, CRDS, Casa : ce qui est prélevé", icon: <CoinIcon className="h-4 w-4" /> },
          { href: "/guides/calendrier-paiement-retraite-2027", label: "Dates de paiement", desc: "Les virements de base et Agirc-Arrco", icon: <CalendarIcon className="h-4 w-4" /> },
          { href: "/guides/mutuelle-retraite", label: "Mutuelle à la retraite", desc: "Garder celle de l'entreprise ou en changer", icon: <UserIcon className="h-4 w-4" /> },
        ]}
      />
    </GuideShell>
  );
}
