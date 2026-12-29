"use client";

import { useState } from "react";
import {
  AGE_TAUX_PLEIN_AUTO_MOIS,
  ANNEE_RELEVE,
  MOIS,
  NAISSANCE_MAX,
  NAISSANCE_MIN,
  formaterAge,
  formaterDate,
  reperesRetraite,
  simulerDepart,
} from "@/lib/calculators/age-depart-retraite";
import { BriefcaseIcon, CalendarIcon, FileTextIcon } from "@/components/icons";

const PCT = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 1 });
const PCT3 = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 3 });

const champ =
  "mt-2 w-full rounded-xl border-2 border-border bg-white px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-4 focus:ring-ring";

const ANNEES = Array.from({ length: NAISSANCE_MAX - NAISSANCE_MIN + 1 }, (_, i) => NAISSANCE_MIN + i);
const AXE_DEBUT = 62 * 12;
const AXE_FIN = 70 * 12;
const pos = (mois: number) => `${Math.min(100, Math.max(0, ((mois - AXE_DEBUT) / (AXE_FIN - AXE_DEBUT)) * 100))}%`;

export default function DepartRetraiteCalc() {
  const [annee, setAnnee] = useState(1966);
  const [mois, setMois] = useState(5);
  const [trimestres, setTrimestres] = useState(150);
  const [actif, setActif] = useState(true);
  const [ageChoisi, setAgeChoisi] = useState<number | null>(null);

  const inputs = { annee, mois, trimestresReleve: trimestres, continueActivite: actif };
  const r = reperesRetraite(inputs);
  const age = Math.min(AXE_FIN, Math.max(r.ageMinMois, ageChoisi ?? r.ageMinMois));
  const d = simulerDepart(inputs, age);
  const requis = r.generation.trimestresRequis;

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-lg sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <fieldset>
          <legend className="flex items-center gap-2 text-sm font-medium text-foreground"><CalendarIcon className="h-4 w-4 text-primary" /> Ta naissance</legend>
          <div className="grid grid-cols-2 gap-2">
            <select aria-label="Mois de naissance" value={mois} onChange={(e) => setMois(Number(e.target.value))} className={champ}>
              {MOIS.map((n, i) => <option key={n} value={i + 1}>{n}</option>)}
            </select>
            <select aria-label="Année de naissance" value={annee} onChange={(e) => setAnnee(Number(e.target.value))} className={champ}>
              {ANNEES.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
        </fieldset>
        <label className="block">
          <span className="flex items-center gap-2 text-sm font-medium text-foreground"><FileTextIcon className="h-4 w-4 text-primary" /> Trimestres validés à fin {ANNEE_RELEVE}</span>
          <input type="number" inputMode="numeric" min={0} max={220} value={trimestres} onChange={(e) => setTrimestres(Math.min(220, Math.max(0, Math.floor(Number(e.target.value)))))} className={champ} />
          <span className="mt-1 block text-xs text-muted-foreground">le total « tous régimes » de ton relevé de carrière, enfants compris</span>
        </label>
      </div>
      <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-foreground">
        <input type="checkbox" checked={actif} onChange={(e) => setActif(e.target.checked)} className="mt-0.5 h-5 w-5 accent-primary" />
        <span className="flex items-center gap-2"><BriefcaseIcon className="h-4 w-4 shrink-0 text-primary" /> Je valide 4 trimestres par an jusqu&apos;à mon départ</span>
      </label>

      <dl className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-3" aria-live="polite">
        <div>
          <dt className="text-sm text-muted-foreground">Âge légal de départ</dt>
          <dd className="mt-1 text-2xl font-bold text-primary">{formaterAge(r.generation.ageLegalMois)}</dd>
          <dd className="mt-1 text-sm text-muted-foreground">{r.ageLegalPasse ? "déjà atteint" : `à partir de ${formaterDate(r.auPlusTot.date)}`}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Trimestres demandés</dt>
          <dd className="mt-1 text-2xl font-bold tabular-nums text-primary">{requis}</dd>
          <dd className="mt-1 text-sm text-muted-foreground">
            {trimestres >= requis ? "durée déjà atteinte" : `il t'en manque ${requis - trimestres} à fin ${ANNEE_RELEVE}`}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Taux plein à partir de</dt>
          <dd className="mt-1 text-2xl font-bold text-accent">{formaterAge(r.ageTauxPleinMois)}</dd>
          <dd className="mt-1 text-sm text-muted-foreground">{r.ageDureeMois === null ? "automatique, quel que soit le nombre de trimestres" : "durée d'assurance complète"}</dd>
        </div>
      </dl>

      <div className="mt-8">
        <label htmlFor="age-depart" className="text-base font-semibold text-foreground">
          Si tu pars à {formaterAge(age)}
          <span className="font-normal text-muted-foreground"> ({formaterDate(d.date)})</span>
        </label>
        <div className="relative mt-5 h-11">
          <div aria-hidden className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 overflow-hidden rounded-full bg-muted">
            <div className="absolute inset-y-0 bg-amber-300" style={{ left: pos(r.ageMinMois), right: `calc(100% - ${pos(r.ageTauxPleinMois)})` }} />
            <div className="absolute inset-y-0 right-0 bg-accent" style={{ left: pos(r.ageTauxPleinMois) }} />
          </div>
          <div aria-hidden className="absolute top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-primary bg-white shadow-md" style={{ left: pos(age) }} />
          <input
            id="age-depart"
            type="range"
            min={AXE_DEBUT}
            max={AXE_FIN}
            step={1}
            value={age}
            aria-valuetext={formaterAge(age)}
            onChange={(e) => setAgeChoisi(Number(e.target.value))}
            className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-full peer-focus-visible:ring-4 peer-focus-visible:ring-ring" />
        </div>
        <div aria-hidden className="relative h-5 text-xs tabular-nums text-muted-foreground">
          {[62, 64, 67, 70].map((a) => (
            <span key={a} className={`absolute whitespace-nowrap ${a === 62 ? "" : a === 70 ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: pos(a * 12) }}>{a} ans</span>
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
          <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-full border border-border bg-muted" /> pas encore possible</li>
          <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-full bg-amber-300" /> possible, avec décote</li>
          <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-full bg-accent" /> taux plein</li>
        </ul>
      </div>

      <div className="mt-6 rounded-2xl bg-primary p-6 text-primary-foreground">
        <p className="text-sm opacity-90">Ta pension de base, comparée à une carrière complète à taux plein</p>
        <p className="mt-1 text-5xl font-bold tabular-nums">{PCT.format(d.indice)}</p>
        <p className="mt-3 text-sm leading-relaxed opacity-90">
          Taux de {PCT3.format(d.taux)}
          {d.manquants > 0 ? ` (${d.manquants} trimestre${d.manquants > 1 ? "s" : ""} de décote)` : " (taux plein)"}, durée de {d.trimestres} trimestres sur {requis}
          {d.trimestresSurcote > 0 ? `, surcote de ${d.trimestresSurcote} trimestre${d.trimestresSurcote > 1 ? "s" : ""}` : ""}.
          {age >= AGE_TAUX_PLEIN_AUTO_MOIS && d.trimestres < requis ? " À 67 ans la décote disparaît, mais la durée incomplète réduit toujours la pension." : ""}
        </p>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Calcul indicatif, à revenu moyen identique, sur la seule retraite de base des salariés du privé. Il ne tient compte ni de l&apos;Agirc-Arrco, ni d&apos;une carrière longue, d&apos;une inaptitude ou d&apos;un handicap, ni du minimum contributif. Rien n&apos;est envoyé ni enregistré.
      </p>
    </div>
  );
}
