const crypto = require("crypto");
const URL_ = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

function headers(extra) {
  const h = { apikey: KEY, "Content-Type": "application/json" };
  if (!KEY.startsWith("sb_")) h.Authorization = "Bearer " + KEY;
  return Object.assign(h, extra || {});
}

// Vérifie le mot de passe admin : d'abord celui enregistré dans Supabase (store_config id=2),
// sinon la variable ADMIN_PASSWORD de Vercel (mot de passe initial).
async function verify(pw) {
  pw = String(pw || "");
  if (!pw || pw.length > 200) return false;
  const r = await fetch(URL_ + "/rest/v1/store_config?id=eq.2&select=data", { headers: headers() });
  if (!r.ok) throw new Error("storage");
  const rows = await r.json();
  let ok = false;
  if (rows.length) {
    const d = rows[0].data || {};
    const a = crypto.scryptSync(pw, String(d.salt || ""), 32);
    const b = Buffer.from(String(d.hash || ""), "hex");
    ok = a.length === b.length && crypto.timingSafeEqual(a, b);
  } else {
    const env = process.env.ADMIN_PASSWORD || "";
    const a = crypto.createHash("sha256").update(pw).digest();
    const b = crypto.createHash("sha256").update(env).digest();
    ok = !!env && crypto.timingSafeEqual(a, b);
  }
  if (!ok) await new Promise((res) => setTimeout(res, 700));
  return ok;
}
const STATUS = ["new", "confirmed", "delivered", "cancelled"];
const clip = (s, n) => String(s == null ? "" : s).slice(0, n);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !KEY) return res.status(500).json({ error: "storage" });
  try {
    const body = () => (typeof req.body === "string" ? JSON.parse(req.body) : req.body) || {};

    if (req.method === "POST") {
      const b = body();
      const items = (Array.isArray(b.items) ? b.items : []).slice(0, 30).map((i) => ({
        n: clip(i.n, 120), c: clip(i.c, 40),
        q: Math.max(1, Math.min(99, parseInt(i.q, 10) || 1)), p: Math.max(0, Number(i.p) || 0),
      }));
      const total = Number(b.total);
      if (!/^[\w-]{1,40}$/.test(String(b.ref || "")) || !items.length || !(total >= 0) || !clip(b.name, 100).trim() || !clip(b.phone, 30).trim())
        return res.status(400).json({ error: "invalid" });
      const row = { ref: b.ref, name: clip(b.name, 100), phone: clip(b.phone, 30), city: clip(b.city, 80), address: clip(b.address, 300), items, total };
      const r = await fetch(URL_ + "/rest/v1/orders?on_conflict=ref", {
        method: "POST", headers: headers({ Prefer: "resolution=ignore-duplicates,return=minimal" }), body: JSON.stringify(row),
      });
      return r.ok ? res.status(200).json({ ok: true }) : res.status(500).json({ error: "storage" });
    }

    if (!(await verify(req.headers["x-admin-password"]))) return res.status(401).json({ error: "password" });

    if (req.method === "GET") {
      const r = await fetch(URL_ + "/rest/v1/orders?select=ref,created_at,name,phone,city,address,items,total,status&order=created_at.desc&limit=200", { headers: headers() });
      return r.ok ? res.status(200).json(await r.json()) : res.status(500).json({ error: "storage" });
    }

    if (req.method === "PATCH") {
      const b = body();
      if (!/^[\w-]{1,40}$/.test(String(b.ref || "")) || !STATUS.includes(b.status)) return res.status(400).json({ error: "invalid" });
      const r = await fetch(URL_ + "/rest/v1/orders?ref=eq." + encodeURIComponent(b.ref), {
        method: "PATCH", headers: headers({ Prefer: "return=minimal" }), body: JSON.stringify({ status: b.status }),
      });
      return r.ok ? res.status(200).json({ ok: true }) : res.status(500).json({ error: "storage" });
    }
    return res.status(405).end();
  } catch (e) {
    return res.status(500).json({ error: "server" });
  }
};
