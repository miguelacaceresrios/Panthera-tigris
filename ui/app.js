// Panthera tigris — app logic. Inlined into "Panthera-tigris.html" by build.mjs.
// window.DATA comes from build.mjs: { wiki, homePage, homeText, designCss, commonCss, steps[] }
// Made for someone young with no tech background: you see your wiki page, tap what you want to change, one big button to publish.
(function () {
  "use strict";
  var D = window.DATA;
  var KEY = "panthera-tigris-v2";

  /* ---------------- texts ---------------- */
  var T = {
    en: {
      tab_home: "Home page", tab_char: "Characters", tab_setup: "Setup",
      status_ok: "On the wiki", status_no: "Not on the wiki yet", publish: "Put it on the wiki",
      preview: "This is how it will look", tapHint: "Tap whatever you want to change", ok: "Done", tag: "Label", type: "Type",
      board: "Pick what you want to edit", s_head: "Title & header", s_links: "Lore & Wattpad", s_data: "Details", empty: "Empty — tap to fill in",
      info: "Info", info_ph: "Tell people about your world…",
      mc: "Main characters", sc: "Side characters", ph_name: "Name",
      addMC: "+ Add main character", addSC: "+ Add side character", up: "Move up", del: "Remove",
      scExtra: "Pictures and labels (optional)", ph_img: "Picture, e.g. Joyce.png", ph_tag: "Label, e.g. Friend",
      why: "Why I made this fandom",
      more: "More options", f_nombre: "Wiki name", f_logo: "Logo picture", f_derecha: "Short text above the menu",
      lore: "Lore link", wattpad: "Wattpad profile link", wpUser: "Wattpad username",
      undo: "Start over from the original", confirmUndo: "Erase your changes and start over from the original?",
      picHint: "Upload the picture to the wiki first, then write its name here, like Haley.png",
      newChar: "+ New", askName: "What's the character's name?", noChars: "No characters yet. Press “+ New” to make one.",
      f_name: "Name", catMC: "Main character", catSC: "Side character", f_image: "Picture",
      pronouns: "Pronouns", age: "Age", height: "Height", birthdate: "Birthday", powers: "Powers", species: "Species", role: "Role",
      appearance: "What they look like", personality: "Personality", rel: "Friends & family", h_rel: "One per line, like: Haley — sister",
      f_framed: "My picture already has its own frame and name", gallery: "Gallery", h_gal: "One picture name per line",
      removeChar: "Remove this character from the list", confirmRemove: "Remove this character from the list? (The wiki page stays.)",
      m_title: "Let's put it on the wiki!",
      m1: "Everything is copied, and the wiki opened in a new tab.",
      m2: "In that tab, click inside the big text box. Press <kbd>Ctrl</kbd> + <kbd>A</kbd>, then <kbd>Ctrl</kbd> + <kbd>V</kbd>.",
      m3: "Press the <b>Save</b> button.",
      m_done: "Done! It's saved", m_again: "Open the wiki again", m_cancel: "Not now",
      saved: "Saved! It's on the wiki now.", copied: "Copied!", fail: "Couldn't copy. Try another browser.",
      helper: "Setup (for the helper)", hello: "Welcome back!", helloSub: "Here is your wiki, The Powerful Club.", stat_mc: "main", stat_sc: "side", stat_prof: "profiles on the wiki",
      setupTitle: "Wiki design", setupIntro: "This installs the look of the wiki. It's done once. Later, only redo the items marked “Updated”.",
      h1: "Copy & open: the text is copied and the wiki opens.", h2: "There: <kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd>, then <b>Save</b>.",
      stDone: "Done", stPending: "To do", stUpd: "Updated", markDone: "Mark done", open: "Copy & open", allDone: "Everything is installed."
    },
    es: {
      tab_home: "Portada", tab_char: "Personajes", tab_setup: "Instalación",
      status_ok: "En el wiki", status_no: "Aún no está en el wiki", publish: "Ponerlo en el wiki",
      preview: "Así se va a ver", tapHint: "Toca lo que quieras cambiar", ok: "Listo", tag: "Etiqueta", type: "Tipo",
      board: "Elige qué quieres editar", s_head: "Título y cabecera", s_links: "Lore y Wattpad", s_data: "Datos", empty: "Vacío — toca para llenarlo",
      info: "Info", info_ph: "Cuenta de qué trata tu mundo…",
      mc: "Personajes principales", sc: "Personajes secundarios", ph_name: "Nombre",
      addMC: "+ Añadir principal", addSC: "+ Añadir secundario", up: "Subir", del: "Quitar",
      scExtra: "Fotos y etiquetas (opcional)", ph_img: "Foto, p. ej. Joyce.png", ph_tag: "Etiqueta, p. ej. Amiga",
      why: "Por qué hice este fandom",
      more: "Más opciones", f_nombre: "Nombre del wiki", f_logo: "Foto del logo", f_derecha: "Texto corto encima del menú",
      lore: "Enlace al lore", wattpad: "Enlace al perfil de Wattpad", wpUser: "Usuario de Wattpad",
      undo: "Volver a empezar desde el original", confirmUndo: "¿Borrar tus cambios y volver a empezar desde el original?",
      picHint: "Sube primero la foto al wiki y luego escribe aquí su nombre, como Haley.png",
      newChar: "+ Nuevo", askName: "¿Cómo se llama el personaje?", noChars: "Aún no hay personajes. Pulsa “+ Nuevo” para crear uno.",
      f_name: "Nombre", catMC: "Principal", catSC: "Secundario", f_image: "Foto",
      pronouns: "Pronombres", age: "Edad", height: "Altura", birthdate: "Cumpleaños", powers: "Poderes", species: "Especie", role: "Rol",
      appearance: "Cómo es por fuera", personality: "Personalidad", rel: "Amigos y familia", h_rel: "Uno por línea, como: Haley — hermana",
      f_framed: "Mi foto ya trae su propio marco y nombre", gallery: "Galería", h_gal: "Un nombre de foto por línea",
      removeChar: "Quitar este personaje de la lista", confirmRemove: "¿Quitar este personaje de la lista? (La página del wiki se queda.)",
      m_title: "¡Vamos a ponerlo en el wiki!",
      m1: "Ya está todo copiado y el wiki se abrió en una pestaña nueva.",
      m2: "En esa pestaña, haz clic dentro del cuadro grande de texto. Pulsa <kbd>Ctrl</kbd> + <kbd>A</kbd> y luego <kbd>Ctrl</kbd> + <kbd>V</kbd>.",
      m3: "Pulsa el botón <b>Guardar</b>.",
      m_done: "¡Listo! Ya lo guardé", m_again: "Abrir el wiki otra vez", m_cancel: "Ahora no",
      saved: "¡Guardado! Ya está en el wiki.", copied: "¡Copiado!", fail: "No se pudo copiar. Prueba otro navegador.",
      helper: "Instalación (para quien ayuda)", hello: "¡Hola de nuevo!", helloSub: "Aquí está tu wiki, The Powerful Club.", stat_mc: "principales", stat_sc: "secundarios", stat_prof: "perfiles en el wiki",
      setupTitle: "Diseño del wiki", setupIntro: "Esto instala el aspecto del wiki. Se hace una vez. Después, solo repite lo marcado como “Actualizado”.",
      h1: "Copiar y abrir: el texto se copia y se abre el wiki.", h2: "Allí: <kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd> y <b>Guardar</b>.",
      stDone: "Hecho", stPending: "Pendiente", stUpd: "Actualizado", markDone: "Marcar hecho", open: "Copiar y abrir", allDone: "Todo instalado."
    },
    ms: {
      tab_home: "Halaman utama", tab_char: "Watak", tab_setup: "Pemasangan",
      status_ok: "Sudah ada di wiki", status_no: "Belum ada di wiki", publish: "Letak di wiki",
      preview: "Beginilah rupanya nanti", tapHint: "Sentuh apa yang kamu mahu ubah", ok: "Siap", tag: "Label", type: "Jenis",
      board: "Pilih apa yang kamu mahu ubah", s_head: "Tajuk & kepala", s_links: "Lore & Wattpad", s_data: "Butiran", empty: "Kosong — sentuh untuk isi",
      info: "Info", info_ph: "Ceritakan tentang dunia kamu…",
      mc: "Watak utama", sc: "Watak sampingan", ph_name: "Nama",
      addMC: "+ Tambah watak utama", addSC: "+ Tambah watak sampingan", up: "Naik", del: "Buang",
      scExtra: "Gambar dan label (pilihan)", ph_img: "Gambar, cth. Joyce.png", ph_tag: "Label, cth. Kawan",
      why: "Kenapa saya buat fandom ini",
      more: "Pilihan lain", f_nombre: "Nama wiki", f_logo: "Gambar logo", f_derecha: "Teks pendek di atas menu",
      lore: "Pautan lore", wattpad: "Pautan profil Wattpad", wpUser: "Nama pengguna Wattpad",
      undo: "Mula semula dari asal", confirmUndo: "Padam perubahan kamu dan mula semula dari asal?",
      picHint: "Muat naik gambar ke wiki dulu, kemudian tulis namanya di sini, contohnya Haley.png",
      newChar: "+ Baru", askName: "Apa nama watak ini?", noChars: "Belum ada watak. Tekan “+ Baru” untuk buat satu.",
      f_name: "Nama", catMC: "Utama", catSC: "Sampingan", f_image: "Gambar",
      pronouns: "Kata ganti diri", age: "Umur", height: "Tinggi", birthdate: "Hari jadi", powers: "Kuasa", species: "Spesies", role: "Peranan",
      appearance: "Rupa paras", personality: "Personaliti", rel: "Kawan & keluarga", h_rel: "Satu setiap baris, contohnya: Haley — adik",
      f_framed: "Gambar saya sudah ada bingkai dan nama sendiri", gallery: "Galeri", h_gal: "Satu nama gambar setiap baris",
      removeChar: "Buang watak ini dari senarai", confirmRemove: "Buang watak ini dari senarai? (Halaman wiki tetap ada.)",
      m_title: "Jom letak di wiki!",
      m1: "Semua sudah disalin, dan wiki sudah dibuka dalam tab baharu.",
      m2: "Dalam tab itu, klik di dalam kotak teks yang besar. Tekan <kbd>Ctrl</kbd> + <kbd>A</kbd>, kemudian <kbd>Ctrl</kbd> + <kbd>V</kbd>.",
      m3: "Tekan butang <b>Simpan</b> (atau <b>Save</b>).",
      m_done: "Siap! Sudah disimpan", m_again: "Buka wiki sekali lagi", m_cancel: "Nanti dulu",
      saved: "Tersimpan! Sudah ada di wiki.", copied: "Sudah disalin!", fail: "Tak dapat salin. Cuba pelayar lain.",
      helper: "Pemasangan (untuk pembantu)", hello: "Selamat kembali!", helloSub: "Ini wiki kamu, The Powerful Club.", stat_mc: "utama", stat_sc: "sampingan", stat_prof: "profil di wiki",
      setupTitle: "Reka bentuk wiki", setupIntro: "Ini memasang rupa wiki. Buat sekali sahaja. Selepas itu, ulang hanya yang bertanda “Dikemas kini”.",
      h1: "Salin & buka: teks disalin dan wiki dibuka.", h2: "Di sana: <kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd>, kemudian <b>Simpan</b>.",
      stDone: "Siap", stPending: "Belum", stUpd: "Dikemas kini", markDone: "Tanda siap", open: "Salin & buka", allDone: "Semua sudah dipasang."
    }
  };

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
  function splitTop(s) {
    var out = [], cur = "", d = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s[i], n = s[i + 1];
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
    var out = [], re = new RegExp("\\{\\{" + name + "\\|([^{}]*)\\}\\}", "g"), m;
    while ((m = re.exec(s || ""))) out.push(params("x|" + m[1]));
    return out;
  }
  // a "|" typed by the user would break the template, unless it's inside [[link|text]]
  function v(s) {
    s = String(s || "").trim(); var o = "", d = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s[i], n = s[i + 1];
      if ((c === "{" && n === "{") || (c === "[" && n === "[")) { d++; o += c + n; i++; continue; }
      if ((c === "}" && n === "}") || (c === "]" && n === "]")) { d = Math.max(0, d - 1); o += c + n; i++; continue; }
      o += (c === "|" && d === 0) ? "{{!}}" : c;
    }
    return o.replace(/\{\{!\}\}/g, "{{!}}");
  }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return String(h >>> 0); }

  /* ---------------- home page ---------------- */
  function parseHome(text) {
    var p = params(findTpl(strip(text), "Portada") || "");
    return {
      nombre: p.nombre || "", logo_imagen: p.logo_imagen || "", derecha: p.derecha || "", info: p.info || "",
      main: items(p.main, "EntradaMC").map(function (x) { return { nombre: x.nombre || "", pagina: x.pagina || "" }; }),
      side: items(p.side, "TarjetaSC").map(function (x) { return { nombre: x.nombre || "", imagen: x.imagen || "", etiqueta: x.etiqueta || "", pagina: x.pagina || "" }; }),
      lore_url: p.lore_url || "", wattpad_url: p.wattpad_url || "", wattpad_usuario: p.wattpad_usuario || "", por_que: p.por_que || ""
    };
  }
  function homeText(h) {
    var L = ["__NOTOC__ __NOEDITSECTION__", "{{Portada",
      "| nombre      = " + v(h.nombre), "| logo_imagen = " + v(h.logo_imagen), "| derecha     = " + v(h.derecha), "",
      "| info =", v(h.info), "", "| main ="];
    h.main.filter(function (m) { return m.nombre.trim(); }).forEach(function (m, i) {
      L.push("{{EntradaMC|num=" + String(i + 1).padStart(2, "0") + "|nombre=" + v(m.nombre) + (m.pagina.trim() ? "|pagina=" + v(m.pagina) : "") + "}}");
    });
    L.push("", "| side =");
    h.side.filter(function (m) { return m.nombre.trim(); }).forEach(function (m) {
      L.push("{{TarjetaSC|nombre=" + v(m.nombre) + (m.imagen.trim() ? "|imagen=" + v(m.imagen) : "") +
        (m.etiqueta.trim() ? "|etiqueta=" + v(m.etiqueta) : "") + (m.pagina.trim() ? "|pagina=" + v(m.pagina) : "") + "}}");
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
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<a href="#">$2</a>')
      .replace(/\[\[([^\]]+)\]\]/g, '<a href="#">$1</a>')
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
    return m ? m[1] : "summeryummez";
  }
  // data-edit="path" marks what you can tap in the preview to jump to its box
  function E(p) { return ' data-edit="' + p + '"'; }
  function homePreview(h) {
    var lore = h_(h.lore_url);
    var n = 0, mc = h.main.map(function (m, i) {
      if (!m.nombre.trim()) return "";
      return '<div class="arc-mc"' + E("home.main." + i + ".nombre") + '><span class="arc-mc-num">' + String(++n).padStart(2, "0") + '</span><span class="arc-mc-nombre"><a href="#">' + h_(m.nombre) + "</a></span></div>";
    }).join("");
    var sc = h.side.map(function (m, i) {
      if (!m.nombre.trim()) return "";
      return '<div class="arc-sc"' + E("home.side." + i + ".nombre") + '><div class="arc-sc-retrato">' + (m.imagen.trim() ? '<img src="' + h_(fileUrl(m.imagen)) + '" alt="">' : "") + "</div>" +
        '<div class="arc-sc-nombre"><a href="#">' + h_(m.nombre) + "</a></div>" + (m.etiqueta.trim() ? '<span class="arc-sc-etiqueta">' + h_(m.etiqueta) + "</span>" : "") + "</div>";
    }).join("");
    var body =
      '<div class="arc"><div class="arc-bloque arc-header" data-sec="head"><div class="arc-header-logo"><div class="arc-eyebrow">Archive</div>' +
      '<div class="arc-logo"' + E(h.logo_imagen.trim() ? "home.logo_imagen" : "home.nombre") + '>' + (h.logo_imagen.trim() ? '<img src="' + h_(fileUrl(h.logo_imagen)) + '" width="320" alt="">' : h_(h.nombre || "The Powerful Club")) + "</div></div>" +
      '<div class="arc-header-divisor"></div><div class="arc-header-derecha"' + E("home.derecha") + '>' + (h.derecha.trim() ? '<div class="arc-header-texto">' + inline(h.derecha) + "</div>" : "") +
      '<div class="arc-nav"><a href="#info">Info</a> <a href="#mc">Main Character</a> <a href="#sc">Side Character</a> <a href="' + lore + '" target="_blank">Lore</a></div></div></div>' +
      '<div class="arc-bloque arc-info" id="info" data-sec="info"' + E("home.info") + '><div class="arc-titulo">Info</div>' + blocks(h.info) + "</div>" +
      '<div class="arc-bloque"><div class="arc-titulo" id="mc" data-sec="main">Main Character</div>' + mc + '<div class="pv-add"' + E("add:main") + ">" + t("addMC") + "</div>" + '<div class="arc-separador"></div>' +
      '<div class="arc-titulo" id="sc" data-sec="side">Side Character</div><div class="arc-sc-grid">' + sc + "</div>" + '<div class="pv-add"' + E("add:side") + ">" + t("addSC") + "</div></div>" +
      '<div class="arc-final"><div class="arc-final-izq" data-sec="links"><div class="arc-lore"' + E("home.lore_url") + '><a href="' + lore + '" target="_blank">↗ Lore <span class="arc-lore-hint">Read on Wattpad</span></a></div>' +
      '<div class="arc-bloque arc-wattpad"' + E("home.wattpad_url") + '><a href="' + h_(h.wattpad_url) + '" target="_blank"><span class="arc-eyebrow arc-wattpad-eyebrow">Follow the author</span>' +
      '<span class="arc-wattpad-nombre">Wattpad</span><span class="arc-wattpad-handle">@' + h_(wpUser(h)) + '</span><span class="arc-wattpad-cta">View profile ↗</span></a></div></div>' +
      '<div class="arc-bloque arc-por-que" data-sec="why"' + E("home.por_que") + '><div class="arc-por-que-titulo">Why I wanted to make this fandom</div>' + blocks(h.por_que) + "</div></div>" +
      '<div class="arc-pie"><div class="arc-pie-ornamento">✦</div><div class="arc-pie-nombre"' + E("home.nombre") + '>' + h_(h.nombre || "The Powerful Club") + "</div>" +
      '<div class="arc-pie-linea">A magical kingdom, dreamed up since 2021.</div>' +
      '<div class="arc-pie-enlaces"><a href="' + lore + '" target="_blank">Lore ↗</a> <a href="' + h_(h.wattpad_url) + '" target="_blank">Wattpad ↗</a></div></div></div>';
    return previewDoc(body);
  }
  function previewDoc(body) {
    return "<!doctype html><html><head><meta charset=\"utf-8\"><style>" + D.commonCss + "\n" + D.designCss +
      // page background as on the live wiki: Fandom's dark theme (black page, links in the theme color)
      "\nhtml{background:#121212}body{margin:0;padding:24px 34px 40px;min-height:100vh;font-family:Nunito,system-ui,sans-serif;background:#121212;color:#E6E6E6}" +
      ".main-container .arc{max-width:656px;margin:0}a{color:#E6C65C}" +
      // the live preview reloads while typing: skip the design's entrance animation so it doesn't flash
      ".arc::before,.arc::after{display:none!important}.arc>div,.arc-logo{animation:none!important}" +
      ".pv-gal{display:flex;flex-wrap:wrap;gap:10px}.pv-gal img{width:120px;height:120px;object-fit:cover;border-radius:8px}" +
      "[data-edit]{cursor:pointer;border-radius:8px;transition:outline-color .15s}[data-edit]:hover{outline:2px dashed #E07A2E;outline-offset:4px}" +
      // "+ Add" buttons only exist in the preview, never on the wiki
      ".pv-add{margin:12px 0 4px;padding:10px 14px;border:2px dashed #E07A2E;border-radius:12px;color:#E07A2E;font:700 15px Nunito,system-ui,sans-serif;text-align:center}" +
      ".pv-add:hover{background:rgba(224,122,46,.12);outline:none!important}" +
      "[data-sec]{scroll-margin-top:18px}.pv-hi{animation:pvhi 1.6s ease}@keyframes pvhi{0%,55%{box-shadow:0 0 0 4px #E07A2E}100%{box-shadow:0 0 0 4px rgba(224,122,46,0)}}</style></head>" +
      '<body class="skin-fandomdesktop"><div class="main-container">' + body + "</div>" +
      "<script>document.addEventListener('click',function(e){var el=e.target.closest('[data-edit]');if(!el)return;e.preventDefault();" +
      "parent.postMessage({edit:el.getAttribute('data-edit')},'*');});" +
      "window.addEventListener('message',function(e){var g=e.data&&e.data.go;if(!g)return;var el=document.querySelector('[data-sec='+g+']');if(!el)return;" +
      "window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-18,behavior:'smooth'});el.classList.remove('pv-hi');void el.offsetWidth;el.classList.add('pv-hi');});<\/script></body></html>";
  }

  // Mirrors wiki-files/Plantilla-Perfil.wiki. Keep it in sync if that template changes.
  function charPreview(c, title) {
    var name = h_(c.name.trim() || title);
    var cat = c.category === "MC" ? "Main Character" : c.category === "SC" ? "Side Character" : "Character";
    var LOREM = '<span class="arc-lorem">Lorem ipsum</span>';
    var LOREM_LONG = '<span class="arc-lorem">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</span>';
    function has(k) { return String(c[k] || "").trim(); }
    // every stat is always shown; empty ones say "Lorem ipsum" (same as the template)
    var stats = [["pronouns", "Pronouns"], ["age", "Age"], ["height", "Height"], ["birthdate", "Birthdate"], ["powers", "Powers"], ["species", "Species"], ["role", "Role"]]
      .map(function (s) { return "<div" + E("char." + s[0]) + "><b>" + s[1] + ":</b> " + (has(s[0]) ? inline(c[s[0]]) : LOREM) + "</div>"; }).join("");
    function box(cls, label, html, p) { return '<div class="' + cls + '"' + E(p) + ' data-sec="' + p.split(".")[1] + '"><div class="arc-perfil-campo-titulo">' + label + "</div>" + html + "</div>"; }
    var rel = String(c.relationships || "").split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
    var gal = String(c.gallery || "").split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
    var img = has("image") ? '<img src="' + h_(fileUrl(c.image)) + '" alt="">' : "";
    var photo = has("framed")
      ? '<div class="arc-enmarcada" data-sec="photo"' + E("char.image") + '>' + img + "</div>"
      : '<div class="arc-polaroid" data-sec="photo"' + E("char.image") + '><div class="arc-polaroid-foto">' + img + '</div><div class="arc-polaroid-nombre">' + name + "</div></div>";
    var body =
      '<div class="arc"><div class="arc-volver"><a href="#">← Back to home</a></div>' +
      '<div class="arc-bloque arc-perfil-top" data-sec="cdata"><div class="arc-perfil-datos"><div class="arc-perfil-categoria"' + E("char.category") + '>' + cat + "</div>" +
      '<div class="arc-perfil-nombre"' + E("char.name") + '>' + name + '</div><div class="arc-perfil-stats">' + stats + "</div></div>" + photo + "</div>" +
      box("arc-bloque arc-perfil-caja", "Appearance", has("appearance") ? blocks(c.appearance) : LOREM_LONG, "char.appearance") +
      box("arc-bloque arc-perfil-caja", "Personality", has("personality") ? blocks(c.personality) : LOREM_LONG, "char.personality") +
      box("arc-perfil-seccion", "Relationships", "<ul>" + (rel.length
        ? rel.map(function (l) { return "<li>" + inline(l.replace(/^\*\s*/, "")) + "</li>"; }).join("")
        : [1, 2, 3].map(function () { return "<li>" + LOREM + " — dolor sit</li>"; }).join("")) + "</ul>", "char.relationships") +
      box("arc-perfil-seccion arc-galeria", "Gallery", gal.length
        ? '<div class="pv-gal">' + gal.map(function (g) { return '<img src="' + h_(fileUrl(g)) + '" alt="">'; }).join("") + "</div>"
        : '<div class="arc-galeria-vacia"><div></div><div></div><div></div></div>', "char.gallery") +
      "</div>";
    return previewDoc(body);
  }
  /* ---------------- character profile ---------------- */
  var CF = ["name", "category", "image", "framed", "pronouns", "age", "height", "birthdate", "powers", "species", "role", "appearance", "personality", "relationships", "gallery"];
  function blankChar(name, cat) { var c = {}; CF.forEach(function (k) { c[k] = ""; }); c.name = name || ""; c.category = cat || ""; return c; }
  function parseChar(text) {
    var p = params(findTpl(strip(text), "Perfil") || ""), c = blankChar();
    CF.forEach(function (k) { if (p[k] != null) c[k] = p[k]; });
    c.relationships = c.relationships.split("\n").map(function (l) { return l.replace(/^\*\s*/, "").trim(); }).filter(Boolean).join("\n");
    c.gallery = c.gallery.replace(/<\/?gallery[^>]*>/g, "").trim();
    return c;
  }
  function charText(c) {
    var L = ["{{Perfil"];
    CF.forEach(function (k) {
      var val = String(c[k] || "").trim(); if (!val) return;
      if (k === "relationships") val = "\n" + val.split("\n").map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return "* " + v(l); }).join("\n");
      else if (k === "gallery") val = "<gallery>\n" + val.split("\n").map(function (l) { return l.trim(); }).filter(Boolean).join("\n") + "\n</gallery>";
      else val = v(val);
      L.push("| " + (k + "              ").slice(0, 13) + " = " + val);
    });
    L.push("}}");
    return L.join("\n");
  }

  /* ---------------- state ---------------- */
  var S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  S.home = S.home || parseHome(D.homeText);
  S.chars = S.chars || {}; S.pub = S.pub || {}; S.setup = S.setup || {};
  S.tab = S.tab || "home";
  // first visit: pick the browser language if we have it (Malay, Spanish), else English
  var nav = (navigator.language || "").slice(0, 2);
  S.lang = T[S.lang] ? S.lang : (nav === "ms" || nav === "es" ? nav : "en");
  var opened = {};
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
    Object.keys(S.chars).forEach(function (k) { add(k, S.chars[k].category); });
    return out;
  }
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
    var c = curChar(); return { title: S.cur, text: charText(c) };
  }
  function pubKey(key) { return key === "home" ? "home" : "char:" + S.cur; }
  function isFresh(key) { return S.pub[pubKey(key)] === hash(target(key).text); }
  function setupState(i) { var h = hash(D.steps[i].text); return S.setup[i] === h ? "ok" : (S.setup[i] ? "upd" : "todo"); }
  function setupPending() { return D.steps.some(function (_, i) { return setupState(i) !== "ok"; }); }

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
    else ctl = '<input data-p="' + path + '" value="' + val + '" placeholder="' + esc(opts.ph || "") + '">';
    return '<label class="f">' + (label ? "<span>" + esc(label) + "</span>" : "") + ctl + (opts.hint ? "<small>" + esc(opts.hint) + "</small>" : "") + "</label>";
  }

  function card(title, body) { return '<section class="card"><div class="wc"><h2>' + esc(title) + "</h2>" + body + "</div></section>"; }

  // page header: what you're editing, whether it's on the wiki, and the one big button
  function head(key, title) {
    return '<div class="head card"><h1>' + esc(title) + '</h1><span id="state"></span>' +
      '<button class="btn pri big" data-act="publish" data-k="' + key + '">' + t("publish") + " ↗</button></div>";
  }
  function stateHtml(key) { var ok = isFresh(key); return '<span class="state' + (ok ? " ok" : "") + '">' + (ok ? t("status_ok") : t("status_no")) + "</span>"; }

  // the wiki page itself is the editor: tap something and a small card opens with just that box
  function stage(doc, foot) {
    return '<section class="card pv stage"><div class="pv-lbl"><span class="hand">' + ICON.tap + "</span>" + t("tapHint") + "</div>" +
      '<iframe id="pv" title="' + t("preview") + '" srcdoc="' + esc(doc) + '"></iframe></section>' + (foot ? '<div class="foot">' + foot + "</div>" : "");
  }
  function currentDoc() { return S.tab === "home" ? homePreview(S.home) : (curChar() ? charPreview(curChar(), S.cur) : ""); }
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
    var st = $("state"); if (st) st.innerHTML = stateHtml(S.tab === "home" ? "home" : "char");
    renderTabs(); renderPills();
  }

  /* ---------------- look: tiger icon, menu icons, avatars ---------------- */
  var TIGER = (document.getElementById("tiger-svg") || {}).innerHTML || "";
  var ICON = {
    tap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5a2 2 0 0 1 4 0v5"/><path d="M13 10a2 2 0 0 1 4 0v1"/><path d="M17 11a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L4.6 15a2 2 0 0 1 3.2-2.4L9 14"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
    char: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M2.5 19c.8-3.4 3-5 5.5-5s4.7 1.6 5.5 5"/><path d="M14 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 4 1.4 4.6 4.5"/></svg>',
    setup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>'
  };
  // each character gets a steady soft color for their round avatar
  var AV = ["#E07A2E", "#5BAE7A", "#D8708F", "#6C9BD2", "#B68A4E", "#9A7BC4", "#3F8A5C", "#E3A63A"];
  function avColor(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return AV[Math.abs(h) % AV.length]; }
  function initials(s) { var p = String(s).trim().split(/s+/); return ((p[0] || "")[0] || "?").toUpperCase() + (p[1] ? p[1][0].toUpperCase() : ""); }

  /* ---------------- views ---------------- */
  // board: one big tile per part of the page, with a peek at what's written there
  var DOTS = ["#E07A2E", "#5BAE7A", "#D8708F", "#6C9BD2", "#E3A63A", "#9A7BC4"];
  function peek(v) { v = String(v || "").replace(/'''?|\[\[|\]\]|\{\{!\}\}/g, "").trim().split("\n")[0]; return v.length > 40 ? v.slice(0, 40) + "…" : v; }
  function names(list) { return list.map(function (m) { return m.nombre.trim(); }).filter(Boolean).join(", "); }
  function sections() {
    if (S.tab === "home") {
      var h = S.home;
      return [["head", t("s_head"), h.nombre], ["info", t("info"), h.info], ["main", t("mc"), names(h.main)],
        ["side", t("sc"), names(h.side)], ["links", t("s_links"), h.wattpad_url || h.lore_url ? "@" + wpUser(h) : ""], ["why", t("why"), h.por_que]];
    }
    var c = curChar();
    return [["cdata", t("s_data"), c.name], ["photo", t("f_image"), c.image], ["appearance", t("appearance"), c.appearance],
      ["personality", t("personality"), c.personality], ["relationships", t("rel"), c.relationships], ["gallery", t("gallery"), c.gallery]];
  }
  function boardHtml() {
    var on = sheetPath && sheetPath.indexOf("sec:") === 0 ? sheetPath.slice(4) : "";
    return sections().map(function (x, i) {
      var p = peek(x[2]);
      return '<button class="tile' + (p ? "" : " blank") + (x[0] === on ? " on" : "") + '" data-act="sec" data-s="' + x[0] + '">' +
        '<i style="background:' + DOTS[i % DOTS.length] + '"></i><b>' + esc(x[1]) + "</b><small>" + esc(p || t("empty")) + "</small></button>";
    }).join("");
  }
  function board() { return '<section class="card board-card"><div class="pv-lbl">' + t("board") + '</div><div class="board" id="board">' + boardHtml() + "</div></section>"; }
  function renderBoard() { var b = $("board"); if (b && (S.tab === "home" || (S.tab === "char" && curChar()))) b.innerHTML = boardHtml(); }

  function viewHome() {
    return head("home", t("tab_home")) + board() + stage(homePreview(S.home), '<button class="link" data-act="undo">' + t("undo") + "</button>");
  }

  function renderPills() {
    var el = $("pills"); if (!el) return;
    el.innerHTML = charList().map(function (c) {
      var pk = "char:" + c.title, ok = S.chars[c.title] && S.pub[pk] === hash(charText(S.chars[c.title]));
      return '<button class="cpill' + (c.title === S.cur ? " on" : "") + '" data-act="sel" data-c="' + esc(c.title) + '">' +
        '<span class="av" style="background:' + avColor(c.title) + '">' + esc(initials(c.title)) + '<i class="' + (ok ? "ok" : "") + '"></i></span><span class="nm">' + esc(c.title) + "</span></button>";
    }).join("") + '<button class="cpill new" data-act="newchar"><span class="av">+</span><span class="nm">' + t("newChar").replace("+ ", "") + "</span></button>";
  }
  function viewChar() {
    if (!S.cur && charList().length) S.cur = charList()[0].title;
    var c = curChar();
    var pills = '<section class="card"><div class="pills" id="pills"></div></section>';
    if (!c) return pills + '<section class="card"><div class="empty">' + t("noChars") + "</div></section>";
    return pills + head("char", c.name || S.cur) + board() + stage(charPreview(c, S.cur), '<button class="link" data-act="rmchar">' + t("removeChar") + "</button>");
  }

  function viewSetup() {
    var n = D.steps.filter(function (_, i) { return setupState(i) === "ok"; }).length;
    var rows = D.steps.map(function (s, i) {
      var st = setupState(i);
      return '<div class="srow"><div class="t"><b>' + esc(S.lang === "es" ? s.label_es : s.label) + "</b><small>" + esc(S.lang === "es" ? s.tip_es : s.tip) + "</small></div>" +
        '<span class="chip ' + st + '">' + t(st === "ok" ? "stDone" : st === "upd" ? "stUpd" : "stPending") + "</span>" +
        '<button class="btn sm' + (st === "ok" ? "" : " pri") + '" data-act="scopy" data-i="' + i + '">' + t("open") + " ↗</button>" +
        '<button class="btn sm go" data-act="sdone" data-i="' + i + '"' + (st === "ok" ? " disabled" : "") + ">" + t("markDone") + "</button></div>";
    }).join("");
    return '<div class="setup">' + card(t("setupTitle"),
      '<p class="intro">' + t("setupIntro") + "</p>" +
      '<ol class="how"><li>' + t("h1") + "</li><li>" + t("h2") + "</li></ol>" +
      '<div class="lbl">' + n + " / " + D.steps.length + (n === D.steps.length ? " · " + t("allDone") : "") + "</div>" +
      '<div class="meter"><i style="width:' + Math.round(n / D.steps.length * 100) + '%"></i></div>' + rows) + "</div>";
  }

  function renderTabs() {
    var tabs = ["home", "char"]; if (S.tab === "setup") tabs.push("setup");
    var dirty = { home: !isFresh("home"), char: false, setup: setupPending() };
    $("tabs").innerHTML = tabs.map(function (k) {
      return '<button class="' + (S.tab === k ? "on" : "") + '" data-act="tab" data-tab="' + k + '">' + ICON[k] + t("tab_" + k) + (dirty[k] ? '<span class="dot"></span>' : "") + "</button>";
    }).join("");
    $("helper").textContent = t("helper");
    ["en", "es", "ms"].forEach(function (l) { $("l-" + l).className = S.lang === l ? "on" : ""; });
  }
  function render() {
    closeSheet();
    document.documentElement.lang = S.lang;
    $("view").innerHTML = S.tab === "home" ? viewHome() : S.tab === "char" ? viewChar() : viewSetup();
    renderTabs(); renderPills();
    if (S.tab !== "setup") refreshStatus();
  }

  /* ---------------- small edit card (opens when you tap the page) ---------------- */
  var STATS = ["pronouns", "age", "height", "birthdate", "powers", "species", "role"];
  var sheetPath = null;
  var ALIAS = { "sec:info": "home.info", "sec:why": "home.por_que", "sec:photo": "char.image", "sec:appearance": "char.appearance",
    "sec:personality": "char.personality", "sec:relationships": "char.relationships", "sec:gallery": "char.gallery" };
  function listSheet(l) {
    var rows = S.home[l].map(function (m, i) {
      var base = "home." + l + "." + i + ".";
      return '<div class="sh-item">' + '<input data-p="' + base + 'nombre" value="' + esc(m.nombre) + '" placeholder="' + esc(t("ph_name")) + '"' +
        (i === S.home[l].length - 1 && !m.nombre.trim() ? " data-focus" : "") + ">" +
        (l === "side" ? '<button class="ib" data-act="item" data-p="' + base + 'nombre" title="' + esc(t("f_image")) + '">✎</button>' : "") +
        '<button class="ib" data-act="del" data-l="' + l + '" data-i="' + i + '" title="' + esc(t("del")) + '">✕</button></div>';
    }).join("");
    return [t(l === "main" ? "mc" : "sc"), rows + '<button class="btn sm add" data-act="add" data-l="' + l + '">' + t(l === "main" ? "addMC" : "addSC") + "</button>"];
  }
  function sheetFor(p) {
    if (ALIAS[p]) { var a = sheetFor(ALIAS[p]); return a; }
    if (p === "sec:main" || p === "sec:side") return listSheet(p.slice(4));
    if (p === "sec:head") return [t("s_head"), field(t("f_nombre"), "home.nombre") + field(t("f_logo"), "home.logo_imagen", { ph: "Logo.png", hint: t("picHint") }) +
      field(t("f_derecha"), "home.derecha", { area: true })];
    if (p === "sec:links") return [t("s_links"), field(t("lore"), "home.lore_url") + field(t("wattpad"), "home.wattpad_url") +
      field(t("wpUser"), "home.wattpad_usuario", { ph: wpUser(S.home) })];
    if (p === "sec:cdata") {
      var cc = curChar(), tg = function (v, label) { return '<button class="tog' + (cc.category === v ? " on" : "") + '" data-act="cat" data-v="' + v + '">' + label + "</button>"; };
      return [t("s_data"), field(t("f_name"), "char.name") + '<div class="togs">' + tg("MC", t("catMC")) + tg("SC", t("catSC")) + "</div>" +
        '<div class="two">' + STATS.map(function (k) { return field(t(k), "char." + k); }).join("") + "</div>"];
    }
    var m = p.match(/^home\.(main|side)\.(\d+)\./);
    if (m) {
      var l = m[1], i = +m[2], base = "home." + l + "." + i + ".";
      var body = field("", base + "nombre", { ph: t("ph_name") });
      if (l === "side") body += field(t("f_image"), base + "imagen", { ph: "Joyce.png", hint: t("picHint") }) + field(t("tag"), base + "etiqueta", { ph: t("ph_tag") });
      body += '<div class="sh-row"><button class="btn sm" data-act="up" data-l="' + l + '" data-i="' + i + '"' + (i === 0 ? " disabled" : "") + ">↑ " + t("up") + "</button>" +
        '<button class="btn sm del" data-act="del" data-l="' + l + '" data-i="' + i + '">✕ ' + t("del") + "</button></div>";
      return [t(l === "main" ? "mc" : "sc"), body];
    }
    var k = p.split(".")[1];
    switch (p) {
      case "home.nombre": case "home.logo_imagen":
        return [t("f_nombre"), field("", "home.nombre") + field(t("f_logo"), "home.logo_imagen", { ph: "Logo.png", hint: t("picHint") })];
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
        return [t("f_image"), field("", "char.image", { ph: "Haley.png", hint: t("picHint") }) +
          '<label class="check"><input type="checkbox" data-act="framed"' + (curChar().framed ? " checked" : "") + "> " + t("f_framed") + "</label>"];
      case "char.appearance": case "char.personality": return [t(k), field("", p, { area: true })];
      case "char.relationships": return [t("rel"), field("", p, { area: true, ph: t("h_rel") })];
      case "char.gallery": return [t("gallery"), field("", p, { area: true, hint: t("h_gal"), ph: "Picture1.png\nPicture2.png" })];
    }
    if (STATS.indexOf(k) >= 0) return [t(k), field("", p)];
    return null;
  }
  function openSheet(p) {
    var it = sheetFor(p); if (!it) return;
    sheetPath = p;
    var sh = $("sheet");
    if (!sh) { sh = document.createElement("div"); sh.id = "sheet"; document.body.appendChild(sh); }
    sh.innerHTML = '<div class="sh-head"><b>' + esc(it[0]) + '</b><button class="ib" data-act="shclose" title="' + t("ok") + '">✕</button></div>' + it[1] +
      '<button class="btn pri wide" data-act="shclose">' + t("ok") + " ✓</button>";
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
    openSheet("sec:" + id);
    var f = $("pv"); try { f.contentWindow.postMessage({ go: id }, "*"); } catch (e) {}
  }
  function inList() { return sheetPath === "sec:main" || sheetPath === "sec:side" ? sheetPath : null; }
  // something changed that the card doesn't type itself (add, move, type…): redraw page and card
  function changed(reopen) { save(); refreshPreview(true); refreshStatus(); if (reopen) openSheet(reopen); else closeSheet(); }
  function addItem(l) {
    S.home[l].push(l === "main" ? { nombre: "", pagina: "" } : { nombre: "", imagen: "", etiqueta: "", pagina: "" });
    changed(sheetPath === "sec:" + l ? sheetPath : "home." + l + "." + (S.home[l].length - 1) + ".nombre");
  }

  /* ---------------- "put it on the wiki" window ---------------- */
  var modalKey = null;
  function showModal(key) {
    modalKey = key;
    var m = $("modal");
    if (!m) { m = document.createElement("div"); m.id = "modal"; document.body.appendChild(m); }
    m.className = "modal show";
    m.innerHTML = '<div class="box"><span class="logo">' + TIGER + '</span><h2>' + t("m_title") + "</h2>" +
      '<ol class="steps"><li class="ok">' + t("m1") + "</li><li>" + t("m2") + "</li><li>" + t("m3") + "</li></ol>" +
      '<button class="btn go big wide" data-act="done">' + t("m_done") + " ✓</button>" +
      '<div class="mrow"><button class="link" data-act="again">' + t("m_again") + ' ↗</button><button class="link" data-act="close">' + t("m_cancel") + "</button></div></div>";
  }
  function hideModal() { var m = $("modal"); if (m) m.className = "modal"; modalKey = null; }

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
    del: function (el) { S.home[el.getAttribute("data-l")].splice(+el.getAttribute("data-i"), 1); changed(inList()); },
    add: function (el) { addItem(el.getAttribute("data-l")); },
    sec: function (el) { goSec(el.getAttribute("data-s")); },
    item: function (el) { openSheet(el.getAttribute("data-p")); },
    up: function (el) {
      var l = el.getAttribute("data-l"), a = S.home[l], i = +el.getAttribute("data-i"); var x = a[i]; a[i] = a[i - 1]; a[i - 1] = x;
      changed("home." + l + "." + (i - 1) + ".nombre");
    },
    shclose: closeSheet,
    publish: function (el) { var k = el.getAttribute("data-k"); copyOpen(k); showModal(k); },
    again: function () { if (modalKey) { copyOpen(modalKey); toast(t("copied")); } },
    done: function () { var k = modalKey; S.pub[pubKey(k)] = hash(target(k).text); save(); hideModal(); refreshStatus(); toast(t("saved")); },
    close: hideModal,
    undo: function () { if (!confirm(t("confirmUndo"))) return; S.home = parseHome(D.homeText); save(); render(); },
    sel: function (el) { S.cur = el.getAttribute("data-c"); save(); render(); },
    cat: function (el) { curChar().category = el.getAttribute("data-v"); changed(sheetPath || "char.category"); },
    framed: function (el) { curChar().framed = el.checked ? "yes" : ""; save(); refreshPreview(); refreshStatus(); },
    newchar: function () { var n = (prompt(t("askName")) || "").trim(); if (!n) return; if (!S.chars[n]) S.chars[n] = blankChar(n, "MC"); S.cur = n; save(); render(); },
    rmchar: function () { if (!confirm(t("confirmRemove"))) return; delete S.chars[S.cur]; delete S.pub["char:" + S.cur]; S.cur = null; save(); render(); },
    scopy: function (el) { var s = D.steps[+el.getAttribute("data-i")]; copyText(s.text); window.open(s.url, "_blank", "noopener"); toast(t("copied")); },
    sdone: function (el) { var i = +el.getAttribute("data-i"); S.setup[i] = hash(D.steps[i].text); save(); render(); }
  };

  document.addEventListener("click", function (e) {
    if (e.target.id === "modal") return hideModal();
    var el = e.target.closest("[data-act]"); if (!el || el.disabled) return;
    A[el.getAttribute("data-act")](el);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { hideModal(); closeSheet(); } });
  document.addEventListener("input", function (e) {
    var p = e.target.getAttribute && e.target.getAttribute("data-p"); if (!p) return;
    var r = resolve(p); r.obj[r.k] = e.target.value; save(); refreshStatus(); refreshPreview();
  });

  // tapped something on the page: open the small card for it ("add:main" / "add:side" add a new character first)
  window.addEventListener("message", function (e) {
    var f = $("pv"), p = e.data && e.data.edit;
    if (!f || e.source !== f.contentWindow || typeof p !== "string") return;
    if (p === "add:main" || p === "add:side") addItem(p.slice(4)); else openSheet(p);
  });

  render();
})();
