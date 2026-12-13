// Panthera tigris — page texts, the home page drawn as HTML, and the page document around it.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
  /* ---------------- page texts (Template:Textos on the wiki) ---------------- */
  // every fixed title/label on the pages; the templates ask {{Textos|key}}. Empty = the original text.
  var LBL = [
    ["archive", "Archive", "home"], ["info", "Info", "home"], ["mc", "Main Character", "home"], ["sc", "Side Character", "home"],
    ["lore", "Lore", "home"], ["lore_hint", "Read on Wattpad", "home"], ["follow", "Follow the author", "home"], ["view", "View profile", "home"],
    ["why", "Why I made this wiki", "home"], ["footer", "A wiki made by its fans.", "home"],
    ["back", "← Back to home", "char"], ["character", "Character", "char"], ["pronouns", "Pronouns", "char"], ["age", "Age", "char"],
    ["height", "Height", "char"], ["birthdate", "Birthdate", "char"], ["powers", "Powers", "char"], ["species", "Species", "char"],
    ["role", "Role", "char"], ["appearance", "Appearance", "char"], ["personality", "Personality", "char"],
    ["relationships", "Relationships", "char"], ["gallery", "Gallery", "char"]
  ];
  // each wiki can bring its own original texts (my-wiki/wiki.json → "texts")
  LBL.forEach(function (x) { if (D.texts && typeof D.texts[x[0]] === "string") x[1] = D.texts[x[0]]; });
  var LDEF = {}; LBL.forEach(function (x) { LDEF[x[0]] = x[1]; });
  function L(k) { var v = S.lbl && String(S.lbl[k] || "").trim(); return h_(v || LDEF[k]); }
  function labelsText() {
    return "<includeonly>{{#switch:{{{1|}}}\n" + LBL.map(function (x) {
      var val = String((S.lbl && S.lbl[x[0]]) || "").replace(/\s*\n\s*/g, " ").trim() || x[1];
      return "| " + x[0] + " = " + v(val);
    }).join("\n") + "\n| #default = {{{2|}}}\n}}</includeonly><noinclude>Fixed titles and labels of the pages. Changed with Panthera tigris (Page texts).</noinclude>";
  }
  // in the "Page texts" tab the page highlights the texts instead of the content
  var LM = false;
  // in the texts tab every fixed text is typed right where it is
  function EL(k) { return LM ? ' data-edit="lbl.' + k + '" data-ink="lbl.' + k + '" data-ph="' + h_(LDEF[k]) + '"' : ""; }
  // canvas marks: data-ink = typed right on the page (plain text only), data-item = can be dragged, data-drop = photos can be dropped
  function plain(x) { return !/\[\[\s*(File|Image|Archivo|Imagen|Fail|Gambar)\s*:|\{\{|\}\}|<|^\s*\*/m.test(String(x || "")); }
  function INK(p, ph, multi) { return LM ? "" : ' data-ink="' + p + '"' + (ph ? ' data-ph="' + h_(ph) + '"' : "") + (multi ? ' data-multi="1"' : ""); }
  function ITEM(list, i, card) { return LM ? "" : ' data-item="' + list + '" data-i="' + i + '" data-card="' + card + '"'; }
  function DROP(p, many) { return LM ? "" : ' data-drop="' + p + '"' + (many ? ' data-many="1"' : ""); }
  function ADD(what, label) { return LM ? "" : '<div class="pv-add" data-edit="add:' + what + '">' + ICON.plus + label + "</div>"; }
  // a long text: typed on the page when it's plain, otherwise the card opens
  function inkBlock(p, raw, ph) { return !LM && plain(raw) ? "<div" + INK(p, ph, 1) + ">" + (String(raw || "").trim() ? blocks(raw) : "") + "</div>" : blocks(raw); }
  function inkLine(p, raw, ph) { return !LM && plain(raw) ? "<span" + INK(p, ph) + ">" + inline(raw) + "</span>" : inline(raw); }

  // data-edit="path" marks what you can tap in the preview to jump to its box
  function E(p) { return LM ? "" : ' data-edit="' + p + '"'; }
  function homePreview(h) {
    var lore = h_(h.lore_url);
    // new (still empty) characters show on the canvas so their name can be typed in place
    var n = 0, mc = h.main.map(function (m, i) {
      if (!m.nombre.trim() && LM) return "";
      var b = "home.main." + i + ".";
      return '<div class="arc-mc"' + E(b + "nombre") + ITEM("home.main", i, b + "nombre") + '><span class="arc-mc-num">' + String(++n).padStart(2, "0") + '</span><span class="arc-mc-nombre"><a href="#"' + INK(b + "nombre", t("ph_pick")) + ">" + h_(m.nombre) + "</a></span></div>";
    }).join("");
    var sc = h.side.map(function (m, i) {
      if (!m.nombre.trim() && LM) return "";
      var b = "home.side." + i + ".";
      return '<div class="arc-sc"' + E(b + "nombre") + ITEM("home.side", i, b + "nombre") + '><div class="arc-sc-retrato"' + DROP(b + "imagen") + ">" + (sideImg(m) ? '<img src="' + h_(fileUrl(sideImg(m))) + '" alt="">' : "") + "</div>" +
        '<div class="arc-sc-nombre"><a href="#"' + INK(b + "nombre", t("ph_pick")) + ">" + h_(m.nombre) + "</a></div>" + (m.etiqueta.trim() ? '<span class="arc-sc-etiqueta"' + INK(b + "etiqueta") + ">" + h_(m.etiqueta) + "</span>" : "") + "</div>";
    }).join("");
    var body =
      '<div class="arc"><div class="arc-bloque arc-header" data-sec="head"><div class="arc-header-logo"><div class="arc-eyebrow"' + EL("archive") + '>' + L("archive") + '</div>' +
      '<div class="arc-logo"' + E(h.logo_imagen.trim() ? "home.logo_imagen" : "home.nombre") + DROP("home.logo_imagen") + '>' + (h.logo_imagen.trim() ? '<img src="' + h_(fileUrl(h.logo_imagen)) + '" width="320" alt="">' : LM ? h_(h.nombre || D.name) : "<span" + INK("home.nombre", D.name) + ">" + h_(h.nombre) + "</span>") + "</div></div>" +
      '<div class="arc-header-divisor"></div><div class="arc-header-derecha"' + E("home.derecha") + '>' + (h.derecha.trim() ? '<div class="arc-header-texto">' + inkLine("home.derecha", h.derecha) + "</div>" : "") +
      '<div class="arc-nav"><a href="#info"' + EL("info") + '>' + L("info") + '</a> <a href="#mc"' + EL("mc") + '>' + L("mc") + '</a> <a href="#sc"' + EL("sc") + '>' + L("sc") +
      '</a> <a href="' + lore + '" target="_blank"' + EL("lore") + '>' + L("lore") + "</a></div></div></div>" +
      '<div class="arc-bloque arc-info" id="info" data-sec="info"' + E("home.info") + '><div class="arc-titulo"' + EL("info") + '>' + L("info") + '</div>' + inkBlock("home.info", h.info, t("info_ph")) + "</div>" +
      '<div class="arc-bloque"><div class="arc-titulo" id="mc" data-sec="main"' + EL("mc") + '>' + L("mc") + "</div>" + mc + (LM ? "" : ADD("main", t("addMC"))) + '<div class="arc-separador"></div>' +
      '<div class="arc-titulo" id="sc" data-sec="side"' + EL("sc") + '>' + L("sc") + '</div><div class="arc-sc-grid">' + sc + "</div>" + (LM ? "" : ADD("side", t("addSC"))) + "</div>" +
      '<div class="arc-final"><div class="arc-final-izq" data-sec="links"><div class="arc-lore"' + E("home.lore_url") + '><a href="' + lore + '" target="_blank"' + EL("lore") + '>↗ ' + L("lore") + ' <span class="arc-lore-hint"' + EL("lore_hint") + '>' + L("lore_hint") + "</span></a></div>" +
      '<div class="arc-bloque arc-wattpad"' + E("home.wattpad_url") + '><a href="' + h_(h.wattpad_url) + '" target="_blank"><span class="arc-eyebrow arc-wattpad-eyebrow"' + EL("follow") + '>' + L("follow") + "</span>" +
      '<span class="arc-wattpad-nombre">Wattpad</span><span class="arc-wattpad-handle">@' + h_(wpUser(h)) + '</span><span class="arc-wattpad-cta"' + EL("view") + '>' + L("view") + " ↗</span></a></div></div>" +
      '<div class="arc-bloque arc-por-que" data-sec="why"' + E("home.por_que") + '><div class="arc-por-que-titulo"' + EL("why") + '>' + L("why") + "</div>" + inkBlock("home.por_que", h.por_que) + "</div></div>" +
      '<div class="arc-pie"><div class="arc-pie-ornamento">✦</div><div class="arc-pie-nombre"' + E("home.nombre") + '>' + (LM ? h_(h.nombre || D.name) : "<span" + INK("home.nombre", D.name) + ">" + h_(h.nombre) + "</span>") + "</div>" +
      '<div class="arc-pie-linea"' + EL("footer") + '>' + L("footer") + "</div>" +
      '<div class="arc-pie-enlaces"><a href="' + lore + '" target="_blank">' + L("lore") + ' ↗</a> <a href="' + h_(h.wattpad_url) + '" target="_blank">Wattpad ↗</a></div></div></div>';
    return previewDoc(body);
  }
  var inkFocus = null;
  function previewDoc(body) {
    var o = { focus: inkFocus }; inkFocus = null;
    return "<!doctype html><html><head><meta charset=\"utf-8\"><style>" + D.commonCss + "\n" + D.designCss +
      // page background as on the live wiki: Fandom's dark theme (black page, links in the theme color)
      "\nhtml{background:#121212}body{margin:0;padding:24px 34px 40px;min-height:100vh;font-family:Nunito,system-ui,sans-serif;background:#121212;color:#E6E6E6}" +
      ".main-container .arc{max-width:656px;margin:0}a{color:#E6C65C}" +
      // the live preview reloads while typing: skip the design's entrance animation so it doesn't flash
      ".arc::before,.arc::after{display:none!important}.arc>div,.arc-logo{animation:none!important}" +
      ".pv-gal{display:flex;flex-wrap:wrap;gap:10px}.pv-gal img{width:120px;height:120px;object-fit:cover;border-radius:8px}" +
      "[data-edit]{cursor:pointer;border-radius:8px;transition:outline-color .15s}[data-edit]:hover{outline:2px dashed #D9667F;outline-offset:4px}" +
      // "+ Add" buttons only exist in the preview, never on the wiki
      ".pv-add{margin:12px 0 4px;padding:10px 14px;border:2px dashed #D9667F;border-radius:12px;color:#D9667F;font:700 15px Nunito,system-ui,sans-serif;text-align:center}" +
      ".pv-add:hover{background:rgba(217,102,127,.12);outline:none!important}" +
      "[data-sec]{scroll-margin-top:18px}.pv-hi{animation:pvhi 1.6s ease}@keyframes pvhi{0%,55%{box-shadow:0 0 0 4px #D9667F}100%{box-shadow:0 0 0 4px rgba(217,102,127,0)}}" + CANVAS_CSS + "</style></head>" +
      '<body class="skin-fandomdesktop"><div class="main-container">' + body + "</div>" +
      "<script>(" + canvasScript + ")(" + JSON.stringify({ focus: o.focus, tips: { move: t("cv_move"), more: t("cv_more"), del: t("cv_del"), up: t("cv_up"), down: t("cv_down"), dup: t("cv_dup"), pic: t("cv_pic"), addPics: t("cv_addPics"), clear: t("cv_clear"), b: t("cv_b"), i: t("cv_i"), link: t("cv_link"), linkPh: t("cv_linkPh"), lok: t("cv_lok"), unlink: t("cv_unlink") }, pages: charList().map(function (c) { return c.title; }), icons: { grip: ICON.grip, more: ICON.pencil, del: ICON.x, up: ICON.up, down: ICON.down, dup: ICON.dup, photo: ICON.photo, noPic: ICON.x, bold: ICON.bold, italic: ICON.italic, link: ICON.link, ok: ICON.check } }).replace(/</g, "\\u003c") + ");<\/script></body></html>";
  }
  // the page as a canvas: what can be typed, dragged and dropped on
  var CANVAS_CSS =
    "[data-ink]{outline:none;border-radius:4px;cursor:text;transition:box-shadow .15s,background .15s;-webkit-user-select:text;user-select:text}" +
    "[data-ink]:hover{box-shadow:0 0 0 2px rgba(217,102,127,.4)}[data-ink]:focus{box-shadow:0 0 0 2px #D9667F;background:rgba(255,255,255,.6)}" +
    "[data-ink]:empty{display:inline-block;min-width:4em}[data-multi]:empty{display:block}[data-ink]:empty::before{content:attr(data-ph);opacity:.45;font-style:italic}" +
    "[data-edit]:has([data-ink]:hover){outline:none!important}" +
    ".cv-bar{position:absolute;z-index:50;display:none;gap:2px;padding:3px;background:#1F1B18;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.35)}" +
    ".cv-bar button{all:unset;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;color:#fff;font:600 14px/1 system-ui,sans-serif;cursor:pointer}" +
    ".cv-bar button:hover{background:rgba(255,255,255,.16)}.cv-bar .cv-grip{cursor:grab;touch-action:none}" +
    ".cv-in{all:unset;box-sizing:border-box;height:28px;width:210px;padding:0 9px;margin-right:2px;border-radius:7px;background:#fff;color:#1F1B18;font:14px system-ui,sans-serif}" +
    ".cv-sep{width:1px;margin:5px 3px;background:rgba(255,255,255,.2)}.cv-bar.h [data-cv=up] svg,.cv-bar.h [data-cv=down] svg{transform:rotate(-90deg)}" +
    ".cv-drag{opacity:.35}.cv-line{position:absolute;z-index:49;height:4px;background:#D9667F;border-radius:3px;pointer-events:none}.cv-line.v{width:4px}" +
    "[data-drop].cv-over{outline:3px dashed #D9667F!important;outline-offset:4px}" +
    ".pv-add{display:flex;align-items:center;justify-content:center;gap:6px}.pv-add svg{width:18px;height:18px}.cv-bar button svg{width:17px;height:17px}";
