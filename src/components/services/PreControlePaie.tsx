"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HEURES_MENSUELLES_LEGALES,
  PERIODES_SMIC,
  controlerPaie,
  type Niveau,
  type PeriodeSmic,
} from "@/lib/calculators/controle-paie";
import type { Statut } from "@/lib/calculators/salaire-brut-net";
import { AlertTriangleIcon, CalendarIcon, EuroIcon, InfoIcon, PercentIcon, ReceiptIcon, TagIcon } from "@/components/icons";

const INPUT =
  "w-full rounded-xl border-2 border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-ring";

const STYLE: Record<Niveau, string> = {
  ok: "border-accent bg-accent/10 text-foreground",
  attention: "border-amber-500 bg-amber-50 text-amber-900",
  alerte: "border-destructive bg-destructive/10 text-destructive",
  info: "border-primary bg-primary/5 text-foreground",
};

const nombre = (v: string) => {
  const n = Number(v.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

function Label({ htmlFor, icon, children }: { htmlFor: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="flex items-center gap-2 text-sm font-semibold text-foreground">
      <span className="text-primary">{icon}</span>
      {children}
    </label>
  );
}

// Pré-contrôle gratuit : trois vérifications arithmétiques, calculées dans le
// navigateur. Rien n'est envoyé ni enregistré.
export default function PreControlePaie() {
  const [periode, setPeriode] = useState<PeriodeSmic>("2026-12");
  const [statut, setStatut] = useState<Statut>("non-cadre");
  const [smicMinore, setSmicMinore] = useState(false);
  const [salaireBase, setSalaireBase] = useState("");
  const [heures, setHeures] = useState(HEURES_MENSUELLES_LEGALES.toFixed(2).replace(".", ","));
  const [brutTotal, setBrutTotal] = useState("");
  const [net, setNet] = useState("");
  const [heuresSup, setHeuresSup] = useState("");
  const [montantHS, setMontantHS] = useState("");

  const r = controlerPaie({
    periode,
    statut,
    smicMinore,
    salaireBase: nombre(salaireBase),
    heures: nombre(heures),
    brutTotal: nombre(brutTotal),
    netAvantImpot: nombre(net),
    heuresSup: nombre(heuresSup),
    montantHeuresSup: nombre(montantHS),
  });

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
        <p className="text-lg font-bold text-foreground">Ce que dit ta fiche de paie</p>
        <div className="mt-5 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="pc-periode" icon={<CalendarIcon className="h-4 w-4" />}>Mois de la fiche</Label>
              <select id="pc-periode" value={periode} onChange={(e) => setPeriode(e.target.value as PeriodeSmic)} className={`mt-2 ${INPUT}`}>
                {PERIODES_SMIC.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="pc-statut" icon={<TagIcon className="h-4 w-4" />}>Statut</Label>
              <select id="pc-statut" value={statut} onChange={(e) => setStatut(e.target.value as Statut)} className={`mt-2 ${INPUT}`}>
                <option value="non-cadre">Non-cadre</option>
                <option value="cadre">Cadre</option>
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="pc-base" icon={<EuroIcon className="h-4 w-4" />}>Salaire de base brut</Label>
              <input id="pc-base" inputMode="decimal" placeholder="1 897,35" value={salaireBase} onChange={(e) => setSalaireBase(e.target.value)} className={`mt-2 ${INPUT}`} />
            </div>
            <div>
              <Label htmlFor="pc-heures" icon={<CalendarIcon className="h-4 w-4" />}>Heures payées par ce salaire</Label>
              <input id="pc-heures" inputMode="decimal" value={heures} onChange={(e) => setHeures(e.target.value)} className={`mt-2 ${INPUT}`} />
            </div>
          </div>

          <label className="flex items-start gap-3 text-sm text-foreground/80">
            <input type="checkbox" checked={smicMinore} onChange={(e) => setSmicMinore(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[var(--primary)]" />
            <span>Je suis apprenti, en contrat de professionnalisation ou j&apos;ai moins de 18 ans</span>
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="pc-brut" icon={<ReceiptIcon className="h-4 w-4" />}>Salaire brut total</Label>
              <input id="pc-brut" inputMode="decimal" placeholder="Ligne « Salaire brut »" value={brutTotal} onChange={(e) => setBrutTotal(e.target.value)} className={`mt-2 ${INPUT}`} />
            </div>
            <div>
              <Label htmlFor="pc-net" icon={<EuroIcon className="h-4 w-4" />}>Net à payer avant impôt</Label>
              <input id="pc-net" inputMode="decimal" placeholder="Avant prélèvement à la source" value={net} onChange={(e) => setNet(e.target.value)} className={`mt-2 ${INPUT}`} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="pc-hs" icon={<PercentIcon className="h-4 w-4" />}>Heures supplémentaires du mois</Label>
              <input id="pc-hs" inputMode="decimal" placeholder="0" value={heuresSup} onChange={(e) => setHeuresSup(e.target.value)} className={`mt-2 ${INPUT}`} />
            </div>
            <div>
              <Label htmlFor="pc-mhs" icon={<EuroIcon className="h-4 w-4" />}>Montant brut payé pour ces heures</Label>
              <input id="pc-mhs" inputMode="decimal" placeholder="0" value={montantHS} onChange={(e) => setMontantHS(e.target.value)} className={`mt-2 ${INPUT}`} />
            </div>
          </div>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          Le calcul se fait dans ton navigateur : aucun chiffre n&apos;est envoyé ni enregistré.
        </p>
      </div>

      <div className="rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/5 to-accent/5 p-6 shadow-lg sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Résultat du pré-contrôle</p>
        {r.constats.length === 0 ? (
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            Saisis ton salaire de base et les heures qu&apos;il rémunère pour lancer la première
            vérification. Les deux autres se déclenchent dès que tu remplis les lignes correspondantes.
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {r.constats.map((c) => (
              <li key={c.id} className={`rounded-r-lg border-l-4 px-4 py-3 ${STYLE[c.niveau]}`}>
                <p className="flex items-start gap-2 text-sm font-semibold">
                  {c.niveau === "alerte" || c.niveau === "attention" ? (
                    <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  {c.titre}
                </p>
                <p className="mt-1 text-sm leading-relaxed">{c.detail}</p>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 text-sm leading-relaxed text-foreground/80">
          Ce pré-contrôle ne connaît ni ta convention collective, ni ta classification, ni tes
          primes : il ne peut pas dire si ton salaire respecte le minimum de ta branche.
        </p>
        <Link
          href="#demande"
          className="mt-4 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-base font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90"
        >
          Demander le contrôle complet ↓
        </Link>
        <p className="mt-4 text-xs italic leading-relaxed text-muted-foreground">
          Calculs indicatifs, à partir des taux 2026 du simulateur brut/net. Ils ne remplacent pas
          le décompte de ton employeur.
        </p>
      </div>
    </div>
  );
}
