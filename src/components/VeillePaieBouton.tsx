import Link from "next/link";

// Petit encart vers la liste d'attente /veille-paie, pour les lecteurs qui font
// la paie. Volontairement discret : une ligne et un bouton, pas de bloc.
export default function VeillePaieBouton({ texte = "Tu fais des fiches de paie ?" }: { texte?: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-primary/15 bg-primary/5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-foreground/80">
        <strong className="text-foreground">{texte}</strong> Reçois chaque changement de paie le jour J, avec ce qu&apos;il faut modifier.
      </p>
      <Link
        href="/veille-paie"
        className="inline-flex shrink-0 items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
      >
        Veille paie →
      </Link>
    </div>
  );
}
