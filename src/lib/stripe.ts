import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE_URL } from "@/lib/site";
import type { Service } from "@/lib/services";
import type { Reponse } from "@/lib/services-mail";

// Stripe appelé en REST, sans dépendance npm (même choix que Resend et
// Supabase). Aucune base de données : les réponses au questionnaire voyagent
// dans les métadonnées de la session Checkout, et le webhook les relit une
// fois le paiement fait. C'est ce qui garantit qu'aucun dossier n'arrive à
// l'équipe sans paiement.
//
// Variables : STRIPE_SECRET_KEY (clé secrète, sk_test_… puis sk_live_…),
// STRIPE_WEBHOOK_SECRET (whsec_…, donné à la création du point de webhook
// https://salairia.com/api/stripe/webhook, événement checkout.session.completed).

export const stripeActif = () => Boolean(process.env.STRIPE_SECRET_KEY);

// Stripe limite une métadonnée à 500 caractères et à 50 clés : les réponses,
// sérialisées en JSON, sont découpées en morceaux d0, d1…
const TAILLE_MORCEAU = 450;
const MAX_MORCEAUX = 40;

export interface DossierCheckout {
  service: Service;
  email: string;
  page: string;
  reponses: Reponse[];
}

async function appelStripe<T>(chemin: string, params: URLSearchParams): Promise<T> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY manquant");
  const res = await fetch(`https://api.stripe.com/v1/${chemin}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: params,
  });
  const data = (await res.json()) as T & { error?: { message?: string } };
  if (!res.ok) throw new Error(`Stripe : ${res.status} ${data.error?.message ?? ""}`);
  return data;
}

export async function creerCheckout({ service, email, page, reponses }: DossierCheckout): Promise<string> {
  const json = JSON.stringify(reponses);
  const morceaux = Math.ceil(json.length / TAILLE_MORCEAU);
  if (morceaux > MAX_MORCEAUX) throw new Error("Réponses trop longues pour les métadonnées Stripe");

  const p = new URLSearchParams();
  const meta = (k: string, v: string) => {
    p.set(`metadata[${k}]`, v);
    if (service.abonnement) p.set(`subscription_data[metadata][${k}]`, v);
  };

  p.set("mode", service.abonnement ? "subscription" : "payment");
  p.set("locale", "fr");
  p.set("customer_email", email);
  p.set("line_items[0][quantity]", "1");
  p.set("line_items[0][price_data][currency]", "eur");
  p.set("line_items[0][price_data][unit_amount]", String(service.montantCentimes));
  p.set("line_items[0][price_data][product_data][name]", service.nom);
  p.set("line_items[0][price_data][product_data][description]", service.prixMention);
  if (service.abonnement) {
    p.set("line_items[0][price_data][recurring][interval]", "month");
    p.set("subscription_data[trial_period_days]", String(service.abonnement.essaiJours));
  } else {
    p.set("payment_intent_data[description]", service.nom);
  }
  p.set("success_url", `${SITE_URL}/services/merci?service=${service.slug}`);
  p.set("cancel_url", `${SITE_URL}/services/${service.slug}?paiement=annule#demande`);
  p.set(
    "custom_text[submit][message]",
    "TVA non applicable, art. 293 B du CGI. Si ta demande ne peut pas être traitée, tu es remboursé intégralement.",
  );

  meta("service", service.slug);
  meta("email", email);
  meta("page", page.slice(0, 200));
  for (let i = 0; i < morceaux; i++) meta(`d${i}`, json.slice(i * TAILLE_MORCEAU, (i + 1) * TAILLE_MORCEAU));

  const session = await appelStripe<{ url?: string }>("checkout/sessions", p);
  if (!session.url) throw new Error("Stripe : session sans URL");
  return session.url;
}

export function relireReponses(metadata: Record<string, string>): Reponse[] {
  let json = "";
  for (let i = 0; metadata[`d${i}`] !== undefined; i++) json += metadata[`d${i}`];
  try {
    const r = JSON.parse(json || "[]") as unknown;
    return Array.isArray(r)
      ? r.filter((x): x is Reponse => typeof x?.label === "string" && typeof x?.valeur === "string")
      : [];
  } catch {
    return [];
  }
}

// Vérification de l'en-tête Stripe-Signature (t=…,v1=…), sans le SDK :
// HMAC-SHA256 de « t.corps_brut » avec le secret du webhook, tolérance de
// 5 minutes contre le rejeu.
export function signatureValide(corps: string, entete: string | null, maintenant = Date.now()): boolean {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !entete) return false;
  const parts = entete.split(",").map((x) => x.split("=") as [string, string]);
  const t = parts.find(([k]) => k === "t")?.[1];
  const signatures = parts.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!t || signatures.length === 0) return false;
  if (Math.abs(maintenant / 1000 - Number(t)) > 300) return false;
  const attendue = Buffer.from(createHmac("sha256", secret).update(`${t}.${corps}`).digest("hex"));
  return signatures.some((s) => {
    const b = Buffer.from(s);
    return b.length === attendue.length && timingSafeEqual(b, attendue);
  });
}
