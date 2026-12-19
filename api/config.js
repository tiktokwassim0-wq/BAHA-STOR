// Lit/écrit la configuration de la boutique dans Supabase (table store_config, ligne id=1).
// Variables d'environnement Vercel : SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_PASSWORD
const URL_ = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

function headers(extra) {
  const h = { apikey: KEY, "Content-Type": "application/json" };
  if (!KEY.startsWith("sb_")) h.Authorization = "Bearer " + KEY; // anciennes clés JWT
  return Object.assign(h, extra || {});
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !KEY) return res.status(500).json({ error: "storage" });
  try {
    if (req.method === "GET") {
      const r = await fetch(URL_ + "/rest/v1/store_config?id=eq.1&select=data", { headers: headers() });
      if (!r.ok) return res.status(500).json({ error: "storage" });
      const rows = await r.json();
      return res.status(200).json(rows.length ? rows[0].data : null);
    }
    if (req.method === "POST") {
      const b = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
      if (!process.env.ADMIN_PASSWORD || !b || b.password !== process.env.ADMIN_PASSWORD)
        return res.status(401).json({ error: "password" });
      const r = await fetch(URL_ + "/rest/v1/store_config?on_conflict=id", {
        method: "POST",
        headers: headers({ Prefer: "resolution=merge-duplicates,return=minimal" }),
        body: JSON.stringify({ id: 1, data: b.data, updated_at: new Date().toISOString() }),
      });
      if (!r.ok) return res.status(500).json({ error: "storage" });
      return res.status(200).json({ ok: true });
    }
    return res.status(405).end();
  } catch (e) {
    return res.status(500).json({ error: "server" });
  }
};
