// API: POST /api/swipe  – Swipe speichern (oder per undo:true zurücknehmen)
//      POST /api/rank   – Beliebtheit + Affinität zu bereits gemochten Namen
// D1 erlaubt max. 100 Parameter pro Query und das Free-Paket 50 Queries pro Request,
// deshalb werden pro Anfrage höchstens MAX "gemochte Namen" berücksichtigt.
const MAX = 30;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const validName = (n) => typeof n === "string" && n.length > 0 && n.length <= 40;
const cleanList = (a) =>
  [...new Set((Array.isArray(a) ? a : []).filter(validName))].slice(-MAX);
const pair = (x, y) => (x < y ? [x, y] : [y, x]);

async function swipe(env, b) {
  if (!validName(b.name)) return json({ error: "bad name" }, 400);
  const yes = b.yes ? 1 : 0;
  const others = cleanList(b.with).filter((n) => n !== b.name);
  const db = env.DB;
  const st = [];

  if (!b.undo) {
    st.push(
      db.prepare(
        "INSERT INTO name_stats (name, seen, likes) VALUES (?1, 1, ?2) " +
        "ON CONFLICT(name) DO UPDATE SET seen = seen + 1, likes = likes + ?2"
      ).bind(b.name, yes)
    );
    if (yes) for (const o of others) {
      const [x, y] = pair(b.name, o);
      st.push(
        db.prepare(
          "INSERT INTO name_pairs (a, b, n) VALUES (?1, ?2, 1) " +
          "ON CONFLICT(a, b) DO UPDATE SET n = n + 1"
        ).bind(x, y)
      );
    }
  } else {
    st.push(
      db.prepare(
        "UPDATE name_stats SET seen = MAX(0, seen - 1), likes = MAX(0, likes - ?2) WHERE name = ?1"
      ).bind(b.name, yes)
    );
    if (yes) for (const o of others) {
      const [x, y] = pair(b.name, o);
      st.push(
        db.prepare("UPDATE name_pairs SET n = MAX(0, n - 1) WHERE a = ?1 AND b = ?2").bind(x, y)
      );
    }
  }
  await db.batch(st);
  return json({ ok: true });
}

async function rank(env, b) {
  const liked = cleanList(b.liked);
  const { results: rows } = await env.DB.prepare("SELECT name, seen, likes FROM name_stats").all();
  const stats = {};
  for (const r of rows) stats[r.name] = [r.seen, r.likes];

  const aff = {};
  if (liked.length) {
    const ph = liked.map(() => "?").join(",");
    const { results: pairs } = await env.DB
      .prepare(`SELECT a, b, n FROM name_pairs WHERE a IN (${ph}) OR b IN (${ph})`)
      .bind(...liked, ...liked)
      .all();
    const L = new Set(liked);
    for (const p of pairs) {
      const [l, c] = L.has(p.a) ? [p.a, p.b] : [p.b, p.a];
      if (L.has(c)) continue;
      const lc = (stats[c] && stats[c][1]) || 1;
      const ll = (stats[l] && stats[l][1]) || 1;
      aff[c] = (aff[c] || 0) + p.n / Math.sqrt(lc * ll);
    }
  }
  return json({ stats, aff });
}

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    if (req.method !== "POST") return json({ error: "method" }, 405);
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") return json({ error: "bad body" }, 400);
    try {
      if (pathname === "/api/swipe") return await swipe(env, body);
      if (pathname === "/api/rank") return await rank(env, body);
    } catch (e) {
      return json({ error: "db" }, 500);
    }
    return json({ error: "not found" }, 404);
  },
};
