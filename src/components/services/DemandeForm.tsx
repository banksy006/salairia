"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICES, type Champ, type ServiceSlug } from "@/lib/services";

type Etat = "idle" | "envoi" | "envoye" | "erreur";
type Valeurs = Record<string, string | string[]>;

const INPUT =
  "w-full rounded-xl border-2 border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-ring";

// Questionnaire commun aux offres de /services. Les champs viennent de
// SERVICES ; la route /api/services/demande valide contre la même liste.
// Mesure : événements Plausible « Demande service » et « Demande : <offre> »,
// anonymes, émis une fois la demande acceptée par le serveur.
export default function DemandeForm({ service: slug, page }: { service: ServiceSlug; page: string }) {
  const service = SERVICES[slug];
  const [valeurs, setValeurs] = useState<Valeurs>({});
  const [email, setEmail] = useState("");
  const [accord, setAccord] = useState(false);
  const [etat, setEtat] = useState<Etat>("idle");
  const [erreur, setErreur] = useState("");

  const texte = (id: string) => (typeof valeurs[id] === "string" ? (valeurs[id] as string) : "");
  const cases = (id: string) => (Array.isArray(valeurs[id]) ? (valeurs[id] as string[]) : []);

  function basculer(id: string, option: string) {
    const actuelles = cases(id);
    setValeurs({
      ...valeurs,
      [id]: actuelles.includes(option) ? actuelles.filter((o) => o !== option) : [...actuelles, option],
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const site = (e.currentTarget.elements.namedItem("site") as HTMLInputElement | null)?.value ?? "";
    setEtat("envoi");
    setErreur("");
    try {
      const res = await fetch("/api/services/demande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: slug, email, accord, page, site, reponses: valeurs }),
      });
      const data = (await res.json()) as { ok?: boolean; erreur?: string };
      if (!res.ok || !data.ok) {
        setErreur(data.erreur ?? "Une erreur est survenue.");
        setEtat("erreur");
        return;
      }
      setEtat("envoye");
      window.plausible?.("Demande service", { props: { service: service.court, page } });
      window.plausible?.(`Demande : ${service.court}`, { props: { page } });
    } catch {
      setErreur("Impossible de joindre le serveur. Vérifie ta connexion et réessaie.");
      setEtat("erreur");
    }
  }

  if (etat === "envoye") {
    return (
      <div className="rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/5 to-primary/5 p-6 shadow-md sm:p-8">
        <p className="text-xl font-bold text-foreground sm:text-2xl">Demande envoyée</p>
        <p className="mt-3 text-base leading-relaxed text-foreground/80">
          Un mail de confirmation vient de partir vers <strong>{email}</strong>. Si tu ne le vois pas,
          regarde dans les spams.
        </p>
        <ol className="mt-5 space-y-3 text-base text-foreground/80">
          {slug !== "veille-paie" && (
            <li className="flex gap-3">
              <span className="font-bold text-primary">1.</span>
              <span>Réponds à ce mail en joignant {service.pieces}.</span>
            </li>
          )}
          <li className="flex gap-3">
            <span className="font-bold text-primary">{slug === "veille-paie" ? "1." : "2."}</span>
            <span>On te confirme sous 48 h ouvrées que ta demande est traitable, avec le lien de paiement.</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-primary">{slug === "veille-paie" ? "2." : "3."}</span>
            <span>Tu ne paies qu&apos;à ce moment-là. Sans paiement, rien n&apos;est dû.</span>
          </li>
        </ol>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
      <div className="space-y-6">
        {service.champs.map((champ) => (
          <ChampSaisie
            key={champ.id}
            champ={champ}
            prefixe={slug}
            texte={texte(champ.id)}
            cases={cases(champ.id)}
            onTexte={(v) => setValeurs({ ...valeurs, [champ.id]: v })}
            onCase={(o) => basculer(champ.id, o)}
          />
        ))}

        <div>
          <label htmlFor={`${slug}-email`} className="block text-sm font-semibold text-foreground">
            Ton adresse email <span className="text-destructive">*</span>
          </label>
          <p className="mt-1 text-sm text-muted-foreground">
            Pour te répondre. Elle ne sert à rien d&apos;autre et ne t&apos;inscrit à aucune liste.
          </p>
          <input
            id={`${slug}-email`}
            type="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="ton@email.fr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`mt-2 ${INPUT}`}
          />
        </div>

        <input type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <label className="flex items-start gap-3 text-sm leading-relaxed text-foreground/80">
          <input
            type="checkbox"
            required
            checked={accord}
            onChange={(e) => setAccord(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--primary)]"
          />
          <span>
            J&apos;accepte que mes réponses soient utilisées pour traiter cette demande. Elles ne
            servent qu&apos;à ça et sont supprimées une fois le service rendu ;{" "}
            <Link href="/politique-confidentialite#services" className="text-primary underline-offset-4 hover:underline">
              en savoir plus
            </Link>
            .
          </span>
        </label>
      </div>

      {etat === "erreur" && <p className="mt-5 text-sm font-medium text-destructive">{erreur}</p>}

      <button
        type="submit"
        disabled={etat === "envoi"}
        className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
      >
        {etat === "envoi" ? "Envoi…" : "Envoyer ma demande"}
      </button>
      <p className="mt-3 text-sm text-muted-foreground">
        Aucun paiement à cette étape. Tu reçois d&apos;abord une confirmation par mail.
      </p>
    </form>
  );
}

function ChampSaisie({
  champ,
  prefixe,
  texte,
  cases,
  onTexte,
  onCase,
}: {
  champ: Champ;
  prefixe: string;
  texte: string;
  cases: string[];
  onTexte: (v: string) => void;
  onCase: (option: string) => void;
}) {
  const id = `${prefixe}-${champ.id}`;
  const etoile = champ.requis ? <span className="text-destructive"> *</span> : null;

  if (champ.type === "cases") {
    return (
      <fieldset>
        <legend className="text-sm font-semibold text-foreground">{champ.label}</legend>
        {champ.aide && <p className="mt-1 text-sm text-muted-foreground">{champ.aide}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          {champ.options?.map((o) => {
            const actif = cases.includes(o);
            return (
              <button
                key={o}
                type="button"
                aria-pressed={actif}
                onClick={() => onCase(o)}
                className={`rounded-full border px-3 py-1.5 text-sm transition focus:outline-none focus:ring-4 focus:ring-ring ${
                  actif
                    ? "border-primary bg-primary/10 font-semibold text-primary"
                    : "border-border bg-white text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {o}
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  }

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-foreground">
        {champ.label}
        {etoile}
      </label>
      {champ.aide && <p className="mt-1 text-sm text-muted-foreground">{champ.aide}</p>}
      {champ.type === "choix" ? (
        <select
          id={id}
          required={champ.requis}
          value={texte}
          onChange={(e) => onTexte(e.target.value)}
          className={`mt-2 ${INPUT}`}
        >
          <option value="">Choisir…</option>
          {champ.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : champ.type === "long" ? (
        <textarea
          id={id}
          rows={4}
          maxLength={2000}
          required={champ.requis}
          value={texte}
          onChange={(e) => onTexte(e.target.value)}
          className={`mt-2 ${INPUT}`}
        />
      ) : (
        <input
          id={id}
          type="text"
          maxLength={300}
          required={champ.requis}
          placeholder={champ.placeholder}
          value={texte}
          onChange={(e) => onTexte(e.target.value)}
          className={`mt-2 ${INPUT}`}
        />
      )}
    </div>
  );
}
