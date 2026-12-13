// Automatic saving for Panthera tigris (Vercel function at /api/wiki).
// Logs in to the wiki with a bot password and saves pages / uploads pictures for the tool,
// so publishing is one tap. Without the settings below the tool falls back to copy & paste.
//
// Vercel → Settings → Environment Variables:
//   BOT_USER  bot password user, like "Name@PantheraTigris" (from Special:BotPasswords on the wiki)
//   BOT_PASS  bot password
//   EDIT_PIN  a long key you make up, at least 10 characters; the tool sends it with every request (link: ?pin=…)
import { timingSafeEqual } from "node:crypto";
import { SITE, DESIGN_PAGES } from "./_wiki.mjs";

const UA = "PantheraTigris/1.0 (simple wiki editor)";
const SUMMARY = "Panthera tigris";
// a short PIN could be guessed: shorter ones are refused, and every wrong try waits a moment
export const MIN_PIN = 10;
const WRONG_PIN_WAIT = 1000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PIC_TYPES = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp" };

function same(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
}

// character pages and the home page live in the main namespace; design pages are a fixed list
export function allowedTitle(title) {
  if (!title || title.length > 200 || /[#<>\[\]{}|]/.test(title)) return false;
  return !title.includes(":") || DESIGN_PAGES.includes(title);
}

export function cleanName(name) {
  const base = String(name || "").split(/[\\/]/).pop();
  const m = /\.([a-z0-9]+)$/i.exec(base);
  if (!m || !PIC_TYPES[m[1].toLowerCase()]) return null;
  // accents go, odd symbols go; a name with nothing left becomes Picture-<date>
  let stem = base.slice(0, m.index).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\-. ()]/g, " ").replace(/\s+/g, " ").replace(/^[\s.\-]+|[\s.\-]+$/g, "").slice(0, 110);
  if (!stem) stem = "Picture-" + new Date().toISOString().slice(0, 19).replace(/[T:]/g, "-");
  return stem.charAt(0).toUpperCase() + stem.slice(1) + "." + m[1].toLowerCase();
}

// a tiny MediaWiki API client that keeps the login cookies
function client(fetchImpl) {
  const jar = new Map();
  return async function call(params, body) {
    const headers = { "User-Agent": UA, Cookie: [...jar].map(([k, v]) => k + "=" + v).join("; ") };
    const url = SITE + "/api.php" + (body ? "" : "?" + new URLSearchParams({ ...params, format: "json" }));
    const opt = body
      ? { method: "POST", headers, body: body instanceof FormData ? body : new URLSearchParams({ ...body, format: "json" }) }
      : { headers };
    const r = await fetchImpl(url, opt);
    const set = typeof r.headers.getSetCookie === "function" ? r.headers.getSetCookie() : [];
    for (const c of set) {
      const kv = c.split(";")[0], i = kv.indexOf("=");
      if (i > 0) jar.set(kv.slice(0, i).trim(), kv.slice(i + 1));
    }
    const text = await r.text();
    let j;
    try { j = JSON.parse(text); } catch { throw new Error("wiki answered " + r.status + " (not JSON)"); }
    if (j.error) throw new Error(j.error.code + ": " + j.error.info);
    return j;
  };
}

async function login(user, pass, fetchImpl) {
  const call = client(fetchImpl);
  const lt = await call({ action: "query", meta: "tokens", type: "login" });
  const l = await call(null, { action: "login", lgname: user, lgpassword: pass, lgtoken: lt.query.tokens.logintoken });
  if (!l.login || l.login.result !== "Success") throw new Error("login: " + ((l.login && (l.login.reason || l.login.result)) || "failed"));
  const ct = await call({ action: "query", meta: "tokens" });
  return { call, csrf: ct.query.tokens.csrftoken, user: l.login.lgusername };
}

// reading needs no login: the page text and which revision it is (so saving can spot someone else's edit)
async function readPage(title, fetchImpl) {
  const j = await client(fetchImpl)({ action: "query", prop: "revisions", rvprop: "content|timestamp|ids", rvslots: "main", formatversion: "2", titles: title });
  const p = j.query && j.query.pages && j.query.pages[0];
  if (!p || p.missing || p.invalid || !p.revisions || !p.revisions.length) return { missing: true };
  const r = p.revisions[0];
  return { text: r.slots ? r.slots.main.content : r.content, timestamp: r.timestamp, revid: r.revid };
}

// the categories Template:Perfil puts each character in
const CATS = { main: "Main Characters", side: "Side Characters" };
async function characters(fetchImpl) {
  const call = client(fetchImpl), out = {};
  for (const [k, cat] of Object.entries(CATS)) {
    const j = await call({ action: "query", list: "categorymembers", cmtitle: "Category:" + cat, cmnamespace: "0", cmlimit: "500" });
    out[k] = ((j.query && j.query.categorymembers) || []).map((m) => m.title);
  }
  return out;
}

