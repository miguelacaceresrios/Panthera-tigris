// Panthera tigris — app logic. Inlined into "Panthera-tigris.html" by build.mjs.
// window.DATA comes from build.mjs: { wiki, homePage, homeText, designCss, commonCss, steps[] }
// Made for someone young with no tech background: you see your wiki page, tap what you want to change, one big button to publish.
// If the helper set up /api/wiki on Vercel, that button saves straight to the wiki; otherwise it copies and opens the edit page.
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
      board: "Pick what you want to edit", tab_text: "Page texts", textHint: "Pick which texts to change", lblHome: "Home page texts", lblChar: "Character page texts", extra: "More details", extra_ph: "One per line, like: Favorite food: pizza", textsIntro: "These titles and labels show on every page. Empty = the original text.", sending: "Saving…", pubAll: "Save everything", allSaved: "Everything is on the wiki!", autoFail: "Couldn't save by itself. Let's do it by hand.", autoFail2: "Some pages didn't save. Try again.", m_open: "Copy & open the wiki", pickPic: "Choose a picture", pickPics: "Add pictures", uploading: "Uploading picture…", upOk: "Picture uploaded!", upFail: "Couldn't upload the picture.", picHintAuto: "Choose a picture from your device and it uploads by itself.", newTitle: "New character", create: "Create", installAll: "Install everything", autoTitle: "Automatic saving", fmt_b: "Bold", fmt_i: "Italic", fmt_l: "Link to a wiki page", fmt_text: "text", undoLast: "Undo", undone: "Undone!", n_newer: "The wiki has newer changes than what you have here. Which one do you keep?", takeWiki: "Use the wiki's", keepMine: "Keep mine", n_foreign: "This page on the wiki was made another way. If you save, it gets replaced.", gotIt: "Got it", n_conflict: "Someone just changed this page on the wiki. Choose which version to keep.", n_first: "First choose: the wiki's version or yours.", tookWiki: "Done: now you have the wiki's version.", off_file: "This is the file on your computer: automatic saving only works from the Vercel link.", off_nopin: "This browser doesn't have the PIN yet. Type it here or use the ?pin= link.", off_pin: "The PIN is wrong. Type it again.", off_cfg: "Vercel doesn't have the keys yet (BOT_USER, BOT_PASS, EDIT_PIN). Add them and redeploy.", off_short: "The EDIT_PIN in Vercel is too short: use at least 10 characters so nobody can guess it. Change it and redeploy.", off_net: "Couldn't reach /api/wiki. Check that the latest version is deployed.", pinLbl: "PIN", setPin: "Save PIN", test: "Test connection", testing: "Testing…", testOk: "Connected to the wiki as", autoOn: "On: the big button saves straight to the wiki, and pictures upload by themselves.", autoOff: "Off: she copies and pastes by hand. To turn it on (once):", a1: "On Fandom, log in and open <b>Special:BotPasswords</b>. Create one that can edit pages, create pages, upload files and, if you're an admin, edit the site CSS.", a2: "In Vercel → Settings → Environment Variables add <kbd>BOT_USER</kbd> (like <i>Name@PantheraTigris</i>), <kbd>BOT_PASS</kbd> and <kbd>EDIT_PIN</kbd> (a key you make up, 10 characters or more). Then redeploy.", a3: "Send her the link once with <kbd>?pin=YOUR_KEY</kbd> at the end. Her browser remembers it.",
      s_head: "Title & header", s_links: "Lore & Wattpad", s_data: "Details", empty: "Empty — tap to fill in",
      info: "Info", info_ph: "Tell people about your world…",
      mc: "Main characters", sc: "Side characters", ph_name: "Name",
      addMC: "+ Add main character", addSC: "+ Add side character", up: "Move up", offline: "No internet right now. Everything you write stays saved here; put it on the wiki when you're back online.", online: "Back online!", linksTo: "Opens the page:", upType: "This kind of picture can't be used here. Try a JPG or PNG.", down: "Move down", r_who: "Who", r_what: "Sister, best friend…", x_lbl: "Favorite food", x_val: "Pizza", g_cap: "Text under it (optional)", r_add: "+ Add one", ph_pick: "Type or pick a character", del: "Remove",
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
      board: "Elige qué quieres editar", tab_text: "Textos", textHint: "Elige qué textos cambiar", lblHome: "Textos de la portada", lblChar: "Textos de los perfiles", extra: "Más datos", extra_ph: "Uno por línea, como: Comida favorita: pizza", textsIntro: "Estos títulos y etiquetas salen en todas las páginas. Vacío = el texto original.", sending: "Guardando…", pubAll: "Subir todo", allSaved: "¡Todo está en el wiki!", autoFail: "No se pudo guardar solo. Hagámoslo a mano.", autoFail2: "Algunas páginas no se guardaron. Prueba otra vez.", m_open: "Copiar y abrir el wiki", pickPic: "Elegir foto", pickPics: "Añadir fotos", uploading: "Subiendo foto…", upOk: "¡Foto subida!", upFail: "No se pudo subir la foto.", picHintAuto: "Elige una foto de tu dispositivo y se sube sola.", newTitle: "Nuevo personaje", create: "Crear", installAll: "Instalar todo", autoTitle: "Guardado automático", fmt_b: "Negrita", fmt_i: "Cursiva", fmt_l: "Enlace a una página del wiki", fmt_text: "texto", undoLast: "Deshacer", undone: "¡Deshecho!", n_newer: "El wiki tiene cambios más nuevos que lo que tienes aquí. ¿Con cuál te quedas?", takeWiki: "Usar la del wiki", keepMine: "Quedarme con la mía", n_foreign: "Esta página del wiki está hecha de otra forma. Si guardas, se reemplaza.", gotIt: "Entendido", n_conflict: "Alguien acaba de cambiar esta página en el wiki. Elige con qué versión te quedas.", n_first: "Primero elige: la versión del wiki o la tuya.", tookWiki: "Listo: ahora tienes la versión del wiki.", off_file: "Esto es el archivo de tu ordenador: el guardado automático solo funciona desde el enlace de Vercel.", off_nopin: "Este navegador aún no tiene el PIN. Escríbelo aquí o usa el enlace con ?pin=.", off_pin: "El PIN no es correcto. Escríbelo otra vez.", off_cfg: "Vercel aún no tiene las claves (BOT_USER, BOT_PASS, EDIT_PIN). Añádelas y vuelve a desplegar.", off_short: "El EDIT_PIN de Vercel es muy corto: usa al menos 10 caracteres para que nadie lo adivine. Cámbialo y vuelve a desplegar.", off_net: "No se pudo llegar a /api/wiki. Revisa que la última versión esté desplegada.", pinLbl: "PIN", setPin: "Guardar PIN", test: "Probar conexión", testing: "Probando…", testOk: "Conectado al wiki como", autoOn: "Activado: el botón grande guarda directo en el wiki y las fotos se suben solas.", autoOff: "Desactivado: ella copia y pega a mano. Para activarlo (una vez):", a1: "En Fandom, entra con tu cuenta y abre <b>Especial:BotPasswords</b>. Crea una que pueda editar páginas, crear páginas, subir archivos y, si eres admin, editar el CSS del sitio.", a2: "En Vercel → Settings → Environment Variables añade <kbd>BOT_USER</kbd> (como <i>Nombre@PantheraTigris</i>), <kbd>BOT_PASS</kbd> y <kbd>EDIT_PIN</kbd> (una clave que inventes, de 10 caracteres o más). Luego vuelve a desplegar.", a3: "Pásale el enlace una vez con <kbd>?pin=TU_CLAVE</kbd> al final. Su navegador lo recuerda.",
      s_head: "Título y cabecera", s_links: "Lore y Wattpad", s_data: "Datos", empty: "Vacío — toca para llenarlo",
      info: "Info", info_ph: "Cuenta de qué trata tu mundo…",
      mc: "Personajes principales", sc: "Personajes secundarios", ph_name: "Nombre",
      addMC: "+ Añadir principal", addSC: "+ Añadir secundario", up: "Subir", offline: "Ahora no hay internet. Todo lo que escribas queda guardado aquí; ponlo en el wiki cuando vuelva la conexión.", online: "¡Volvió el internet!", linksTo: "Abre la página:", upType: "Este tipo de foto no se puede usar aquí. Prueba con una JPG o PNG.", down: "Bajar", r_who: "Quién", r_what: "Hermana, mejor amiga…", x_lbl: "Comida favorita", x_val: "Pizza", g_cap: "Texto debajo (opcional)", r_add: "+ Añadir", ph_pick: "Escribe o elige un personaje", del: "Quitar",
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
      board: "Pilih apa yang kamu mahu ubah", tab_text: "Teks", textHint: "Pilih teks yang mahu diubah", lblHome: "Teks halaman utama", lblChar: "Teks halaman watak", extra: "Butiran lain", extra_ph: "Satu setiap baris, contohnya: Makanan kegemaran: piza", textsIntro: "Tajuk dan label ini keluar di setiap halaman. Kosong = teks asal.", sending: "Menyimpan…", pubAll: "Simpan semua", allSaved: "Semua sudah ada di wiki!", autoFail: "Tak dapat simpan sendiri. Jom buat secara manual.", autoFail2: "Ada halaman tak tersimpan. Cuba lagi.", m_open: "Salin & buka wiki", pickPic: "Pilih gambar", pickPics: "Tambah gambar", uploading: "Memuat naik gambar…", upOk: "Gambar dimuat naik!", upFail: "Tak dapat muat naik gambar.", picHintAuto: "Pilih gambar dari peranti kamu dan ia dimuat naik sendiri.", newTitle: "Watak baharu", create: "Cipta", installAll: "Pasang semua", autoTitle: "Simpan automatik", fmt_b: "Tebal", fmt_i: "Condong", fmt_l: "Pautan ke halaman wiki", fmt_text: "teks", undoLast: "Buat asal", undone: "Dibatalkan!", n_newer: "Wiki ada perubahan lebih baharu daripada yang ada di sini. Mana satu kamu mahu simpan?", takeWiki: "Guna versi wiki", keepMine: "Kekalkan saya punya", n_foreign: "Halaman wiki ini dibuat dengan cara lain. Kalau kamu simpan, ia akan diganti.", gotIt: "Faham", n_conflict: "Seseorang baru ubah halaman ini di wiki. Pilih versi yang mahu disimpan.", n_first: "Pilih dulu: versi wiki atau versi kamu.", tookWiki: "Siap: sekarang kamu ada versi wiki.", off_file: "Ini fail di komputer kamu: simpan automatik hanya berfungsi dari pautan Vercel.", off_nopin: "Pelayar ini belum ada PIN. Tulis di sini atau guna pautan ?pin=.", off_pin: "PIN salah. Tulis sekali lagi.", off_cfg: "Vercel belum ada kunci (BOT_USER, BOT_PASS, EDIT_PIN). Tambah dan deploy semula.", off_short: "EDIT_PIN di Vercel terlalu pendek: guna sekurang-kurangnya 10 aksara supaya tiada siapa dapat meneka. Tukar dan deploy semula.", off_net: "Tak dapat sambung ke /api/wiki. Semak versi terbaru sudah di-deploy.", pinLbl: "PIN", setPin: "Simpan PIN", test: "Uji sambungan", testing: "Menguji…", testOk: "Disambung ke wiki sebagai", autoOn: "Hidup: butang besar terus simpan ke wiki, dan gambar dimuat naik sendiri.", autoOff: "Mati: dia salin dan tampal secara manual. Untuk hidupkan (sekali sahaja):", a1: "Di Fandom, log masuk dan buka <b>Special:BotPasswords</b>. Cipta satu yang boleh sunting halaman, cipta halaman, muat naik fail dan, jika kamu admin, sunting CSS laman.", a2: "Di Vercel → Settings → Environment Variables tambah <kbd>BOT_USER</kbd> (contohnya <i>Nama@PantheraTigris</i>), <kbd>BOT_PASS</kbd> dan <kbd>EDIT_PIN</kbd> (kunci yang kamu reka, 10 aksara atau lebih). Kemudian deploy semula.", a3: "Hantar pautan kepadanya sekali dengan <kbd>?pin=KUNCI_KAMU</kbd> di hujung. Pelayarnya akan ingat.",
      s_head: "Tajuk & kepala", s_links: "Lore & Wattpad", s_data: "Butiran", empty: "Kosong — sentuh untuk isi",
      info: "Info", info_ph: "Ceritakan tentang dunia kamu…",
      mc: "Watak utama", sc: "Watak sampingan", ph_name: "Nama",
      addMC: "+ Tambah watak utama", addSC: "+ Tambah watak sampingan", up: "Naik", offline: "Tiada internet sekarang. Semua yang kamu tulis tersimpan di sini; letak di wiki bila sambungan kembali.", online: "Internet sudah kembali!", linksTo: "Buka halaman:", upType: "Jenis gambar ini tak boleh digunakan di sini. Cuba JPG atau PNG.", down: "Turun", r_who: "Siapa", r_what: "Adik, kawan baik…", x_lbl: "Makanan kegemaran", x_val: "Piza", g_cap: "Teks di bawah (pilihan)", r_add: "+ Tambah", ph_pick: "Tulis atau pilih watak", del: "Buang",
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
      L.push("{{TarjetaSC|nombre=" + v(m.nombre) + (m.imagen.trim() ? "|imagen=" + v(m.imagen) : "") +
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
  /* ---------------- page texts (Template:Textos on the wiki) ---------------- */
  // every fixed title/label on the pages; the templates ask {{Textos|key}}. Empty = the original text.
  var LBL = [
    ["archive", "Archive", "home"], ["info", "Info", "home"], ["mc", "Main Character", "home"], ["sc", "Side Character", "home"],
    ["lore", "Lore", "home"], ["lore_hint", "Read on Wattpad", "home"], ["follow", "Follow the author", "home"], ["view", "View profile", "home"],
    ["why", "Why I wanted to make this fandom", "home"], ["footer", "A magical kingdom, dreamed up since 2021.", "home"],
    ["back", "← Back to home", "char"], ["character", "Character", "char"], ["pronouns", "Pronouns", "char"], ["age", "Age", "char"],
    ["height", "Height", "char"], ["birthdate", "Birthdate", "char"], ["powers", "Powers", "char"], ["species", "Species", "char"],
    ["role", "Role", "char"], ["appearance", "Appearance", "char"], ["personality", "Personality", "char"],
    ["relationships", "Relationships", "char"], ["gallery", "Gallery", "char"]
  ];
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
  function EL(k) { return LM ? ' data-edit="lbl.' + k + '"' : ""; }

  // data-edit="path" marks what you can tap in the preview to jump to its box
  function E(p) { return LM ? "" : ' data-edit="' + p + '"'; }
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
      '<div class="arc"><div class="arc-bloque arc-header" data-sec="head"><div class="arc-header-logo"><div class="arc-eyebrow"' + EL("archive") + '>' + L("archive") + '</div>' +
      '<div class="arc-logo"' + E(h.logo_imagen.trim() ? "home.logo_imagen" : "home.nombre") + '>' + (h.logo_imagen.trim() ? '<img src="' + h_(fileUrl(h.logo_imagen)) + '" width="320" alt="">' : h_(h.nombre || "The Powerful Club")) + "</div></div>" +
      '<div class="arc-header-divisor"></div><div class="arc-header-derecha"' + E("home.derecha") + '>' + (h.derecha.trim() ? '<div class="arc-header-texto">' + inline(h.derecha) + "</div>" : "") +
      '<div class="arc-nav"><a href="#info"' + EL("info") + '>' + L("info") + '</a> <a href="#mc"' + EL("mc") + '>' + L("mc") + '</a> <a href="#sc"' + EL("sc") + '>' + L("sc") +
      '</a> <a href="' + lore + '" target="_blank"' + EL("lore") + '>' + L("lore") + "</a></div></div></div>" +
      '<div class="arc-bloque arc-info" id="info" data-sec="info"' + E("home.info") + '><div class="arc-titulo"' + EL("info") + '>' + L("info") + '</div>' + blocks(h.info) + "</div>" +
      '<div class="arc-bloque"><div class="arc-titulo" id="mc" data-sec="main"' + EL("mc") + '>' + L("mc") + "</div>" + mc + (LM ? "" : '<div class="pv-add"' + E("add:main") + ">" + t("addMC") + "</div>") + '<div class="arc-separador"></div>' +
      '<div class="arc-titulo" id="sc" data-sec="side"' + EL("sc") + '>' + L("sc") + '</div><div class="arc-sc-grid">' + sc + "</div>" + (LM ? "" : '<div class="pv-add"' + E("add:side") + ">" + t("addSC") + "</div>") + "</div>" +
      '<div class="arc-final"><div class="arc-final-izq" data-sec="links"><div class="arc-lore"' + E("home.lore_url") + '><a href="' + lore + '" target="_blank"' + EL("lore") + '>↗ ' + L("lore") + ' <span class="arc-lore-hint"' + EL("lore_hint") + '>' + L("lore_hint") + "</span></a></div>" +
      '<div class="arc-bloque arc-wattpad"' + E("home.wattpad_url") + '><a href="' + h_(h.wattpad_url) + '" target="_blank"><span class="arc-eyebrow arc-wattpad-eyebrow"' + EL("follow") + '>' + L("follow") + "</span>" +
      '<span class="arc-wattpad-nombre">Wattpad</span><span class="arc-wattpad-handle">@' + h_(wpUser(h)) + '</span><span class="arc-wattpad-cta"' + EL("view") + '>' + L("view") + " ↗</span></a></div></div>" +
      '<div class="arc-bloque arc-por-que" data-sec="why"' + E("home.por_que") + '><div class="arc-por-que-titulo"' + EL("why") + '>' + L("why") + "</div>" + blocks(h.por_que) + "</div></div>" +
      '<div class="arc-pie"><div class="arc-pie-ornamento">✦</div><div class="arc-pie-nombre"' + E("home.nombre") + '>' + h_(h.nombre || "The Powerful Club") + "</div>" +
      '<div class="arc-pie-linea"' + EL("footer") + '>' + L("footer") + "</div>" +
      '<div class="arc-pie-enlaces"><a href="' + lore + '" target="_blank">' + L("lore") + ' ↗</a> <a href="' + h_(h.wattpad_url) + '" target="_blank">Wattpad ↗</a></div></div></div>';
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
    var catK = c.category === "MC" ? "mc" : c.category === "SC" ? "sc" : "character", cat = L(catK);
    var LOREM = '<span class="arc-lorem">Lorem ipsum</span>';
    var LOREM_LONG = '<span class="arc-lorem">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</span>';
    function has(k) { return String(c[k] || "").trim(); }
    // every stat is always shown; empty ones say "Lorem ipsum" (same as the template)
    var stats = ["pronouns", "age", "height", "birthdate", "powers", "species", "role"]
      .map(function (k) { return "<div" + E("char." + k) + "><b" + EL(k) + ">" + L(k) + ":</b> " + (has(k) ? inline(c[k]) : LOREM) + "</div>"; }).join("") +
      extraRows(c.extra).map(function (r) { return "<div" + E("char.extra") + ">" + (r[0] ? "<b>" + inline(r[0]) + ":</b> " : "") + inline(r[1]) + "</div>"; }).join("");
    function box(cls, k, html, p) { return '<div class="' + cls + '"' + E(p) + ' data-sec="' + p.split(".")[1] + '"><div class="arc-perfil-campo-titulo"' + EL(k) + ">" + L(k) + "</div>" + html + "</div>"; }
    var rel = String(c.relationships || "").split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
    var gal = String(c.gallery || "").split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
    var img = has("image") ? '<img src="' + h_(fileUrl(c.image)) + '" alt="">' : "";
    var photo = has("framed")
      ? '<div class="arc-enmarcada" data-sec="photo"' + E("char.image") + '>' + img + "</div>"
      : '<div class="arc-polaroid" data-sec="photo"' + E("char.image") + '><div class="arc-polaroid-foto">' + img + '</div><div class="arc-polaroid-nombre">' + name + "</div></div>";
    var body =
      '<div class="arc"><div class="arc-volver"><a href="#"' + EL("back") + ">" + L("back") + "</a></div>" +
      '<div class="arc-bloque arc-perfil-top" data-sec="cdata"><div class="arc-perfil-datos"><div class="arc-perfil-categoria"' + (LM ? EL(catK) : E("char.category")) + '>' + cat + "</div>" +
      '<div class="arc-perfil-nombre"' + E("char.name") + '>' + name + '</div><div class="arc-perfil-stats">' + stats + "</div></div>" + photo + "</div>" +
      box("arc-bloque arc-perfil-caja", "appearance", has("appearance") ? blocks(c.appearance) : LOREM_LONG, "char.appearance") +
      box("arc-bloque arc-perfil-caja", "personality", has("personality") ? blocks(c.personality) : LOREM_LONG, "char.personality") +
      box("arc-perfil-seccion", "relationships", "<ul>" + (rel.length
        ? rel.map(function (l) { return "<li>" + inline(l.replace(/^\*\s*/, "")) + "</li>"; }).join("")
        : [1, 2, 3].map(function () { return "<li>" + LOREM + " — dolor sit</li>"; }).join("")) + "</ul>", "char.relationships") +
      box("arc-perfil-seccion arc-galeria", "gallery", gal.length
        ? '<div class="pv-gal">' + gal.map(function (g) { var x = g.split("|"); return '<img src="' + h_(fileUrl(x[0])) + '" alt="" title="' + h_(x[1] || "") + '">'; }).join("") + "</div>"
        : '<div class="arc-galeria-vacia"><div></div><div></div><div></div></div>', "char.gallery") +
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
    CF.forEach(function (k) { if (p[k] != null) c[k] = p[k]; });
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

  /* ---------------- state ---------------- */
  var S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  S.home = S.home || parseHome(D.homeText);
  S.chars = S.chars || {}; S.pub = S.pub || {}; S.setup = S.setup || {}; S.lbl = S.lbl || {}; S.lblView = S.lblView || "home";
  // in step with the wiki: revision each page is based on, the wiki's version when both changed, characters in the wiki's categories
  S.base = S.base || {}; S.remote = S.remote || {}; S.wikiChars = S.wikiChars || { main: [], side: [] };
  S.tab = S.tab || "home";
  // first visit: pick the browser language if we have it (Malay, Spanish), else English
  var nav = (navigator.language || "").slice(0, 2);
  S.lang = T[S.lang] ? S.lang : (nav === "ms" || nav === "es" ? nav : "en");
  var opened = {};

  /* ---------------- automatic saving (only when /api/wiki is set up on Vercel) ---------------- */
  // the helper sends the link once with ?pin=…; the browser keeps it
  var LOC = window.location || {}, PIN_KEY = KEY + "-pin", pin = "", AUTO = false;
  try { pin = localStorage.getItem(PIN_KEY) || ""; } catch (e) {}
  var pm = /[?&]pin=([^&]+)/.exec(LOC.search || "");
  if (pm) { pin = decodeURIComponent(pm[1]); try { localStorage.setItem(PIN_KEY, pin); history.replaceState(null, "", LOC.pathname); } catch (e) {} }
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
    (S.wikiChars.main || []).forEach(function (n) { add(n, "MC"); });
    (S.wikiChars.side || []).forEach(function (n) { add(n, "SC"); });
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
  function setupState(i) { var h = hash(stepText(i)); return S.setup[i] === h ? "ok" : (S.setup[i] ? "upd" : "todo"); }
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
    else ctl = '<input data-p="' + path + '" value="' + val + '" placeholder="' + esc(opts.ph || "") + '"' + (opts.list ? ' list="' + opts.list + '"' : "") + ">";
    var hint = opts.pic && AUTO ? t("picHintAuto") : opts.hint;
    // text boxes get B / I / link buttons (the wiki's '''bold''', ''italic'', [[link]]); they sit outside the label
    var tools = opts.area && !opts.multi ? '<div class="fmt">' +
      '<button type="button" data-act="fmt" data-f="b" data-p="' + path + '" title="' + esc(t("fmt_b")) + '"><b>B</b></button>' +
      '<button type="button" data-act="fmt" data-f="i" data-p="' + path + '" title="' + esc(t("fmt_i")) + '"><i>I</i></button>' +
      '<button type="button" data-act="fmt" data-f="l" data-p="' + path + '" title="' + esc(t("fmt_l")) + '">' + ICON.link + "</button></div>" : "";
    // a small picture under the picture's name, so she sees it's the right one
    var raw = String(getP(path) || "").trim();
    var thumb = opts.pic && !opts.multi ? '<img class="thumb" data-thumb="' + path + '" alt="" src="' + (raw ? esc(fileUrl(raw)) : "") + '"' + (raw ? "" : " hidden") + ">" : "";
    return (label && tools ? '<span class="f-lbl">' + esc(label) + "</span>" : "") + tools +
      '<label class="f">' + (label && !tools ? "<span>" + esc(label) + "</span>" : "") + ctl + (hint ? "<small>" + esc(hint) + "</small>" : "") + "</label>" + thumb +
      (opts.pic && AUTO ? '<label class="btn sm pick">' + ICON.photo + t(opts.multi ? "pickPics" : "pickPic") +
        '<input type="file" accept="image/*" data-up="' + path + '"' + (opts.multi ? " multiple" : "") + " hidden></label>" : "");
  }

  /* ---------------- row editors: one line of the wiki text = one row with two boxes ---------------- */
  // Friends & family "Haley — sister", More details "Food: pizza", Gallery "Picture.png|caption"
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
        '<button class="ib" data-act="rup" data-p="' + path + '" data-i="' + i + '" title="' + esc(t("up")) + '"' + (i === 0 ? " disabled" : "") + ">↑</button>" +
        '<button class="ib" data-act="rdel" data-p="' + path + '" data-i="' + i + '" title="' + esc(t("del")) + '">✕</button></div>';
    }).join("");
    return (label ? '<span class="f-lbl">' + esc(label) + "</span>" : "") + '<div class="rows" data-rows="' + path + '">' + rows + "</div>" +
      '<div class="sh-row"><button class="btn sm add" data-act="radd" data-p="' + path + '">' + t("r_add") + "</button>" +
      (kind === "gal" && AUTO ? '<label class="btn sm pick">' + ICON.photo + t("pickPics") + '<input type="file" accept="image/*" data-up="' + path + '" multiple hidden></label>' : "") + "</div>" +
      (kind === "rel" ? nameList() : "");
  }
  // name suggestions while typing: every character the tool knows
  function nameList() { return '<datalist id="chnames">' + charList().map(function (c) { return '<option value="' + esc(c.title) + '">'; }).join("") + "</datalist>"; }

  function card(title, body) { return '<section class="card"><div class="wc"><h2>' + esc(title) + "</h2>" + body + "</div></section>"; }

  // page header: what you're editing, whether it's on the wiki, and the one big button
  function head(key, title) {
    return '<div class="head card"><h1>' + esc(title) + '</h1><span id="state"></span>' +
      '<button class="btn sm undo" data-act="undolast" id="undobtn" hidden>↶ ' + t("undoLast") + "</button>" +
      '<button class="btn pri big" data-act="publish" data-k="' + key + '">' + t("publish") + " ↗</button>" +
      '<div class="notice" id="notice">' + noticeHtml(pubKey(key)) + "</div></div>";
  }
  function stateHtml(key) { var ok = isFresh(key); return '<span class="state' + (ok ? " ok" : "") + '">' + (ok ? t("status_ok") : t("status_no")) + "</span>"; }

  // the wiki page itself is the editor: tap something and a small card opens with just that box
  function stage(doc, foot) {
    return '<section class="card pv stage"><div class="pv-lbl"><span class="hand">' + ICON.tap + "</span>" + t("tapHint") + "</div>" +
      '<iframe id="pv" title="' + t("preview") + '" srcdoc="' + esc(doc) + '"></iframe></section>' + (foot ? '<div class="foot">' + foot + "</div>" : "");
  }
  function sampleChar() { var c = curChar(); if (c) return [c, S.cur]; var f = charList()[0]; return [S.chars[f && f.title] || blankChar(f ? f.title : "Haley", "MC"), f ? f.title : "Haley"]; }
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

  /* ---------------- look: tiger icon, menu icons, avatars ---------------- */
  var TIGER = (document.getElementById("tiger-svg") || {}).innerHTML || "";
  var ICON = {
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6V4h16v2"/><path d="M12 4v16"/><path d="M9 20h6"/></svg>',
    photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-5-5-7 7"/></svg>',
    tap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5a2 2 0 0 1 4 0v5"/><path d="M13 10a2 2 0 0 1 4 0v1"/><path d="M17 11a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L4.6 15a2 2 0 0 1 3.2-2.4L9 14"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
    char: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M2.5 19c.8-3.4 3-5 5.5-5s4.7 1.6 5.5 5"/><path d="M14 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 4 1.4 4.6 4.5"/></svg>',
    setup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>'
  };
  // each character gets a steady soft color for their round avatar
  var AV = ["#E07A2E", "#5BAE7A", "#D8708F", "#6C9BD2", "#B68A4E", "#9A7BC4", "#3F8A5C", "#E3A63A"];
  function avColor(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return AV[Math.abs(h) % AV.length]; }
  function initials(s) { var p = String(s).trim().split(/\s+/); return ((p[0] || "")[0] || "?").toUpperCase() + (p[1] ? p[1][0].toUpperCase() : ""); }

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
    if (S.tab === "text") {
      var vals = function (g) { return LBL.filter(function (x) { return x[2] === g; }).map(function (x) { return String(S.lbl[x[0]] || "").trim() || x[1]; }).join(", "); };
      return [["lbl_home", t("lblHome"), vals("home")], ["lbl_char", t("lblChar"), vals("char")]];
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
  function renderBoard() { var b = $("board"); if (b && (S.tab === "home" || S.tab === "text" || (S.tab === "char" && curChar()))) b.innerHTML = boardHtml(); }

  function viewText() {
    return head("labels", t("tab_text")) + '<section class="card board-card"><div class="pv-lbl">' + t("textHint") + '</div><p class="intro sm">' + t("textsIntro") + "</p>" +
      '<div class="board two-tiles" id="board">' + boardHtml() + "</div></section>" + stage(currentDoc(), "");
  }

  function viewHome() {
    return head("home", t("tab_home")) + board() + stage(currentDoc(), '<button class="link" data-act="undo">' + t("undo") + "</button>");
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
    return pills + head("char", c.name || S.cur) + board() + stage(currentDoc(), '<button class="link" data-act="rmchar">' + t("removeChar") + "</button>");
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
    var pinBox = autoWhy !== "file" ? '<div class="pinrow"><input id="pinbox" type="password" autocomplete="off" placeholder="' + esc(t("pinLbl")) + '">' +
      '<button class="btn sm" data-act="setpin">' + t("setPin") + "</button></div>" : "";
    var auto = card(t("autoTitle"), AUTO
      ? '<p class="intro">✓ ' + t("autoOn") + '</p><button class="btn sm" data-act="acheck">' + t("test") + '</button> <span id="acheck" class="acheck"></span>'
      : (autoWhy ? '<p class="whyoff">' + t("off_" + autoWhy) + "</p>" : "") + pinBox +
        '<p class="intro">' + t("autoOff") + '</p><ol class="how"><li>' + t("a1") + "</li><li>" + t("a2") + "</li><li>" + t("a3") + "</li></ol>");
    return '<div class="setup">' + auto + card(t("setupTitle"),
      (AUTO && n < D.steps.length ? '<button class="btn pri" data-act="sall">' + t("installAll") + "</button>" : "") +
      '<p class="intro">' + t("setupIntro") + "</p>" +
      '<ol class="how"><li>' + t("h1") + "</li><li>" + t("h2") + "</li></ol>" +
      '<div class="lbl">' + n + " / " + D.steps.length + (n === D.steps.length ? " · " + t("allDone") : "") + "</div>" +
      '<div class="meter"><i style="width:' + Math.round(n / D.steps.length * 100) + '%"></i></div>' + rows) + "</div>";
  }

  function renderTabs() {
    var tabs = ["home", "char", "text"]; if (S.tab === "setup") tabs.push("setup");
    var dirty = { home: !isFresh("home"), char: false, text: hasLabels() && !isFresh("labels"), setup: setupPending() };
    $("tabs").innerHTML = tabs.map(function (k) {
      return '<button class="' + (S.tab === k ? "on" : "") + '" data-act="tab" data-tab="' + k + '">' + ICON[k] + t("tab_" + k) + (dirty[k] ? '<span class="dot"></span>' : "") + "</button>";
    }).join("");
    $("helper").textContent = t("helper");
    var pa = $("puball"), n = AUTO ? pending().length : 0;
    if (pa) pa.innerHTML = n >= 2 ? '<button class="btn pri wide" data-act="puball">' + t("pubAll") + " (" + n + ")</button>" : "";
    ["en", "es", "ms"].forEach(function (l) { $("l-" + l).className = S.lang === l ? "on" : ""; });
  }
  function render() {
    closeSheet();
    document.documentElement.lang = S.lang;
    $("view").innerHTML = S.tab === "home" ? viewHome() : S.tab === "char" ? viewChar() : S.tab === "text" ? viewText() : viewSetup();
    renderTabs(); renderPills();
    if (S.tab !== "setup") refreshStatus();
  }

  /* ---------------- undo ---------------- */
  // a snapshot before each card opens and before adding / removing / moving / switching version; kept while the tool is open
  var HIST = [];
  function snapshot() { return JSON.stringify({ home: S.home, chars: S.chars, lbl: S.lbl }); }
  function snap() { var x = snapshot(); if (HIST[HIST.length - 1] !== x) HIST.push(x); if (HIST.length > 40) HIST.shift(); }
  function canUndo() { var now = snapshot(); return HIST.some(function (x) { return x !== now; }); }
  function undoLast() {
    var now = snapshot(), x;
    while (HIST.length && (x = HIST.pop()) === now) x = null;
    if (!x) return;
    var o = JSON.parse(x); S.home = o.home; S.chars = o.chars; S.lbl = o.lbl;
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
        (l === "side" ? '<button class="ib" data-act="item" data-p="' + base + 'nombre" title="' + esc(t("f_image")) + '">✎</button>' : "") +
        '<button class="ib" data-act="del" data-l="' + l + '" data-i="' + i + '" title="' + esc(t("del")) + '">✕</button></div>';
    }).join("");
    return [t(l === "main" ? "mc" : "sc"), rows + '<button class="btn sm add" data-act="add" data-l="' + l + '">' + t(l === "main" ? "addMC" : "addSC") + "</button>" + nameList()];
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
      if (l === "side") body += field(t("f_image"), base + "imagen", { ph: "Joyce.png", hint: t("picHint"), pic: 1 }) + field(t("tag"), base + "etiqueta", { ph: t("ph_tag") });
      body += '<div class="sh-row"><button class="btn sm" data-act="up" data-l="' + l + '" data-i="' + i + '"' + (i === 0 ? " disabled" : "") + ">↑ " + t("up") + "</button>" +
        '<button class="btn sm" data-act="down" data-l="' + l + '" data-i="' + i + '"' + (i === S.home[l].length - 1 ? " disabled" : "") + ">↓ " + t("down") + "</button>" +
        '<button class="btn sm del" data-act="del" data-l="' + l + '" data-i="' + i + '">✕ ' + t("del") + "</button></div>";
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
        return [t("f_image"), field("", "char.image", { ph: "Haley.png", hint: t("picHint"), pic: 1 }) +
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
    sh.innerHTML = '<div class="sh-head"><b>' + esc(it[0]) + '</b><button class="ib" data-act="shclose" title="' + t("ok") + '">✕</button></div>' + it[1] +
      (it[2] ? "" : '<button class="btn pri wide" data-act="shclose">' + t("ok") + " ✓</button>");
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
  function changed(reopen) { save(); refreshPreview(true); refreshStatus(); if (reopen) openSheet(reopen); else closeSheet(); }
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
      '<ol class="steps">' + (needOpen ? '<li><button class="btn sm pri" data-act="again">' + t("m_open") + " ↗</button></li>" : '<li class="ok">' + t("m1") + "</li>") +
      "<li>" + t("m2") + "</li><li>" + t("m3") + "</li></ol>" +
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
    // helper: type the PIN here instead of using the ?pin= link
    setpin: function () {
      pin = ($("pinbox").value || "").trim(); try { localStorage.setItem(PIN_KEY, pin); } catch (e) {}
      autoWhy = ""; checkAuto(); render();
    },
    // helper: log in to the wiki without changing anything, show the exact answer
    acheck: function (el) {
      var out = $("acheck"); el.disabled = true; out.className = "acheck"; out.textContent = t("testing");
      api({ action: "check" }).then(function (j) {
        el.disabled = false; out.className = "acheck ok"; out.textContent = "✓ " + t("testOk") + " " + j.user;
      }, function (e) {
        el.disabled = false; out.className = "acheck bad"; out.textContent = "✕ " + (e.detail || e.message);
      });
    },
    sall: function (el) {
      if (offline()) { toast(t("offline"), true); return; }
      el.disabled = true; el.textContent = t("sending");
      var list = D.steps.map(function (st, i) { return { i: i, pk: i === LBL_STEP ? "labels" : "", title: st.title, text: stepText(i) }; }).filter(function (x) { return setupState(x.i) !== "ok"; });
      saveAll(list, function (x) { S.setup[x.i] = hash(x.text); if (x.i === LBL_STEP) markLabels(); save(); })
        .then(function () { render(); toast(t("allDone")); }, function () { render(); toast(t("autoFail2"), true); });
    },
    again: function () { if (modalKey) { copyOpen(modalKey); toast(t("copied")); } },
    done: function () { var k = modalKey; S.pub[pubKey(k)] = hash(target(k).text); if (k === "labels") markLabels(); save(); hideModal(); refreshStatus(); toast(t("saved")); },
    close: hideModal,
    undo: function () { if (!confirm(t("confirmUndo"))) return; snap(); S.home = parseHome(D.homeText); save(); render(); },
    sel: function (el) { S.cur = el.getAttribute("data-c"); save(); render(); syncPage("char:" + S.cur); },
    cat: function (el) { snap(); curChar().category = el.getAttribute("data-v"); changed(sheetPath || "char.category"); },
    framed: function (el) { snap(); curChar().framed = el.checked ? "yes" : ""; save(); refreshPreview(); refreshStatus(); },
    newchar: function () { openSheet("new"); },
    create: function () {
      // page names can't have these characters
      var n = ($("newname").value || "").replace(/[:#<>\[\]{}|]/g, "").trim(); if (!n) return;
      if (!S.chars[n]) { S.chars[n] = blankChar(n, "MC"); S.chars[n].created = 1; } S.cur = n; save(); render(); goSec("cdata");
    },
    rmchar: function () { if (!confirm(t("confirmRemove"))) return; snap(); delete S.chars[S.cur]; delete S.pub["char:" + S.cur]; S.cur = null; save(); render(); },
    scopy: function (el) { var i = +el.getAttribute("data-i"), s = D.steps[i]; copyText(stepText(i)); window.open(s.url, "_blank", "noopener"); toast(t("copied")); },
    sdone: function (el) { var i = +el.getAttribute("data-i"); S.setup[i] = hash(stepText(i)); if (i === LBL_STEP) markLabels(); save(); render(); }
  };

  document.addEventListener("click", function (e) {
    if (e.target.id === "modal") return hideModal();
    var el = e.target.closest("[data-act]"); if (!el || el.disabled) return;
    A[el.getAttribute("data-act")](el);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { hideModal(); closeSheet(); }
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
  document.addEventListener("change", function (e) {
    var p = e.target.getAttribute && e.target.getAttribute("data-up"); if (!p) return;
    var files = [].slice.call(e.target.files || []), multi = e.target.multiple, names = [];
    if (!files.length) return;
    toast(t("uploading"));
    (function next(i) {
      if (i >= files.length) {
        var r = resolve(p);
        r.obj[r.k] = multi ? [String(r.obj[r.k] || "").trim()].concat(names).filter(Boolean).join("\n") : names[0];
        changed(sheetPath); toast(t("upOk")); return;
      }
      prepImage(files[i]).then(function (img) { return api({ action: "upload", name: img.name, data: img.data }); })
        .then(function (j) { names.push(j.name); next(i + 1); }, function (e) { toast(t(e && e.code === "type" ? "upType" : "upFail"), true); });
    })(0);
  });
  document.addEventListener("input", function (e) {
    var box = e.target.closest && e.target.getAttribute("data-rj") != null && e.target.closest("[data-rows]");
    if (box) {
      var rp = box.getAttribute("data-rows"), kind = ROWK[rp];
      setRows(rp, [].map.call(box.querySelectorAll(".row"), function (row) {
        var ins = row.querySelectorAll("input"); return joinRow(kind, ins[0].value, ins[1].value);
      }));
      save(); refreshStatus(); refreshPreview();
      var im = e.target.parentNode.querySelector(".rthumb");
      if (im && e.target.getAttribute("data-rj") === "0") { var fn = e.target.value.trim(); im.hidden = !fn; im.src = fn ? fileUrl(fn) : ""; }
      return;
    }
    var p = e.target.getAttribute && e.target.getAttribute("data-p"); if (!p) return;
    var r = resolve(p); r.obj[r.k] = e.target.value; keepPage(p); save(); refreshStatus(); refreshPreview();
    var th = document.querySelector && document.querySelector('[data-thumb="' + p + '"]');
    if (th) { var nm = e.target.value.trim(); th.hidden = !nm; th.src = nm ? fileUrl(nm) : ""; }
  });

  // tapped something on the page: open the small card for it ("add:main" / "add:side" add a new character first)
  window.addEventListener("message", function (e) {
    var f = $("pv"), p = e.data && e.data.edit;
    if (!f || e.source !== f.contentWindow || typeof p !== "string") return;
    if (p === "add:main" || p === "add:side") addItem(p.slice(4)); else openSheet(p);
  });

  render();
  checkAuto();

  // without internet: tell her once, and check the automatic saving again when it's back
  if (window.addEventListener) {
    window.addEventListener("offline", function () { toast(t("offline"), true); });
    window.addEventListener("online", function () { toast(t("online")); checkAuto(); });
  }
  // keep a copy of the tool so it opens without internet (only from the Vercel / GitHub Pages link)
  if (/^https?:$/.test(LOC.protocol || "") && window.navigator && navigator.serviceWorker) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
