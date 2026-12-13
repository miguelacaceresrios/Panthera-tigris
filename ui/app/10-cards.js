// Panthera tigris — undo, the small edit card, and the put it on the wiki window.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
  /* ---------------- undo ---------------- */
  // a snapshot before each card opens and before adding / removing / moving / switching version; kept while the tool is open
  var HIST = [];
  function snapshot() { return JSON.stringify({ home: S.home, chars: S.chars, lbl: S.lbl, hidden: S.hidden }); }
  function snap() { var x = snapshot(); if (HIST[HIST.length - 1] !== x) HIST.push(x); if (HIST.length > 40) HIST.shift(); }
  function canUndo() { var now = snapshot(); return HIST.some(function (x) { return x !== now; }); }
  function undoLast() {
    var now = snapshot(), x;
    while (HIST.length && (x = HIST.pop()) === now) x = null;
    if (!x) return;
    var o = JSON.parse(x); S.home = o.home; S.chars = o.chars; S.lbl = o.lbl; S.hidden = o.hidden || [];
    save(); render(); toast(t("undone"));
  }

  /* ---------------- small edit card (opens when you tap the page) ---------------- */
  var STATS = ["pronouns", "age", "height", "birthdate", "powers", "species", "role"];
  var sheetPath = null, sheetHome = null;
  // the lists as they were when the card opened: renaming a character keeps the link to the page they already have
  function hasPage(n) {
    n = String(n || "").trim(); if (!n) return false;
    var w = (S.wikiChars.main || []).concat(S.wikiChars.side || []);
    return w.indexOf(n) >= 0 || !!S.chars[n] || !!S.pub["char:" + n];
  }
  function keepPage(p) {
    var m = /^home\.(main|side)\.(\d+)\.nombre$/.exec(p); if (!m || !sheetHome) return;
    var it = S.home[m[1]][+m[2]], o = sheetHome[m[1]][+m[2]]; if (!it || !o) return;
    var old = String(o.nombre || "").trim();
    if (String(it.pagina || "").trim() || !old || it.nombre.trim() === old || !hasPage(old)) return;
    it.pagina = old;
  }
  var ALIAS = { "sec:info": "home.info", "sec:why": "home.por_que", "sec:photo": "char.image", "sec:appearance": "char.appearance",
    "sec:personality": "char.personality", "sec:relationships": "char.relationships", "sec:gallery": "char.gallery" };
  function listSheet(l) {
    var rows = S.home[l].map(function (m, i) {
      var base = "home." + l + "." + i + ".";
      return '<div class="sh-item">' + '<input data-p="' + base + 'nombre" value="' + esc(m.nombre) + '" placeholder="' + esc(t("ph_pick")) + '" list="chnames"' +
        (i === S.home[l].length - 1 && !m.nombre.trim() ? " data-focus" : "") + ">" +
        (l === "side" ? '<button class="ib" data-act="item" data-p="' + base + 'nombre" title="' + esc(t("f_image")) + '">' + ICON.pencil + "</button>" : "") +
        '<button class="ib" data-act="del" data-l="' + l + '" data-i="' + i + '" title="' + esc(t("del")) + '">' + ICON.x + "</button></div>";
    }).join("");
    return [t(l === "main" ? "mc" : "sc"), rows + '<button class="btn sm add" data-act="add" data-l="' + l + '">' + ICON.plus + t(l === "main" ? "addMC" : "addSC") + "</button>" + nameList()];
  }
  function lblField(x) { return field(x[1], "lbl." + x[0], { ph: x[1] }); }
  function sheetFor(p) {
    if (p === "sec:lbl_home" || p === "sec:lbl_char") {
      var g = p.slice(8);
      return [t(g === "home" ? "lblHome" : "lblChar"), LBL.filter(function (x) { return x[2] === g; }).map(lblField).join("")];
    }
    if (p.indexOf("lbl.") === 0) { var lx = LBL.filter(function (x) { return "lbl." + x[0] === p; })[0]; return lx ? [lx[1], lblField(lx)] : null; }
    if (p === "new") return [t("newTitle"), '<input id="newname" placeholder="' + esc(t("askName")) + '">' +
      '<button class="btn pri wide" data-act="create">' + t("create") + "</button>", true];
    if (ALIAS[p]) { var a = sheetFor(ALIAS[p]); return a; }
    if (p === "sec:main" || p === "sec:side") return listSheet(p.slice(4));
    if (p === "sec:head") return [t("s_head"), field(t("f_nombre"), "home.nombre") + field(t("f_logo"), "home.logo_imagen", { ph: "Logo.png", hint: t("picHint"), pic: 1 }) +
      field(t("f_derecha"), "home.derecha", { area: true })];
    if (p === "sec:links") return [t("s_links"), field(t("lore"), "home.lore_url") + field(t("wattpad"), "home.wattpad_url") +
      field(t("wpUser"), "home.wattpad_usuario", { ph: wpUser(S.home) })];
    if (p === "sec:cdata") {
      var cc = curChar(), tg = function (v, label) { return '<button class="tog' + (cc.category === v ? " on" : "") + '" data-act="cat" data-v="' + v + '">' + label + "</button>"; };
      return [t("s_data"), field(t("f_name"), "char.name") + '<div class="togs">' + tg("MC", t("catMC")) + tg("SC", t("catSC")) + "</div>" +
        '<div class="two">' + STATS.map(function (k) { return field(t(k), "char." + k); }).join("") + "</div>" +
        rowsField(t("extra"), "char.extra")];
    }
    var m = p.match(/^home\.(main|side)\.(\d+)\./);
    if (m) {
      var l = m[1], i = +m[2], base = "home." + l + "." + i + ".";
      var body = field("", base + "nombre", { ph: t("ph_pick"), list: "chnames" }) + nameList();
      var it0 = S.home[l][i];
      if (it0 && linkPage(it0)) body += '<small class="linkto">' + esc(t("linksTo")) + " " + esc(it0.pagina) + "</small>";
      if (l === "side") body += field(t("f_image"), base + "imagen", { ph: "Portrait.png", hint: t("picHint"), pic: 1 }) + field(t("tag"), base + "etiqueta", { ph: t("ph_tag") });
      body += '<div class="sh-row"><button class="btn sm" data-act="up" data-l="' + l + '" data-i="' + i + '"' + (i === 0 ? " disabled" : "") + ">" + ICON.up + t("up") + "</button>" +
        '<button class="btn sm" data-act="down" data-l="' + l + '" data-i="' + i + '"' + (i === S.home[l].length - 1 ? " disabled" : "") + ">" + ICON.down + t("down") + "</button>" +
        '<button class="btn sm del" data-act="del" data-l="' + l + '" data-i="' + i + '">' + ICON.x + t("del") + "</button></div>";
      return [t(l === "main" ? "mc" : "sc"), body];
    }
    var k = p.split(".")[1];
    switch (p) {
      case "home.nombre": case "home.logo_imagen":
        return [t("f_nombre"), field("", "home.nombre") + field(t("f_logo"), "home.logo_imagen", { ph: "Logo.png", hint: t("picHint"), pic: 1 })];
      case "home.derecha": return [t("f_derecha"), field("", "home.derecha", { area: true })];
      case "home.info": return [t("info"), field("", "home.info", { area: true, ph: t("info_ph") })];
      case "home.por_que": return [t("why"), field("", "home.por_que", { area: true })];
      case "home.lore_url": return [t("lore"), field("", "home.lore_url", { ph: "https://www.wattpad.com/story/…" })];
      case "home.wattpad_url": return ["Wattpad", field(t("wattpad"), "home.wattpad_url") + field(t("wpUser"), "home.wattpad_usuario", { ph: wpUser(S.home) })];
      case "char.name": return [t("f_name"), field("", "char.name")];
      case "char.category":
        var c = curChar(), tog = function (v, label) { return '<button class="tog' + (c.category === v ? " on" : "") + '" data-act="cat" data-v="' + v + '">' + label + "</button>"; };
        return [t("type"), '<div class="togs">' + tog("MC", t("catMC")) + tog("SC", t("catSC")) + "</div>"];
      case "char.image":
        return [t("f_image"), field("", "char.image", { ph: "Portrait.png", hint: t("picHint"), pic: 1 }) +
          '<label class="check"><input type="checkbox" data-act="framed"' + (curChar().framed ? " checked" : "") + "> " + t("f_framed") + "</label>"];
      case "char.appearance": case "char.personality": return [t(k), field("", p, { area: true })];
      case "char.relationships": return [t("rel"), rowsField("", p)];
      case "char.gallery": return [t("gallery"), rowsField("", p)];
    }
    if (STATS.indexOf(k) >= 0) return [t(k), field("", p)];
    if (p === "char.extra") return [t("extra"), rowsField("", p)];
    return null;
  }
  function openSheet(p) {
    var it = sheetFor(p); if (!it) return;
    snap();
    sheetPath = p; sheetHome = JSON.parse(JSON.stringify({ main: S.home.main, side: S.home.side }));
    var sh = $("sheet");
    if (!sh) { sh = document.createElement("div"); sh.id = "sheet"; document.body.appendChild(sh); }
    sh.innerHTML = '<div class="sh-head"><b>' + esc(it[0]) + '</b><button class="ib" data-act="shclose" title="' + t("ok") + '">' + ICON.x + "</button></div>" + it[1] +
      (it[2] ? "" : '<button class="btn pri wide" data-act="shclose">' + t("ok") + ICON.check + "</button>");
    sh.className = "sheet show" + (p.indexOf("sec:") === 0 ? " wide-sh" : "");
    renderBoard();
    var el = sh.querySelector("[data-focus]") || sh.querySelector("input:not([type=checkbox]),textarea");
    if (el) {
      el.focus({ preventScroll: true });
      if (el.setSelectionRange) try { el.setSelectionRange(el.value.length, el.value.length); } catch (x) {}
    }
  }
  function closeSheet() { var sh = $("sheet"); if (sh) sh.className = "sheet"; sheetPath = null; renderBoard(); }
  // open a whole section from the board, and bring the page to it
  function goSec(id) {
    if (id === "lbl_home" || id === "lbl_char") { S.lblView = id.slice(4); save(); refreshPreview(true); }
    openSheet("sec:" + id);
    var f = $("pv"); try { f.contentWindow.postMessage({ go: id }, "*"); } catch (e) {}
  }
  function inList() { return sheetPath === "sec:main" || sheetPath === "sec:side" ? sheetPath : null; }
  // something changed that the card doesn't type itself (add, move, type…): redraw page and card
  var savedT;
  function flashSaved() { var el = $("savedhere"); if (!el) return; el.className = "saved on"; clearTimeout(savedT); savedT = setTimeout(function () { el.className = "saved"; }, 1600); }
  function changed(reopen) { save(); flashSaved(); refreshPreview(true); refreshStatus(); if (reopen) openSheet(reopen); else closeSheet(); }
  function addItem(l) {
    snap();
    S.home[l].push(l === "main" ? { nombre: "", pagina: "" } : { nombre: "", imagen: "", etiqueta: "", pagina: "" });
    changed(sheetPath === "sec:" + l ? sheetPath : "home." + l + "." + (S.home[l].length - 1) + ".nombre");
  }

  /* ---------------- "put it on the wiki" window ---------------- */
  var modalKey = null;
  function showModal(key, needOpen) {
    modalKey = key;
    var m = $("modal");
    if (!m) { m = document.createElement("div"); m.id = "modal"; document.body.appendChild(m); }
    m.className = "modal show";
    m.innerHTML = '<div class="box"><span class="logo">' + TIGER + '</span><h2>' + t("m_title") + "</h2>" +
      '<ol class="steps">' + (needOpen ? '<li><button class="btn sm pri" data-act="again">' + t("m_open") + ICON.out + "</button></li>" : '<li class="ok">' + t("m1") + "</li>") +
      "<li>" + t(TOUCH ? "m2t" : "m2") + "</li><li>" + t("m3") + "</li></ol>" +
      (canRead() ? '<p class="mwait" id="mwait">' + t("mwait") + "</p>" : "") +
      '<button class="btn go big wide" data-act="done">' + t("m_done") + ICON.check + "</button>" +
      '<div class="mrow"><button class="link" data-act="again">' + t("m_again") + ICON.out + '</button><button class="link" data-act="close">' + t("m_cancel") + "</button></div></div>";
  }
  function checkPasted() {
    var k = modalKey; if (!k) return;
    var tg = target(k);
    wikiTexts([tg.title]).then(function (tx) {
      if (modalKey !== k) return;
      if (tx[tg.title] != null && norm(tx[tg.title]) === norm(tg.text)) A.done();
      else { var w = $("mwait"); if (w) { w.textContent = t("notYet"); w.className = "mwait no"; } }
    }, function () {});
  }
  function onBack() { if (modalKey) checkPasted(); if (S.tab === "setup" || !S.live) checkDesign(); }
  function hideModal() { var m = $("modal"); if (m) m.className = "modal"; modalKey = null; }