async function upload(w, name, buf) {
  const ext = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
  const send = async (filename, ignore) => {
    const fd = new FormData();
    fd.append("action", "upload"); fd.append("format", "json"); fd.append("filename", filename);
    fd.append("comment", SUMMARY); fd.append("token", w.csrf);
    if (ignore) fd.append("ignorewarnings", "1");
    fd.append("file", new Blob([buf], { type: PIC_TYPES[ext] }), filename);
    return w.call(null, fd);
  };
  let j = await send(name, false);
  const up = j.upload || {};
  if (up.result === "Warning") {
    const warn = up.warnings || {};
    // the same picture is already on the wiki: just use it
    if (warn.duplicate && warn.duplicate.length) return String(warn.duplicate[0]).replace(/_/g, " ");
    // another picture has this name: keep both
    if (warn.exists || warn["exists-normalized"] || warn["page-exists"] || warn.nochange) {
      j = await send(name.replace(/(\.[^.]+)$/, " " + Date.now().toString(36) + "$1"), true);
    } else {
      j = await send(name, true);
    }
  }
  if (!j.upload || j.upload.result !== "Success") throw new Error("upload: " + JSON.stringify(j.upload || j).slice(0, 200));
  return j.upload.filename.replace(/_/g, " ");
}

export async function handle(body, env, fetchImpl = fetch, wait = sleep) {
  const { BOT_USER, BOT_PASS, EDIT_PIN } = env;
  if (!BOT_USER || !BOT_PASS || !EDIT_PIN) return [503, { error: "not-configured" }];
  if (String(EDIT_PIN).length < MIN_PIN) return [503, { error: "weak-pin" }];
  if (!same(body.pin || "", EDIT_PIN)) { await wait(WRONG_PIN_WAIT); return [401, { error: "pin" }]; }
  if (body.action === "ping") return [200, { ok: true }];
  // logs in without changing anything: the helper's "Test connection" button
  if (body.action === "check") {
    const w = await login(BOT_USER, BOT_PASS, fetchImpl);
    return [200, { ok: true, user: w.user || BOT_USER.split("@")[0] }];
  }
  if (body.action === "edit") {
    const title = String(body.title || "").trim(), text = String(body.text || "");
    if (!allowedTitle(title)) return [400, { error: "title" }];
    if (!text.trim() || text.length > 500000) return [400, { error: "text" }];
    const w = await login(BOT_USER, BOT_PASS, fetchImpl);
    const params = { action: "edit", title, text, summary: SUMMARY, token: w.csrf };
    // the revision the tool started from: if someone saved after it, the wiki says "editconflict"
    if (body.basetimestamp) { params.basetimestamp = String(body.basetimestamp); params.starttimestamp = String(body.basetimestamp); }
    let j;
    try { j = await w.call(null, params); }
    catch (e) { if (/^editconflict/.test(e.message)) return [409, { error: "conflict" }]; throw e; }
    if (!j.edit || j.edit.result !== "Success") return [502, { error: "edit", detail: JSON.stringify(j).slice(0, 200) }];
    return [200, { ok: true, timestamp: j.edit.newtimestamp, revid: j.edit.newrevid }];
  }
  if (body.action === "read") {
    const title = String(body.title || "").trim();
    if (!allowedTitle(title)) return [400, { error: "title" }];
    return [200, { ok: true, ...(await readPage(title, fetchImpl)) }];
  }
  if (body.action === "chars") return [200, { ok: true, ...(await characters(fetchImpl)) }];
  if (body.action === "upload") {
    const name = cleanName(body.name);
    if (!name) return [400, { error: "name" }];
    const buf = Buffer.from(String(body.data || ""), "base64");
    if (!buf.length || buf.length > 4200000) return [400, { error: "size" }];
    const w = await login(BOT_USER, BOT_PASS, fetchImpl);
    return [200, { ok: true, name: await upload(w, name, buf) }];
  }
  return [400, { error: "action" }];
}

export default async function handler(req, res) {
  // opening /api/wiki in a browser shows whether the keys are set (never the keys themselves)
  if (req.method === "GET") {
    const e = process.env;
    return res.status(200).json({ ok: true, service: "panthera-tigris", configured: Boolean(e.BOT_USER && e.BOT_PASS && e.EDIT_PIN), pinLongEnough: String(e.EDIT_PIN || "").length >= MIN_PIN });
  }
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  let body = req.body || {};
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  try {
    const [code, out] = await handle(body, process.env);
    res.status(code).json(out);
  } catch (e) {
    res.status(502).json({ error: "wiki", detail: String((e && e.message) || e).slice(0, 300) });
  }
}
