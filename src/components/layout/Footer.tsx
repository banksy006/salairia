import Link from "next/link";

const simulateursLinks = [
  { label: "Portage salarial", href: "/simulateurs/portage-salarial" },
  { label: "TJM freelance", href: "/simulateurs/tjm-freelance" },
  { label: "Salarié ou freelance", href: "/simulateurs/salarie-ou-freelance" },
  { label: "Auto-entrepreneur", href: "/simulateurs/auto-entrepreneur" },
  { label: "SASU / EURL", href: "/simulateurs/sasu-eurl" },
  { label: "Salaire brut/net", href: "/simulateurs/salaire-brut-net" },
  { label: "Net après impôt", href: "/simulateurs/net-apres-impot" },
  { label: "Négociation salariale", href: "/simulateurs/negociation-salariale" },
  { label: "Pouvoir d'achat par ville", href: "/simulateurs/pouvoir-achat-ville" },
  { label: "Salaire par ville", href: "/villes" },
  { label: "Brut en net par montant", href: "/salaire" },
  { label: "Salaires par métier", href: "/metiers" },
  { label: "Où se situe mon salaire", href: "/simulateurs/ou-se-situe-mon-salaire" },
];

const comparateursLinks = [
  { label: "Portage salarial", href: "/comparateurs/portage-salarial" },
  { label: "Banques pro freelance", href: "/comparateurs/banques-pro" },
  { label: "Comptabilité freelance", href: "/comparateurs/comptabilite" },
  { label: "Création SASU / EURL", href: "/comparateurs/creation-societe" },
  { label: "Tous les comparateurs", href: "/comparateurs" },
];

const guidesLinks = [
  { label: "Portage salarial", href: "/guides/portage-salarial" },
  { label: "Portage et chômage", href: "/guides/portage-salarial-chomage" },
  { label: "Congés payés en portage", href: "/guides/conges-payes-portage-salarial" },
  { label: "TJM freelance", href: "/guides/tjm-freelance" },
  { label: "TJM développeur web", href: "/guides/tjm-developpeur-web" },
  { label: "TJM data scientist", href: "/guides/tjm-data-scientist" },
  { label: "TJM DevOps", href: "/guides/tjm-devops" },
  { label: "TJM product manager", href: "/guides/tjm-product-manager" },
  { label: "TJM designer UX/UI", href: "/guides/tjm-designer-ux" },
  { label: "TJM chef de projet IT", href: "/guides/tjm-chef-de-projet-it" },
  { label: "TJM marketing digital", href: "/guides/tjm-marketing-digital" },
  { label: "TJM consultant IT", href: "/guides/tjm-consultant-it" },
  { label: "TJM architecte logiciel", href: "/guides/tjm-architecte-logiciel" },
  { label: "Auto-entrepreneur", href: "/guides/auto-entrepreneur" },
  { label: "Compte bancaire auto-entrepreneur", href: "/guides/compte-bancaire-auto-entrepreneur" },
  { label: "Calendrier CAF 2027", href: "/guides/calendrier-paiement-caf-2027" },
  { label: "Paiement France Travail 2027", href: "/guides/calendrier-paiement-france-travail-2027" },
  { label: "Pension de réversion 2027", href: "/guides/pension-de-reversion-2027" },
  { label: "Âge de départ à la retraite", href: "/guides/age-depart-retraite" },
  { label: "Indemnité de licenciement", href: "/guides/indemnite-licenciement" },
  { label: "Droits de succession", href: "/guides/droits-de-succession" },
  { label: "Mutuelle à la retraite", href: "/guides/mutuelle-retraite" },
  { label: "Frais bancaires : plafonds légaux", href: "/guides/frais-bancaires" },
  { label: "Logiciels de facturation électronique", href: "/guides/logiciel-facturation-electronique-auto-entrepreneur" },
  { label: "SASU vs EURL", href: "/guides/sasu-eurl" },
  { label: "Expert-comptable SASU", href: "/guides/expert-comptable-sasu-prix" },
  { label: "Salaire brut/net", href: "/guides/salaire-brut-net" },
  { label: "Tous les guides", href: "/guides" },
  { label: "Actualités", href: "/actualites" },
];

const ressourcesLinks = [
  { label: "À propos", href: "/a-propos" },
  { label: "Méthodologie", href: "/methodologie" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "Contact", href: "/contact" },
];

const servicesLinks = [
  { label: "Contrôle de fiche de paie", href: "/services/controle-fiche-de-paie" },
  { label: "Veille paie", href: "/services/veille-paie" },
  { label: "Relevé de carrière", href: "/services/verification-releve-de-carriere" },
  { label: "Tous les services", href: "/services" },
];

const legalLinks = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/politique-confidentialite" },
  { label: "Politique cookies", href: "/politique-cookies" },
  { label: "CGV", href: "/cgv" },
];

interface LinkItem {
  label: string;
  href: string;
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly LinkItem[];
}) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wider text-background">
        {title}
      </p>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              className="text-background/70 transition hover:text-background"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <div>
            <p className="text-2xl font-bold tracking-tight text-background">
              Salairia
            </p>
            <p className="mt-2 text-sm text-background/70">
              Votre rémunération, sans zone d&apos;ombre.
            </p>
            <p className="mt-6 text-sm text-background/60">
              Made with <span aria-hidden>❤️</span> in France
            </p>
          </div>

          <FooterColumn title="Simulateurs" links={simulateursLinks} />
          <FooterColumn title="Comparateurs" links={comparateursLinks} />
          <FooterColumn title="Guides" links={guidesLinks} />
          <div className="space-y-10">
            <FooterColumn title="Services" links={servicesLinks} />
            <FooterColumn title="Ressources" links={ressourcesLinks} />
          </div>
          <FooterColumn title="Légal" links={legalLinks} />
        </div>

        <div className="mt-12 border-t border-background/20 pt-6 text-xs leading-relaxed text-background/60">
          © 2026 Salairia — édité par Polaris (SIREN 105 411 730). Les calculs
          sont indicatifs et ne se substituent pas aux décomptes officiels.
        </div>
      </div>
    </footer>
  );
}
