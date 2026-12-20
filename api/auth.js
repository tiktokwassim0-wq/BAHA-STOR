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

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !KEY) return res.status(500).json({ error: "storage" });
  if (req.method !== "POST") return res.status(405).end();
  try {
    const b = (typeof req.body === "string" ? JSON.parse(req.body) : req.body) || {};
    if (!(await verify(b.password))) return res.status(401).json({ error: "password" });
    if (b.action === "check") return res.status(200).json({ ok: true });
    if (b.action === "change") {
      const np = String(b.newPassword || "");
      if (np.length < 8 || np.length > 100) return res.status(400).json({ error: "weak" });
      if (np === String(b.password)) return res.status(400).json({ error: "same" });
      const salt = crypto.randomBytes(16).toString("hex");
      const hash = crypto.scryptSync(np, salt, 32).toString("hex");
      const r = await fetch(URL_ + "/rest/v1/store_config?on_conflict=id", {
        method: "POST",
        headers: headers({ Prefer: "resolution=merge-duplicates,return=minimal" }),
        body: JSON.stringify({ id: 2, data: { salt, hash }, updated_at: new Date().toISOString() }),
      });
      return r.ok ? res.status(200).json({ ok: true }) : res.status(500).json({ error: "storage" });
    }
    return res.status(400).json({ error: "invalid" });
  } catch (e) {
    return res.status(500).json({ error: "server" });
  }
};
