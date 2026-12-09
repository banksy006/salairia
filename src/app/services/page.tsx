import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { SERVICES_LISTE } from "@/lib/services";
import { IconBadge, AlertTriangleIcon, BriefcaseIcon, BuildingIcon, CalendarIcon, MessageCircleIcon, RocketIcon, UserIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Services : fiche de paie, veille paie, retraite",
  description:
    "Trois vérifications faites à la main à partir des textes officiels : fiche de paie, veille paie par convention collective, relevé de carrière. Prix affichés.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Les services Salairia",
    description: "Contrôle de fiche de paie, veille paie par convention collective, vérification du relevé de carrière.",
    url: "/services",
  },
};

const ICONES: Record<string, React.ReactNode> = {
  "controle-fiche-de-paie": <UserIcon className="h-5 w-5" />,
  "veille-paie": <BuildingIcon className="h-5 w-5" />,
  "verification-releve-de-carriere": <BriefcaseIcon className="h-5 w-5" />,
};

const GRATUIT: Record<string, string> = {
  "controle-fiche-de-paie": "Pré-contrôle gratuit sur la page",
  "veille-paie": "Premier mois offert",
  "verification-releve-de-carriere": "Repérage gratuit sur la page",
};

const FAQ = [
  {
    q: "Pourquoi ces services sont-ils payants alors que le site est gratuit ?",
    r: "Les guides, les simulateurs et les outils de repérage restent gratuits. Les services demandent autre chose : qu'une personne lise ton document et refasse les calculs à la main. C'est ce temps qui est facturé, à un prix affiché d'avance.",
  },
  {
    q: "Quand est-ce que je paie ?",
    r: "À la fin du questionnaire, par paiement sécurisé Stripe, au prix affiché sur la page. Ta demande n'est transmise qu'une fois le paiement fait. Si elle ne peut pas être traitée (document illisible, situation hors du champ du service), tu es remboursé intégralement. Pour la veille paie, le premier mois est offert : aucun prélèvement avant 30 jours. Salairia est une micro-entreprise : TVA non applicable, art. 293 B du CGI.",
  },
  {
    q: "Est-ce un conseil juridique ?",
    r: "Non. On compare des chiffres à des règles publiées et on te montre le calcul, avec la source de chaque règle. On ne qualifie pas ta situation et on ne te dit pas quelle démarche engager. Pour un avis ou un litige, il faut un professionnel habilité : avocat, défenseur syndical, ou les services publics d'information.",
  },
  {
    q: "Que deviennent mes documents ?",
    r: "Ils servent uniquement à traiter ta demande et sont supprimés une fois le service rendu. On te demande de masquer ton numéro de Sécurité sociale avant l'envoi : il ne sert à rien pour la vérification.",
  },
];

export default function ServicesPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Services Salairia",
      itemListElement: SERVICES_LISTE.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.nom,
        url: `${SITE_URL}/services/${s.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-sm text-foreground/70">
          <Link href="/" className="transition hover:text-primary">Accueil</Link>
          <span aria-hidden>›</span>
          <span className="text-foreground">Services</span>
        </nav>
        <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-primary">
          <CalendarIcon className="h-3.5 w-3.5" />
          À jour décembre 2026
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">Les services Salairia</h1>
        <p className="mt-3 text-2xl font-semibold text-primary sm:text-3xl">Quand un simulateur ne suffit plus</p>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground/80">
          Un simulateur calcule à partir de ce que tu saisis. Il ne lit ni ta fiche de paie, ni ta
          convention collective, ni ton relevé de carrière. Pour ces trois cas, une personne
          reprend ton document et refait les calculs à partir des textes officiels, à un prix
          affiché d&apos;avance.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SERVICES_LISTE.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col rounded-2xl border border-border bg-white p-6 shadow-md transition hover:border-primary hover:shadow-lg sm:p-8"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">{ICONES[s.slug]}</span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{s.cible}</p>
              <h2 className="mt-2 text-xl font-bold text-foreground group-hover:text-primary">{s.nom}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">{s.accroche}</p>
              <p className="mt-5">
                <span className="text-3xl font-bold tabular-nums text-primary">{s.prix}</span>{" "}
                <span className="text-sm text-muted-foreground">{s.prixMention}</span>
              </p>
              <p className="mt-2 text-sm font-medium text-accent">{GRATUIT[s.slug]}</p>
              <span className="mt-5 inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition group-hover:bg-primary/90">
                Voir le détail →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-16 space-y-16">
          <section id="deroule" className="scroll-mt-24">
            <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
              <IconBadge><RocketIcon className="h-4 w-4" /></IconBadge>
              Le même déroulé pour les trois
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { t: "Un questionnaire", x: "Deux minutes, sans compte à créer." },
                { t: "Le paiement", x: "En ligne, au prix affiché, par Stripe. Remboursé si la demande ne peut pas être traitée." },
                { t: "Ton document", x: "Tu réponds au mail de confirmation en le joignant, numéro de Sécurité sociale masqué." },
                { t: "Un relevé écrit", x: "Chaque chiffre recalculé, avec la source officielle de chaque règle." },
              ].map((e, i) => (
                <li key={e.t} className="rounded-2xl border border-border bg-white p-6 shadow-md">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{i + 1}</span>
                  <p className="mt-3 font-semibold text-foreground">{e.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">{e.x}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="principes" className="scroll-mt-24">
            <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
              <IconBadge><AlertTriangleIcon className="h-4 w-4" /></IconBadge>
              Ce que ces services sont, et ce qu&apos;ils ne sont pas
            </h2>
            <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
              <p className="text-base leading-relaxed text-foreground/80">
                Salairia fait la même chose dans ses services que dans ses guides : partir du texte
                officiel, refaire le calcul, montrer la source. La différence, c&apos;est que le calcul
                porte sur ton document plutôt que sur un exemple.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/80">
                Ce travail a une limite nette. Comparer un salaire à une grille publiée, compter
                des trimestres selon une règle officielle, signaler un texte paru : c&apos;est de la
                vérification documentée. Dire à quelqu&apos;un ce qu&apos;il doit faire face à son employeur
                ou à sa caisse de retraite, c&apos;est du conseil juridique, réservé aux professionnels
                habilités. Nous ne le faisons pas, et chaque page indique vers qui se tourner
                gratuitement quand la situation le demande.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/80">
                Le reste du site ne change pas : les{" "}
                <Link href="/simulateurs" className="text-primary underline-offset-4 hover:underline">simulateurs</Link>
                , les <Link href="/guides" className="text-primary underline-offset-4 hover:underline">guides</Link>
                {" "}et la <Link href="/newsletter" className="text-primary underline-offset-4 hover:underline">newsletter</Link>
                {" "}restent gratuits, et notre{" "}
                <Link href="/methodologie" className="text-primary underline-offset-4 hover:underline">méthodologie</Link>
                {" "}s&apos;applique aux services comme aux contenus.
              </p>
            </div>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
              <IconBadge><MessageCircleIcon className="h-4 w-4" /></IconBadge>
              Questions fréquentes
            </h2>
            <div className="mt-6 space-y-3">
              {FAQ.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-border bg-white p-6 shadow-md transition hover:shadow-lg">
                  <summary className="flex cursor-pointer items-start justify-between gap-4 text-base font-semibold text-foreground">
                    {f.q}
                    <span aria-hidden className="mt-1 shrink-0 text-xl leading-none text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-base leading-relaxed text-foreground/80">{f.r}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
