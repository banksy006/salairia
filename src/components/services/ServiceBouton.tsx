import Link from "next/link";
import { SERVICES, type ServiceSlug } from "@/lib/services";

// Petit encart vers une offre de /services, posé dans les guides là où le
// lecteur rencontre le problème que l'offre traite. Volontairement discret :
// une ligne et un bouton, pas de bloc. Un seul par page.
export default function ServiceBouton({
  service: slug,
  question,
  texte,
}: {
  service: ServiceSlug;
  question: string;
  texte: string;
}) {
  const service = SERVICES[slug];
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-primary/15 bg-primary/5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-foreground/80">
        <strong className="text-foreground">{question}</strong> {texte}
      </p>
      <Link
        href={`/services/${service.slug}`}
        className="inline-flex shrink-0 items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
      >
        {service.court} →
      </Link>
    </div>
  );
}
