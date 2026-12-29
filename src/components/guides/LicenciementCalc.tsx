"use client";

import { useState } from "react";
import {
  ANCIENNETE_MIN_MOIS,
  SEUIL_ANNEES,
  calculerIndemniteLicenciement,
  indemniteLegale,
  type MotifLicenciement,
} from "@/lib/calculators/indemnite-licenciement";
import { CalendarIcon, EuroIcon, FileTextIcon } from "@/components/icons";

const EUR = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const EUR2 = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });
const NB = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });

const champ =
  "mt-2 w-full rounded-xl border-2 border-border bg-white px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-4 focus:ring-ring";
const nombre = (v: string, max: number) => Math.min(max, Math.max(0, Number(v) || 0));

export default function LicenciementCalc() {
  const [salaire12, setSalaire12] = useState(2400);
  const [salaire3, setSalaire3] = useState(2500);
  const [annees, setAnnees] = useState(12);
  const [mois, setMois] = useState(6);
  const [motif, setMotif] = useState<MotifLicenciement>("ordinaire");

  const r = calculerIndemniteLicenciement({ salaire12Mois: salaire12, salaire3Mois: salaire3, annees, mois, motif });
  // L'escalier montre l'acquis année par année, jusqu'à quelques années après
  // l'ancienneté saisie.
  const nbMarches = Math.min(42, Math.max(15, Math.ceil(r.ancienneteAnnees) + 3));
  const marches = Array.from({ length: nbMarches }, (_, i) => indemniteLegale(r.salaireReference, i + 1) * (motif === "inaptitude-pro" ? 2 : 1));
  const haut = marches[marches.length - 1] || 1;

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-lg sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="flex items-center gap-2 text-sm font-medium text-foreground"><EuroIcon className="h-4 w-4 text-primary" /> Salaire brut moyen, 12 derniers mois</span>
          <input type="number" inputMode="decimal" min={0} step={50} value={salaire12} onChange={(e) => setSalaire12(nombre(e.target.value, 100_000))} className={champ} />
          <span className="mt-1 block text-xs text-muted-foreground">primes comprises</span>
        </label>
        <label className="block">
          <span className="flex items-center gap-2 text-sm font-medium text-foreground"><EuroIcon className="h-4 w-4 text-primary" /> Salaire brut moyen, 3 derniers mois</span>
          <input type="number" inputMode="decimal" min={0} step={50} value={salaire3} onChange={(e) => setSalaire3(nombre(e.target.value, 100_000))} className={champ} />
          <span className="mt-1 block text-xs text-muted-foreground">une prime annuelle compte pour 1/12 par mois</span>
        </label>
        <fieldset>
          <legend className="flex items-center gap-2 text-sm font-medium text-foreground"><CalendarIcon className="h-4 w-4 text-primary" /> Ancienneté à la fin du préavis</legend>
          <div className="grid grid-cols-2 gap-2">
            <label className="relative block">
              <span className="sr-only">Années</span>
              <input type="number" inputMode="numeric" min={0} max={50} value={annees} onChange={(e) => setAnnees(Math.floor(nombre(e.target.value, 50)))} className={`${champ} pr-14`} />
              <span aria-hidden className="pointer-events-none absolute bottom-3.5 right-4 text-sm text-muted-foreground">ans</span>
            </label>
            <label className="relative block">
              <span className="sr-only">Mois</span>
              <input type="number" inputMode="numeric" min={0} max={11} value={mois} onChange={(e) => setMois(Math.floor(nombre(e.target.value, 11)))} className={`${champ} pr-14`} />
              <span aria-hidden className="pointer-events-none absolute bottom-3.5 right-4 text-sm text-muted-foreground">mois</span>
            </label>
          </div>
        </fieldset>
        <label className="block">
          <span className="flex items-center gap-2 text-sm font-medium text-foreground"><FileTextIcon className="h-4 w-4 text-primary" /> Motif du licenciement</span>
          <select value={motif} onChange={(e) => setMotif(e.target.value as MotifLicenciement)} className={champ}>
            <option value="ordinaire">Personnel ou économique</option>
            <option value="inaptitude-pro">Inaptitude d&apos;origine professionnelle</option>
            <option value="faute-grave">Faute grave ou lourde</option>
          </select>
        </label>
      </div>

      <div className="mt-6 rounded-2xl bg-primary p-6 text-primary-foreground" aria-live="polite">
        <p className="text-sm opacity-90">Indemnité légale minimale</p>
        <p className="mt-1 text-5xl font-bold tabular-nums">{EUR.format(r.indemnite)}</p>
        <p className="mt-3 text-sm leading-relaxed opacity-90">
          {r.droit
            ? `Soit ${NB.format(r.enMoisDeSalaire)} mois de salaire, sur une référence de ${EUR2.format(r.salaireReference)} (moyenne des ${r.methode}, la plus favorable)${r.multiplicateur === 2 ? ", montant doublé pour l'inaptitude professionnelle" : ""}.`
            : motif === "faute-grave"
              ? "La loi ne prévoit pas d'indemnité en cas de faute grave ou lourde. Un contrat, un usage ou une convention collective peut en prévoir une."
              : `Il faut ${ANCIENNETE_MIN_MOIS} mois d'ancienneté ininterrompue pour y avoir droit. Une convention collective peut fixer un seuil plus bas.`}
        </p>
      </div>

      {r.droit && r.salaireReference > 0 && (
        <figure className="mt-8">
          <figcaption className="text-base font-semibold text-foreground">Ce que chaque année ajoute</figcaption>
          <div className="mt-4 flex h-44 items-end gap-0.5 border-b border-border sm:gap-1" role="img" aria-label={`Indemnité cumulée de 1 à ${nbMarches} ans d'ancienneté. Elle atteint ${EUR.format(marches[SEUIL_ANNEES - 1])} à 10 ans, puis progresse plus vite.`}>
            {marches.map((v, i) => {
              const atteinte = i + 1 <= r.ancienneteAnnees;
              const apres = i + 1 > SEUIL_ANNEES;
              return (
                <div
                  key={i}
                  title={`${i + 1} an${i ? "s" : ""} : ${EUR.format(v)}`}
                  className={`flex-1 rounded-t-sm transition-[height] duration-300 motion-reduce:transition-none ${apres ? "bg-accent" : "bg-primary"} ${atteinte ? "" : "opacity-25"}`}
                  style={{ height: `${(v / haut) * 100}%` }}
                />
              );
            })}
          </div>
          <div aria-hidden className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>1 an</span><span>{nbMarches} ans</span></div>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-foreground/80">
            <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-sm bg-primary" /> jusqu&apos;à 10 ans : {EUR.format(r.salaireReference * r.multiplicateur / 4)} par an</li>
            <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-sm bg-accent" /> au-delà : {EUR.format(r.salaireReference * r.multiplicateur / 3)} par an</li>
          </ul>
        </figure>
      )}
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Calcul indicatif pour un CDI à temps constant. Ta convention collective peut prévoir davantage : c&apos;est alors son montant qui s&apos;applique, les deux ne s&apos;additionnent pas. Rien n&apos;est envoyé ni enregistré.
      </p>
    </div>
  );
}
