// Panthera tigris — reading and writing wiki code; the home page as data.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
  /* ---------------- wikitext helpers ---------------- */
  function strip(s) { return String(s || "").replace(/^﻿/, "").replace(/<!--[\s\S]*?-->/g, ""); }
  function findTpl(text, name) {
    var i = text.indexOf("{{" + name); if (i < 0) return null;
    var d = 0;
    for (var j = i; j < text.length - 1; j++) {
      if (text[j] === "{" && text[j + 1] === "{") { d++; j++; }
      else if (text[j] === "}" && text[j + 1] === "}") { d--; j++; if (d === 0) return text.slice(i + 2, j - 1); }
    }
    return null;
  }
  // <gallery>, <nowiki>…: one block, like on the wiki. A "|" inside them (a picture's caption) doesn't split the template
  var EXT = /^<(gallery|nowiki|pre|ref|poem|tabber|syntaxhighlight|source|math|templatestyles)\b[^>]*>/i;
  function extEnd(s, i) {
    var m = EXT.exec(s.slice(i, i + 300)); if (!m) return -1;
    if (/\/\s*>$/.test(m[0])) return i + m[0].length;
    var close = s.toLowerCase().indexOf("</" + m[1].toLowerCase(), i + m[0].length);
    if (close < 0) return s.length;
    var gt = s.indexOf(">", close);
    return gt < 0 ? s.length : gt + 1;
  }
  function splitTop(s) {
    var out = [], cur = "", d = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s[i], n = s[i + 1];
      if (c === "<") { var e = extEnd(s, i); if (e > 0) { cur += s.slice(i, e); i = e - 1; continue; } }
      if ((c === "{" && n === "{") || (c === "[" && n === "[")) { d++; cur += c + n; i++; continue; }
      if ((c === "}" && n === "}") || (c === "]" && n === "]")) { d--; cur += c + n; i++; continue; }
      if (c === "|" && d === 0) { out.push(cur); cur = ""; continue; }
      cur += c;
    }
    out.push(cur); return out;
  }
  function params(inner) {
    var parts = splitTop(inner || ""), o = {};
    for (var i = 1; i < parts.length; i++) {
      var k = parts[i].indexOf("=");
      if (k > 0) o[parts[i].slice(0, k).trim()] = parts[i].slice(k + 1).trim();
    }
    return o;
  }
  function items(s, name) {
    var out = [], re = new RegExp("\\{\\{" + name + "\\|((?:[^{}]|\\{\\{!\\}\\})*)\\}\\}", "g"), m;
    while ((m = re.exec(s || ""))) out.push(unAll(params("x|" + m[1])));
    return out;
  }
  // back from wiki code to what the person typed: {{!}} is a "|", and the stray-brace codes v() writes
  function un(x) { return String(x).replace(/\{\{!\}\}/g, "|").replace(/&#123;/g, "{").replace(/&#125;/g, "}").replace(/&#91;/g, "[").replace(/&#93;/g, "]"); }
  function unAll(o) { Object.keys(o).forEach(function (k) { o[k] = un(o[k]); }); return o; }
  // a "|" typed by the user would break the template, unless it's inside [[link|text]]
  // stray {{ }} [[ ]] (ones that don't pair up) would break it too, so they're written as plain characters
  var STRAY = { "{": "&#123;", "}": "&#125;", "[": "&#91;", "]": "&#93;" };
  function v(s) {
    s = String(s || "").trim();
    var tok = [], st = [], i, c, n;
    for (i = 0; i < s.length; i++) {
      c = s[i]; n = s[i + 1];
      if ((c === "{" || c === "[") && n === c) { st.push(tok.length); tok.push({ t: c + c, ok: false }); i++; }
      else if ((c === "}" || c === "]") && n === c) {
        var want = c === "}" ? "{{" : "[[", k = st.length && tok[st[st.length - 1]].t === want ? st.pop() : -1;
        tok.push({ t: c + c, ok: k >= 0 }); if (k >= 0) tok[k].ok = true; i++;
      } else tok.push({ t: c });
    }
    var o = "", d = 0;
    tok.forEach(function (x) {
      if (x.t.length === 2) {
        if (!x.ok) { o += STRAY[x.t[0]] + STRAY[x.t[0]]; return; }
        d += (x.t[0] === "{" || x.t[0] === "[") ? 1 : -1; o += x.t; return;
      }
      o += (x.t === "|" && d === 0) ? "{{!}}" : x.t;
    });
    return o;
  }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return String(h >>> 0); }

  /* ---------------- home page ---------------- */
  function parseHome(text) {
    var p = params(findTpl(strip(text), "Portada") || "");
    ["nombre", "logo_imagen", "derecha", "info", "lore_url", "wattpad_url", "wattpad_usuario", "por_que"].forEach(function (k) { if (p[k] != null) p[k] = un(p[k]); });
    return {
      nombre: p.nombre || "", logo_imagen: p.logo_imagen || "", derecha: p.derecha || "", info: p.info || "",
      main: items(p.main, "EntradaMC").map(function (x) { return { nombre: x.nombre || "", pagina: x.pagina || "" }; }),
      side: items(p.side, "TarjetaSC").map(function (x) { return { nombre: x.nombre || "", imagen: x.imagen || "", etiqueta: x.etiqueta || "", pagina: x.pagina || "" }; }),
      lore_url: p.lore_url || "", wattpad_url: p.wattpad_url || "", wattpad_usuario: p.wattpad_usuario || "", por_que: p.por_que || ""
    };
  }
  function sideImg(m) { var c = S.chars[String(m.pagina || m.nombre || "").trim()]; return String(m.imagen || "").trim() || (c && String(c.image || "").trim()) || ""; }
  function linkPage(m) { var p = String(m.pagina || "").trim(); return p && p !== String(m.nombre || "").trim(); }
  function homeText(h) {
    var L = ["__NOTOC__ __NOEDITSECTION__", "{{Portada",
      "| nombre      = " + v(h.nombre), "| logo_imagen = " + v(h.logo_imagen), "| derecha     = " + v(h.derecha), "",
      "| info =", v(h.info), "", "| main ="];
    h.main.filter(function (m) { return m.nombre.trim(); }).forEach(function (m, i) {
      L.push("{{EntradaMC|num=" + String(i + 1).padStart(2, "0") + "|nombre=" + v(m.nombre) + (linkPage(m) ? "|pagina=" + v(m.pagina) : "") + "}}");
    });
    L.push("", "| side =");
    h.side.filter(function (m) { return m.nombre.trim(); }).forEach(function (m) {
      L.push("{{TarjetaSC|nombre=" + v(m.nombre) + (sideImg(m) ? "|imagen=" + v(sideImg(m)) : "") +
        (m.etiqueta.trim() ? "|etiqueta=" + v(m.etiqueta) : "") + (linkPage(m) ? "|pagina=" + v(m.pagina) : "") + "}}");
    });
    L.push("", "| lore_url    = " + v(h.lore_url), "| wattpad_url = " + v(h.wattpad_url), "| wattpad_usuario = " + v(wpUser(h)), "", "| por_que =", v(h.por_que), "}}");
    return L.join("\n");
  }

  /* ---------------- home page preview ---------------- */
  // Mirrors wiki-files/Plantilla-Portada.wiki (+ EntradaMC / TarjetaSC) as plain HTML,
  // styled with the real design CSS. Keep it in sync if those templates change.
  function h_(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fileUrl(name) { return D.wiki + "Special:FilePath/" + encodeURIComponent(name.trim().replace(/ /g, "_")); }
  function inline(s) {
    return h_(s)
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<a href="#wl:$1">$2</a>')
      .replace(/\[\[([^\]]+)\]\]/g, '<a href="#wl:$1">$1</a>')
      .replace(/\[(https?:\/\/[^\s\]]+) ([^\]]+)\]/g, '<a href="$1" target="_blank">$2</a>')
      .replace(/'''(.+?)'''/g, "<b>$1</b>").replace(/''(.+?)''/g, "<i>$1</i>");
  }
  function blocks(s) {
    return String(s || "").trim().split(/\n\s*\n/).map(function (p) {
      var lines = p.split("\n");
      if (lines.every(function (l) { return /^\*/.test(l); })) return "<ul>" + lines.map(function (l) { return "<li>" + inline(l.replace(/^\*\s*/, "")) + "</li>"; }).join("") + "</ul>";
      return "<p>" + lines.map(inline).join(" ") + "</p>";
    }).join("");
  }
  // username shown on the Wattpad card; falls back to the one in the profile link
  function wpUser(h) {
    var u = String(h.wattpad_usuario || "").trim().replace(/^@/, "");
    if (u) return u;
    var m = String(h.wattpad_url || "").match(/wattpad\.com\/user\/([^\/?#]+)/);
    return m ? m[1] : "";
  }
