import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { SERVICES_LISTE } from "@/lib/services";
import { CalendarIcon } from "@/components/icons";
import TocSidebar from "@/components/simulateurs/TocSidebar";

// Conditions générales de vente des offres /services (rédigées le 9 décembre
// 2026). Les prix viennent de src/lib/services.ts : ne jamais les recopier.
//
// Médiateur de la consommation : obligatoire pour vendre à des particuliers
// (Code de la consommation, L612-1). Tant qu'il n'est pas désigné, MEDIATEUR
// est nul et le paiement en ligne ne doit pas être activé en production.
const MEDIATEUR: { nom: string; adresse: string; site: string } | null = null;

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description:
    "Conditions générales de vente des services Salairia : contrôle de fiche de paie, veille paie, vérification du relevé de carrière. Prix, paiement, rétractation, remboursement.",
  alternates: { canonical: "/cgv" },
  robots: { index: true, follow: true },
};

const tocItems = [
  { id: "vendeur", label: "Vendeur" },
  { id: "objet", label: "Objet et services" },
  { id: "prix", label: "Prix et paiement" },
  { id: "execution", label: "Exécution" },
  { id: "retractation", label: "Rétractation" },
  { id: "remboursement", label: "Remboursement" },
  { id: "abonnement", label: "Abonnement veille" },
  { id: "responsabilite", label: "Responsabilité" },
  { id: "donnees", label: "Données personnelles" },
  { id: "litiges", label: "Réclamations et litiges" },
  { id: "formulaire", label: "Formulaire de rétractation" },
] as const;

