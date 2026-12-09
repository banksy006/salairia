import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { SERVICES, type Service, type ServiceSlug } from "@/lib/services";
import DemandeForm from "@/components/services/DemandeForm";
import TocSidebar from "@/components/simulateurs/TocSidebar";
import {
  IconBadge,
  AlertTriangleIcon,
  CalendarIcon,
  ExternalLinkIcon,
  FileTextIcon,
  MessageCircleIcon,
  RocketIcon,
} from "@/components/icons";

export interface ServiceFaq {
  q: string;
  r: string;
}
export interface ServiceSource {
  label: string;
  href: string;
}
export interface ServiceMeta {
  slug: ServiceSlug;
  h1: string;
  sousTitre: string;
  intro: string[];
  dateModified: string;
  // Ancre et libellé de l'outil gratuit de la page, s'il y en a un.
  outil?: { id: string; label: string };
  tocItems: readonly { id: string; label: string }[];
  // Ce que le service ne fait pas, et vers qui se tourner dans ce cas.
  limites: string[];
  faq: ServiceFaq[];
  sources: ServiceSource[];
}

const fmtMois = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

/**
 * Chrome commun des pages d'offre : fil d'Ariane, hero avec la carte de prix,
 * sommaire, déroulé « comment ça marche », limites du service, questionnaire,
 * FAQ, sources et JSON-LD (Service + FAQPage + BreadcrumbList). La page ne
 * porte que sa matière, passée en children.
 */
