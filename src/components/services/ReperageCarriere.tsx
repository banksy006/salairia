"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AGE_CORRECTION_INFO_RETRAITE,
  AGE_MISE_A_JOUR_ASSURANCE_RETRAITE,
  POINTS_CARRIERE,
  SALAIRE_UN_TRIMESTRE_2026,
  TRIMESTRES_MAX_PAR_AN,
  trimestresValides2026,
} from "@/lib/calculators/releve-carriere";
import { CalendarIcon, EuroIcon, InfoIcon } from "@/components/icons";

const INPUT =
  "w-full rounded-xl border-2 border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-ring";

const eur = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const ANNEE = 2026;

// Repérage gratuit : la liste des points à contrôler selon le parcours, et le
// nombre de trimestres qu'un salaire valide en 2026. Calculé dans le
// navigateur, rien n'est envoyé ni enregistré.
export default function ReperageCarriere() {
  const [naissance, setNaissance] = useState("");
  const [choisis, setChoisis] = useState<string[]>([]);
  const [salaire, setSalaire] = useState("");

  const annee = Number(naissance);
  const age = annee >= 1930 && annee <= ANNEE - 16 ? ANNEE - annee : null;
  const brut = Number(salaire.replace(/\s/g, "").replace(",", "."));
  const trimestres = trimestresValides2026(brut);
  const points = POINTS_CARRIERE.filter((p) => choisis.includes(p.id));

  const basculer = (id: string) =>
    setChoisis(choisis.includes(id) ? choisis.filter((c) => c !== id) : [...choisis, id]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
        <p className="text-lg font-bold text-foreground">Ton parcours</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="rc-naissance" className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <span className="text-primary"><CalendarIcon className="h-4 w-4" /></span>
              Année de naissance
            </label>
            <input id="rc-naissance" inputMode="numeric" placeholder="1966" value={naissance} onChange={(e) => setNaissance(e.target.value)} className={`mt-2 ${INPUT}`} />
          </div>
          <div>
            <label htmlFor="rc-salaire" className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <span className="text-primary"><EuroIcon className="h-4 w-4" /></span>
              Salaire brut de l&apos;année {ANNEE} (facultatif)
            </label>
            <input id="rc-salaire" inputMode="decimal" placeholder="Ex. : 6 500" value={salaire} onChange={(e) => setSalaire(e.target.value)} className={`mt-2 ${INPUT}`} />
          </div>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-foreground">Coche ce que tu as connu au cours de ta carrière</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {POINTS_CARRIERE.map((p) => {
              const actif = choisis.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={actif}
                  onClick={() => basculer(p.id)}
                  className={`rounded-full border px-3 py-1.5 text-sm transition focus:outline-none focus:ring-4 focus:ring-ring ${
                    actif
                      ? "border-primary bg-primary/10 font-semibold text-primary"
                      : "border-border bg-white text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {p.situation}
                </button>
              );
            })}
          </div>
        </fieldset>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          Le repérage se fait dans ton navigateur : aucune réponse n&apos;est envoyée ni enregistrée.
        </p>
      </div>

      {(age !== null || brut > 0) && (
        <div className="grid gap-4 sm:grid-cols-2">
          {age !== null && (
            <div className="rounded-r-lg border-l-4 border-primary bg-primary/5 px-4 py-3">
              <p className="flex items-start gap-2 text-sm font-semibold text-foreground">
                <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" />
                {age >= AGE_MISE_A_JOUR_ASSURANCE_RETRAITE
                  ? "Tu peux demander la mise à jour en ligne"
                  : age >= AGE_CORRECTION_INFO_RETRAITE
                    ? "La correction en ligne t'est ouverte sur Info Retraite"
                    : "Trop tôt pour la correction en ligne, pas pour préparer"}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                Tu as ou tu auras {age} ans en {ANNEE}. D&apos;après service-public.fr, la correction se
                demande à partir de {AGE_CORRECTION_INFO_RETRAITE}{" "}
                ans depuis le compte Info Retraite
                (« Corriger ma carrière ») ; l&apos;Assurance retraite indique{" "}
                {AGE_MISE_A_JOUR_ASSURANCE_RETRAITE}{" "}
                ans pour la mise à jour depuis son espace personnel.
                {age < AGE_CORRECTION_INFO_RETRAITE && " En attendant, c'est le bon moment pour retrouver tes justificatifs : ils sont plus faciles à obtenir tant que les employeurs existent encore."}
              </p>
            </div>
          )}
          {brut > 0 && (
            <div className="rounded-r-lg border-l-4 border-accent bg-accent/10 px-4 py-3">
              <p className="text-sm font-semibold text-foreground">
                {eur.format(brut)} bruts en {ANNEE} : {trimestres} trimestre{trimestres > 1 ? "s" : ""} validé{trimestres > 1 ? "s" : ""} sur {TRIMESTRES_MAX_PAR_AN}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                En {ANNEE}, un trimestre se valide par tranche de {eur.format(SALAIRE_UN_TRIMESTRE_2026)} de
                salaire brut soumis à cotisations (150 heures de SMIC), soit{" "}
                {eur.format(SALAIRE_UN_TRIMESTRE_2026 * TRIMESTRES_MAX_PAR_AN)} pour une année complète.
              </p>
            </div>
          )}
        </div>
      )}

      {points.length > 0 && (
        <div className="rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/5 to-accent/5 p-6 shadow-lg sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {points.length} point{points.length > 1 ? "s" : ""} à contrôler sur ton relevé
          </p>
          <ul className="mt-5 space-y-5">
            {points.map((p) => (
              <li key={p.id} className="rounded-xl border border-border bg-white p-5">
                <p className="font-semibold text-foreground">{p.situation}</p>
                <dl className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/80">
                  <div>
                    <dt className="inline font-semibold text-foreground">La règle : </dt>
                    <dd className="inline">{p.regle}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-foreground">À vérifier : </dt>
                    <dd className="inline">{p.verifier}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-foreground">Justificatif : </dt>
                    <dd className="inline">{p.justificatif}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-foreground/80">
            Cette liste dit où regarder. Elle ne lit pas ton relevé : seul un contrôle année par
            année montre s&apos;il manque réellement des trimestres.
          </p>
          <Link
            href="#demande"
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-base font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90"
          >
            Faire vérifier mon relevé ↓
          </Link>
          <p className="mt-4 text-xs italic leading-relaxed text-muted-foreground">
            Règles du régime général, indicatives. Seule ta caisse de retraite arrête ton nombre de
            trimestres.
          </p>
        </div>
      )}
    </div>
  );
}
