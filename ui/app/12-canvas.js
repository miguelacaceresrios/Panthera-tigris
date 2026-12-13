// Panthera tigris — the tool side of the canvas: messages from the page, and starting up.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
  /* ---------------- the page as a canvas ---------------- */
  var inkPath = null;
  function listArr(list) { return /^home\.(main|side)$/.test(list) ? S.home[list.slice(5)] : null; }
  function addRow(p) { snap(); var ls = rowLines(p); if (ls[ls.length - 1].trim()) ls.push(""); setRows(p, ls); changed(p); }
  // typed right on the page: keep it, without redrawing the page under her fingers
  function canvasInk(d) {
    if (d.ink === "focus") { if (sheetPath) closeSheet(); snap(); inkPath = d.p; sheetHome = JSON.parse(JSON.stringify({ main: S.home.main, side: S.home.side })); return; }
    if (d.ink === "blur") {
      inkPath = null;
      // a new character left without a name goes away again
      var m = /^home\.(main|side)\.(\d+)\.nombre$/.exec(d.p), it = m && S.home[m[1]][+m[2]];
      if (it && !it.nombre.trim() && !String(it.imagen || "").trim() && !String(it.etiqueta || "").trim()) { S.home[m[1]].splice(+m[2], 1); save(); refreshPreview(); refreshStatus(); }
      return;
    }
    if (d.ink !== "set" || d.p !== inkPath || typeof d.v !== "string") return;
    var r; try { r = resolve(d.p); } catch (x) { return; }
    if (!r.obj) return;
    r.obj[r.k] = d.v; keepPage(d.p); save(); flashSaved(); refreshStatus();
  }
  function moveItem(list, from, before) {
    var arr = listArr(list), rows = arr ? null : rowLines(list), a = arr || rows;
    if (!(from >= 0 && from < a.length)) return;
    var to = before < 0 ? a.length - 1 : before > from ? before - 1 : before;
    if (to === from) return;
    snap(); var x = a.splice(from, 1)[0]; a.splice(to, 0, x);
    if (rows) setRows(list, rows);
    changed(null);
  }
  function removeItem(list, i) {
    var arr = listArr(list), rows = arr ? null : rowLines(list), a = arr || rows;
    if (!(i >= 0 && i < a.length)) return;
    snap(); a.splice(i, 1); if (rows) setRows(list, rows.length ? rows : [""]);
    changed(null); toast(t("cv_removed"));
  }
  function pickPics(p, many) {
    if (!AUTO) { toast(t("cv_needAuto"), true); openSheet(p); return; }
    var inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*"; inp.multiple = !!many;
    inp.onchange = function () { var fs = [].slice.call(inp.files || []); if (fs.length) uploadPics(p, fs, many); };
    inp.click();
  }
  function clearPic(p) { var r; try { r = resolve(p); } catch (x) { return; } if (!r || !r.obj) return; snap(); r.obj[r.k] = ""; changed(null); }
  function dupItem(list, i) {
    var arr = listArr(list), rows = arr ? null : rowLines(list), a = arr || rows;
    if (!(i >= 0 && i < a.length)) return;
    snap(); a.splice(i + 1, 0, arr ? JSON.parse(JSON.stringify(a[i])) : a[i]); if (rows) setRows(list, rows);
    changed(null);
  }
  function dropPics(p, files, many) {
    if (!AUTO) { toast(t("cv_needAuto"), true); openSheet(p); return; }
    uploadPics(p, files, many);
  }
  // tapped something on the page: open the small card for it; "add:…" adds something new right there
  window.addEventListener("message", function (e) {
    var f = $("pv"), d = e.data;
    if (!f || e.source !== f.contentWindow || !d || typeof d !== "object") return;
    if (typeof d.spy === "string") { spyOn = d.spy; markStrip(); var sb = document.querySelector('#strip .pg[data-s="' + d.spy + '"]'), sr = $("strip");
      if (sb && sr && sr.scrollHeight > sr.clientHeight + 4) { var bt = sb.offsetTop - sr.offsetTop; if (bt < sr.scrollTop || bt + sb.offsetHeight > sr.scrollTop + sr.clientHeight) sr.scrollTo({ top: bt - 8, behavior: "smooth" }); }
      if (sb && sr && sr.scrollWidth > sr.clientWidth + 4) sr.scrollTo({ left: sb.offsetLeft - sr.offsetLeft - 8, behavior: "smooth" });
      return; }
    var p = d.edit;
    if (typeof p === "string") {
      if (p.indexOf("add:") === 0) addThing(p.slice(4) === "pic" ? "picSheet" : p.slice(4));
      else openSheet(p);
      return;
    }
    if (d.ink) return canvasInk(d);
    if (typeof d.move === "string") return moveItem(d.move, +d.from, +d.before);
    if (typeof d.remove === "string") return removeItem(d.remove, +d.i);
    if (typeof d.drop === "string" && d.files && d.files.length) return dropPics(d.drop, [].slice.call(d.files), !!d.many);
    if (typeof d.pick === "string") return pickPics(d.pick, !!d.many);
    if (typeof d.clear === "string") return clearPic(d.clear);
    if (typeof d.dup === "string") return dupItem(d.dup, +d.i);
  });

  render();
  checkAuto();
  // the #pin= link opened in a tab where the tool was already open: no reload, so read it now
  window.addEventListener("hashchange", function () { if (pinFromLink()) checkAuto(); });
  checkDesign();
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") onBack(); });

  // without internet: tell her once, and check the automatic saving again when it's back
  if (window.addEventListener) {
    window.addEventListener("offline", function () { toast(t("offline"), true); });
    window.addEventListener("online", function () { toast(t("online")); checkAuto(); checkDesign(); });
    window.addEventListener("focus", onBack);
  }
  // keep a copy of the tool so it opens without internet (only from the Vercel / GitHub Pages link)
  if (/^https?:$/.test(LOC.protocol || "") && window.navigator && navigator.serviceWorker) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