export default function ServiceShell({ meta, children }: { meta: ServiceMeta; children: React.ReactNode }) {
  const service: Service = SERVICES[meta.slug];
  const url = `${SITE_URL}/services/${service.slug}`;
  const mois = fmtMois.format(new Date(`${meta.dateModified}T12:00:00Z`));
  const abonnement = Boolean(service.abonnement);

  const etapes = abonnement
    ? [
        { t: "Tu remplis le questionnaire", x: "Deux minutes, sans créer de compte : ta convention collective et ce qui te concerne." },
        { t: "Tu démarres ton mois offert", x: `Paiement sécurisé par Stripe. Aucun prélèvement pendant ${service.abonnement?.essaiJours ?? 30} jours, puis ${service.prix} par mois.` },
        { t: "On paramètre ta veille", x: "On te confirme par mail sous 48 h ouvrées les textes suivis pour ta convention. Si elle n'est pas suivie, l'abonnement est annulé avant tout prélèvement." },
        { t: "Tu reçois les alertes", x: "Un mail à chaque changement, le jour de la publication officielle. Tu arrêtes quand tu veux, par simple mail." },
      ]
    : [
        { t: "Tu remplis le questionnaire", x: "Deux minutes, sans créer de compte." },
        { t: "Tu paies en ligne", x: `${service.prix}, ${service.prixMention}, par paiement sécurisé Stripe. Si ta demande ne peut pas être traitée, tu es remboursé intégralement.` },
        { t: "Tu envoies ton document", x: `Tu réponds au mail de confirmation en joignant ${service.pieces}.` },
        { t: "Tu reçois ton relevé écrit", x: `Par mail, sous ${service.delai} après réception du document.` },
      ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.nom,
      description: service.accroche,
      serviceType: service.court,
      areaServed: "FR",
      url,
      provider: { "@type": "Organization", name: "Salairia", url: SITE_URL },
      audience: { "@type": "Audience", audienceType: service.cible },
      offers: {
        "@type": "Offer",
        price: service.prixValeur.toFixed(2),
        priceCurrency: "EUR",
        url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: meta.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.r },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: service.court, item: url },
      ],
    },
  ];

  const toc = [
    ...meta.tocItems,
    { id: "deroule", label: "Comment ça marche" },
    { id: "limites", label: "Ce que le service ne fait pas" },
    { id: "demande", label: "Faire ma demande" },
    { id: "faq", label: "FAQ" },
    { id: "sources", label: "Sources" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-sm text-foreground/70">
              <Link href="/" className="transition hover:text-primary">Accueil</Link>
              <span aria-hidden>›</span>
              <Link href="/services" className="transition hover:text-primary">Services</Link>
              <span aria-hidden>›</span>
              <span className="text-foreground">{service.court}</span>
            </nav>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-primary">
              <CalendarIcon className="h-3.5 w-3.5" />
              À jour {mois}
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">{meta.h1}</h1>
            <p className="mt-3 text-2xl font-semibold text-primary sm:text-3xl">{meta.sousTitre}</p>
            {meta.intro.map((p) => (
              <p key={p.slice(0, 40)} className="mt-5 text-lg leading-relaxed text-foreground/80">{p}</p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/5 to-accent/5 p-8 shadow-lg lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{service.cible}</p>
              <p className="mt-3 text-xl font-bold text-foreground">{service.nom}</p>
              <p className="mt-4">
                <span className="text-4xl font-bold tabular-nums text-primary">{service.prix}</span>{" "}
                <span className="text-sm text-muted-foreground">{service.prixMention}</span>
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-foreground/80">
                {service.livrable.map((l) => (
                  <li key={l} className="flex gap-2">
                    <span aria-hidden className="font-bold text-accent">✓</span>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-foreground/80">
                <strong className="text-foreground">Délai :</strong> {service.delai}.
              </p>
              <Link
                href="#demande"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3.5 text-base font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90"
              >
                Faire ma demande ↓
              </Link>
              {meta.outil && (
                <Link
                  href={`#${meta.outil.id}`}
                  className="mt-3 hidden w-full items-center justify-center rounded-xl border-2 border-primary/20 bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:border-primary lg:inline-flex"
                >
                  {meta.outil.label} ↓
                </Link>
              )}
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {abonnement
                  ? "Premier mois offert, sans engagement. Paiement sécurisé par Stripe."
                  : "Paiement sécurisé par Stripe. Remboursé intégralement si ta demande ne peut pas être traitée."}{" "}
                TVA non applicable, art. 293 B du CGI.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_14rem]">
          <div className="space-y-16">
            {children}

            <section id="deroule" className="scroll-mt-24">
              <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
                <IconBadge><RocketIcon className="h-4 w-4" /></IconBadge>
                Comment ça marche
              </h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {etapes.map((e, i) => (
                  <li key={e.t} className="rounded-2xl border border-border bg-white p-6 shadow-md transition hover:shadow-lg">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{i + 1}</span>
                    <p className="mt-3 font-semibold text-foreground">{e.t}</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/80">{e.x}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section id="limites" className="scroll-mt-24">
              <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
                <IconBadge><AlertTriangleIcon className="h-4 w-4" /></IconBadge>
                Ce que le service ne fait pas
              </h2>
              <div className="mt-6 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 p-6 text-amber-900">
                <ul className="space-y-3 text-base leading-relaxed">
                  {meta.limites.map((l) => (
                    <li key={l.slice(0, 40)} className="flex gap-3">
                      <AlertTriangleIcon className="mt-1 h-4 w-4 shrink-0" />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="demande" className="scroll-mt-24">
              <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
                <IconBadge><FileTextIcon className="h-4 w-4" /></IconBadge>
                Faire ma demande
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
                {service.accroche} Prix : <strong>{service.prix}</strong>, {service.prixMention}.
              </p>
              <div className="mt-6">
                <DemandeForm service={meta.slug} page={`/services/${service.slug}`} />
              </div>
            </section>

            <section id="faq" className="scroll-mt-24">
              <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
                <IconBadge><MessageCircleIcon className="h-4 w-4" /></IconBadge>
                Questions fréquentes
              </h2>
              <div className="mt-6 space-y-3">
                {meta.faq.map((f) => (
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

            <section id="sources" className="scroll-mt-24">
              <h2 className="flex items-center text-2xl font-bold text-foreground sm:text-3xl">
                <IconBadge><ExternalLinkIcon className="h-4 w-4" /></IconBadge>
                Sources
              </h2>
              <div className="mt-4 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
                <ul className="space-y-3">
                  {meta.sources.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">
                        {s.label}<span aria-hidden> ↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs italic text-muted-foreground">
                  Dernière mise à jour : {mois}. Les calculs affichés sont indicatifs et ne
                  constituent ni un conseil juridique ni un conseil fiscal. Page rédigée par{" "}
                  <Link href="/a-propos" className="text-primary underline-offset-4 hover:underline">Nizar Laghrifi</Link>
                  , selon notre{" "}
                  <Link href="/methodologie" className="text-primary underline-offset-4 hover:underline">méthodologie</Link>
                  . Une erreur ?{" "}
                  <Link href="/contact" className="text-primary underline-offset-4 hover:underline">Signale-la</Link>.
                </p>
              </div>
            </section>
          </div>

          <TocSidebar items={toc} />
        </div>
      </div>
    </>
  );
}
