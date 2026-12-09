import { NextResponse } from "next/server";
import { normaliserEmail } from "@/lib/newsletter";
import { SERVICES, isServiceSlug, type Service } from "@/lib/services";
import { envoyerAccuse, envoyerDemandeEquipe, type Reponse } from "@/lib/services-mail";

export const runtime = "nodejs";

const MAX_TEXTE = 300;
const MAX_LONG = 2000;

// Les réponses sont validées contre les champs déclarés dans SERVICES : un
// champ inconnu est ignoré, une option hors liste est rejetée.
function lireReponses(service: Service, brut: unknown): Reponse[] | string {
  const donnees = brut && typeof brut === "object" ? (brut as Record<string, unknown>) : {};
  const reponses: Reponse[] = [];
  for (const champ of service.champs) {
    const v = donnees[champ.id];
    let valeur = "";
    if (champ.type === "cases") {
      const choisies = Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
      if (choisies.some((c) => !champ.options?.includes(c))) return `Réponse invalide : ${champ.label}.`;
      valeur = choisies.join(" ; ");
    } else if (typeof v === "string") {
      valeur = v.trim();
      if (champ.type === "choix" && valeur && !champ.options?.includes(valeur)) return `Réponse invalide : ${champ.label}.`;
      if (valeur.length > (champ.type === "long" ? MAX_LONG : MAX_TEXTE)) return `Réponse trop longue : ${champ.label}.`;
    }
    if (champ.requis && !valeur) return `Il manque une réponse : ${champ.label}.`;
    if (valeur) reponses.push({ label: champ.label, valeur });
  }
  return reponses;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ erreur: "Requête invalide." }, { status: 400 });
  }

  // Champ invisible pour les humains : un robot qui le remplit reçoit un
  // succès factice et rien n'est envoyé.
  if (typeof body.site === "string" && body.site.length > 0) {
    return NextResponse.json({ ok: true });
  }

  if (!isServiceSlug(body.service)) {
    return NextResponse.json({ erreur: "Service inconnu." }, { status: 400 });
  }
  const service: Service = SERVICES[body.service];

  const email = normaliserEmail(body.email);
  if (!email) {
    return NextResponse.json({ erreur: "Cette adresse email ne semble pas valide." }, { status: 400 });
  }
  if (body.accord !== true) {
    return NextResponse.json({ erreur: "Coche la case d'accord pour envoyer ta demande." }, { status: 400 });
  }

  const reponses = lireReponses(service, body.reponses);
  if (typeof reponses === "string") {
    return NextResponse.json({ erreur: reponses }, { status: 400 });
  }
  const page = typeof body.page === "string" ? body.page.slice(0, 200) : "";

  try {
    await envoyerDemandeEquipe(service, email, page, reponses);
  } catch (e) {
    console.error("[services]", e);
    return NextResponse.json(
      { erreur: "Impossible d'enregistrer ta demande pour le moment. Réessaie dans quelques minutes, ou écris-nous à contact@salairia.com." },
      { status: 502 },
    );
  }

  // La demande est enregistrée dès que le mail interne est parti. Un accusé
  // qui échoue (adresse mal tapée) ne doit pas faire croire à un échec.
  try {
    await envoyerAccuse(service, email);
  } catch (e) {
    console.error("[services] accusé", e);
  }
  return NextResponse.json({ ok: true });
}
