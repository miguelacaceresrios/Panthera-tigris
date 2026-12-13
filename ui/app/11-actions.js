// Panthera tigris — what each button does.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
  /* ---------------- actions ---------------- */
  function toast(m, bad) { var e = $("toast"); e.textContent = m; e.className = "toast show" + (bad ? " bad" : ""); clearTimeout(e._h); e._h = setTimeout(function () { e.className = "toast"; }, 2600); }
  function copyText(text) {
    var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} ta.remove();
    if (!ok && navigator.clipboard) navigator.clipboard.writeText(text).then(null, function () { toast(t("fail"), true); });
  }
  function copyOpen(key) { var tg = target(key); copyText(tg.text); window.open(editUrl(tg.title), "_blank", "noopener"); }

  var A = {
    tab: function (el) { S.tab = el.getAttribute("data-tab"); save(); render(); },
    lang: function (el) { S.lang = el.getAttribute("data-v") || "en"; save(); render(); },
    del: function (el) { snap(); S.home[el.getAttribute("data-l")].splice(+el.getAttribute("data-i"), 1); changed(inList()); },
    add: function (el) { addItem(el.getAttribute("data-l")); },
    sec: function (el) { goSec(el.getAttribute("data-s")); },
    item: function (el) { openSheet(el.getAttribute("data-p")); },
    up: function (el) {
      snap(); var l = el.getAttribute("data-l"), a = S.home[l], i = +el.getAttribute("data-i"); var x = a[i]; a[i] = a[i - 1]; a[i - 1] = x;
      changed("home." + l + "." + (i - 1) + ".nombre");
    },
    down: function (el) {
      snap(); var l = el.getAttribute("data-l"), a = S.home[l], i = +el.getAttribute("data-i"); if (i >= a.length - 1) return;
      var x = a[i]; a[i] = a[i + 1]; a[i + 1] = x;
      changed("home." + l + "." + (i + 1) + ".nombre");
    },
    radd: function (el) { var p = el.getAttribute("data-p"); snap(); var ls = rowLines(p); ls.push(""); setRows(p, ls); changed(sheetPath); },
    rdel: function (el) {
      var p = el.getAttribute("data-p"), i = +el.getAttribute("data-i"); snap();
      var ls = rowLines(p); ls.splice(i, 1); setRows(p, ls); changed(sheetPath);
    },
    rup: function (el) {
      var p = el.getAttribute("data-p"), i = +el.getAttribute("data-i"); if (!i) return; snap();
      var ls = rowLines(p), x = ls[i]; ls[i] = ls[i - 1]; ls[i - 1] = x; setRows(p, ls); changed(sheetPath);
    },
    shclose: closeSheet,
    undolast: undoLast,
    // wrap the selected words (or a placeholder) in the wiki's marks
    fmt: function (el) {
      var p = el.getAttribute("data-p"), f = el.getAttribute("data-f");
      var ta = document.querySelector('textarea[data-p="' + p + '"]'); if (!ta) return;
      var m = f === "b" ? ["'''", "'''"] : f === "i" ? ["''", "''"] : ["[[", "]]"];
      var a = ta.selectionStart, b = ta.selectionEnd, mid = ta.value.slice(a, b) || t("fmt_text");
      ta.value = ta.value.slice(0, a) + m[0] + mid + m[1] + ta.value.slice(b);
      var r = resolve(p); r.obj[r.k] = ta.value; save(); refreshStatus(); refreshPreview();
      ta.focus(); ta.setSelectionRange(a + m[0].length, a + m[0].length + mid.length);
    },
    takewiki: function (el) {
      var pk = el.getAttribute("data-pk"), r = S.remote[pk]; if (!r) return;
      snap(); adopt(pk, { text: r.text, timestamp: r.ts, revid: r.rev }); save(); redraw(); toast(t("tookWiki"));
    },
    keepmine: function (el) {
      // her version wins: the next save replaces the wiki's
      var pk = el.getAttribute("data-pk"), r = S.remote[pk]; if (!r) return;
      S.base[pk] = { ts: r.ts, rev: r.rev }; delete S.remote[pk]; save(); redraw();
    },
    publish: function (el) {
      var k = el.getAttribute("data-k");
      if (offline()) { toast(t("offline"), true); return; }
      if (!AUTO) { copyOpen(k); showModal(k); return; }
      var tg = target(k), pk = pubKey(k), label = el.textContent;
      if (S.remote[pk]) { toast(t("n_first"), true); return; }
      el.disabled = true; el.textContent = t("sending");
      editPage(pk, tg.title, tg.text).then(function () {
        S.pub[pk] = hash(tg.text); if (k === "labels") markLabels(); save(); el.disabled = false; el.textContent = label; refreshStatus(); toast(t("saved"));
      }, function (e) {
        el.disabled = false; el.textContent = label;
        if (e.code === "conflict") { toast(t("n_conflict"), true); return; }
        toast(t("autoFail"), true); showModal(k, true);
      });
    },
    puball: function (el) {
      if (offline()) { toast(t("offline"), true); return; }
      el.disabled = true; el.textContent = t("sending");
      saveAll(pending(), function (it) { S.pub[it.pk] = hash(it.text); if (it.pk === "labels") markLabels(); save(); })
        .then(function () { refreshStatus(); toast(t("allSaved")); }, function () { refreshStatus(); toast(t("autoFail2"), true); });
    },
    // helper: type the PIN here instead of using the #pin= link
    setpin: function () {
      pin = ($("pinbox").value || "").trim(); try { localStorage.setItem(PIN_KEY, pin); } catch (e) {}
      autoWhy = ""; checkAuto(); render();
    },
    // helper: log in to the wiki without changing anything, show the exact answer
    acheck: function (el) {
      var out = $("acheck"); el.disabled = true; out.className = "acheck"; out.textContent = t("testing");
      api({ action: "check" }).then(function (j) {
        el.disabled = false; out.className = "acheck ok"; out.innerHTML = ICON.check + esc(t("testOk") + " " + j.user);
      }, function (e) {
        el.disabled = false; out.className = "acheck bad"; out.innerHTML = ICON.x + esc(e.detail || e.message);
      });
    },
    sall: function (el) {
      if (offline()) { toast(t("offline"), true); return; }
      el.disabled = true; el.textContent = t("sending");
      var list = D.steps.map(function (st, i) { return { i: i, pk: i === LBL_STEP ? "labels" : "", title: st.title, text: stepText(i) }; }).filter(function (x) { return setupState(x.i) !== "ok"; });
      saveAll(list, function (x) { markStep(x.i, x.text); if (x.i === LBL_STEP) markLabels(); save(); })
        .then(function () { render(); toast(t("allDone")); }, function () { render(); toast(t("autoFail2"), true); });
    },
    again: function () { if (modalKey) { copyOpen(modalKey); toast(t("copied")); } },
    done: function () { var k = modalKey; S.pub[pubKey(k)] = hash(target(k).text); if (k === "labels") markLabels(); save(); hideModal(); refreshStatus(); toast(t("saved")); },
    close: hideModal,
    undo: function () { if (!confirm(t("confirmUndo"))) return; snap(); S.home = parseHome(D.homeText); save(); render(); },
    sel: function (el) { S.cur = el.getAttribute("data-c"); save(); render(); syncPage("char:" + S.cur); },
    cat: function (el) {
      snap(); var c = curChar(), to = el.getAttribute("data-v"); c.category = to;
      // a character made here follows its category between the two home lists
      if (c.created && (to === "MC" || to === "SC")) {
        var n = S.cur, from = to === "MC" ? "side" : "main", into = to === "MC" ? "main" : "side";
        var i = S.home[from].map(function (m) { return String(m.pagina || m.nombre).trim(); }).indexOf(n);
        if (i >= 0) { var m = S.home[from].splice(i, 1)[0]; S.home[into].push(into === "main" ? { nombre: m.nombre, pagina: m.pagina || "" } : { nombre: m.nombre, imagen: "", etiqueta: "", pagina: m.pagina || "" }); }
      }
      changed(sheetPath || "char.category");
    },
    framed: function (el) { snap(); curChar().framed = el.checked ? "yes" : ""; save(); refreshPreview(); refreshStatus(); },
    newchar: function () { openSheet("new"); },
    addpanel: function () { toggleAdd(); },
    addi: function (el) { addThing(el.getAttribute("data-w")); },
    create: function () {
      // page names can't have these characters
      var n = ($("newname").value || "").replace(/[:#<>\[\]{}|]/g, "").trim(); if (!n) return;
      snap(); S.hidden = S.hidden.filter(function (x) { return x !== n; });
      if (!S.chars[n]) { S.chars[n] = blankChar(n, "MC"); S.chars[n].created = 1; }
      if (!onHome(n)) S.home[S.chars[n].category === "SC" ? "side" : "main"].push(S.chars[n].category === "SC" ? { nombre: n, imagen: "", etiqueta: "", pagina: "" } : { nombre: n, pagina: "" });
      S.cur = n; save(); render(); goSec("cdata");
    },
    rmchar: function () {
      if (!confirm(t("confirmRemove"))) return; snap();
      var n = S.cur, off = function (m) { return String(m.pagina || m.nombre || "").trim() !== n; };
      S.home.main = S.home.main.filter(off); S.home.side = S.home.side.filter(off);
      delete S.chars[n]; if (S.hidden.indexOf(n) < 0) S.hidden.push(n);
      S.cur = null; save(); render(); toast(t("cv_removed"));
    },
    scopy: function (el) { var i = +el.getAttribute("data-i"), s = D.steps[i]; copyText(stepText(i)); window.open(s.url, "_blank", "noopener"); toast(t("copied")); },
    sdone: function (el) { var i = +el.getAttribute("data-i"); markStep(i, stepText(i)); if (i === LBL_STEP) markLabels(); save(); render(); }
  };

  document.addEventListener("click", function (e) {
    if (e.target.id === "modal") return hideModal();
    var ap = $("addp"); if (ap && !ap.hidden && e.target.closest && !e.target.closest("#addp") && !e.target.closest(".addbtn")) toggleAdd(false);
    var el = e.target.closest("[data-act]"); if (!el || el.disabled) return;
    A[el.getAttribute("data-act")](el);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { hideModal(); closeSheet(); toggleAdd(false); }
    if ((e.ctrlKey || e.metaKey) && e.key === "z" && e.target && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName || "")) { e.preventDefault && e.preventDefault(); undoLast(); }
    if (e.key === "Enter" && e.target && e.target.id === "newname") A.create();
  });

  // pictures: big ones are made smaller first so they fit; then they go to the wiki and the name is filled in
  var PIC_EXT = { "image/png": "png", "image/jpeg": "jpg", "image/gif": "gif", "image/webp": "webp" };
  // the wiki only takes simple names: accents go, odd symbols go, and an empty one becomes Picture-date
  function picName(name, ext) {
    var stem = String(name || "").replace(/\.[^.]*$/, "");
    if (stem.normalize) stem = stem.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    stem = stem.replace(/[^\w\-. ()]/g, " ").replace(/\s+/g, " ").replace(/^[\s.\-]+|[\s.\-]+$/g, "").slice(0, 100);
    if (!stem) { var d = new Date(); stem = "Picture-" + d.toISOString().slice(0, 19).replace(/[T:]/g, "-"); }
    return stem.charAt(0).toUpperCase() + stem.slice(1) + "." + ext;
  }
  function prepImage(file) {
    return new Promise(function (ok, bad) {
      var rd = new FileReader();
      rd.onerror = bad;
      rd.onload = function () {
        var url = rd.result, ext = PIC_EXT[file.type];
        if (ext && file.size <= 2800000) return ok({ name: picName(file.name, ext), data: url.split(",")[1] });
        // too big, or a kind the wiki won't take (like iPhone HEIC): redraw it as a JPG
        var im = new Image(); im.onerror = function () { bad({ code: "type" }); };
        im.onload = function () {
          var k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement("canvas");
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
          ok({ name: picName(file.name, "jpg"), data: c.toDataURL("image/jpeg", 0.88).split(",")[1] });
        };
        im.src = url;
      };
      rd.readAsDataURL(file);
    });
  }
  function uploadPics(p, files, multi) {
    var names = [];
    if (!files.length) return;
    toast(t("uploading"));
    function put() {
      if (!names.length) return;
      var r = resolve(p); snap();
      r.obj[r.k] = multi ? String(r.obj[r.k] || "").split("\n").map(function (l) { return l.trim(); }).concat(names).filter(Boolean).join("\n") : names[0];
      changed(sheetPath);
    }
    (function next(i) {
      if (i >= files.length) { put(); toast(t("upOk")); return; }
      prepImage(files[i]).then(function (img) { return api({ action: "upload", name: img.name, data: img.data }); })
        // one failed: the ones that did upload stay
        .then(function (j) { names.push(j.name); next(i + 1); }, function (e) { put(); toast(t(e && e.code === "type" ? "upType" : "upFail"), true); });
    })(0);
  }
  document.addEventListener("change", function (e) {
    var p = e.target.getAttribute && e.target.getAttribute("data-up"); if (!p) return;
    uploadPics(p, [].slice.call(e.target.files || []), e.target.multiple);
  });
  document.addEventListener("input", function (e) {
    var box = e.target.closest && e.target.getAttribute("data-rj") != null && e.target.closest("[data-rows]");
    if (box) {
      var rp = box.getAttribute("data-rows"), kind = ROWK[rp];
      setRows(rp, [].map.call(box.querySelectorAll(".row"), function (row) {
        var ins = row.querySelectorAll("input"); return joinRow(kind, ins[0].value, ins[1].value);
      }));
      save(); flashSaved(); refreshStatus(); refreshPreview();
      var im = e.target.parentNode.querySelector(".rthumb");
      if (im && e.target.getAttribute("data-rj") === "0") { var fn = e.target.value.trim(); im.hidden = !fn; im.src = fn ? fileUrl(fn) : ""; }
      return;
    }
    var p = e.target.getAttribute && e.target.getAttribute("data-p"); if (!p) return;
    var r = resolve(p); r.obj[r.k] = e.target.value; keepPage(p); save(); flashSaved(); refreshStatus(); refreshPreview();
    var th = document.querySelector && document.querySelector('[data-thumb="' + p + '"]');
    if (th) { var nm = e.target.value.trim(); th.hidden = !nm; th.src = nm ? fileUrl(nm) : ""; }
  });
