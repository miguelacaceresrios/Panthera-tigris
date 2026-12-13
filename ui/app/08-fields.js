// Panthera tigris — boxes to type in and row editors.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
  /* ---------------- path binding (data-p="home.main.0.nombre" / "char.age") ---------------- */
  function resolve(path) {
    var parts = path.split("."), obj = parts[0] === "char" ? curChar() : S[parts[0]];
    for (var i = 1; i < parts.length - 1; i++) obj = obj[parts[i]];
    return { obj: obj, k: parts[parts.length - 1] };
  }
  function getP(path) { var r = resolve(path); return r.obj[r.k]; }

  /* ---------------- UI pieces ---------------- */
  function field(label, path, opts) {
    opts = opts || {};
    var val = esc(getP(path)), ctl;
    if (opts.area) ctl = '<textarea data-p="' + path + '" placeholder="' + esc(opts.ph || "") + '">' + val + "</textarea>";
    else ctl = '<input data-p="' + path + '" value="' + val + '" placeholder="' + esc(opts.ph || "") + '"' + (opts.list ? ' list="' + opts.list + '"' : "") + ">";
    var hint = opts.pic && AUTO ? t("picHintAuto") : opts.hint;
    // text boxes get B / I / link buttons (the wiki's '''bold''', ''italic'', [[link]]); they sit outside the label
    var tools = opts.area && !opts.multi ? '<div class="fmt">' +
      '<button type="button" data-act="fmt" data-f="b" data-p="' + path + '" title="' + esc(t("fmt_b")) + '">' + ICON.bold + "</button>" +
      '<button type="button" data-act="fmt" data-f="i" data-p="' + path + '" title="' + esc(t("fmt_i")) + '">' + ICON.italic + "</button>" +
      '<button type="button" data-act="fmt" data-f="l" data-p="' + path + '" title="' + esc(t("fmt_l")) + '">' + ICON.link + "</button></div>" : "";
    // a small picture under the picture's name, so she sees it's the right one
    var raw = String(getP(path) || "").trim();
    var thumb = opts.pic && !opts.multi ? '<img class="thumb" data-thumb="' + path + '" alt="" src="' + (raw ? esc(fileUrl(raw)) : "") + '"' + (raw ? "" : " hidden") + ">" : "";
    // a long text is one editor box: the B / I / link buttons sit in its top edge
    if (tools) return (label ? '<span class="f-lbl">' + esc(label) + "</span>" : "") +
      '<div class="f"><div class="ed">' + tools + ctl + "</div>" + (hint ? "<small>" + esc(hint) + "</small>" : "") + "</div>";
    return (label && tools ? '<span class="f-lbl">' + esc(label) + "</span>" : "") + tools +
      '<label class="f">' + (label && !tools ? "<span>" + esc(label) + "</span>" : "") + ctl + (hint ? "<small>" + esc(hint) + "</small>" : "") + "</label>" + thumb +
      (opts.pic && AUTO ? '<label class="btn sm pick">' + ICON.photo + t(opts.multi ? "pickPics" : "pickPic") +
        '<input type="file" accept="image/*" data-up="' + path + '"' + (opts.multi ? " multiple" : "") + " hidden></label>" : "");
  }

  /* ---------------- row editors: one line of the wiki text = one row with two boxes ---------------- */
  // Friends & family "Name — sister", More details "Food: pizza", Gallery "Picture.png|caption"
  var ROWK = { "char.relationships": "rel", "char.extra": "extra", "char.gallery": "gal" };
  function splitRow(kind, l) {
    l = String(l || "");
    if (kind === "gal") { var i = l.indexOf("|"); return i < 0 ? [l.trim(), ""] : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }
    if (kind === "extra") { var j = l.indexOf(":"); return j > 0 ? [l.slice(0, j).trim(), l.slice(j + 1).trim()] : ["", l.trim()]; }
    var m = /^(.*?)\s+[—–-]\s+(.*)$/.exec(l);
    var r = m ? [m[1].trim(), m[2].trim()] : /^[—–-]\s+/.test(l) ? ["", l.replace(/^[—–-]\s+/, "").trim()] : [l.trim(), ""];
    // a plain link to a character's page shows as just the name (it's linked again when saving)
    var k = /^\[\[([^\]|]+)\]\]$/.exec(r[0]); if (k) r[0] = k[1].trim();
    return r;
  }
  // names of characters the tool knows get a link to their page
  function isChar(n) { return charList().some(function (c) { return c.title === n; }); }
  function joinRow(kind, a, b) {
    a = String(a || "").trim(); b = String(b || "").replace(/\s*\n\s*/g, " ").trim();
    if (kind === "gal") return a ? (b ? a + "|" + b : a) : "";
    if (kind === "extra") return a ? a + ": " + b : b;
    if (a && !/\[\[/.test(a) && isChar(a)) a = "[[" + a + "]]";
    return a ? (b ? a + " — " + b : a) : (b ? "— " + b : "");
  }
  function rowLines(path) { var raw = String(getP(path) || ""); return raw.trim() ? raw.split("\n") : [""]; }
  function setRows(path, lines) { var r = resolve(path); r.obj[r.k] = lines.join("\n"); }
  function rowsField(label, path) {
    var kind = ROWK[path], lines = rowLines(path);
    var ph = kind === "rel" ? [t("r_who"), t("r_what")] : kind === "extra" ? [t("x_lbl"), t("x_val")] : ["Picture.png", t("g_cap")];
    var rows = lines.map(function (l, i) {
      var r = splitRow(kind, l), last = i === lines.length - 1 && lines.length > 1 && !l.trim();
      return '<div class="row' + (kind === "gal" ? " gal" : "") + '">' +
        (kind === "gal" ? '<img class="rthumb" alt="" src="' + (r[0] ? esc(fileUrl(r[0])) : "") + '"' + (r[0] ? "" : " hidden") + ">" : "") +
        '<input data-rj="0" value="' + esc(r[0]) + '" placeholder="' + esc(ph[0]) + '"' + (kind === "rel" ? ' list="chnames"' : "") + (last ? " data-focus" : "") + ">" +
        '<input data-rj="1" value="' + esc(r[1]) + '" placeholder="' + esc(ph[1]) + '">' +
        '<button class="ib" data-act="rup" data-p="' + path + '" data-i="' + i + '" title="' + esc(t("up")) + '"' + (i === 0 ? " disabled" : "") + ">" + ICON.up + "</button>" +
        '<button class="ib" data-act="rdel" data-p="' + path + '" data-i="' + i + '" title="' + esc(t("del")) + '">' + ICON.x + "</button></div>";
    }).join("");
    return (label ? '<span class="f-lbl">' + esc(label) + "</span>" : "") + '<div class="rows" data-rows="' + path + '">' + rows + "</div>" +
      '<div class="sh-row"><button class="btn sm add" data-act="radd" data-p="' + path + '">' + ICON.plus + t("r_add") + "</button>" +
      (kind === "gal" && AUTO ? '<label class="btn sm pick">' + ICON.photo + t("pickPics") + '<input type="file" accept="image/*" data-up="' + path + '" multiple hidden></label>' : "") + "</div>" +
      (kind === "rel" ? nameList() : "");
  }
  // name suggestions while typing: every character the tool knows
  function nameList() { return '<datalist id="chnames">' + charList().map(function (c) { return '<option value="' + esc(c.title) + '">'; }).join("") + "</datalist>"; }

  function card(title, body) { return '<section class="card"><div class="wc"><h2>' + esc(title) + "</h2>" + body + "</div></section>"; }

  // page header: what you're editing, whether it's on the wiki, and the one big button
  function head(key, title) {
    return '<div class="head card"><h1>' + esc(title) + '</h1><span id="state"></span>' +
      '<span class="saved" id="savedhere" title="' + esc(t("savedTip")) + '">' + ICON.check + t("savedHere") + "</span>" +
      '<button class="btn sm undo" data-act="undolast" id="undobtn" hidden>' + ICON.undo + t("undoLast") + "</button>" +
      '<button class="btn pri big" data-act="publish" data-k="' + key + '">' + t("publish") + ICON.out + "</button>" +
      '<div class="notice" id="notice">' + noticeHtml(pubKey(key)) + "</div></div>";
  }
  // said quietly, like a note: no colored dot
  function stateHtml(key) { var ok = isFresh(key); return '<span class="state' + (ok ? " ok" : "") + '">' + (ok ? ICON.check + t("status_ok") : t("status_no")) + "</span>"; }

  // the wiki page itself is the editor: tap something and a small card opens with just that box
  function stage(doc, foot, strip) {
    var frame = '<iframe id="pv" title="' + t("preview") + '" srcdoc="' + esc(doc) + '"></iframe>';
    return '<section class="card pv stage' + (strip ? " has-strip" : "") + '"><div class="pv-lbl"><span class="hand">' + ICON.tap + "</span><span class=\"hint\">" + t("tapHint") + "</span>" +
      (strip ? '<button class="btn sm addbtn" data-act="addpanel" aria-expanded="false" aria-controls="addp">' + ICON.plus + t("ad_btn") + "</button>" : "") + "</div>" +
      (strip ? '<div class="addp" id="addp" role="dialog" aria-label="' + esc(t("ad_title")) + '" hidden><b class="addp-t">' + t("ad_title") + '</b><div class="addp-g">' + addItems() + "</div></div>" : "") +
      (strip ? '<div class="stage-row"><nav class="strip" id="strip" aria-label="' + esc(t("strip")) + '">' + stripHtml() + "</nav>" + frame + "</div>" : frame) +
      "</section>" + (foot ? '<div class="foot">' + foot + "</div>" : "");
  }
  // what can be added depends on the page you're on
  function addItems() {
    var L = S.tab === "home" ? [["main", ICON.char], ["side", ICON.photo], ["new", ICON.plus]] : [["extra", ICON.text], ["rel", ICON.char], ["pic", ICON.photo], ["new", ICON.plus]];
    return L.map(function (x) {
      return '<button class="addi" data-act="addi" data-w="' + x[0] + '"><span class="addi-ic">' + x[1] + "</span><span><b>" + t("ad_" + x[0]) + "</b><small>" + t("ad_" + x[0] + "D") + "</small></span></button>";
    }).join("");
  }
  function toggleAdd(open) {
    var p = $("addp"), b = document.querySelector(".addbtn"); if (!p || !p.setAttribute) return;
    if (open == null) open = p.hidden; p.hidden = !open; if (open && b && b.offsetParent) p.style.top = (b.offsetTop + b.offsetHeight + 8) + "px"; if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { var f = p.querySelector(".addi"); if (f) f.focus(); }
  }
  function addThing(w) {
    toggleAdd(false);
    if (w === "main" || w === "side") {
      snap(); S.home[w].push(w === "main" ? { nombre: "", pagina: "" } : { nombre: "", imagen: "", etiqueta: "", pagina: "" });
      inkFocus = "home." + w + "." + (S.home[w].length - 1) + ".nombre"; changed(null);
    } else if (w === "rel") addRow("char.relationships");
    else if (w === "extra") addRow("char.extra");
    else if (w === "pic") pickPics("char.gallery", true);
    else if (w === "new") openSheet("new");
    else if (w === "picSheet") openSheet("char.gallery");
  }
  function sampleChar() { var c = curChar(); if (c) return [c, S.cur]; var f = charList()[0]; return [S.chars[f && f.title] || blankChar(f ? f.title : t("sampleName"), "MC"), f ? f.title : t("sampleName")]; }
  function currentDoc() {
    LM = S.tab === "text";
    var doc = S.tab === "home" || (LM && S.lblView === "home") ? homePreview(S.home)
      : LM ? charPreview.apply(null, sampleChar()) : (curChar() ? charPreview(curChar(), S.cur) : "");
    LM = false;
    return doc;
  }
  var pvTimer;
  function refreshPreview(now) {
    clearTimeout(pvTimer);
    pvTimer = setTimeout(function () {
      var f = $("pv"); if (!f) return;
      var y = 0; try { y = f.contentWindow.scrollY; } catch (e) {}
      f.onload = function () { try { f.contentWindow.scrollTo(0, y); } catch (e) {} };
      f.srcdoc = currentDoc();
    }, now ? 0 : 300);
  }
  function refreshStatus() {
    renderBoard();
    var nt = $("notice"); if (nt) nt.innerHTML = noticeHtml(curKey());
    var ub = $("undobtn"); if (ub) ub.hidden = !canUndo();
    var st = $("state"); if (st) st.innerHTML = stateHtml(S.tab === "home" ? "home" : S.tab === "text" ? "labels" : "char");
    renderTabs(); renderPills();
  }
