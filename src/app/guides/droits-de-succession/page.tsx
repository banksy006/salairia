import type { Metadata } from "next";
import Link from "next/link";
import GuideShell, { type GuideMeta } from "@/components/GuideShell";
import GuideCta from "@/components/guides/GuideCta";
import SuccessionCalc from "@/components/guides/SuccessionCalc";
import { IconBadge, AlertTriangleIcon, BuildingIcon, CalculatorIcon, CalendarIcon, CoinIcon, EuroIcon, FileTextIcon, PercentIcon, UserIcon } from "@/components/icons";
import {
  ABATTEMENTS_SUCCESSION_2026,
  ABATTEMENT_HANDICAP_2026,
  BAREMES_SUCCESSION_2026,
  calculerDroitsSuccession,
  type LienHeritier,
} from "@/lib/calculators/droits-succession";

const EUR = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const PCT = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 1 });
const droits = (lien: LienHeritier, part: number, donations = 0) =>
  calculerDroitsSuccession({ lien, part, donations, handicap: false }).droits;

const PARTS = [50_000, 100_000, 200_000, 400_000];
const COLONNES: { lien: LienHeritier; label: string }[] = [
  { lien: "enfant", label: "Enfant" },
  { lien: "frere-soeur", label: "Frère, sœur" },
  { lien: "neveu-niece", label: "Neveu, nièce" },
  { lien: "autre", label: "Sans parenté" },
];

// Exemple : maison de 300 000 € et 60 000 € d'épargne, deux enfants, pas de
// conjoint. Forfait mobilier de 5 % des autres biens et 1 500 € de frais
// funéraires (service-public F14198, vérifiée le 9 février 2026).
const BIENS = 360_000;
const MEUBLES = BIENS * 0.05;
const FUNERAIRES = 1_500;
const ACTIF_NET = BIENS + MEUBLES - FUNERAIRES;
const PART_EX = ACTIF_NET / 2;
const DROITS_EX = droits("enfant", PART_EX);

