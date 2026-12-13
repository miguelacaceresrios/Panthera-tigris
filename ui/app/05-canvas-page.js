// Panthera tigris — runs inside the page: typing in place, the floating bar, dragging, photos, links.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
  // runs inside the page: typing in place, the little bar (drag, more, remove), dragging, dropping photos
  function canvasScript(o) {
    var doc = document, post = function (m) { parent.postMessage(m, "*"); }, dragging = false;
    function q(sel) { return [].slice.call(doc.querySelectorAll(sel)); }
    q("[data-ink]").forEach(function (el) { el.setAttribute("contenteditable", "true"); });
    // what's typed, as wiki code: bold is '''…''', italic is ''…'', each paragraph on its own
    function wiki(n) {
      var out = "";
      [].forEach.call(n.childNodes, function (c) {
        if (c.nodeType === 3) { out += c.nodeValue; return; }
        if (c.nodeType !== 1) return;
        var tag = c.tagName; if (tag === "BR") { out += "\n"; return; }
        var x = wiki(c), st = c.style || {};
        if (tag === "A") {
          var hr = c.getAttribute("href") || "", txt = x.trim();
          if (!txt) return;
          if (hr.indexOf("#wl:") === 0) { var pg = hr.slice(4).trim(); out += pg === txt.replace(/'{2,}/g, "") ? "[[" + pg + "]]" : "[[" + pg + "|" + txt + "]]"; }
          else if (/^https?:\/\//.test(hr)) out += "[" + hr + " " + txt + "]";
          else out += x;
          return;
        }
        var mark = function (m) { x = x.replace(/^(\s*)([\s\S]*?)(\s*)$/, function (a, l, mid, r) { return mid ? l + m + mid + m + r : a; }); };
        if (tag === "I" || tag === "EM" || st.fontStyle === "italic") mark("''");
        if (tag === "B" || tag === "STRONG" || /^(bold|[6-9]00)$/.test(st.fontWeight || "")) mark("'''");
        out += /^(DIV|P|LI|UL)$/.test(tag) ? (out && !/\n$/.test(out) ? "\n" : "") + x + "\n" : x;
      });
      return out;
    }
    function val(el) {
      var s = wiki(el).replace(/\u00a0/g, " ").replace(/''''''/g, "");
      return el.getAttribute("data-multi") ? s.split(/\n+/).map(function (l) { return l.trim(); }).filter(Boolean).join("\n\n") : s.replace(/\s*\n\s*/g, " ").trim();
    }
    doc.addEventListener("click", function (e) {
      if (e.target.closest("a")) e.preventDefault();
      if (e.target.closest("[data-ink]") || e.target.closest(".cv-bar")) return;
      var el = e.target.closest("[data-edit]"); if (!el) return;
      e.preventDefault(); post({ edit: el.getAttribute("data-edit") });
    });
    doc.addEventListener("keydown", function (e) {
      var el = e.target.closest && e.target.closest("[data-ink]"); if (!el) return;
      if (e.key === "Escape" || (e.key === "Enter" && !el.getAttribute("data-multi"))) { e.preventDefault(); el.blur(); }
      // the wiki has no underline
      if ((e.ctrlKey || e.metaKey) && (e.key === "u" || e.key === "U")) e.preventDefault();
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); showBar(el); openLink(); }
    });
    doc.addEventListener("paste", function (e) {
      var el = e.target.closest && e.target.closest("[data-ink]"); if (!el || !e.clipboardData) return;
      e.preventDefault(); doc.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
    });
    doc.addEventListener("focusin", function (e) {
      var el = e.target.closest && e.target.closest("[data-ink]"); if (!el) return;
      post({ ink: "focus", p: el.getAttribute("data-ink") }); showBar(el);
    });
    doc.addEventListener("input", function (e) {
      var el = e.target.closest && e.target.closest("[data-ink]"); if (!el) return;
      var p = el.getAttribute("data-ink"), v = val(el);
      // the same text shown twice (the wiki's name in the logo and the footer) follows along
      q('[data-ink="' + p + '"]').forEach(function (o) { if (o !== el) o.textContent = v.replace(/'{2,}/g, ""); });
      post({ ink: "set", p: p, v: v });
    });
    doc.addEventListener("focusout", function (e) {
      var el = e.target.closest && e.target.closest("[data-ink]"); if (!el) return;
      if (!val(el)) el.innerHTML = "";
      post({ ink: "blur", p: el.getAttribute("data-ink") });
      setTimeout(function () { if (!inkNow() && !linking) showBar(null); }, 0);
    });
    // the little bar on what's under the pointer (or being typed): what you can do with that thing, right there
    var bar = doc.createElement("div"); bar.className = "cv-bar";
    doc.body.appendChild(bar);
    var cur = null, curDrop = null, tp = o.tips;
    function B(cv, icon, tip) { return '<button data-cv="' + cv + '" title="' + tip + '" aria-label="' + tip + '">' + o.icons[icon] + "</button>"; }
    function inkNow() { var x = doc.activeElement; return x && x.closest ? x.closest("[data-ink]") : null; }
    function isGrid(items) { var l = {}; items.forEach(function (x) { l[Math.round(x.getBoundingClientRect().left)] = 1; }); return Object.keys(l).length > 1; }
    // a link: remember the words picked, ask where it goes, put it back on them
    var linking = null, pages = doc.createElement("datalist"); pages.id = "cv-pages";
    pages.innerHTML = (o.pages || []).map(function (p) { return '<option value="' + String(p).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;") + '">'; }).join("");
    doc.body.appendChild(pages);
    function openLink() {
      var el = inkNow(), sel = getSelection(); if (!el || !sel.rangeCount) return;
      var rg = sel.getRangeAt(0).cloneRange(), node = rg.commonAncestorContainer, a = (node.nodeType === 1 ? node : node.parentNode).closest("a");
      if (a && !el.contains(a)) a = null;
      linking = { el: el, rg: rg, a: a };
      var now = a ? a.getAttribute("href") || "" : "";
      bar.innerHTML = '<input class="cv-in" list="cv-pages" placeholder="' + tp.linkPh + '" aria-label="' + tp.link + '">' + B("lok", "ok", tp.lok) + (a ? B("unlink", "noPic", tp.unlink) : "");
      var inp = bar.querySelector("input"); inp.value = now.indexOf("#wl:") === 0 ? now.slice(4) : now; inp.focus(); inp.select();
      var r = el.getBoundingClientRect();
      bar.style.left = Math.max(4, Math.min(r.right + scrollX - bar.offsetWidth + 8, innerWidth + scrollX - bar.offsetWidth - 4)) + "px";
    }
    function backToText() { var L = linking; linking = null; if (!L) return null; L.el.focus(); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(L.rg); return L; }
    function putLink(v) {
      var L = backToText(); if (!L) return; v = String(v || "").trim();
      if (v) {
        var href = /^(https?:\/\/|www\.)/i.test(v) ? (/^www\./i.test(v) ? "https://" + v : v) : "#wl:" + v.replace(/[\[\]{}|<>#]/g, "").trim();
        var esc = function (x) { return x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
        if (L.a) { L.a.setAttribute("href", href); L.el.dispatchEvent(new Event("input", { bubbles: true })); }
        else if (L.rg.collapsed) doc.execCommand("insertHTML", false, '<a href="' + esc(href) + '">' + esc(href.indexOf("#wl:") === 0 ? href.slice(4) : v) + "</a>&nbsp;");
        else doc.execCommand("createLink", false, href);
      }
      showBar(L.el);
    }
    function dropLink() {
      var L = backToText(); if (!L) return;
      if (L.a) { var r = doc.createRange(); r.selectNodeContents(L.a); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); doc.execCommand("unlink"); }
      showBar(L.el);
    }
    bar.addEventListener("keydown", function (e) {
      if (!e.target.classList || !e.target.classList.contains("cv-in")) return;
      if (e.key === "Enter") { e.preventDefault(); putLink(e.target.value); }
      if (e.key === "Escape") { e.preventDefault(); var L = backToText(); if (L) showBar(L.el); }
      e.stopPropagation();
    });
    function showBar(el) {
      if (dragging || linking) return;
      var ink = inkNow(), it = el && el.closest ? el.closest("[data-item]") : null;
      var dr = ink ? null : el && el.closest ? (el.closest("[data-drop]") || (it && it.querySelector("[data-drop]"))) : null;
      if (ink) it = ink.closest("[data-item]");
      cur = it || null; curDrop = dr || null;
      var anchor = cur || ink || curDrop;
      if (!anchor) { bar.style.display = "none"; return; }
      var h = [], grid = false;
      if (ink) h.push(B("b", "bold", tp.b) + B("i", "italic", tp.i) + B("link", "link", tp.link));
      if (curDrop) {
        var many = !!curDrop.getAttribute("data-many"), has = !many && !cur && [].some.call(curDrop.querySelectorAll("img"), function (x) { return !!x.getAttribute("src"); });
        h.push(B("pic", "photo", many ? tp.addPics : tp.pic) + (has ? B("clear", "noPic", tp.clear) : "") + (!cur && curDrop.closest("[data-edit]") ? B("more", "more", tp.more) : ""));
      }
      if (cur) {
        var list = cur.getAttribute("data-item"), all = q('[data-item="' + list + '"]'), k = all.indexOf(cur); grid = isGrid(all);
        h.push('<button class="cv-grip" title="' + tp.move + '" aria-label="' + tp.move + '">' + o.icons.grip + "</button>" +
          (k > 0 ? B("up", "up", tp.up) : "") + (k < all.length - 1 ? B("down", "down", tp.down) : "") +
          (/^char\.(relationships|extra)$/.test(list) ? B("dup", "dup", tp.dup) : "") + B("more", "more", tp.more) + B("del", "del", tp.del));
      }
      bar.className = "cv-bar" + (grid ? " h" : ""); bar.innerHTML = h.join('<i class="cv-sep"></i>'); bar.style.display = "flex";
      var r = anchor.getBoundingClientRect(), above = ink && !cur;
      bar.style.left = Math.max(4, Math.min(r.right + scrollX - bar.offsetWidth + 8, innerWidth + scrollX - bar.offsetWidth - 4)) + "px";
      bar.style.top = Math.max(4, r.top + scrollY - (above ? bar.offsetHeight + 8 : 18)) + "px";
    }
    function hoverAt(e) {
      if (!e.target.closest || e.target.closest(".cv-bar") || inkNow()) return;
      var el = e.target.closest("[data-item]") || e.target.closest("[data-drop]");
      if (e.type === "mousemove" && bar.style.display === "flex" && (el === cur || el === curDrop || (el && el.closest("[data-item]") === cur))) return;
      showBar(el);
    }
    // also on a plain move: after the page is drawn again the pointer may already be on something
    doc.addEventListener("mouseover", hoverAt);
    doc.addEventListener("mousemove", hoverAt);
    // pressing the bar keeps the cursor (and the selected words) where they were
    bar.addEventListener("mousedown", function (e) { if (!e.target.classList.contains("cv-in")) e.preventDefault(); });
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cv]"); if (!b) return; var a = b.getAttribute("data-cv");
      if (a === "link") return openLink();
      if (a === "lok") return putLink(bar.querySelector(".cv-in").value);
      if (a === "unlink") return dropLink();
      if (a === "b" || a === "i") { try { doc.execCommand("styleWithCSS", false, false); } catch (x) {} doc.execCommand(a === "b" ? "bold" : "italic"); return; }
      if (a === "pic" && curDrop) return post({ pick: curDrop.getAttribute("data-drop"), many: !!curDrop.getAttribute("data-many") });
      if (a === "clear" && curDrop) return post({ clear: curDrop.getAttribute("data-drop") });
      if (!cur) { var ed = curDrop && curDrop.closest("[data-edit]"); if (a === "more" && ed) post({ edit: ed.getAttribute("data-edit") }); return; }
      var list = cur.getAttribute("data-item"), i = +cur.getAttribute("data-i"), all = q('[data-item="' + list + '"]'), k = all.indexOf(cur);
      if (a === "more") post({ edit: cur.getAttribute("data-card") });
      else if (a === "del") post({ remove: list, i: i });
      else if (a === "up" && k > 0) post({ move: list, from: i, before: +all[k - 1].getAttribute("data-i") });
      else if (a === "down" && k < all.length - 1) post({ move: list, from: i, before: all[k + 2] ? +all[k + 2].getAttribute("data-i") : -1 });
      else if (a === "dup") post({ dup: list, i: i });
    });
    bar.addEventListener("pointerdown", function (e) {
      var grip = e.target.closest(".cv-grip");
      if (!grip || !cur) return; e.preventDefault();
      var it = cur, list = it.getAttribute("data-item"), items = q('[data-item="' + list + '"]');
      var grid = isGrid(items), before = it, line = doc.createElement("div");
      line.className = "cv-line" + (grid ? " v" : ""); doc.body.appendChild(line);
      dragging = true; it.classList.add("cv-drag"); bar.style.opacity = "0";
      try { grip.setPointerCapture(e.pointerId); } catch (x) {}
      function move(ev) {
        var px = ev.clientX, py = ev.clientY, k = 0;
        for (; k < items.length; k++) {
          var r = items[k].getBoundingClientRect();
          var after = py > r.bottom || (py >= r.top && (grid ? px > (r.left + r.right) / 2 : py > (r.top + r.bottom) / 2));
          if (!after) break;
        }
        before = items[k] || null;
        var rr = (before || items[items.length - 1]).getBoundingClientRect();
        if (grid) line.style.cssText = "left:" + ((before ? rr.left - 6 : rr.right + 2) + scrollX) + "px;top:" + (rr.top + scrollY) + "px;height:" + rr.height + "px";
        else line.style.cssText = "left:" + (rr.left + scrollX) + "px;top:" + ((before ? rr.top - 5 : rr.bottom + 1) + scrollY) + "px;width:" + rr.width + "px";
        if (py < 50) scrollBy(0, -14); else if (py > innerHeight - 50) scrollBy(0, 14);
      }
      var done = false;
      function up() {
        if (done) return; done = true;
        doc.removeEventListener("pointermove", move); doc.removeEventListener("pointerup", up); doc.removeEventListener("pointercancel", up);
        line.remove(); it.classList.remove("cv-drag"); bar.style.opacity = ""; dragging = false; showBar(null);
        post({ move: list, from: +it.getAttribute("data-i"), before: before ? +before.getAttribute("data-i") : -1 });
      }
      // the whole page listens, so the drag ends wherever the finger or mouse lets go
      doc.addEventListener("pointermove", move); doc.addEventListener("pointerup", up); doc.addEventListener("pointercancel", up);
      move(e);
    });
    // photos dragged from the computer onto a picture spot
    var over = null;
    function mark(d) { if (over && over !== d) over.classList.remove("cv-over"); over = d; if (d) d.classList.add("cv-over"); }
    doc.addEventListener("dragover", function (e) {
      e.preventDefault(); var d = e.target.closest && e.target.closest("[data-drop]"); mark(d);
      if (e.dataTransfer) e.dataTransfer.dropEffect = d ? "copy" : "none";
    });
    doc.addEventListener("dragleave", function (e) { if (!e.relatedTarget) mark(null); });
    doc.addEventListener("drop", function (e) {
      e.preventDefault(); var d = e.target.closest && e.target.closest("[data-drop]"); mark(null); if (!d || !e.dataTransfer) return;
      var fs = [].slice.call(e.dataTransfer.files || []); if (!fs.length) return;
      post({ drop: d.getAttribute("data-drop"), many: !!d.getAttribute("data-many"), files: d.getAttribute("data-many") ? fs : fs.slice(0, 1) });
    });
    var spyT, spied = "";
    addEventListener("scroll", function () {
      clearTimeout(spyT); spyT = setTimeout(function () {
        var at = "", line = innerHeight * 0.35;
        q("[data-sec]").forEach(function (el) { if (el.getBoundingClientRect().top < line) at = el.getAttribute("data-sec"); });
        if (!at) { var f0 = q("[data-sec]")[0]; at = f0 ? f0.getAttribute("data-sec") : ""; }
        if (at !== spied) { spied = at; post({ spy: at }); }
      }, 80);
    }, { passive: true });
    window.addEventListener("message", function (e) {
      var g = e.data && e.data.go; if (!g) return; var el = doc.querySelector("[data-sec=" + g + "]"); if (!el) return;
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - 18, behavior: "smooth" }); el.classList.remove("pv-hi"); void el.offsetWidth; el.classList.add("pv-hi");
    });
    // a character just added: put the cursor on their name
    if (o.focus) {
      var f = doc.querySelector('[data-ink="' + o.focus + '"]');
      if (f) { f.scrollIntoView({ block: "center" }); f.focus(); }
    }
  }
