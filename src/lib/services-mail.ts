import "server-only";
import { SITE_URL } from "@/lib/site";
import type { Service } from "@/lib/services";

// Demandes de service : aucune base de données. Une fois le paiement Stripe
// confirmé (webhook), le dossier part par mail à l'équipe (c'est
// l'enregistrement) et une confirmation part au client. Resend est appelé en REST, comme pour la newsletter, mais sans
// en-tête List-Unsubscribe : ce sont des mails transactionnels, pas une liste.

export interface Reponse {
  label: string;
  valeur: string;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function envoyer(m: { to: string; replyTo: string; sujet: string; texte: string; html?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY manquant");
  const from = process.env.SERVICES_FROM ?? "Salairia <contact@salairia.com>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [m.to],
      reply_to: m.replyTo,
      subject: m.sujet,
      text: m.texte,
      ...(m.html ? { html: m.html } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend : ${res.status} ${await res.text()}`);
}

const boiteEquipe = () => process.env.SERVICES_TO ?? "contact@salairia.com";

// Mail interne : répondre à ce mail, c'est répondre au demandeur.
export interface Paiement {
  session: string;
  statut: string;
}

export function envoyerDemandeEquipe(service: Service, email: string, page: string, reponses: Reponse[], paiement: Paiement) {
  const lignes = reponses.map((r) => `${r.label}\n  ${r.valeur}`).join("\n\n");
  const suite = service.abonnement
    ? `Abonnement en période d'essai (${service.abonnement.essaiJours} jours, aucun prélèvement avant). Si la convention n'est pas suivie, annuler l'abonnement dans Stripe avant la fin de l'essai et prévenir le client.`
    : `Attendre le document du client (il répond à sa confirmation), puis livrer sous ${service.delai}. Si la demande n'est pas traitable, rembourser intégralement dans Stripe et prévenir le client.`;
  return envoyer({
    to: boiteEquipe(),
    replyTo: email,
    sujet: `[Service payé] ${service.court} : ${email}`,
    texte: `Nouvelle commande payée : ${service.nom}
Prix : ${service.prix} (${service.prixMention})
Client : ${email}
Paiement Stripe : ${paiement.statut}, session ${paiement.session}
Page : ${page || "non précisée"}

${lignes}

Suite : ${suite}
Répondre à ce mail écrit directement au client.`,
  });
}

export function envoyerAccuse(service: Service, email: string) {
  const etapes = service.abonnement
    ? [
        `Ta période d'essai de ${service.abonnement.essaiJours} jours commence : aucun prélèvement avant sa fin.`,
        "On vérifie que ta convention collective est suivie et on paramètre ta veille. Si elle ne l'est pas, on annule l'abonnement avant tout prélèvement.",
        "Tu arrêtes quand tu veux, par simple réponse à ce mail.",
      ]
    : [
        `Réponds à ce mail en joignant ${service.pieces}.`,
        `Tu reçois ton relevé écrit par mail sous ${service.delai} après réception du document.`,
        "Si ta demande ne peut pas être traitée, on te rembourse intégralement.",
      ];

  const texte = `Bonjour,

Merci, ton paiement est confirmé : ${service.nom} (${service.prix}, ${service.prixMention}).
TVA non applicable, art. 293 B du CGI.

La suite :
${etapes.map((e, i) => `${i + 1}. ${e}`).join("\n")}

Ce service est une vérification documentée à partir des textes officiels. Ce n'est pas une consultation juridique : pour un litige, on t'orientera vers un professionnel habilité.
Conditions générales de vente : ${SITE_URL}/cgv

Une question ? Réponds simplement à ce mail.

Salairia — Votre rémunération, sans zone d'ombre
${SITE_URL}`;

  const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Paiement confirmé</title></head>
<body style="margin:0;padding:0;background:#F1F5F9;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F1F5F9;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;font-family:Inter,Arial,Helvetica,sans-serif;color:#0F172A;">
  <tr><td style="padding:0 4px 20px;">
    <a href="${SITE_URL}" style="text-decoration:none;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td valign="middle" style="padding-right:10px;"><img src="${SITE_URL}/email/salairia-logo.png?v=2" width="32" height="32" alt="" style="display:block;border:0;width:32px;height:32px;"></td>
        <td valign="middle" style="font-size:20px;line-height:24px;font-weight:700;color:#1E40AF;">Salairia</td>
      </tr></table>
    </a>
  </td></tr>
  <tr><td style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr><td style="height:6px;background:#1E40AF;font-size:0;line-height:0;">&nbsp;</td></tr>
      <tr><td style="padding:32px 32px 8px;">
        <p style="margin:0 0 8px;font-size:12px;line-height:16px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#059669;">Paiement confirmé</p>
        <h1 style="margin:0 0 16px;font-size:24px;line-height:30px;font-weight:700;color:#0F172A;">${esc(service.nom)}</h1>
        <p style="margin:0 0 20px;font-size:16px;line-height:24px;color:#334155;">Merci, ton paiement est confirmé (${esc(service.prix)}, ${esc(service.prixMention)}). Voici la suite&nbsp;:</p>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="font-size:15px;line-height:22px;color:#334155;">
${etapes.map((e, i) => `          <tr><td valign="top" style="padding:0 12px 12px 0;color:#1E40AF;font-weight:700;">${i + 1}.</td><td style="padding:0 0 12px;">${esc(e)}</td></tr>`).join("\n")}
        </table>
      </td></tr>
      <tr><td style="padding:8px 32px 32px;">
        <p style="margin:0;font-size:14px;line-height:20px;color:#475569;">Ce service est une vérification documentée à partir des textes officiels. Ce n'est pas une consultation juridique&nbsp;: pour un litige, on t'orientera vers un professionnel habilité. TVA non applicable, art. 293 B du CGI. Conditions générales de vente&nbsp;: <a href="${SITE_URL}/cgv" style="color:#1E40AF;">salairia.com/cgv</a>.</p>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 8px 0;font-size:12px;line-height:18px;color:#64748B;text-align:center;">
    <p style="margin:0;"><strong style="color:#1E40AF;">Salairia</strong> · Votre rémunération, sans zone d'ombre · <a href="${SITE_URL}" style="color:#1E40AF;text-decoration:none;">salairia.com</a></p>
  </td></tr>
</table>
</td></tr>
</table>
</body></html>`;

  return envoyer({
    to: email,
    replyTo: "contact@salairia.com",
    sujet: `Paiement confirmé : ${service.court}`,
    texte,
    html,
  });
}
