import { NextResponse } from "next/server";
import { SERVICES, isServiceSlug } from "@/lib/services";
import { envoyerAccuse, envoyerDemandeEquipe } from "@/lib/services-mail";
import { relireReponses, signatureValide } from "@/lib/stripe";

export const runtime = "nodejs";

interface SessionCheckout {
  id: string;
  payment_status: string;
  customer_email: string | null;
  customer_details?: { email?: string | null } | null;
  metadata?: Record<string, string> | null;
}

// Point d'entrée Stripe : checkout.session.completed transmet le dossier à
// l'équipe et confirme au client. Un échec d'envoi renvoie 500 pour que
// Stripe réessaie ; sans base, un renvoi peut doubler les mails (rare).
export async function POST(req: Request) {
  const corps = await req.text();
  if (!signatureValide(corps, req.headers.get("stripe-signature"))) {
    return NextResponse.json({ erreur: "Signature invalide." }, { status: 400 });
  }

  const evenement = JSON.parse(corps) as { type: string; data: { object: SessionCheckout } };
  if (evenement.type !== "checkout.session.completed") return NextResponse.json({ recu: true });

  const session = evenement.data.object;
  const meta = session.metadata ?? {};
  // Paiement différé (virement) : on attend async_payment_succeeded, non
  // activé ici. Carte et abonnement en essai arrivent « paid » ou
  // « no_payment_required ».
  if (session.payment_status === "unpaid") return NextResponse.json({ recu: true });
  if (!isServiceSlug(meta.service)) {
    console.error("[stripe] session sans service", session.id);
    return NextResponse.json({ recu: true });
  }

  const service = SERVICES[meta.service];
  const email = session.customer_details?.email ?? session.customer_email ?? meta.email;
  if (!email) {
    console.error("[stripe] session sans email", session.id);
    return NextResponse.json({ recu: true });
  }

  try {
    await envoyerDemandeEquipe(service, email, meta.page ?? "", relireReponses(meta), {
      session: session.id,
      statut: session.payment_status,
    });
  } catch (e) {
    console.error("[stripe] mail équipe", e);
    return NextResponse.json({ erreur: "Envoi impossible." }, { status: 500 });
  }
  try {
    await envoyerAccuse(service, email);
  } catch (e) {
    console.error("[stripe] confirmation client", e);
  }
  return NextResponse.json({ recu: true });
}
