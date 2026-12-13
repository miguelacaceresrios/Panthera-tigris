// Panthera tigris — a character page: drawn as HTML, read and written as wiki code.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
  // Mirrors wiki-files/Plantilla-Perfil.wiki. Keep it in sync if that template changes.
  function charPreview(c, title) {
    var name = h_(c.name.trim() || title);
    var catK = c.category === "MC" ? "mc" : c.category === "SC" ? "sc" : "character", cat = L(catK);
    var LOREM = '<span class="arc-lorem">Lorem ipsum</span>';
    var LOREM_TXT = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
    var LOREM_LONG = '<span class="arc-lorem">' + LOREM_TXT + "</span>";
    function has(k) { return String(c[k] || "").trim(); }
    // every stat is always shown; empty ones say "Lorem ipsum" (same as the template)
    var stats = ["pronouns", "age", "height", "birthdate", "powers", "species", "role"]
      .map(function (k) { return "<div" + E("char." + k) + "><b" + EL(k) + ">" + L(k) + ":</b> " + (!LM && plain(c[k]) ? "<span" + INK("char." + k, "Lorem ipsum") + ">" + h_(c[k]) + "</span>" : has(k) ? inline(c[k]) : LOREM) + "</div>"; }).join("") +
      extraRows(c.extra).map(function (r) { return "<div" + E("char.extra") + ">" + (r[0] ? "<b>" + inline(r[0]) + ":</b> " : "") + inline(r[1]) + "</div>"; }).join("");
    function box(cls, k, html, p) { return '<div class="' + cls + '"' + E(p) + ' data-sec="' + p.split(".")[1] + '"><div class="arc-perfil-campo-titulo"' + EL(k) + ">" + L(k) + "</div>" + html + "</div>"; }
    // keep each line's place in the text, so dragging moves the right one
    function lines(x) { return String(x || "").split("\n").map(function (l, i) { return { l: l.trim(), i: i }; }).filter(function (o) { return o.l; }); }
    var rel = lines(c.relationships), gal = lines(c.gallery);
    var img = has("image") ? '<img src="' + h_(fileUrl(c.image)) + '" alt="">' : "";
    var photo = has("framed")
      ? '<div class="arc-enmarcada" data-sec="photo"' + E("char.image") + DROP("char.image") + '>' + img + "</div>"
      : '<div class="arc-polaroid" data-sec="photo"' + E("char.image") + DROP("char.image") + '><div class="arc-polaroid-foto">' + img + '</div><div class="arc-polaroid-nombre">' + name + "</div></div>";
    var body =
      '<div class="arc"><div class="arc-volver"><a href="#"' + EL("back") + ">" + L("back") + "</a></div>" +
      '<div class="arc-bloque arc-perfil-top" data-sec="cdata"><div class="arc-perfil-datos"><div class="arc-perfil-categoria"' + (LM ? EL(catK) : E("char.category")) + '>' + cat + "</div>" +
      '<div class="arc-perfil-nombre"' + E("char.name") + '>' + (LM ? name : "<span" + INK("char.name", title) + ">" + h_(c.name) + "</span>") + '</div><div class="arc-perfil-stats">' + stats + "</div>" + ADD("extra", t("cv_addInfo")) + "</div>" + photo + "</div>" +
      box("arc-bloque arc-perfil-caja", "appearance", !LM && plain(c.appearance) ? inkBlock("char.appearance", c.appearance, LOREM_TXT) : has("appearance") ? blocks(c.appearance) : LOREM_LONG, "char.appearance") +
      box("arc-bloque arc-perfil-caja", "personality", !LM && plain(c.personality) ? inkBlock("char.personality", c.personality, LOREM_TXT) : has("personality") ? blocks(c.personality) : LOREM_LONG, "char.personality") +
      box("arc-perfil-seccion", "relationships", "<ul>" + (rel.length
        ? rel.map(function (o) { return "<li" + ITEM("char.relationships", o.i, "char.relationships") + ">" + inline(o.l.replace(/^\*\s*/, "")) + "</li>"; }).join("")
        : [1, 2, 3].map(function () { return "<li>" + LOREM + " — dolor sit</li>"; }).join("")) + "</ul>" + ADD("rel", t("cv_addRel")), "char.relationships") +
      box("arc-perfil-seccion arc-galeria", "gallery", (gal.length
        ? '<div class="pv-gal"' + DROP("char.gallery", 1) + ">" + gal.map(function (o) { var x = o.l.split("|"); return '<img src="' + h_(fileUrl(x[0])) + '" alt="" title="' + h_(x[1] || "") + '"' + ITEM("char.gallery", o.i, "char.gallery") + ">"; }).join("") + "</div>"
        : '<div class="arc-galeria-vacia"' + DROP("char.gallery", 1) + "><div></div><div></div><div></div></div>") + ADD("pic", t("cv_addPic")), "char.gallery") +
      "</div>";
    return previewDoc(body);
  }
  /* ---------------- character profile ---------------- */
  function extraRows(x) {
    return String(x || "").split("\n").map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      var i = l.indexOf(":"); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : ["", l];
    });
  }
  var CF = ["name", "category", "image", "framed", "pronouns", "age", "height", "birthdate", "powers", "species", "role", "extra", "appearance", "personality", "relationships", "gallery"];
  function blankChar(name, cat) { var c = {}; CF.forEach(function (k) { c[k] = ""; }); c.name = name || ""; c.category = cat || ""; return c; }
  function parseChar(text) {
    var p = params(findTpl(strip(text), "Perfil") || ""), c = blankChar();
    CF.forEach(function (k) { if (p[k] != null) c[k] = un(p[k]); });
    c.relationships = c.relationships.split("\n").map(function (l) { return l.replace(/^\*\s*/, "").trim(); }).filter(Boolean).join("\n");
    c.gallery = c.gallery.replace(/<\/?gallery[^>]*>/g, "").trim();
    c.extra = c.extra.split("\n").map(function (l) {
      return l.replace(/<div><b>(.*?):<\/b>\s*(.*?)<\/div>/, "$1: $2").replace(/<\/?div>/g, "").trim();
    }).filter(Boolean).join("\n");
    return c;
  }
  function charText(c) {
    var L = ["{{Perfil"];
    CF.forEach(function (k) {
      var val = String(c[k] || "").trim(); if (!val) return;
      if (k === "relationships") val = "\n" + val.split("\n").map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return "* " + v(l); }).join("\n");
      else if (k === "extra") val = "\n" + extraRows(val).map(function (r) { return "<div>" + (r[0] ? "<b>" + v(r[0]) + ":</b> " : "") + v(r[1]) + "</div>"; }).join("\n");
      else if (k === "gallery") val = "<gallery>\n" + val.split("\n").map(function (l) { return l.trim(); }).filter(Boolean).join("\n") + "\n</gallery>";
      else val = v(val);
      L.push("| " + (k + "              ").slice(0, 13) + " = " + val);
    });
    L.push("}}");
    return L.join("\n");
  }