export default function CgvPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Conditions générales de vente", item: `${SITE_URL}/cgv` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <section>
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-sm text-foreground/70">
            <Link href="/" className="transition hover:text-primary">
              Accueil
            </Link>
            <span aria-hidden>›</span>
            <span className="text-foreground">Conditions générales de vente</span>
          </nav>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-primary">
            <CalendarIcon className="w-3.5 h-3.5" />
            En vigueur depuis décembre 2026
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Conditions générales de vente
          </h1>
          <p className="mt-4 text-xl leading-relaxed text-foreground/80">
            Elles s&apos;appliquent aux services payants de Salairia commandés depuis les pages{" "}
            <Link href="/services" className="text-primary underline-offset-4 hover:underline">
              Services
            </Link>
            .
          </p>
        </section>

        <div className="mt-16 flex gap-12">
          <div className="min-w-0 flex-1 space-y-8">
            <Section title="1. Vendeur" id="vendeur">
              <p>
                Nizar LAGHRIFI, entrepreneur individuel (micro-entreprise), nom commercial Polaris, 229 rue
                Saint-Honoré, 75001 Paris. SIRET 105 411 730 00010, RCS Paris 105 411 730. Contact :{" "}
                <MailLink />. Les autres informations légales figurent dans les{" "}
                <Link href="/mentions-legales" className="text-primary underline-offset-4 hover:underline">
                  mentions légales
                </Link>
                .
              </p>
            </Section>

            <Section title="2. Objet et description des services" id="objet">
              <p>
                Les présentes conditions régissent la vente, à distance, des services suivants. Leur contenu
                détaillé, leur délai et leurs limites sont décrits sur la page de chaque service, qui fait
                partie du contrat.
              </p>
              <ul className="list-disc space-y-2 pl-6">
                {SERVICES_LISTE.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="font-semibold text-primary underline-offset-4 hover:underline">
                      {s.nom}
                    </Link>{" "}
                    : {s.prix} {s.prixMention}.
                  </li>
                ))}
              </ul>
              <p>
                Ces services sont des vérifications documentées : des calculs refaits à partir des textes
                officiels, avec la source de chaque règle. Ils ne constituent ni une consultation juridique,
                ni un conseil personnalisé, ni une représentation auprès d&apos;un employeur ou d&apos;une
                caisse de retraite.
              </p>
            </Section>

            <Section title="3. Prix et paiement" id="prix">
              <p>
                Les prix sont indiqués en euros, toutes taxes comprises. TVA non applicable, art. 293 B du
                CGI. Le prix applicable est celui affiché au moment de la commande.
              </p>
              <p>
                La commande est passée en remplissant le questionnaire de la page du service, puis en payant
                en ligne. Le paiement est traité par Stripe ; Salairia n&apos;a jamais accès aux données de
                carte bancaire. La commande est ferme une fois le paiement accepté, et un mail de
                confirmation est envoyé à l&apos;adresse saisie.
              </p>
            </Section>

            <Section title="4. Exécution" id="execution">
              <p>
                Pour le contrôle de fiche de paie et la vérification du relevé de carrière, le client envoie
                son document en réponse au mail de confirmation, après avoir masqué son numéro de Sécurité
                sociale. Le relevé écrit est livré par mail dans le délai indiqué sur la page du service, à
                compter de la réception d&apos;un document complet et lisible. Le délai est exprimé en heures
                ouvrées, hors week-ends et jours fériés.
              </p>
              <p>
                Le service est rendu à partir des informations et documents transmis par le client.
                Salairia peut lui demander une précision ou un document manquant ; le délai court alors à
                compter de la réponse.
              </p>
            </Section>

            <Section title="5. Droit de rétractation" id="retractation">
              <p>
                Le client consommateur dispose d&apos;un délai de 14 jours à compter de la commande pour se
                rétracter, sans motif, par mail à <MailLink /> ou à l&apos;aide du formulaire ci-dessous. Il
                est remboursé dans les 14 jours suivant sa demande, par le moyen de paiement utilisé.
              </p>
              <p>
                Pour le contrôle de fiche de paie et la vérification du relevé de carrière, le client demande
                expressément, en cochant la case prévue avant le paiement, que le service commence avant la
                fin de ce délai. Conformément à l&apos;article L221-28, 1° du Code de la consommation, il perd
                son droit de rétractation une fois le service entièrement rendu. S&apos;il se rétracte avant
                la livraison, il est remboursé intégralement.
              </p>
            </Section>

            <Section title="6. Remboursement" id="remboursement">
              <p>
                Si une demande ne peut pas être traitée (document illisible ou incomplet malgré une relance,
                situation hors du champ du service, convention collective non suivie), Salairia en informe le
                client par mail et le rembourse intégralement, sans frais, dans un délai de 14 jours.
              </p>
            </Section>

            <Section title="7. Abonnement à la veille paie" id="abonnement">
              <p>
                La veille paie est un abonnement mensuel sans engagement. Le premier mois est offert : aucun
                prélèvement n&apos;a lieu pendant les 30 premiers jours. L&apos;abonnement est ensuite
                prélevé chaque mois, à la date anniversaire, par Stripe.
              </p>
              <p>
                Le client peut résilier à tout moment par simple mail à <MailLink />. La résiliation prend
                effet à la fin du mois en cours, déjà payé ; aucun nouveau prélèvement n&apos;a lieu. Si la
                convention collective indiquée n&apos;est pas suivie, Salairia annule l&apos;abonnement avant
                tout prélèvement et en informe le client.
              </p>
            </Section>

            <Section title="8. Responsabilité" id="responsabilite">
              <p>
                Salairia s&apos;engage à rendre le service avec soin, à partir des textes officiels en vigueur
                à la date de la vérification, dont la source est citée. Le résultat dépend de
                l&apos;exactitude et de l&apos;exhaustivité des informations fournies par le client.
              </p>
              <p>
                Le service ne remplace ni l&apos;avis d&apos;un professionnel du droit, ni la décision de
                l&apos;employeur, de la caisse de retraite ou de l&apos;administration. Toute démarche que le
                client choisit d&apos;engager relève de sa seule décision.
              </p>
            </Section>

            <Section title="9. Données personnelles" id="donnees">
              <p>
                Les réponses au questionnaire et les documents transmis servent uniquement à rendre le
                service commandé, puis sont supprimés. Le détail, les sous-traitants (Stripe pour le
                paiement, Resend pour les mails) et les droits du client figurent dans la{" "}
                <Link href="/politique-confidentialite#services" className="text-primary underline-offset-4 hover:underline">
                  politique de confidentialité
                </Link>
                .
              </p>
            </Section>

            <Section title="10. Réclamations et litiges" id="litiges">
              <p>
                Toute réclamation s&apos;adresse d&apos;abord à <MailLink />. Une réponse est apportée sous
                8 jours ouvrés.
              </p>
              {MEDIATEUR ? (
                <p>
                  À défaut d&apos;accord, le client consommateur peut recourir gratuitement au médiateur de la
                  consommation : {MEDIATEUR.nom}, {MEDIATEUR.adresse},{" "}
                  <a href={MEDIATEUR.site} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">
                    {MEDIATEUR.site}
                  </a>
                  .
                </p>
              ) : (
                <p>
                  À défaut d&apos;accord, le client consommateur peut recourir gratuitement à un médiateur de
                  la consommation, dont les coordonnées lui sont communiquées sur simple demande.
                </p>
              )}
              <p>
                Les présentes conditions sont régies par le droit français. À défaut de résolution amiable,
                le litige est porté devant les tribunaux compétents.
              </p>
            </Section>

            <Section title="11. Formulaire de rétractation" id="formulaire">
              <p>À renvoyer par mail à <MailLink />, uniquement si vous souhaitez vous rétracter :</p>
              <blockquote className="rounded-xl border-l-4 border-primary bg-muted p-5 text-foreground/80">
                À l&apos;attention de Nizar LAGHRIFI (Salairia), 229 rue Saint-Honoré, 75001 Paris,
                contact@salairia.com.
                <br />
                Je vous notifie par la présente ma rétractation du contrat portant sur la prestation de
                services ci-dessous :
                <br />
                Service commandé le : …
                <br />
                Nom du client : …
                <br />
                Adresse email utilisée pour la commande : …
                <br />
                Date : …
              </blockquote>
            </Section>
          </div>

          <TocSidebar items={tocItems} />
        </div>
      </div>
    </>
  );
}

function Section({ title, children, id }: { title: string; children: React.ReactNode; id: string }) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl border border-border bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold tracking-tight text-foreground">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/80">{children}</div>
    </section>
  );
}

function MailLink() {
  return (
    <a href="mailto:contact@salairia.com" className="text-primary underline-offset-4 transition hover:underline">
      contact@salairia.com
    </a>
  );
}
