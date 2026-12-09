import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, isServiceSlug, type Service, type ServiceSlug } from "@/lib/services";
import PaiementConfirme from "@/components/services/PaiementConfirme";

export const metadata: Metadata = {
  title: "Paiement confirmé",
  robots: { index: false, follow: false },
};

// Page de retour de Stripe Checkout (?service=…). Aucune donnée de paiement
// n'y transite : la confirmation fait foi par le mail envoyé par le webhook.
export default async function MerciPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service: slug } = await searchParams;
  const service: Service | null = isServiceSlug(slug) ? SERVICES[slug] : null;

  const etapes = service?.abonnement
    ? [
        "Un mail de confirmation vient de partir vers l'adresse saisie au paiement. Pense à regarder dans les spams.",
        "On vérifie que ta convention collective est suivie et on te confirme sous 48 h ouvrées les textes surveillés.",
        `Aucun prélèvement pendant ${service.abonnement.essaiJours} jours. Tu arrêtes quand tu veux, par simple réponse au mail.`,
      ]
    : [
        "Un mail de confirmation vient de partir vers l'adresse saisie au paiement. Pense à regarder dans les spams.",
        `Réponds à ce mail en joignant ${service?.pieces ?? "ton document, numéro de Sécurité sociale masqué"}.`,
        `Tu reçois ton relevé écrit par mail sous ${service?.delai ?? "48 h ouvrées"} après réception du document.`,
      ];

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      {service && <PaiementConfirme service={slug as ServiceSlug} />}
      <div className="rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/5 to-primary/5 p-6 shadow-md sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Paiement confirmé</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">Merci, c&apos;est bien reçu</h1>
        {service && <p className="mt-3 text-lg text-primary">{service.nom}</p>}
        <ol className="mt-6 space-y-3 text-base text-foreground/80">
          {etapes.map((e, i) => (
            <li key={e} className="flex gap-3">
              <span className="font-bold text-primary">{i + 1}.</span>
              <span>{e}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted-foreground">
          Pas de mail au bout d&apos;une heure ? Écris-nous à contact@salairia.com en précisant l&apos;adresse
          utilisée pour le paiement.
        </p>
      </div>
      <p className="mt-8 text-sm text-foreground/70">
        <Link href="/services" className="text-primary underline-offset-4 hover:underline">
          Retour aux services
        </Link>
      </p>
    </div>
  );
}
