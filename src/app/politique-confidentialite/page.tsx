import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import Link from "next/link";
import { CalendarIcon, ShieldIcon } from "@/components/icons";
import TocSidebar from "@/components/simulateurs/TocSidebar";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment Salairia protège vos données : aucun cookie traceur, aucune collecte personnelle. Conformité RGPD totale.",
  alternates: {
    canonical: "/politique-confidentialite",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Politique de confidentialité | Salairia",
    description:
      "Comment Salairia protège vos données : aucun cookie traceur, aucune collecte personnelle. Conformité RGPD totale.",
    url: "/politique-confidentialite",
  },
};

const tocItems = [
  { id: "essentiel", label: "L'essentiel" },
  { id: "responsable", label: "Responsable" },
  { id: "donnees", label: "Données collectées" },
  { id: "cookies", label: "Cookies" },
  { id: "affiliation", label: "Affiliation" },
  { id: "droits", label: "Vos droits" },
  { id: "securite", label: "Sécurité" },
  { id: "modifications", label: "Modifications" },
] as const;

export default function PolitiqueConfidentialitePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Politique de confidentialité",
        item: `${SITE_URL}/politique-confidentialite`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <section>
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-2 text-sm text-foreground/70"
          >
            <Link href="/" className="transition hover:text-primary">
              Accueil
            </Link>
            <span aria-hidden>›</span>
            <span className="text-foreground">Politique de confidentialité</span>
          </nav>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-primary">
            <CalendarIcon className="w-3.5 h-3.5" />
            Mis à jour décembre 2026
          </span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Politique de confidentialité
          </h1>
          <p className="mt-4 text-xl leading-relaxed text-foreground/80">
            Comment Salairia protège vos données personnelles.
          </p>
        </section>

        <div className="mt-16 flex gap-12">
          <div className="min-w-0 flex-1 space-y-8">
            <div id="essentiel" className="scroll-mt-24 rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/5 to-primary/5 p-8 shadow-md sm:p-10">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                <ShieldIcon className="w-6 h-6" />
              </span>
              <h2 className="mt-4 text-2xl font-bold text-foreground">
                L&apos;essentiel en 3 points
              </h2>
              <ul className="mt-5 space-y-3 text-base leading-relaxed text-foreground">
                <li className="flex items-start gap-3">
                  <span aria-hidden className="mt-0.5 text-accent">
                    ✅
                  </span>
                  <span>
                    Salairia n&apos;utilise aucun cookie traceur, aucun pixel
                    publicitaire, aucun script tiers de profilage.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span aria-hidden className="mt-0.5 text-accent">
                    ✅
                  </span>
                  <span>
                    Aucune donnée personnelle n&apos;est collectée à votre insu :
                    ni nom, ni email, ni IP enrichie.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span aria-hidden className="mt-0.5 text-accent">
                    ✅
                  </span>
                  <span>
                    Vos calculs dans les simulateurs sont effectués localement
                    dans votre navigateur, jamais envoyés à un serveur Salairia.
                  </span>
                </li>
              </ul>
            </div>

            <Section title="Responsable du traitement" id="responsable">
              <p>
                Le responsable du traitement des données est Nizar LAGHRIFI,
                entrepreneur individuel exerçant sous le nom commercial
                Polaris, éditeur de Salairia — SIREN 105 411 730, 229 rue
                Saint-Honoré, 75001 Paris (voir{" "}
                <Link
                  href="/mentions-legales"
                  className="text-primary underline-offset-4 transition hover:underline"
                >
                  Mentions légales
                </Link>
                ). Pour toute question relative à vos données : <MailLink />.
              </p>
            </Section>

            <Section title="Données collectées" id="donnees">
              <p>Salairia collecte le strict minimum :</p>

              <h3 className="pt-2 text-lg font-semibold text-foreground">
                1. Données techniques anonymisées (analytics)
              </h3>
              <ul className="ml-6 list-disc space-y-1">
                <li>Pages visitées</li>
                <li>Source de visite (ex. moteur de recherche, lien direct)</li>
                <li>Type d&apos;appareil (mobile, desktop, tablette)</li>
                <li>Pays d&apos;origine (jamais ville ni adresse précise)</li>
              </ul>
              <p>
                Ces données sont collectées via Plausible Analytics, un outil
                européen (basé en Allemagne) conforme RGPD qui n&apos;utilise
                aucun cookie ni identifiant personnel. Les données sont
                agrégées et anonymisées, impossible de reconstituer un parcours
                individuel.
              </p>

              <h3 className="pt-2 text-lg font-semibold text-foreground">
                2. Données fournies volontairement
              </h3>
              <p>
                Si vous nous écrivez à <MailLink />, nous conservons votre email
                et le contenu de votre message uniquement pour vous répondre.
                Pas de réutilisation marketing, pas de transfert à des tiers.
              </p>

              <h3 id="newsletter" className="scroll-mt-24 pt-2 text-lg font-semibold text-foreground">
                3. Newsletter et alertes par email
              </h3>
              <p>
                Si vous vous inscrivez à nos alertes (SMIC 2027, plafond de la
                Sécurité sociale, barème de l&apos;impôt, retraites…), nous
                conservons votre adresse email, la catégorie d&apos;alerte
                choisie, la page depuis laquelle vous vous êtes inscrit et les
                dates d&apos;inscription et de confirmation. Base légale : votre
                consentement, donné en remplissant le formulaire. Un email de
                bienvenue vous est envoyé aussitôt : si vous ne l&apos;avez pas
                demandé, son lien de désinscription supprime l&apos;adresse.
              </p>
              <p>
                Ces données servent uniquement à vous envoyer les alertes
                demandées et, pour la liste générale, un récapitulatif mensuel.
                Elles ne sont ni revendues ni transmises à des annonceurs.
                Elles sont stockées chez Supabase (base de données hébergée en
                Europe) et les emails sont envoyés via Resend ; ces deux
                prestataires agissent comme sous-traitants et n&apos;utilisent
                pas vos données pour leur propre compte.
              </p>
              <p>
                Chaque email contient un lien de désinscription en un clic. La
                désinscription retire immédiatement votre adresse de la liste ;
                elle est ensuite supprimée définitivement. Vous pouvez aussi
                demander l&apos;accès, la rectification ou la suppression de
                ces données à <MailLink />.
              </p>

              <h3 id="services" className="scroll-mt-24 pt-2 text-lg font-semibold text-foreground">
                4. Demandes de service
              </h3>
              <p>
                Si vous commandez l&apos;un de nos services (contrôle de fiche
                de paie, veille paie, vérification du relevé de carrière), nous
                recevons votre adresse email, vos réponses au questionnaire et,
                le cas échéant, le document que vous nous transmettez ensuite
                par email (fiche de paie, relevé de carrière). Base légale :
                l&apos;exécution du contrat, et la conservation des pièces
                comptables imposée par la loi pour la facturation.
              </p>
              <p>
                Le paiement est traité par Stripe (Stripe Payments Europe,
                Irlande), sous-traitant : vos réponses au questionnaire
                transitent par la session de paiement, et vos données de carte
                ne nous sont jamais communiquées. Stripe conserve les données
                de transaction selon ses propres obligations légales.
              </p>
              <p>
                Ces données servent uniquement à traiter votre commande. Elles
                ne sont enregistrées dans aucune base : la commande nous
                parvient par email, via Resend, qui agit comme sous-traitant.
                Elles sont
                supprimées une fois le service rendu, ou sous 30 jours si la
                demande n&apos;aboutit pas ; pour la veille paie, elles sont
                conservées pendant la durée de l&apos;abonnement. Votre adresse
                n&apos;est inscrite à aucune liste de diffusion.
              </p>
              <p>
                Nous vous demandons de masquer votre numéro de Sécurité sociale
                avant tout envoi de document : il n&apos;est pas nécessaire à la
                vérification. Vous pouvez demander la suppression immédiate de
                votre demande à <MailLink />.
              </p>

              <h3 className="pt-2 text-lg font-semibold text-foreground">
                5. Données NON collectées
              </h3>
              <ul className="ml-6 list-disc space-y-1">
                <li>
                  En dehors des demandes de service ci-dessus : aucun nom,
                  prénom, adresse postale, numéro de téléphone
                </li>
                <li>
                  Aucune donnée de carte bancaire : le paiement des services
                  est entièrement traité par Stripe
                </li>
                <li>
                  Aucune donnée saisie dans les simulateurs (TJM, salaires,
                  jours travaillés…) n&apos;est enregistrée : tous les calculs
                  sont effectués localement dans votre navigateur
                </li>
              </ul>
            </Section>

            <Section title="Cookies et traceurs" id="cookies">
              <p>
                Salairia n&apos;utilise <strong>aucun cookie traceur ni
                publicitaire</strong>.
              </p>
              <p>
                Plausible Analytics (notre outil de mesure d&apos;audience)
                fonctionne sans cookie : il identifie les visites uniques par
                hash quotidien anonyme, supprimé chaque nuit. Aucun consentement
                cookie n&apos;est donc requis sur Salairia.
              </p>
              <p>
                Si vous suivez un lien d&apos;affiliation depuis Salairia vers
                un partenaire externe (société de portage, banque pro, etc.),
                ce partenaire peut déposer ses propres cookies sur votre
                navigateur. Consultez la{" "}
                <Link
                  href="/politique-cookies"
                  className="text-primary underline-offset-4 transition hover:underline"
                >
                  politique de cookies
                </Link>{" "}
                de chaque partenaire.
              </p>
            </Section>

            <Section title="Liens d'affiliation" id="affiliation">
              <p>
                Certains liens présents sur Salairia (notamment dans nos
                comparateurs) peuvent être des liens d&apos;affiliation. Cela
                signifie que si vous cliquez sur ce lien et souscrivez ensuite
                au service du partenaire, Salairia peut percevoir une
                commission, sans surcoût pour vous.
              </p>
              <p>
                <strong>Cette commission ne biaise jamais notre
                classement.</strong>{" "}
                Nos comparatifs sont basés exclusivement sur des critères
                objectifs (frais, services inclus, qualité de
                l&apos;accompagnement) issus des grilles publiques. L&apos;ordre
                d&apos;affichage est déterminé par la pertinence pour
                l&apos;utilisateur, pas par le taux de commission.
              </p>
              <p>
                Cette transparence est un engagement éditorial fondamental de
                Salairia (voir notre page{" "}
                <Link
                  href="/a-propos"
                  className="text-primary underline-offset-4 transition hover:underline"
                >
                  À propos
                </Link>
                ).
              </p>
            </Section>

            <Section title="Vos droits" id="droits">
              <p>
                Conformément au Règlement Général sur la Protection des Données
                (RGPD) et à la loi Informatique et Libertés, vous disposez des
                droits suivants :
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Droit d&apos;accès</strong> : obtenir confirmation de
                  la collecte de vos données et copie de celles-ci
                </li>
                <li>
                  <strong>Droit de rectification</strong> : corriger des
                  données inexactes
                </li>
                <li>
                  <strong>Droit à l&apos;effacement</strong>{" "}(« droit à
                  l&apos;oubli ») : demander la suppression de vos données
                </li>
                <li>
                  <strong>Droit d&apos;opposition</strong> : vous opposer au
                  traitement de vos données
                </li>
                <li>
                  <strong>Droit à la portabilité</strong> : récupérer vos
                  données dans un format réutilisable
                </li>
              </ul>
              <p>
                Pour exercer ces droits : <MailLink />. Réponse sous 30 jours
                maximum.
              </p>
              <p>
                En cas de désaccord persistant, vous pouvez saisir la CNIL :{" "}
                <a
                  href="https://www.cnil.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline-offset-4 transition hover:underline"
                >
                  https://www.cnil.fr
                </a>
              </p>
            </Section>

            <Section title="Sécurité" id="securite">
              <p>
                Salairia met en œuvre toutes les mesures techniques et
                organisationnelles raisonnables pour protéger vos données :
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>HTTPS obligatoire sur l&apos;ensemble du site</li>
                <li>
                  Hébergement sur infrastructure Vercel (sécurité de niveau
                  entreprise)
                </li>
                <li>
                  Données analytics hébergées en Europe (Plausible, Allemagne)
                </li>
                <li>
                  La seule donnée personnelle stockée en base est l&apos;adresse
                  email des abonnés à la newsletter, dans une base fermée
                  accessible uniquement par nos fonctions d&apos;inscription, de
                  confirmation et de désinscription ; les demandes de service
                  ne transitent que par notre messagerie
                </li>
              </ul>
            </Section>

            <Section title="Modifications de cette politique" id="modifications">
              <p>
                Cette politique de confidentialité peut être mise à jour pour
                refléter les évolutions du site (nouveaux outils, nouvelles
                fonctionnalités) ou les évolutions réglementaires. La date de
                dernière mise à jour est indiquée en haut de page. Les
                modifications substantielles seront annoncées sur la page
                d&apos;accueil pendant 30 jours.
              </p>
            </Section>
          </div>

          <TocSidebar items={tocItems} />
        </div>
      </div>
    </>
  );
}

function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`rounded-2xl border border-border bg-white p-8 shadow-sm${id ? " scroll-mt-24" : ""}`}
    >
      <h2 className="text-2xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/80">
        {children}
      </div>
    </section>
  );
}

function MailLink() {
  return (
    <a
      href="mailto:contact@salairia.com"
      className="text-primary underline-offset-4 transition hover:underline"
    >
      contact@salairia.com
    </a>
  );
}
