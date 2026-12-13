// Panthera tigris — what is kept on the device, automatic saving, staying in step with the wiki, design pieces.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
  /* ---------------- state ---------------- */
  var S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  S.home = S.home || parseHome(D.homeText);
  S.chars = S.chars || {}; S.pub = S.pub || {}; S.setup = S.setup || {}; S.lbl = S.lbl || {}; S.lblView = S.lblView || "home";
  // in step with the wiki: revision each page is based on, the wiki's version when both changed, characters in the wiki's categories
  S.base = S.base || {}; S.remote = S.remote || {}; S.wikiChars = S.wikiChars || { main: [], side: [] }; S.hidden = S.hidden || [];
  S.tab = S.tab || "home";
  // first visit: pick the browser language if we have it (Malay, Spanish), else English
  var nav = (navigator.language || "").slice(0, 2);
  S.lang = T[S.lang] ? S.lang : (nav === "ms" || nav === "es" ? nav : "en");
  var opened = {};

  /* ---------------- automatic saving (only when /api/wiki is set up on Vercel) ---------------- */
  // the helper sends the link once with #pin=… (after the #, so it never leaves the browser); the browser keeps it.
  // ?pin=… still works for links already sent.
  var TOUCH = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  var LOC = window.location || {}, PIN_KEY = KEY + "-pin", pin = "", AUTO = false;
  try { pin = localStorage.getItem(PIN_KEY) || ""; } catch (e) {}
  function pinFromLink() {
    var pmH = /(^#|&)pin=([^&]*)/.exec(LOC.hash || ""), pmQ = /[?&]pin=([^&]*)/.exec(LOC.search || "");
    if (pmH || pmQ) {
      try { pin = decodeURIComponent((pmH ? pmH[2] : pmQ[1]).replace(/\+/g, " ")).trim(); } catch (e) { pin = (pmH ? pmH[2] : pmQ[1]).trim(); }
      // take it out of the address bar (and history) right away, keeping anything else that was there
      var rest = function (str, lead) { var p = str.replace(/^[?#]/, "").split("&").filter(function (x) { return x && !/^pin=/.test(x); }).join("&"); return p ? lead + p : ""; };
      try { if (pin) localStorage.setItem(PIN_KEY, pin); history.replaceState(null, "", LOC.pathname + rest(LOC.search || "", "?") + rest(LOC.hash || "", "#")); } catch (e) {}
      return true;
    }
    return false;
  }
  pinFromLink();
  function api(body) {
    body.pin = pin;
    return fetch("/api/wiki", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !j.ok) { var er = new Error(j.error || "http " + r.status); er.code = j.error || "net"; er.detail = j.detail || ""; throw er; }
        return j;
      });
    });
  }
  // why automatic saving is off, shown to the helper in Setup: file / nopin / pin / cfg / net
  var autoWhy = "";
  function checkAuto() {
    if (!/^https?:$/.test(LOC.protocol || "") || !window.fetch) { autoWhy = "file"; return; }
    if (!pin) { autoWhy = "nopin"; return; }
    api({ action: "ping" }).then(function () { AUTO = true; autoWhy = ""; render(); syncAll(); }, function (e) {
      AUTO = false; autoWhy = e.code === "pin" ? "pin" : e.code === "not-configured" ? "cfg" : e.code === "weak-pin" ? "short" : "net";
      if (S.tab === "setup") render();
    });
  }
  function offline() { return window.navigator && navigator.onLine === false; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function t(k) { return T[S.lang][k]; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function editUrl(title) { return D.wiki + encodeURI(title.replace(/ /g, "_")) + "?action=edit"; }

  // characters known to the tool: from the home page lists + ones created here
  function charList() {
    var seen = {}, out = [];
    function add(title, cat) { title = title.trim(); if (!title || seen[title]) return; seen[title] = 1; out.push({ title: title, cat: cat }); }
    S.home.main.forEach(function (m) { add(m.pagina || m.nombre, "MC"); });
    S.home.side.forEach(function (m) { add(m.pagina || m.nombre, "SC"); });
    (S.wikiChars.main || []).forEach(function (n) { if (S.hidden.indexOf(n) < 0) add(n, "MC"); });
    (S.wikiChars.side || []).forEach(function (n) { if (S.hidden.indexOf(n) < 0) add(n, "SC"); });
    Object.keys(S.chars).forEach(function (k) { add(k, S.chars[k].category); });
    return out;
  }
  function onHome(n) { return S.home.main.concat(S.home.side).some(function (m) { return String(m.pagina || m.nombre || "").trim() === n; }); }
  function curChar() {
    if (!S.cur) return null;
    if (!S.chars[S.cur]) {
      var hit = charList().filter(function (c) { return c.title === S.cur; })[0];
      S.chars[S.cur] = blankChar(S.cur, hit ? hit.cat : "");
    }
    return S.chars[S.cur];
  }

  // what each publish key points to
  function target(key) {
    if (key === "home") return { title: D.homePage, text: homeText(S.home) };
    if (key === "labels") return { title: "Template:Textos", text: labelsText() };
    var c = curChar(); return { title: S.cur, text: charText(c) };
  }
  function pubKey(key) { return key === "home" || key === "labels" ? key : "char:" + S.cur; }
  function hasLabels() { return Object.keys(S.lbl).some(function (k) { return String(S.lbl[k] || "").trim(); }); }
  // the texts page is also a setup piece: both stay in step
  var LBL_STEP = D.steps.map(function (x) { return x.title; }).indexOf("Template:Textos");
  function stepText(i) { return i === LBL_STEP ? labelsText() : D.steps[i].text; }
  function markLabels() { var h = hash(labelsText()); S.pub.labels = h; if (LBL_STEP >= 0) S.setup[LBL_STEP] = h; }
  function isFresh(key) { return S.pub[pubKey(key)] === hash(target(key).text); }
  function hasContent(c) { return CF.some(function (k) { return k !== "name" && k !== "category" && String(c[k] || "").trim(); }); }
  function pending() {
    var out = [];
    if (!isFresh("home") && !S.remote.home) out.push({ pk: "home", title: D.homePage, text: homeText(S.home) });
    if (hasLabels() && !isFresh("labels")) out.push({ pk: "labels", title: "Template:Textos", text: labelsText() });
    Object.keys(S.chars).forEach(function (k) {
      var c = S.chars[k], tx = charText(c);
      var real = hasContent(c) || c.created || S.pub["char:" + k] || S.base["char:" + k];
      if (S.pub["char:" + k] !== hash(tx) && real && !S.remote["char:" + k]) out.push({ pk: "char:" + k, title: k, text: tx });
    });
    return out;
  }
  /* ---------------- in step with the wiki ---------------- */
  // how each page key reads, writes and checks itself
  function pageOf(pk) {
    if (pk === "home") return {
      title: D.homePage, local: function () { return homeText(S.home); },
      untouched: function () { var l = homeText(S.home); return S.pub.home === hash(l) || l === homeText(parseHome(D.homeText)); },
      ours: function (tx) { return /\{\{\s*Portada/.test(tx); }, apply: function (tx) { S.home = parseHome(tx); }
    };
    if (pk === "labels") return {
      title: "Template:Textos", local: labelsText,
      untouched: function () { return S.pub.labels === hash(labelsText()) || !hasLabels(); },
      ours: function (tx) { return /#switch/.test(tx); }, apply: function (tx) { S.lbl = parseLabels(tx); }
    };
    var name = pk.slice(5);
    return {
      title: name, local: function () { return charText(S.chars[name] || blankChar(name)); },
      untouched: function () { var c = S.chars[name]; return !c || !hasContent(c) || S.pub[pk] === hash(charText(c)); },
      ours: function (tx) { return /\{\{\s*Perfil/.test(tx); },
      apply: function (tx) { var old = S.chars[name] || {}, c = parseChar(tx); c.name = c.name || name; c.category = c.category || old.category || ""; S.chars[name] = c; }
    };
  }
  function parseLabels(tx) {
    var o = {};
    String(tx).split("\n").forEach(function (l) {
      var m = /^\|\s*([a-z_]+)\s*=\s*(.*)$/.exec(l.trim());
      if (m && LDEF[m[1]] != null) { var val = m[2].replace(/\{\{!\}\}/g, "|").trim(); if (val && val !== LDEF[m[1]]) o[m[1]] = val; }
    });
    return o;
  }
  // take the wiki's version of a page
  function adopt(pk, r) {
    var pg = pageOf(pk); pg.apply(r.text);
    S.base[pk] = { ts: r.timestamp, rev: r.revid }; S.pub[pk] = hash(pg.local());
    if (pk === "labels") markLabels();
    delete S.remote[pk];
  }
  // read a page from the wiki: no edits of her own → take it; both changed → let her choose
  function syncPage(pk) {
    if (!AUTO) return Promise.resolve();
    var pg = pageOf(pk);
    return api({ action: "read", title: pg.title }).then(function (r) {
      if (r.missing || typeof r.text !== "string") return;
      if (S.base[pk] && S.base[pk].rev === r.revid) return;
      if (!pg.ours(r.text)) S.remote[pk] = { foreign: true, ts: r.timestamp, rev: r.revid };
      else if (pg.untouched()) adopt(pk, r);
      else S.remote[pk] = { text: r.text, ts: r.timestamp, rev: r.revid };
      save(); redraw();
    }, function () {});
  }
  function syncChars() {
    if (!AUTO) return;
    api({ action: "chars" }).then(function (j) { S.wikiChars = { main: j.main || [], side: j.side || [] }; save(); renderPills(); }, function () {});
  }
  function syncAll() { syncPage("home"); syncPage("labels"); syncChars(); if (S.cur) syncPage("char:" + S.cur); }
  // the page key of what's on screen
  function curKey() { return S.tab === "home" ? "home" : S.tab === "text" ? "labels" : "char:" + S.cur; }
  // redraw after the wiki's version came in, without closing what she's doing
  function redraw() { if (S.tab === "setup") return; refreshPreview(true); refreshStatus(); if (sheetPath) openSheet(sheetPath); }
  function noticeHtml(pk) {
    var r = S.remote[pk]; if (!r) return "";
    return "<p>" + t(r.foreign ? "n_foreign" : "n_newer") + "</p>" + (r.foreign ? "" : '<button class="btn sm" data-act="takewiki" data-pk="' + esc(pk) + '">' + t("takeWiki") + "</button>") +
      '<button class="btn sm" data-act="keepmine" data-pk="' + esc(pk) + '">' + t(r.foreign ? "gotIt" : "keepMine") + "</button>";
  }
  // save one page, telling the wiki which revision it's based on
  function editPage(pk, title, text) {
    var b = pk && S.base[pk];
    return api({ action: "edit", title: title, text: text, basetimestamp: b ? b.ts : "" }).then(function (j) {
      if (pk && j.timestamp) S.base[pk] = { ts: j.timestamp, rev: j.revid };
      return j;
    }, function (e) { if (e.code === "conflict" && pk) syncPage(pk); throw e; });
  }
  // send a list of pages one after another
  function saveAll(list, onEach) {
    var i = 0;
    return new Promise(function (ok, bad) {
      (function next() {
        if (i >= list.length) return ok();
        var it = list[i++];
        editPage(it.pk, it.title, it.text).then(function () { onEach(it); next(); }, bad);
      })();
    });
  }
  /* ---------------- reading the wiki directly ---------------- */
  // Fandom lets any page read its public API (origin=*): this works before automatic saving is set up, and from the file too
  function canRead() { return /^(https?|file):$/.test(LOC.protocol || "") && !!window.fetch && !offline(); }
  function wikiGet(params) {
    if (!canRead()) return Promise.reject(new Error("offline"));
    var q = Object.keys(params).map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]); }).join("&");
    return Promise.resolve().then(function () { return fetch(D.api + "?" + q + "&format=json&formatversion=2&origin=*"); }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.query) throw new Error("wiki"); return j;
    });
  }
  // several pages at once → { title: its text, or null if the page doesn't exist }
  function wikiTexts(titles) {
    return wikiGet({ action: "query", prop: "revisions", rvprop: "content", rvslots: "main", titles: titles.join("|") }).then(function (j) {
      var to = {}, by = {}, out = {};
      (j.query.normalized || []).forEach(function (x) { to[x.from] = x.to; });
      (j.query.pages || []).forEach(function (p) { by[p.title] = p; });
      titles.forEach(function (tl) {
        var p = by[to[tl] || tl], r = p && !p.missing && p.revisions && p.revisions[0];
        out[tl] = r ? (r.slots ? r.slots.main.content : r.content) : null;
      });
      return out;
    });
  }
  // the wiki tidies what it saves (line ends, spaces at the end of lines): compare the same way
  function norm(x) { return String(x || "").replace(/^﻿/, "").replace(/\r\n?/g, "\n").split("\n").map(function (l) { return l.replace(/[ \t]+$/, ""); }).join("\n").trim(); }

  /* ---------------- design pieces: installed, out of date or missing ---------------- */
  function checkDesign() {
    return wikiTexts(D.steps.map(function (st) { return st.title; })).then(function (tx) {
      S.live = {};
      D.steps.forEach(function (st, i) { S.live[i] = tx[st.title] == null ? "missing" : hash(norm(tx[st.title])); });
      save(); renderNote(); renderTabs();
      if (S.tab === "setup") render();
    }, function () {});
  }
  function markStep(i, text) { S.setup[i] = hash(text); if (S.live) S.live[i] = hash(norm(text)); }
  function setupState(i) {
    // what the wiki has (when we could look); otherwise what was installed from this device
    if (S.live && S.live[i] != null) return S.live[i] === hash(norm(stepText(i))) ? "ok" : S.live[i] === "missing" ? "todo" : "upd";
    var h = hash(stepText(i)); return S.setup[i] === h ? "ok" : (S.setup[i] ? "upd" : "todo");
  }
  function livePending() { return !!S.live && D.steps.some(function (_, i) { return setupState(i) !== "ok"; }); }
  // on the main pages: the wiki still has the old design → one button
  function designNotice() {
    if (!livePending()) return "";
    var n = D.steps.filter(function (_, i) { return setupState(i) !== "ok"; }).length;
    return '<div class="dnote"><span class="dn-mark">✦</span><div class="dn-t"><b>' + t("dn_title") + "</b><small>" +
      t("dn_sub").replace("{n}", n).replace("{all}", D.steps.length) + "</small></div>" +
      (AUTO ? '<button class="btn pri sm" data-act="sall">' + t("installAll") + "</button>"
        : '<button class="btn sm" data-act="tab" data-tab="setup">' + t("dn_how") + "</button>") + "</div>";
  }
  function noteBox() { return '<div id="dnote">' + designNotice() + "</div>"; }
  function renderNote() { var el = $("dnote"); if (el) el.innerHTML = designNotice(); }
  function setupPending() { return D.steps.some(function (_, i) { return setupState(i) !== "ok"; }); }
