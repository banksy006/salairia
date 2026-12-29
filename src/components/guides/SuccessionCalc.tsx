"use client";

import { useState } from "react";
import {
  RAPPEL_DONATIONS_ANS,
  calculerDroitsSuccession,
  type LienHeritier,
} from "@/lib/calculators/droits-succession";
import { EuroIcon, ReceiptIcon } from "@/components/icons";

const EUR = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const PCT = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 1 });

const champ =
  "mt-2 w-full rounded-xl border-2 border-border bg-white px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-4 focus:ring-ring";
const montant = (v: string) => Math.min(20_000_000, Math.max(0, Number(v) || 0));

const LIENS: { id: LienHeritier; label: string }[] = [
  { id: "conjoint", label: "Époux ou Pacs" },
  { id: "enfant", label: "Enfant ou parent" },
  { id: "petit-enfant", label: "Petit-enfant" },
  { id: "frere-soeur", label: "Frère ou sœur" },
  { id: "neveu-niece", label: "Neveu ou nièce" },
  { id: "autre", label: "Sans lien de parenté" },
];

export default function SuccessionCalc() {
  const [lien, setLien] = useState<LienHeritier>("enfant");
  const [part, setPart] = useState(180_000);
  const [donations, setDonations] = useState(0);
  const [handicap, setHandicap] = useState(false);
  const r = calculerDroitsSuccession({ lien, part, donations, handicap });
  const pct = (v: number) => (part > 0 ? `${(v / part) * 100}%` : "0%");

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-lg sm:p-8">
      <fieldset>
        <legend className="text-base font-semibold text-foreground">Pour la personne décédée, tu es…</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {LIENS.map((l) => (
            <label key={l.id} className="cursor-pointer">
              <input type="radio" name="lien" value={l.id} checked={lien === l.id} onChange={() => setLien(l.id)} className="peer sr-only" />
              <span className="block rounded-xl border-2 border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-4 peer-focus-visible:ring-ring">{l.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="flex items-center gap-2 text-sm font-medium text-foreground"><EuroIcon className="h-4 w-4 text-primary" /> Ta part de l&apos;héritage</span>
          <input type="number" inputMode="numeric" min={0} step={5000} value={part} onChange={(e) => setPart(montant(e.target.value))} className={champ} />
          <span className="mt-1 block text-xs text-muted-foreground">une fois les dettes du défunt déduites</span>
        </label>
        <label className="block">
          <span className="flex items-center gap-2 text-sm font-medium text-foreground"><ReceiptIcon className="h-4 w-4 text-primary" /> Donations déjà reçues de lui ou d&apos;elle</span>
          <input type="number" inputMode="numeric" min={0} step={5000} value={donations} onChange={(e) => setDonations(montant(e.target.value))} className={champ} />
          <span className="mt-1 block text-xs text-muted-foreground">depuis moins de {RAPPEL_DONATIONS_ANS} ans, hors don familial d&apos;argent exonéré</span>
        </label>
      </div>
      <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-foreground">
        <input type="checkbox" checked={handicap} onChange={(e) => setHandicap(e.target.checked)} className="mt-0.5 h-5 w-5 accent-primary" />
        Je suis en situation de handicap (abattement supplémentaire, sous conditions)
      </label>

      <div className="mt-8 border-t border-border pt-6" aria-live="polite">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="text-sm text-muted-foreground">Droits à payer</p>
            <p className="text-5xl font-bold tabular-nums text-primary">{EUR.format(r.droits)}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-sm text-muted-foreground">Il te reste</p>
            <p className="text-2xl font-bold tabular-nums text-accent">{EUR.format(r.net)}</p>
          </div>
        </div>

        <div aria-hidden className="mt-5 flex h-12 overflow-hidden rounded-xl bg-muted">
          <div className="bg-accent transition-[width] duration-300 motion-reduce:transition-none" style={{ width: pct(r.exonere ? part : r.abattementUtilise) }} />
          <div className="bg-accent/40 transition-[width] duration-300 motion-reduce:transition-none" style={{ width: pct(r.exonere ? 0 : r.base - r.droits) }} />
          <div className="bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: pct(r.droits) }} />
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-foreground/80">
          {r.exonere ? (
            <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-sm bg-accent" /> totalement exonéré</li>
          ) : (
            <>
              <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-sm bg-accent" /> abattement : {EUR.format(r.abattementUtilise)}</li>
              <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-sm bg-accent/40" /> taxé, gardé : {EUR.format(r.base - r.droits)}</li>
              <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-sm bg-primary" /> droits : {EUR.format(r.droits)} ({PCT.format(r.tauxMoyen)} de ta part)</li>
            </>
          )}
        </ul>

        {r.tranches.length > 0 && (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="pb-2 text-left font-semibold text-foreground">Le détail, tranche par tranche</caption>
              <thead className="text-muted-foreground">
                <tr className="border-b border-border">
                  <th scope="col" className="py-2 pr-4 font-medium">Taux</th>
                  <th scope="col" className="py-2 pr-4 text-right font-medium">Montant taxé</th>
                  <th scope="col" className="py-2 text-right font-medium">Droits</th>
                </tr>
              </thead>
              <tbody>
                {r.tranches.map((t) => (
                  <tr key={t.de} className="border-b border-border last:border-b-0">
                    <td className="py-2 pr-4 font-semibold tabular-nums text-foreground">{PCT.format(t.taux)}</td>
                    <td className="py-2 pr-4 text-right tabular-nums">{EUR.format(t.montant)}</td>
                    <td className="py-2 text-right tabular-nums">{EUR.format(t.droits)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Calcul indicatif, barème de 2026 en métropole, hors assurance-vie et hors frais de notaire. Petit-enfant : parent encore en vie, donc sans représentation. Seule l&apos;administration fiscale arrête le montant dû. Rien n&apos;est envoyé ni enregistré.
      </p>
    </div>
  );
}
