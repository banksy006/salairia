// Appelée chaque jour par Vercel Cron (vercel.json). Une base Supabase gratuite
// sans requête pendant une semaine est mise en pause, et la newsletter tombe
// avec elle (pause du 28 décembre 2026). Une lecture suffit à la garder
// active : RLS sans policy, la requête ne renvoie aucune ligne.
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Not found", { status: 404 });
  }
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
  const key = process.env.SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return Response.json({ ok: false, raison: "config" }, { status: 503 });
  const res = await fetch(`${url}/rest/v1/abonnes?select=email&limit=1`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    cache: "no-store",
  });
  return Response.json({ ok: res.ok, statut: res.status }, { status: res.ok ? 200 : 502 });
}
