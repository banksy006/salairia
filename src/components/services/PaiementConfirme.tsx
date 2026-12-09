"use client";

import { useEffect } from "react";
import { SERVICES, type ServiceSlug } from "@/lib/services";

// Envoie l'événement Plausible « Paiement : <offre> » au retour de Stripe.
// Pas de stockage navigateur (engagement du site) : un rechargement recompte.
export default function PaiementConfirme({ service }: { service: ServiceSlug }) {
  useEffect(() => {
    const court = SERVICES[service].court;
    window.plausible?.(`Paiement : ${court}`, { props: { service: court } });
  }, [service]);
  return null;
}
