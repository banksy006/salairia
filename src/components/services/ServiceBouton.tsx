import Link from "next/link";
import { SERVICES, type ServiceSlug } from "@/lib/services";

// Encart vers une offre de /services, posé dans les guides là où le lecteur
// rencontre le problème que l'offre traite. Un seul par page.
//
// À gauche, une miniature du document que l'offre vérifie, avec la ligne
// suspecte en ambre : le lecteur reconnaît son relevé ou sa fiche avant de
// lire le texte. Purement illustratif (aria-hidden) : aucun montant ni date,
// pour ne publier aucun chiffre qui ne sorte pas d'un calculateur.
//
// Le clic est compté par PartenaireClicks (attribut data-service) sous
// l'événement Plausible « Encart : <offre> ».

function Releve() {
  // Une ligne par année, quatre cases par année ; la quatrième année est
  // incomplète.
  const annees = [4, 4, 4, 2, 4];
  return (
    <div className="space-y-1.5">
      {annees.map((n, i) => {
        const trou = n < 4;
        return (
          <div key={i} className="flex items-center gap-2">
            <span className={`h-1.5 w-6 shrink-0 rounded-full ${trou ? "bg-amber-500/60" : "bg-foreground/15"}`} />
            <div className="flex gap-1">
              {Array.from({ length: 4 }, (_, q) => (
                <span
                  key={q}
                  className={
                    q < n
                      ? "h-3 w-3 rounded-sm bg-primary/70"
                      : "h-3 w-3 rounded-sm border border-dashed border-amber-500 bg-amber-50"
                  }
                />
              ))}
            </div>
            {trou && <span className="whitespace-nowrap text-[11px] font-semibold text-amber-700">à vérifier</span>}
          </div>
        );
      })}
    </div>
  );
}

function Fiche() {
  const lignes = ["Salaire de base", "Heures sup.", "Cotisations", "Net à payer"];
  return (
    <div className="space-y-1.5">
      {lignes.map((l, i) => {
        const doute = i === 1;
        return (
          <div
            key={l}
            className={`flex items-center justify-between gap-3 rounded-md px-2 py-1 text-[11px] ${
              doute ? "bg-amber-50 ring-1 ring-amber-500/60" : ""
            }`}
          >
            <span className={doute ? "font-semibold text-amber-800" : "text-foreground/60"}>{l}</span>
            <span className={`h-1.5 w-10 rounded-full ${doute ? "bg-amber-500/60" : "bg-foreground/15"}`} />
          </div>
        );
      })}
    </div>
  );
}

function Alertes() {
  const sujets = ["SMIC", "Plafond Sécu", "Minima de branche"];
  return (
    <div className="space-y-1.5">
      {sujets.map((s, i) => (
        <div
          key={s}
          className={`flex items-center gap-2 rounded-md px-2 py-1 text-[11px] ${
            i === 0 ? "bg-amber-50 ring-1 ring-amber-500/60" : ""
          }`}
        >
          <span className={`h-2 w-2 shrink-0 rounded-full ${i === 0 ? "bg-amber-500" : "bg-foreground/20"}`} />
          <span className={i === 0 ? "font-semibold text-amber-800" : "text-foreground/60"}>{s}</span>
          {i === 0 && <span className="ml-auto font-semibold text-amber-700">nouveau</span>}
        </div>
      ))}
    </div>
  );
}

const MINIATURES: Record<ServiceSlug, () => React.JSX.Element> = {
  "verification-releve-de-carriere": Releve,
  "controle-fiche-de-paie": Fiche,
  "veille-paie": Alertes,
};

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
  const Miniature = MINIATURES[slug];
  const abonnement = "abonnement" in service;
  return (
    <aside className="grid gap-5 rounded-2xl border border-border bg-white p-5 shadow-md sm:grid-cols-[12.5rem_1fr] sm:items-center sm:gap-7 sm:p-6">
      <div aria-hidden="true" className="rounded-xl border border-border bg-muted/60 p-3">
        <Miniature />
      </div>
      <div>
        <p className="text-lg font-semibold leading-snug text-foreground">{question}</p>
        <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-foreground/75">{texte}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <Link
            href={`/services/${service.slug}`}
            data-service={service.court}
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
          >
            Voir le service
          </Link>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{service.prix}</span>{" "}
            {abonnement ? "par mois, premier mois offert" : `résultat sous ${service.delai}`}
          </p>
        </div>
      </div>
    </aside>
  );
}