const meta: GuideMeta = {
  slug: "droits-de-succession",
  titre: "Droits de succession : ce que vous paierez vraiment",
  sousTitre: "Rien pour un conjoint, rien sous 100 000 € par enfant et par parent",
  chapo: "Les droits ne se calculent pas sur l'héritage entier, mais sur la part de chacun, après un abattement qui dépend du lien avec la personne décédée. Un enfant et un ami qui reçoivent la même somme ne paient pas du tout la même chose. Indiquez votre lien et votre part : le calcul se fait sous vos yeux.",
  filAriane: "Droits de succession",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  tocItems: [
    { id: "calcul", label: "Vos droits" },
    { id: "abattements", label: "Les abattements" },
    { id: "baremes", label: "Les barèmes" },
    { id: "part", label: "Calculer votre part" },
    { id: "donations", label: "Les donations passées" },
    { id: "delais", label: "Délais et paiement" },
    { id: "notaire", label: "Les frais de notaire" },
  ],
  faq: [
    {
      q: "Combien peut-on hériter de ses parents sans payer de droits ?",
      r: "100 000 € par enfant et par parent. L'abattement s'applique au décès de chacun des deux parents : un enfant peut donc recevoir jusqu'à 100 000 € de sa mère et 100 000 € de son père sans droits, s'il n'a pas reçu de donation d'eux dans les quinze années précédentes.",
    },
    {
      q: "Le conjoint survivant paie-t-il des droits de succession ?",
      r: "Non. L'époux et le partenaire de Pacs sont totalement exonérés. En revanche, un partenaire de Pacs n'hérite pas automatiquement : il faut un testament. Et un concubin, même après trente ans de vie commune, est traité comme une personne sans lien de parenté : 1 594 € d'abattement, puis 60 %.",
    },
    {
      q: `Combien paie un enfant qui hérite de 200 000 € ?`,
      r: `${EUR.format(droits("enfant", 200_000))}, s'il n'a reçu aucune donation récente du défunt. On retire l'abattement de 100 000 €, puis le barème s'applique aux 100 000 € restants, par tranches de 5 à 20 %. Cela représente ${PCT.format(droits("enfant", 200_000) / 200_000)} de sa part.`,
    },
    {
      q: "Combien paient les frères et sœurs ?",
      r: `Après un abattement de 15 932 €, 35 % jusqu'à 24 430 € puis 45 %. Sur une part de 50 000 €, cela fait ${EUR.format(droits("frere-soeur", 50_000))}. Un frère ou une sœur est exonéré s'il remplit trois conditions au moment du décès : avoir vécu avec le défunt pendant les cinq années précédentes, être célibataire, veuf, divorcé ou séparé, et avoir plus de 50 ans ou être infirme.`,
    },
    {
      q: "Quel est le délai pour déclarer une succession ?",
      r: "Six mois à compter du décès s'il a eu lieu en France métropolitaine, douze mois s'il a eu lieu à l'étranger. Des délais différents existent outre-mer. Les droits se paient au dépôt de la déclaration. Après ce délai, un intérêt de 0,20 % par mois est dû, et une majoration de 10 % s'ajoute à partir du treizième mois.",
    },
    {
      q: "Faut-il toujours faire une déclaration ?",
      r: "Non. Les enfants, petits-enfants, parents, le conjoint et le partenaire de Pacs en sont dispensés si l'actif brut est inférieur à 50 000 € et s'ils n'ont pas reçu de donation non déclarée. Pour les autres héritiers, le seuil est de 3 000 €.",
    },
  ],
  sources: [
    { label: "service-public.gouv.fr — Droits de succession selon le lien avec le défunt (F35794)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35794" },
    { label: "service-public.gouv.fr — Calcul des droits de succession (F14198)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14198" },
    { label: "service-public.gouv.fr — Donations et rappel fiscal de 15 ans (F32272)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32272" },
    { label: "service-public.gouv.fr — Déclaration de succession (F80)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F80" },
    { label: "service-public.gouv.fr — Payer les droits de succession (F36432)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36432" },
    { label: "service-public.gouv.fr — Tarifs des notaires (F795)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F795" },
    { label: "service-public.gouv.fr — Don familial de sommes d'argent (F10203)", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10203" },
    { label: "Loi de finances pour 2027 — texte définitif, T.A. n° 413, art. 9 (Assemblée nationale)", href: "https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire.pdf" },
  ],
};

export const metadata: Metadata = {
  title: "Droits de succession : calcul, barème et abattements",
  description:
    "Calculez vos droits de succession selon votre lien avec le défunt : abattement de 100 000 € par enfant, barème par tranche, donations, délais et notaire.",
  alternates: { canonical: `/guides/${meta.slug}` },
  openGraph: {
    title: "Droits de succession : le calcul dans votre situation",
    description: "Abattement, barème, donations de moins de 15 ans : ce que chaque héritier paie.",
    url: `/guides/${meta.slug}`,
  },
};

const lien = "text-primary underline-offset-4 hover:underline";
const h2 = "flex items-center text-2xl font-bold text-foreground sm:text-3xl";
const p = "mt-4 max-w-3xl text-base leading-relaxed text-foreground/80";

const tranches = BAREMES_SUCCESSION_2026.enfant;

export default function Page() {
  return (
    <GuideShell meta={meta}>
      <section id="calcul" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><CalculatorIcon className="h-4 w-4" /></IconBadge>
          Vos droits, selon votre lien
        </h2>
        <div className="mt-6"><SuccessionCalc /></div>
      </section>

      <section id="abattements" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><UserIcon className="h-4 w-4" /></IconBadge>
          Les abattements : la part qui n&apos;est pas taxée
        </h2>
        <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-white px-6 shadow-md">
          {[
            ["Époux, partenaire de Pacs", "exonéré"],
            ["Enfant, père ou mère", EUR.format(ABATTEMENTS_SUCCESSION_2026.enfant)],
            ["Frère ou sœur", EUR.format(ABATTEMENTS_SUCCESSION_2026["frere-soeur"])],
            ["Neveu ou nièce", EUR.format(ABATTEMENTS_SUCCESSION_2026["neveu-niece"])],
            ["Petit-enfant dont le parent est en vie", EUR.format(ABATTEMENTS_SUCCESSION_2026["petit-enfant"])],
            ["Toute autre personne", EUR.format(ABATTEMENTS_SUCCESSION_2026.autre)],
          ].map(([t, v]) => (
            <div key={t} className="flex items-baseline justify-between gap-4 py-4">
              <dt className="text-foreground/80">{t}</dt>
              <dd className="whitespace-nowrap text-lg font-bold tabular-nums text-primary">{v}</dd>
            </div>
          ))}
        </dl>
        <p className={p}>
          Un petit-enfant qui hérite à la place de son parent décédé reprend
          l&apos;abattement de celui-ci : 100 000 €, à partager avec ses frères
          et sœurs. Une personne handicapée dispose d&apos;un abattement
          supplémentaire de {EUR.format(ABATTEMENT_HANDICAP_2026)}, sous
          conditions, qui se cumule avec celui d&apos;enfant, de parent, de
          frère ou sœur, de neveu ou nièce.
        </p>
        <p className={p}>
          Même logique pour un neveu ou une nièce qui hérite à la place de son
          parent décédé : l&apos;abattement monte à 15 932 €, à partager, et le
          barème devient celui des frères et sœurs. Notre calculateur ne traite
          pas ces cas de représentation.
        </p>
        <p className={p}>
          <strong>Des frères et sœurs peuvent être exonérés.</strong> Il faut
          remplir trois conditions à la fois : avoir vécu avec le défunt
          pendant les cinq années précédant le décès, être célibataire, veuf,
          divorcé ou séparé de corps, et avoir plus de 50 ans ou être atteint
          d&apos;une infirmité qui empêche de travailler. S&apos;il en manque
          une, l&apos;abattement ordinaire s&apos;applique.
        </p>
        <p className={p}>
          Le lien pèse plus que le montant. Voici les droits dus pour une même
          part, sans donation antérieure :
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full min-w-[38rem] text-left text-sm">
            <thead className="bg-muted/60 text-muted-foreground">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Part reçue</th>
                {COLONNES.map((c) => <th key={c.lien} scope="col" className="px-6 py-4 text-right font-semibold">{c.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {PARTS.map((v) => (
                <tr key={v} className="border-t border-border">
                  <th scope="row" className="px-6 py-4 font-semibold tabular-nums text-foreground">{EUR.format(v)}</th>
                  {COLONNES.map((c) => <td key={c.lien} className="px-6 py-4 text-right tabular-nums text-foreground/80">{EUR.format(droits(c.lien, v))}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="baremes" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><PercentIcon className="h-4 w-4" /></IconBadge>
          Les barèmes, par tranche
        </h2>
        <p className={p}>
          Entre parents et enfants, le taux monte par paliers. Comme pour
          l&apos;impôt sur le revenu, chaque taux ne touche que la tranche
          concernée : passer dans la tranche à 20 % n&apos;alourdit pas ce qui
          est en dessous.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-md">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-muted/60 text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Part taxable, après abattement</th>
                <th scope="col" className="px-6 py-4 text-right font-semibold">Taux</th>
              </tr>
            </thead>
            <tbody>
              {tranches.map((t, i) => (
                <tr key={t.taux} className="border-t border-border">
                  <td className="px-6 py-3 tabular-nums text-foreground/80">
                    {i === 0 ? `Jusqu'à ${EUR.format(t.jusqua)}` : t.jusqua === Infinity ? `Plus de ${EUR.format(tranches[i - 1].jusqua)}` : `De ${EUR.format(tranches[i - 1].jusqua + 1)} à ${EUR.format(t.jusqua)}`}
                  </td>
                  <td className="px-6 py-3 text-right font-bold tabular-nums text-primary">{PCT.format(t.taux)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={p}>
          Pour les autres : 35 % puis 45 % au-delà de 24 430 € entre frères et
          sœurs, 55 % pour les parents jusqu&apos;au quatrième degré, dont les
          neveux et nièces, et 60 % au-delà ou sans lien de parenté. Un neveu
          par alliance est dans ce dernier cas.
        </p>
      </section>

      <section id="part" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><BuildingIcon className="h-4 w-4" /></IconBadge>
          Calculer votre part : un exemple complet
        </h2>
        <p className={p}>
          Une mère veuve laisse une maison de 300 000 € et 60 000 €
          d&apos;épargne à ses deux enfants. Elle n&apos;a pas de dettes.
        </p>
        <ol className="mt-6 max-w-3xl divide-y divide-border border-y border-border text-base text-foreground/80">
          {[
            ["Les biens", "maison et épargne", EUR.format(BIENS)],
            ["Les meubles", "forfait de 5 % sans inventaire", `+ ${EUR.format(MEUBLES)}`],
            ["Les frais funéraires", "déductibles sans justificatif", `− ${EUR.format(FUNERAIRES)}`],
            ["La part de chacun", `la moitié de ${EUR.format(ACTIF_NET)}`, EUR.format(PART_EX)],
            ["L'abattement", "par enfant", `− ${EUR.format(100_000)}`],
          ].map(([t, x, v]) => (
            <li key={t} className="flex items-baseline justify-between gap-4 py-3">
              <span><strong className="text-foreground">{t}</strong>, {x}</span>
              <span className="whitespace-nowrap font-semibold tabular-nums text-foreground">{v}</span>
            </li>
          ))}
          <li className="flex items-baseline justify-between gap-4 py-4">
            <strong className="text-lg text-primary">Droits, par enfant</strong>
            <span className="whitespace-nowrap text-2xl font-bold tabular-nums text-primary">{EUR.format(DROITS_EX)}</span>
          </li>
        </ol>
        <p className={p}>
          <strong>La résidence principale</strong>{" "}du défunt peut bénéficier
          d&apos;un abattement de 20 % sur sa valeur, si elle est aussi, au jour
          du décès, celle du conjoint, du partenaire de Pacs, d&apos;un enfant
          mineur ou protégé, ou d&apos;un enfant majeur dont l&apos;infirmité
          l&apos;empêche de travailler normalement. Dans notre exemple, les
          enfants vivent ailleurs : il ne s&apos;applique pas.
        </p>
        <p className={p}>
          <strong>L&apos;assurance-vie</strong>{" "}suit un régime distinct, avec
          ses propres abattements selon l&apos;âge auquel les primes ont été
          versées. Ne l&apos;ajoutez pas à votre part dans le calculateur : le
          notaire ou l&apos;assureur vous indiquera la règle applicable.
        </p>
      </section>

      <section id="donations" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><CoinIcon className="h-4 w-4" /></IconBadge>
          Les donations de moins de quinze ans
        </h2>
        <p className={p}>
          L&apos;abattement se reconstitue tous les quinze ans. Si le défunt
          vous a fait une donation plus récente, elle a déjà consommé tout ou
          partie de vos 100 000 €. Un enfant qui a reçu 100 000 € il y a six
          ans, puis hérite de 200 000 €, paie {EUR.format(droits("enfant", 200_000, 100_000))}{" "}
          au lieu de {EUR.format(droits("enfant", 200_000))}. Au-delà de quinze
          ans, une donation déclarée n&apos;est plus comptée.
        </p>
        <p className={p}>
          Les dons d&apos;argent familiaux ont leur propre exonération, de
          31 865 € tous les quinze ans, si le donateur a moins de 80 ans et le
          bénéficiaire est majeur. Correctement déclarés, ils ne sont pas
          rappelés dans la succession.
        </p>
        <div className="mt-6 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 p-5 text-amber-900">
          <p className="flex items-start gap-3 text-sm leading-relaxed">
            <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <span>
              <strong>Un régime temporaire est prévu pour 2027.</strong> La loi
              de finances adoptée le 18 décembre 2026 (article 9) porte cette
              exonération à 70 000 € pour les dons d&apos;argent faits en 2027,
              quel que soit l&apos;âge du donateur. Elle crée aussi un taux
              unique de 6 % sur les dons d&apos;argent aux descendants majeurs,
              dans la limite de 150 000 € par donateur. Le Conseil
              constitutionnel a été saisi : au 29 décembre 2026, la loi
              n&apos;est pas publiée. Attendez sa parution avant de compter
              dessus.
            </span>
          </p>
        </div>
      </section>

      <section id="delais" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><CalendarIcon className="h-4 w-4" /></IconBadge>
          Délais et paiement
        </h2>
        <p className={p}>
          La déclaration se dépose dans les <strong>six mois</strong>{" "}du
          décès, et les droits se règlent en même temps. C&apos;est court
          quand l&apos;héritage est une maison. Deux solutions existent, sur
          demande jointe à la déclaration, avec des garanties et des
          intérêts :
        </p>
        <ul className="mt-6 max-w-3xl divide-y divide-border border-y border-border text-base leading-relaxed text-foreground/80">
          <li className="py-4"><strong className="text-foreground">Payer en plusieurs fois</strong> : trois versements sur un an au maximum, ou sept sur trois ans si au moins la moitié de la succession est faite de biens difficiles à vendre vite, comme un logement.</li>
          <li className="py-4"><strong className="text-foreground">Payer plus tard</strong> : c&apos;est possible notamment quand vous recevez la nue-propriété d&apos;un bien dont le conjoint survivant garde l&apos;usage.</li>
        </ul>
        <p className={p}>
          Un retard coûte 0,20 % par mois, puis une majoration de 10 % à partir
          du treizième mois.
        </p>
      </section>

      <section id="notaire" className="scroll-mt-24">
        <h2 className={h2}>
          <IconBadge><EuroIcon className="h-4 w-4" /></IconBadge>
          Les frais de notaire s&apos;ajoutent aux droits
        </h2>
        <p className={p}>
          Les droits vont à l&apos;État ; les émoluments rémunèrent le notaire.
          Ils sont réglementés. Pour la déclaration de succession en
          métropole, ils se calculent sur l&apos;actif brut, hors TVA de 20 % :
          1,548 % jusqu&apos;à 6 500 €, 0,851 % jusqu&apos;à 17 000 €, 0,580 %
          jusqu&apos;à 30 000 € et 0,426 % au-delà. D&apos;autres actes
          s&apos;y ajoutent selon les cas : acte de notoriété, attestation
          immobilière, partage.
        </p>
        <p className={p}>
          Le notaire est obligatoire quand la succession comprend un bien
          immobilier. Pour une petite succession sans immobilier, une
          attestation signée par tous les héritiers suffit à prouver votre
          qualité si l&apos;actif est inférieur à 5 965 €.
        </p>
        <p className={p}>
          Cette page donne la règle générale et un ordre de grandeur. Elle ne
          tient pas compte d&apos;un testament, du régime matrimonial ou
          d&apos;une entreprise familiale. Pour une situation réelle, le
          notaire chargé de la succession est l&apos;interlocuteur à
          privilégier.
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          Page rédigée par <Link href="/a-propos" className={lien}>Nizar Laghrifi</Link>, fondateur de Salairia. Notre calcul redonne au centime les exemples publiés par service-public.gouv.fr.
        </p>
      </section>

      <GuideCta
        accent
        titre="Après un décès, à voir aussi"
        liens={[
          { href: "/guides/pension-de-reversion-2027", label: "Pension de réversion", desc: "Les droits du conjoint sur la retraite du défunt", icon: <UserIcon className="h-4 w-4" /> },
          { href: "/guides/aspa-2027", label: "ASPA et succession", desc: "Ce que la caisse peut encore récupérer", icon: <CoinIcon className="h-4 w-4" /> },
          { href: "/guides/bareme-impot-2027", label: "Barème de l'impôt", desc: "Les tranches de l'impôt sur le revenu", icon: <FileTextIcon className="h-4 w-4" /> },
        ]}
      />
    </GuideShell>
  );
}
