import type { Metadata } from "next";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { CalendarIcon, FileTextIcon, ShieldIcon, ZapIcon } from "@/components/icons";

// Test d'intérêt (7 décembre 2026) : l'offre n'existe pas encore. La page
// annonce un prix prévu et recueille une liste d'attente (catégorie « paie »),
// sans paiement ni engagement. Décision de lancer si la liste dépasse ~30
// inscrits en janvier 2027. Mesure : pages vues de /veille-paie et objectif
// Plausible « Inscription newsletter » filtré sur la page.
const PRIX_PREVU = "9 € HT par mois";

export const metadata: Metadata = {
  title: "Veille paie : chaque changement de paie, expliqué le jour J",
  description:
    "SMIC, plafond de la Sécurité sociale, taux de cotisations, titres-restaurant, prime de partage de la valeur : une alerte le jour de la publication officielle, avec ce qu'il faut modifier sur la fiche de paie. Offre en préparation, liste d'attente ouverte.",
  alternates: { canonical: "/veille-paie" },
  openGraph: {
    title: "Veille paie Salairia",
    description: "Chaque changement qui touche la paie, expliqué le jour de sa publication.",
    url: "/veille-paie",
  },
};

const CONTENU = [
  { icon: <ZapIcon className="h-5 w-5" />, t: "Le jour de la publication", x: "Décret SMIC, arrêté du plafond de la Sécurité sociale, loi de finances : l'alerte part le jour où le texte paraît au Journal officiel, pas une semaine après." },
  { icon: <FileTextIcon className="h-5 w-5" />, t: "Ce qu'il faut modifier", x: "Pas un résumé juridique : la liste des lignes de la fiche de paie touchées, les nouveaux montants recalculés, et la date à partir de laquelle ils s'appliquent." },
  { icon: <CalendarIcon className="h-5 w-5" />, t: "Le calendrier des échéances", x: "Ce qui arrive dans les semaines suivantes : revalorisations attendues, textes en discussion, dates limites. Pour ne rien découvrir sur la paie du mois suivant." },
  { icon: <ShieldIcon className="h-5 w-5" />, t: "La source à chaque fois", x: "Chaque chiffre renvoie au texte officiel (Légifrance, BOSS, URSSAF), comme sur le reste de Salairia. Pas d'approximation, pas de chiffre sans origine." },
];

export default function VeillePaiePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 lg:py-24">
      <nav aria-label="Fil d'Ariane" className="text-sm text-foreground/70">
        <Link href="/" className="hover:text-primary">Accueil</Link>
        <span className="mx-2">›</span>
        <span>Veille paie</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-sm font-medium text-primary">
            <CalendarIcon className="h-4 w-4" /> Offre en préparation
          </span>
          <h1 className="mt-5 text-5xl font-bold tracking-tight text-foreground lg:text-6xl">
            Veille paie
          </h1>
          <p className="mt-4 text-2xl font-semibold text-primary lg:text-3xl">
            Chaque changement qui touche la paie, expliqué le jour J.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-foreground/80">
            Tu fais la paie de ton entreprise, de tes salariés ou de tes
            clients ? En 2026, le SMIC a changé trois fois, et la loi de finances
            2027 est toujours en discussion en décembre. Les éditeurs juridiques
            vendent des abonnements à plusieurs centaines d&apos;euros par an ;
            la plupart des petites entreprises découvrent les changements sur
            leur fiche de paie, ou pas du tout.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-foreground/80">
            La veille paie Salairia, c&apos;est une alerte claire à chaque
            changement, avec ce qu&apos;il faut modifier. Prix prévu :{" "}
            <strong>{PRIX_PREVU}</strong>, sans engagement, avec un mois
            d&apos;essai.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {CONTENU.map((c) => (
              <div key={c.t} className="rounded-2xl border border-border bg-white p-6 shadow-md">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">{c.icon}</span>
                <p className="mt-3 font-semibold text-foreground">{c.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{c.x}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <NewsletterForm
              categorie="paie"
              titre="Rejoins la liste d'attente"
              texte={`L'offre n'est pas encore ouverte. Laisse ton adresse : on te prévient à l'ouverture, avec le prix définitif (prévu : ${PRIX_PREVU}) et un mois d'essai. Aucun paiement demandé, aucun engagement.`}
              page="/veille-paie"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              En attendant, les changements du moment sont gratuits sur le site :{" "}
              <Link href="/guides/ce-qui-change-1er-janvier-2027" className="text-primary underline-offset-4 hover:underline">ce qui change au 1er janvier 2027</Link>,{" "}
              <Link href="/guides/smic-2027" className="text-primary underline-offset-4 hover:underline">SMIC</Link> et{" "}
              <Link href="/guides/plafond-securite-sociale-2027" className="text-primary underline-offset-4 hover:underline">plafond de la Sécurité sociale</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
