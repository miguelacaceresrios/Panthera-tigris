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
      status_ok: "Up to date on the wiki", status_no: "Only here for now", publish: "Put it on the wiki",
      preview: "This is how it will look", tapHint: "Tap any text on the page to write. To reorder, drag by the little dots.", ok: "Done", tag: "Label", type: "Type",
      board: "What would you like to change today?", strip: "Parts of the page", tab_text: "Page texts", textHint: "Which texts would you like to change?", lblHome: "Home page texts", lblChar: "Character page texts", extra: "More details", extra_ph: "One per line, like: Favorite food: pizza", textsIntro: "These titles show on every page. Leave one empty and it goes back to the original.", sending: "Saving…", pubAll: "Save everything", allSaved: "Everything is on the wiki!", autoFail: "It couldn't save by itself. Let's do it by hand, it's quick.", autoFail2: "Some pages didn't save. Try again.", m_open: "Copy & open the wiki", pickPic: "Choose a picture", pickPics: "Add pictures", uploading: "Uploading picture…", upOk: "Picture uploaded!", upFail: "Couldn't upload the picture.", picHintAuto: "Choose a picture from your device and it uploads by itself.", newTitle: "New character", create: "Create", installAll: "Install everything", autoTitle: "Automatic saving", fmt_b: "Bold", fmt_i: "Italic", fmt_l: "Link to a wiki page", fmt_text: "text", undoLast: "Undo", undone: "Undone!", n_newer: "The wiki has newer changes than what you have here. Which one do you keep?", takeWiki: "Use the wiki's", keepMine: "Keep mine", n_foreign: "This page on the wiki was made another way. If you save, it gets replaced.", gotIt: "Got it", n_conflict: "Someone just changed this page on the wiki. Choose which version to keep.", n_first: "First choose: the wiki's version or yours.", tookWiki: "Done: now you have the wiki's version.", off_file: "This is the file on your computer: automatic saving only works from the Vercel link.", off_nopin: "This browser doesn't have the PIN yet. Type it here or use the ?pin= link.", off_pin: "The PIN is wrong. Type it again.", off_cfg: "Vercel doesn't have the keys yet (BOT_USER, BOT_PASS, EDIT_PIN). Add them and redeploy.", off_short: "The EDIT_PIN in Vercel is too short: use at least 10 characters so nobody can guess it. Change it and redeploy.", off_net: "Couldn't reach /api/wiki. Check that the latest version is deployed.", pinLbl: "PIN", setPin: "Save PIN", test: "Test connection", testing: "Testing…", testOk: "Connected to the wiki as", autoOn: "On: the big button saves straight to the wiki, and pictures upload by themselves.", autoOff: "Off: she copies and pastes by hand. To turn it on (once):", a1: "On Fandom, log in and open <b>Special:BotPasswords</b>. Create one that can edit pages, create pages, upload files and, if you're an admin, edit the site CSS.", a2: "In Vercel → Settings → Environment Variables add <kbd>BOT_USER</kbd> (like <i>Name@PantheraTigris</i>), <kbd>BOT_PASS</kbd> and <kbd>EDIT_PIN</kbd> (a key you make up, 10 characters or more). Then redeploy.", a3: "Send her the link once with <kbd>?pin=YOUR_KEY</kbd> at the end. Her browser remembers it.",
      s_head: "Title & header", s_links: "Lore & Wattpad", s_data: "Details", empty: "Empty, tap to fill it in",
      info: "Info", info_ph: "Tell people about your world…",
      mc: "Main characters", sc: "Side characters", ph_name: "Name",
      addMC: "Add main character", addSC: "Add side character", up: "Move up", cv_move: "Drag to move", cv_more: "More options", cv_del: "Remove", ad_btn: "Add", ad_title: "What would you like to add?", ad_main: "Main character", ad_mainD: "Goes on the home page list", ad_side: "Side character", ad_sideD: "With their own card and photo", ad_new: "Character page", ad_newD: "A new page for someone", ad_extra: "A detail", ad_extraD: "Like a favourite colour or a birthday", ad_rel: "Friend or family", ad_relD: "Someone in their life", ad_pic: "Photos for the gallery", ad_picD: "From your computer or phone", cv_up: "Move earlier", cv_down: "Move later", cv_dup: "Duplicate", cv_pic: "Change photo", cv_addPics: "Add photos", cv_clear: "Remove photo", cv_b: "Bold", cv_i: "Italic", cv_link: "Link (Ctrl+K)", cv_linkPh: "Wiki page or https://…", cv_lok: "Put the link", cv_unlink: "Remove the link", cv_removed: "Removed. Was that a slip? Tap Undo.", cv_needAuto: "Dropping photos here needs automatic saving. For now, upload it to the wiki and type its name.", cv_addRel: "Add friend or family", cv_addPic: "Add pictures", cv_addInfo: "Add a detail", dn_title: "Your wiki has a new look waiting", dn_sub: "{n} of the {all} pieces still need to go in. It only takes doing once.", dn_how: "Show me", savedHere: "Saved", savedTip: "Saved on this device. Put it on the wiki whenever you're ready.", m2t: "In that tab, touch and hold inside the big text box and choose <b>Select all</b>. Then touch and hold again and choose <b>Paste</b>.", h2t: "There: touch and hold → <b>Select all</b> → <b>Paste</b>, then <b>Save</b>.", mwait: "When you come back to this tab, the wiki is checked by itself.", notYet: "The changes aren't on the wiki yet. Did you press Save?", ck_link: "The keys go in the Vercel project of this link:", ck_wait: "Checking…", ck_server: "Saving server (/api/wiki)", ck_server_no: "There's no server at this link (the GitHub Pages copy can't save by itself). Use the Vercel link.", ck_keys: "Keys BOT_USER, BOT_PASS and EDIT_PIN", ck_keys_no: "Vercel doesn't see them. Add them in this project → Settings → Environment Variables, tick Production, then Deployments → Redeploy.", ck_pinlen: "EDIT_PIN has 10 characters or more", ck_pinlen_no: "It's too short. Make it longer in Vercel, then Redeploy.", ck_pinhere: "The PIN is saved in this browser", ck_pinhere_no: "Type it below, or open the link once with ?pin=… at the end.", sampleName: "Name", offline: "No internet right now. What you write stays here, and you can put it on the wiki once you're back.", online: "Back online!", linksTo: "Opens the page:", upType: "This kind of picture can't be used here. Try a JPG or PNG.", down: "Move down", r_who: "Who", r_what: "Sister, best friend…", x_lbl: "Favorite food", x_val: "Pizza", g_cap: "Text under it (optional)", r_add: "Add another", ph_pick: "Type or pick a character", del: "Remove",
      scExtra: "Pictures and labels (optional)", ph_img: "Picture, e.g. Portrait.png", ph_tag: "Label, e.g. Friend",
      why: "Why I made this fandom",
      more: "More options", f_nombre: "Wiki name", f_logo: "Logo picture", f_derecha: "Short text above the menu",
      lore: "Lore link", wattpad: "Wattpad profile link", wpUser: "Wattpad username",
      undo: "Start over from the original", confirmUndo: "Erase your changes and start over from the original?",
      picHint: "Upload the picture to the wiki first, then write its name here, like Portrait.png",
      newChar: "New", askName: "What's the character's name?", noChars: "No characters yet. Tap “New” to make the first one.",
      f_name: "Name", catMC: "Main character", catSC: "Side character", f_image: "Picture",
      pronouns: "Pronouns", age: "Age", height: "Height", birthdate: "Birthday", powers: "Powers", species: "Species", role: "Role",
      appearance: "What they look like", personality: "Personality", rel: "Friends & family", h_rel: "One per line, like: Name — sister",
      f_framed: "My picture already has its own frame and name", gallery: "Gallery", h_gal: "One picture name per line",
      removeChar: "Remove this character from the list", confirmRemove: "Remove this character from the list? (The wiki page stays.)",
      m_title: "Let's put it on the wiki!",
      m1: "Everything is copied, and the wiki opened in a new tab.",
      m2: "In that tab, click inside the big text box. Press <kbd>Ctrl</kbd> + <kbd>A</kbd>, then <kbd>Ctrl</kbd> + <kbd>V</kbd>.",
      m3: "Press the <b>Save</b> button.",
      m_done: "Done! It's saved", m_again: "Open the wiki again", m_cancel: "Not now",
      saved: "Saved! It's on the wiki now.", copied: "Copied!", fail: "Couldn't copy. Try another browser.",
      helper: "Setup (for the helper)", hello: "Welcome back!", helloSub: "Here is your wiki.", stat_mc: "main", stat_sc: "side", stat_prof: "profiles on the wiki",
      setupTitle: "Wiki design", setupIntro: "This installs the look of the wiki. It's done once. Later, only redo the items marked “Updated”.",
      h1: "Copy & open: the text is copied and the wiki opens.", h2: "There: <kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd>, then <b>Save</b>.",
      stDone: "Done", stPending: "To do", stUpd: "Updated", markDone: "Mark done", open: "Copy & open", allDone: "Everything is installed."
    },
    es: {
      tab_home: "Portada", tab_char: "Personajes", tab_setup: "Instalación",
      status_ok: "Al día en el wiki", status_no: "Por ahora solo está aquí", publish: "Ponerlo en el wiki",
      preview: "Así se va a ver", tapHint: "Toca cualquier texto de la página para escribir. Para ordenar, arrastra desde los puntitos.", ok: "Listo", tag: "Etiqueta", type: "Tipo",
      board: "¿Qué quieres cambiar hoy?", strip: "Partes de la página", tab_text: "Textos", textHint: "¿Qué textos quieres cambiar?", lblHome: "Textos de la portada", lblChar: "Textos de los perfiles", extra: "Más datos", extra_ph: "Uno por línea, como: Comida favorita: pizza", textsIntro: "Estos títulos salen en todas las páginas. Si dejas uno vacío, vuelve al original.", sending: "Guardando…", pubAll: "Subir todo", allSaved: "¡Todo está en el wiki!", autoFail: "No se pudo guardar solo. Lo hacemos a mano, es rápido.", autoFail2: "Algunas páginas no se guardaron. Prueba otra vez.", m_open: "Copiar y abrir el wiki", pickPic: "Elegir foto", pickPics: "Añadir fotos", uploading: "Subiendo foto…", upOk: "¡Foto subida!", upFail: "No se pudo subir la foto.", picHintAuto: "Elige una foto de tu dispositivo y se sube sola.", newTitle: "Nuevo personaje", create: "Crear", installAll: "Instalar todo", autoTitle: "Guardado automático", fmt_b: "Negrita", fmt_i: "Cursiva", fmt_l: "Enlace a una página del wiki", fmt_text: "texto", undoLast: "Deshacer", undone: "¡Deshecho!", n_newer: "El wiki tiene cambios más nuevos que lo que tienes aquí. ¿Con cuál te quedas?", takeWiki: "Usar la del wiki", keepMine: "Quedarme con la mía", n_foreign: "Esta página del wiki está hecha de otra forma. Si guardas, se reemplaza.", gotIt: "Entendido", n_conflict: "Alguien acaba de cambiar esta página en el wiki. Elige con qué versión te quedas.", n_first: "Primero elige: la versión del wiki o la tuya.", tookWiki: "Listo: ahora tienes la versión del wiki.", off_file: "Esto es el archivo de tu ordenador: el guardado automático solo funciona desde el enlace de Vercel.", off_nopin: "Este navegador aún no tiene el PIN. Escríbelo aquí o usa el enlace con ?pin=.", off_pin: "El PIN no es correcto. Escríbelo otra vez.", off_cfg: "Vercel aún no tiene las claves (BOT_USER, BOT_PASS, EDIT_PIN). Añádelas y vuelve a desplegar.", off_short: "El EDIT_PIN de Vercel es muy corto: usa al menos 10 caracteres para que nadie lo adivine. Cámbialo y vuelve a desplegar.", off_net: "No se pudo llegar a /api/wiki. Revisa que la última versión esté desplegada.", pinLbl: "PIN", setPin: "Guardar PIN", test: "Probar conexión", testing: "Probando…", testOk: "Conectado al wiki como", autoOn: "Activado: el botón grande guarda directo en el wiki y las fotos se suben solas.", autoOff: "Desactivado: ella copia y pega a mano. Para activarlo (una vez):", a1: "En Fandom, entra con tu cuenta y abre <b>Especial:BotPasswords</b>. Crea una que pueda editar páginas, crear páginas, subir archivos y, si eres admin, editar el CSS del sitio.", a2: "En Vercel → Settings → Environment Variables añade <kbd>BOT_USER</kbd> (como <i>Nombre@PantheraTigris</i>), <kbd>BOT_PASS</kbd> y <kbd>EDIT_PIN</kbd> (una clave que inventes, de 10 caracteres o más). Luego vuelve a desplegar.", a3: "Pásale el enlace una vez con <kbd>?pin=TU_CLAVE</kbd> al final. Su navegador lo recuerda.",
      s_head: "Título y cabecera", s_links: "Lore y Wattpad", s_data: "Datos", empty: "Vacío, toca para llenarlo",
      info: "Info", info_ph: "Cuenta de qué trata tu mundo…",
      mc: "Personajes principales", sc: "Personajes secundarios", ph_name: "Nombre",
      addMC: "Añadir principal", addSC: "Añadir secundario", up: "Subir", cv_move: "Arrastra para mover", cv_more: "Más opciones", cv_del: "Quitar", ad_btn: "Añadir", ad_title: "¿Qué quieres añadir?", ad_main: "Personaje principal", ad_mainD: "Va a la lista de la portada", ad_side: "Personaje secundario", ad_sideD: "Con su tarjeta y su foto", ad_new: "Página de personaje", ad_newD: "Una página nueva para alguien", ad_extra: "Un dato", ad_extraD: "Como su color favorito o su cumpleaños", ad_rel: "Amigo o familia", ad_relD: "Alguien de su vida", ad_pic: "Fotos a la galería", ad_picD: "Desde tu computador o tu celular", cv_up: "Mover antes", cv_down: "Mover después", cv_dup: "Duplicar", cv_pic: "Cambiar foto", cv_addPics: "Añadir fotos", cv_clear: "Quitar foto", cv_b: "Negrita", cv_i: "Cursiva", cv_link: "Enlace (Ctrl+K)", cv_linkPh: "Página del wiki o https://…", cv_lok: "Poner el enlace", cv_unlink: "Quitar el enlace", cv_removed: "Lo quité. ¿Fue sin querer? Toca Deshacer.", cv_needAuto: "Para soltar fotos aquí hace falta el guardado automático. Mientras tanto, súbela al wiki y escribe su nombre.", cv_addRel: "Añadir amigo o familia", cv_addPic: "Añadir fotos", cv_addInfo: "Añadir un dato", dn_title: "Tu wiki tiene un diseño nuevo esperando", dn_sub: "Faltan {n} de las {all} piezas. Se instalan una sola vez.", dn_how: "Ver cómo", savedHere: "Guardado", savedTip: "Guardado en este dispositivo. Ponlo en el wiki cuando quieras.", m2t: "En esa pestaña, mantén el dedo dentro del cuadro grande de texto y elige <b>Seleccionar todo</b>. Luego mantén otra vez y elige <b>Pegar</b>.", h2t: "Allí: mantén pulsado → <b>Seleccionar todo</b> → <b>Pegar</b> y <b>Guardar</b>.", mwait: "Al volver a esta pestaña, el wiki se revisa solo.", notYet: "Todavía no se ven los cambios en el wiki. ¿Pulsaste Guardar?", ck_link: "Las claves van en el proyecto de Vercel de este enlace:", ck_wait: "Revisando…", ck_server: "Servidor de guardado (/api/wiki)", ck_server_no: "Este enlace no tiene servidor (la copia de GitHub Pages no guarda sola). Usa el enlace de Vercel.", ck_keys: "Claves BOT_USER, BOT_PASS y EDIT_PIN", ck_keys_no: "Vercel no las ve. Añádelas en este proyecto → Settings → Environment Variables, marca Production y luego Deployments → Redeploy.", ck_pinlen: "EDIT_PIN tiene 10 caracteres o más", ck_pinlen_no: "Es muy corto. Alárgalo en Vercel y haz Redeploy.", ck_pinhere: "El PIN está guardado en este navegador", ck_pinhere_no: "Escríbelo abajo, o abre una vez el enlace con ?pin=… al final.", sampleName: "Nombre", offline: "Sin internet por ahora. Lo que escribas se queda aquí, y lo subes al wiki cuando vuelva.", online: "¡Volvió el internet!", linksTo: "Abre la página:", upType: "Este tipo de foto no se puede usar aquí. Prueba con una JPG o PNG.", down: "Bajar", r_who: "Quién", r_what: "Hermana, mejor amiga…", x_lbl: "Comida favorita", x_val: "Pizza", g_cap: "Texto debajo (opcional)", r_add: "Añadir otro", ph_pick: "Escribe o elige un personaje", del: "Quitar",
      scExtra: "Fotos y etiquetas (opcional)", ph_img: "Foto, p. ej. Retrato.png", ph_tag: "Etiqueta, p. ej. Amiga",
      why: "Por qué hice este fandom",
      more: "Más opciones", f_nombre: "Nombre del wiki", f_logo: "Foto del logo", f_derecha: "Texto corto encima del menú",
      lore: "Enlace al lore", wattpad: "Enlace al perfil de Wattpad", wpUser: "Usuario de Wattpad",
      undo: "Volver a empezar desde el original", confirmUndo: "¿Borrar tus cambios y volver a empezar desde el original?",
      picHint: "Sube primero la foto al wiki y luego escribe aquí su nombre, como Retrato.png",
      newChar: "Nuevo", askName: "¿Cómo se llama el personaje?", noChars: "Todavía no hay personajes. Toca “Nuevo” para crear el primero.",
      f_name: "Nombre", catMC: "Principal", catSC: "Secundario", f_image: "Foto",
      pronouns: "Pronombres", age: "Edad", height: "Altura", birthdate: "Cumpleaños", powers: "Poderes", species: "Especie", role: "Rol",
      appearance: "Cómo es por fuera", personality: "Personalidad", rel: "Amigos y familia", h_rel: "Uno por línea, como: Nombre — hermana",
      f_framed: "Mi foto ya trae su propio marco y nombre", gallery: "Galería", h_gal: "Un nombre de foto por línea",
      removeChar: "Quitar este personaje de la lista", confirmRemove: "¿Quitar este personaje de la lista? (La página del wiki se queda.)",
      m_title: "¡Vamos a ponerlo en el wiki!",
      m1: "Ya está todo copiado y el wiki se abrió en una pestaña nueva.",
      m2: "En esa pestaña, haz clic dentro del cuadro grande de texto. Pulsa <kbd>Ctrl</kbd> + <kbd>A</kbd> y luego <kbd>Ctrl</kbd> + <kbd>V</kbd>.",
      m3: "Pulsa el botón <b>Guardar</b>.",
      m_done: "¡Listo! Ya lo guardé", m_again: "Abrir el wiki otra vez", m_cancel: "Ahora no",
      saved: "¡Guardado! Ya está en el wiki.", copied: "¡Copiado!", fail: "No se pudo copiar. Prueba otro navegador.",
      helper: "Instalación (para quien ayuda)", hello: "¡Hola de nuevo!", helloSub: "Aquí está tu wiki.", stat_mc: "principales", stat_sc: "secundarios", stat_prof: "perfiles en el wiki",
      setupTitle: "Diseño del wiki", setupIntro: "Esto instala el aspecto del wiki. Se hace una vez. Después, solo repite lo marcado como “Actualizado”.",
      h1: "Copiar y abrir: el texto se copia y se abre el wiki.", h2: "Allí: <kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd> y <b>Guardar</b>.",
      stDone: "Hecho", stPending: "Pendiente", stUpd: "Actualizado", markDone: "Marcar hecho", open: "Copiar y abrir", allDone: "Todo instalado."
    },
    ms: {
      tab_home: "Halaman utama", tab_char: "Watak", tab_setup: "Pemasangan",
      status_ok: "Terkini di wiki", status_no: "Buat masa ini hanya di sini", publish: "Letak di wiki",
      preview: "Beginilah rupanya nanti", tapHint: "Sentuh mana-mana teks di halaman untuk menulis. Untuk susun semula, seret pada titik kecil itu.", ok: "Siap", tag: "Label", type: "Jenis",
      board: "Apa yang kamu nak ubah hari ini?", strip: "Bahagian halaman", tab_text: "Teks", textHint: "Teks mana yang kamu nak ubah?", lblHome: "Teks halaman utama", lblChar: "Teks halaman watak", extra: "Butiran lain", extra_ph: "Satu setiap baris, contohnya: Makanan kegemaran: piza", textsIntro: "Tajuk ini keluar di setiap halaman. Kalau dibiarkan kosong, ia kembali kepada yang asal.", sending: "Menyimpan…", pubAll: "Simpan semua", allSaved: "Semua sudah ada di wiki!", autoFail: "Tak dapat simpan sendiri. Jom buat secara manual, cepat saja.", autoFail2: "Ada halaman tak tersimpan. Cuba lagi.", m_open: "Salin & buka wiki", pickPic: "Pilih gambar", pickPics: "Tambah gambar", uploading: "Memuat naik gambar…", upOk: "Gambar dimuat naik!", upFail: "Tak dapat muat naik gambar.", picHintAuto: "Pilih gambar dari peranti kamu dan ia dimuat naik sendiri.", newTitle: "Watak baharu", create: "Cipta", installAll: "Pasang semua", autoTitle: "Simpan automatik", fmt_b: "Tebal", fmt_i: "Condong", fmt_l: "Pautan ke halaman wiki", fmt_text: "teks", undoLast: "Buat asal", undone: "Dibatalkan!", n_newer: "Wiki ada perubahan lebih baharu daripada yang ada di sini. Mana satu kamu mahu simpan?", takeWiki: "Guna versi wiki", keepMine: "Kekalkan saya punya", n_foreign: "Halaman wiki ini dibuat dengan cara lain. Kalau kamu simpan, ia akan diganti.", gotIt: "Faham", n_conflict: "Seseorang baru ubah halaman ini di wiki. Pilih versi yang mahu disimpan.", n_first: "Pilih dulu: versi wiki atau versi kamu.", tookWiki: "Siap: sekarang kamu ada versi wiki.", off_file: "Ini fail di komputer kamu: simpan automatik hanya berfungsi dari pautan Vercel.", off_nopin: "Pelayar ini belum ada PIN. Tulis di sini atau guna pautan ?pin=.", off_pin: "PIN salah. Tulis sekali lagi.", off_cfg: "Vercel belum ada kunci (BOT_USER, BOT_PASS, EDIT_PIN). Tambah dan deploy semula.", off_short: "EDIT_PIN di Vercel terlalu pendek: guna sekurang-kurangnya 10 aksara supaya tiada siapa dapat meneka. Tukar dan deploy semula.", off_net: "Tak dapat sambung ke /api/wiki. Semak versi terbaru sudah di-deploy.", pinLbl: "PIN", setPin: "Simpan PIN", test: "Uji sambungan", testing: "Menguji…", testOk: "Disambung ke wiki sebagai", autoOn: "Hidup: butang besar terus simpan ke wiki, dan gambar dimuat naik sendiri.", autoOff: "Mati: dia salin dan tampal secara manual. Untuk hidupkan (sekali sahaja):", a1: "Di Fandom, log masuk dan buka <b>Special:BotPasswords</b>. Cipta satu yang boleh sunting halaman, cipta halaman, muat naik fail dan, jika kamu admin, sunting CSS laman.", a2: "Di Vercel → Settings → Environment Variables tambah <kbd>BOT_USER</kbd> (contohnya <i>Nama@PantheraTigris</i>), <kbd>BOT_PASS</kbd> dan <kbd>EDIT_PIN</kbd> (kunci yang kamu reka, 10 aksara atau lebih). Kemudian deploy semula.", a3: "Hantar pautan kepadanya sekali dengan <kbd>?pin=KUNCI_KAMU</kbd> di hujung. Pelayarnya akan ingat.",
      s_head: "Tajuk & kepala", s_links: "Lore & Wattpad", s_data: "Butiran", empty: "Kosong, sentuh untuk isi",
      info: "Info", info_ph: "Ceritakan tentang dunia kamu…",
      mc: "Watak utama", sc: "Watak sampingan", ph_name: "Nama",
      addMC: "Tambah watak utama", addSC: "Tambah watak sampingan", up: "Naik", cv_move: "Seret untuk alih", cv_more: "Pilihan lain", cv_del: "Buang", ad_btn: "Tambah", ad_title: "Apa yang kamu nak tambah?", ad_main: "Watak utama", ad_mainD: "Masuk senarai halaman utama", ad_side: "Watak sampingan", ad_sideD: "Dengan kad dan gambarnya", ad_new: "Halaman watak", ad_newD: "Halaman baru untuk seseorang", ad_extra: "Satu maklumat", ad_extraD: "Macam warna kegemaran atau hari jadi", ad_rel: "Kawan atau keluarga", ad_relD: "Seseorang dalam hidupnya", ad_pic: "Gambar untuk galeri", ad_picD: "Dari komputer atau telefon kamu", cv_up: "Alih ke depan", cv_down: "Alih ke belakang", cv_dup: "Salin", cv_pic: "Tukar gambar", cv_addPics: "Tambah gambar", cv_clear: "Buang gambar", cv_b: "Tebal", cv_i: "Condong", cv_link: "Pautan (Ctrl+K)", cv_linkPh: "Halaman wiki atau https://…", cv_lok: "Letak pautan", cv_unlink: "Buang pautan", cv_removed: "Sudah dibuang. Tersilap? Tekan Buat asal.", cv_needAuto: "Untuk lepaskan gambar di sini, perlu simpanan automatik. Buat masa ini, muat naik ke wiki dan tulis namanya.", cv_addRel: "Tambah kawan atau keluarga", cv_addPic: "Tambah gambar", cv_addInfo: "Tambah butiran", dn_title: "Wiki kamu ada rupa baharu yang sedang menunggu", dn_sub: "{n} daripada {all} bahagian belum dipasang. Cuma perlu buat sekali.", dn_how: "Tunjukkan", savedHere: "Disimpan", savedTip: "Disimpan dalam peranti ini. Letak di wiki bila-bila kamu sedia.", m2t: "Dalam tab itu, tekan lama di dalam kotak teks besar dan pilih <b>Pilih semua</b>. Kemudian tekan lama lagi dan pilih <b>Tampal</b>.", h2t: "Di sana: tekan lama → <b>Pilih semua</b> → <b>Tampal</b>, kemudian <b>Simpan</b>.", mwait: "Bila kamu kembali ke tab ini, wiki disemak secara automatik.", notYet: "Perubahan belum kelihatan di wiki. Sudah tekan Simpan?", ck_link: "Kunci diletak dalam projek Vercel untuk pautan ini:", ck_wait: "Menyemak…", ck_server: "Pelayan simpanan (/api/wiki)", ck_server_no: "Pautan ini tiada pelayan (salinan GitHub Pages tak boleh simpan sendiri). Guna pautan Vercel.", ck_keys: "Kunci BOT_USER, BOT_PASS dan EDIT_PIN", ck_keys_no: "Vercel tak nampak kunci itu. Tambah dalam projek ini → Settings → Environment Variables, tandakan Production, kemudian Deployments → Redeploy.", ck_pinlen: "EDIT_PIN ada 10 aksara atau lebih", ck_pinlen_no: "Terlalu pendek. Panjangkan di Vercel, kemudian Redeploy.", ck_pinhere: "PIN disimpan dalam pelayar ini", ck_pinhere_no: "Tulis di bawah, atau buka pautan sekali dengan ?pin=… di hujung.", sampleName: "Nama", offline: "Tiada internet buat masa ini. Apa yang kamu tulis kekal di sini, dan boleh diletak di wiki bila sambungan kembali.", online: "Internet sudah kembali!", linksTo: "Buka halaman:", upType: "Jenis gambar ini tak boleh digunakan di sini. Cuba JPG atau PNG.", down: "Turun", r_who: "Siapa", r_what: "Adik, kawan baik…", x_lbl: "Makanan kegemaran", x_val: "Piza", g_cap: "Teks di bawah (pilihan)", r_add: "Tambah lagi", ph_pick: "Tulis atau pilih watak", del: "Buang",
      scExtra: "Gambar dan label (pilihan)", ph_img: "Gambar, cth. Potret.png", ph_tag: "Label, cth. Kawan",
      why: "Kenapa saya buat fandom ini",
      more: "Pilihan lain", f_nombre: "Nama wiki", f_logo: "Gambar logo", f_derecha: "Teks pendek di atas menu",
      lore: "Pautan lore", wattpad: "Pautan profil Wattpad", wpUser: "Nama pengguna Wattpad",
      undo: "Mula semula dari asal", confirmUndo: "Padam perubahan kamu dan mula semula dari asal?",
      picHint: "Muat naik gambar ke wiki dulu, kemudian tulis namanya di sini, contohnya Potret.png",
      newChar: "Baru", askName: "Apa nama watak ini?", noChars: "Belum ada watak. Tekan “Baru” untuk buat yang pertama.",
      f_name: "Nama", catMC: "Utama", catSC: "Sampingan", f_image: "Gambar",
      pronouns: "Kata ganti diri", age: "Umur", height: "Tinggi", birthdate: "Hari jadi", powers: "Kuasa", species: "Spesies", role: "Peranan",
      appearance: "Rupa paras", personality: "Personaliti", rel: "Kawan & keluarga", h_rel: "Satu setiap baris, contohnya: Nama — adik",
      f_framed: "Gambar saya sudah ada bingkai dan nama sendiri", gallery: "Galeri", h_gal: "Satu nama gambar setiap baris",
      removeChar: "Buang watak ini dari senarai", confirmRemove: "Buang watak ini dari senarai? (Halaman wiki tetap ada.)",
      m_title: "Jom letak di wiki!",
      m1: "Semua sudah disalin, dan wiki sudah dibuka dalam tab baharu.",
      m2: "Dalam tab itu, klik di dalam kotak teks yang besar. Tekan <kbd>Ctrl</kbd> + <kbd>A</kbd>, kemudian <kbd>Ctrl</kbd> + <kbd>V</kbd>.",
      m3: "Tekan butang <b>Simpan</b> (atau <b>Save</b>).",
      m_done: "Siap! Sudah disimpan", m_again: "Buka wiki sekali lagi", m_cancel: "Nanti dulu",
      saved: "Tersimpan! Sudah ada di wiki.", copied: "Sudah disalin!", fail: "Tak dapat salin. Cuba pelayar lain.",
      helper: "Pemasangan (untuk pembantu)", hello: "Selamat kembali!", helloSub: "Ini wiki kamu.", stat_mc: "utama", stat_sc: "sampingan", stat_prof: "profil di wiki",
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
    doc.addEventListener("mouseover", function (e) {
      if (e.target.closest(".cv-bar") || inkNow()) return;
      showBar(e.target.closest("[data-item]") || e.target.closest("[data-drop]"));
    });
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

  /* ---------------- state ---------------- */
  var S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  S.home = S.home || parseHome(D.homeText);
  S.chars = S.chars || {}; S.pub = S.pub || {}; S.setup = S.setup || {}; S.lbl = S.lbl || {}; S.lblView = S.lblView || "home";
  // in step with the wiki: revision each page is based on, the wiki's version when both changed, characters in the wiki's categories
  S.base = S.base || {}; S.remote = S.remote || {}; S.wikiChars = S.wikiChars || { main: [], side: [] }; S.hidden = S.hidden || [];
  S.tab = S.tab || "home";
  // first visit: pick the browser language if we have it (Malay, Spanish), else English
  var nav = (navigator.language || "").slice(0, 2);
  S.lang = T[S.lang] ? S.lang : (nav === "ms" || nav === "es" ? nav : "en");
  var opened = {};

  /* ---------------- automatic saving (only when /api/wiki is set up on Vercel) ---------------- */
  // the helper sends the link once with ?pin=…; the browser keeps it
  var TOUCH = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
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
    (S.wikiChars.main || []).forEach(function (n) { if (S.hidden.indexOf(n) < 0) add(n, "MC"); });
    (S.wikiChars.side || []).forEach(function (n) { if (S.hidden.indexOf(n) < 0) add(n, "SC"); });
    Object.keys(S.chars).forEach(function (k) { add(k, S.chars[k].category); });
    return out;
  }
  function onHome(n) { return S.home.main.concat(S.home.side).some(function (m) { return String(m.pagina || m.nombre || "").trim() === n; }); }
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
  /* ---------------- reading the wiki directly ---------------- */
  // Fandom lets any page read its public API (origin=*): this works before automatic saving is set up, and from the file too
  function canRead() { return /^(https?|file):$/.test(LOC.protocol || "") && !!window.fetch && !offline(); }
  function wikiGet(params) {
    if (!canRead()) return Promise.reject(new Error("offline"));
    var q = Object.keys(params).map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]); }).join("&");
    return Promise.resolve().then(function () { return fetch(D.api + "?" + q + "&format=json&formatversion=2&origin=*"); }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.query) throw new Error("wiki"); return j;
    });
  }
  // several pages at once → { title: its text, or null if the page doesn't exist }
  function wikiTexts(titles) {
    return wikiGet({ action: "query", prop: "revisions", rvprop: "content", rvslots: "main", titles: titles.join("|") }).then(function (j) {
      var to = {}, by = {}, out = {};
      (j.query.normalized || []).forEach(function (x) { to[x.from] = x.to; });
      (j.query.pages || []).forEach(function (p) { by[p.title] = p; });
      titles.forEach(function (tl) {
        var p = by[to[tl] || tl], r = p && !p.missing && p.revisions && p.revisions[0];
        out[tl] = r ? (r.slots ? r.slots.main.content : r.content) : null;
      });
      return out;
    });
  }
  // the wiki tidies what it saves (line ends, spaces at the end of lines): compare the same way
  function norm(x) { return String(x || "").replace(/^﻿/, "").replace(/\r\n?/g, "\n").split("\n").map(function (l) { return l.replace(/[ \t]+$/, ""); }).join("\n").trim(); }

  /* ---------------- design pieces: installed, out of date or missing ---------------- */
  function checkDesign() {
    return wikiTexts(D.steps.map(function (st) { return st.title; })).then(function (tx) {
      S.live = {};
      D.steps.forEach(function (st, i) { S.live[i] = tx[st.title] == null ? "missing" : hash(norm(tx[st.title])); });
      save(); renderNote(); renderTabs();
      if (S.tab === "setup") render();
    }, function () {});
  }
  function markStep(i, text) { S.setup[i] = hash(text); if (S.live) S.live[i] = hash(norm(text)); }
  function setupState(i) {
    // what the wiki has (when we could look); otherwise what was installed from this device
    if (S.live && S.live[i] != null) return S.live[i] === hash(norm(stepText(i))) ? "ok" : S.live[i] === "missing" ? "todo" : "upd";
    var h = hash(stepText(i)); return S.setup[i] === h ? "ok" : (S.setup[i] ? "upd" : "todo");
  }
  function livePending() { return !!S.live && D.steps.some(function (_, i) { return setupState(i) !== "ok"; }); }
  // on the main pages: the wiki still has the old design → one button
  function designNotice() {
    if (!livePending()) return "";
    var n = D.steps.filter(function (_, i) { return setupState(i) !== "ok"; }).length;
    return '<div class="dnote"><span class="dn-mark">✦</span><div class="dn-t"><b>' + t("dn_title") + "</b><small>" +
      t("dn_sub").replace("{n}", n).replace("{all}", D.steps.length) + "</small></div>" +
      (AUTO ? '<button class="btn pri sm" data-act="sall">' + t("installAll") + "</button>"
        : '<button class="btn sm" data-act="tab" data-tab="setup">' + t("dn_how") + "</button>") + "</div>";
  }
  function noteBox() { return '<div id="dnote">' + designNotice() + "</div>"; }
  function renderNote() { var el = $("dnote"); if (el) el.innerHTML = designNotice(); }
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

  /* ---------------- look: tiger icon, menu icons, avatars ---------------- */
  var TIGER = (document.getElementById("tiger-svg") || {}).innerHTML || "";
  // Phosphor icons (duotone, MIT): one soft, consistent set for every button
  var ICON = {
    bold: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M200,160a40,40,0,0,1-40,40H80V48h68a36,36,0,0,1,0,72h12A40,40,0,0,1,200,160Z" opacity="0.2"/><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>',
    italic: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M192,56,144,200H64L112,56Z" opacity="0.2"/><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>',
    link: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M209.94,113.94l-96,96a48,48,0,0,1-67.88-67.88l96-96a48,48,0,0,1,67.88,67.88Z" opacity="0.2"/><path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/></svg>',
    text: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M232,164c0,15.46-14.33,28-32,28s-32-12.54-32-28,14.33-28,32-28S232,148.54,232,164ZM34.82,152h90.36L80,56Z" opacity="0.2"/><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>',
    photo: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M224,56V178.06l-39.72-39.72a8,8,0,0,0-11.31,0L147.31,164,97.66,114.34a8,8,0,0,0-11.32,0L32,168.69V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z" opacity="0.2"/><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z"/></svg>',
    tap: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M216,148v36c0,24-8,40-8,40H72L42.68,174a20,20,0,0,1,34.64-20L96,184V76a20,20,0,0,1,40,0v56a20,20,0,0,1,40,0v16a20,20,0,0,1,40,0Z" opacity="0.2"/><path d="M56,76a60,60,0,0,1,120,0,8,8,0,0,1-16,0,44,44,0,0,0-88,0,8,8,0,1,1-16,0Zm140,44a27.9,27.9,0,0,0-13.36,3.39A28,28,0,0,0,144,106.7V76a28,28,0,0,0-56,0v80l-3.82-6.13a28,28,0,0,0-48.41,28.17l29.32,50A8,8,0,1,0,78.89,220L49.6,170a12,12,0,1,1,20.78-12l.14.23,18.68,30A8,8,0,0,0,104,184V76a12,12,0,0,1,24,0v68a8,8,0,1,0,16,0V132a12,12,0,0,1,24,0v20a8,8,0,0,0,16,0v-4a12,12,0,0,1,24,0v36c0,21.61-7.1,36.3-7.16,36.42a8,8,0,0,0,3.58,10.73A7.9,7.9,0,0,0,208,232a8,8,0,0,0,7.16-4.42c.37-.73,8.85-18,8.85-43.58V148A28,28,0,0,0,196,120Z"/></svg>',
    home: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z" opacity="0.2"/><path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/></svg>',
    char: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M168,144a40,40,0,1,1-40-40A40,40,0,0,1,168,144ZM64,56A32,32,0,1,0,96,88,32,32,0,0,0,64,56Zm128,0a32,32,0,1,0,32,32A32,32,0,0,0,192,56Z" opacity="0.2"/><path d="M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1,0-16,24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.85,8,57,57,0,0,0-98.15,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z"/></svg>',
    setup: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M230.1,108.76,198.25,90.62c-.64-1.16-1.31-2.29-2-3.41l-.12-36A104.61,104.61,0,0,0,162,32L130,49.89c-1.34,0-2.69,0-4,0L94,32A104.58,104.58,0,0,0,59.89,51.25l-.16,36c-.7,1.12-1.37,2.26-2,3.41l-31.84,18.1a99.15,99.15,0,0,0,0,38.46l31.85,18.14c.64,1.16,1.31,2.29,2,3.41l.12,36A104.61,104.61,0,0,0,94,224l32-17.87c1.34,0,2.69,0,4,0L162,224a104.58,104.58,0,0,0,34.08-19.25l.16-36c.7-1.12,1.37-2.26,2-3.41l31.84-18.1A99.15,99.15,0,0,0,230.1,108.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z" opacity="0.2"/><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.1,8.1,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8,8,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/></svg>',
    out: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M184,80V208a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H176A8,8,0,0,1,184,80Z" opacity="0.2"/><path d="M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z"/></svg>',
    check: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z" opacity="0.2"/><path d="M205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"/></svg>',
    x: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z" opacity="0.2"/><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>',
    pencil: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z" opacity="0.2"/><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>',
    grip: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32V224a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V32A16,16,0,0,1,64,16H192A16,16,0,0,1,208,32Z" opacity="0.2"/><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>',
    undo: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M80,40v96L32,88Z" opacity="0.2"/><path d="M168,80H88V40a8,8,0,0,0-13.66-5.66l-48,48a8,8,0,0,0,0,11.32l48,48A8,8,0,0,0,88,136V96h80a48,48,0,0,1,0,96H80a8,8,0,0,0,0,16h88a64,64,0,0,0,0-128ZM72,116.69,43.31,88,72,59.31Z"/></svg>',
    up: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M200,112H56l72-72Z" opacity="0.2"/><path d="M205.66,106.34l-72-72a8,8,0,0,0-11.32,0l-72,72A8,8,0,0,0,56,120h64v96a8,8,0,0,0,16,0V120h64a8,8,0,0,0,5.66-13.66ZM75.31,104,128,51.31,180.69,104Z"/></svg>',
    down: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M200,144l-72,72L56,144Z" opacity="0.2"/><path d="M207.39,140.94A8,8,0,0,0,200,136H136V40a8,8,0,0,0-16,0v96H56a8,8,0,0,0-5.66,13.66l72,72a8,8,0,0,0,11.32,0l72-72A8,8,0,0,0,207.39,140.94ZM128,204.69,75.31,152H180.69Z"/></svg>',
    dup: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40V168H168V88H88V40Z" opacity="0.2"/><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"/></svg>',
    plus: '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z" opacity="0.2"/><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>'
  };
  // each character gets a steady soft color for their round avatar
  var AV = ["#C98A4B", "#D27A8E", "#7E9C7A", "#8A7BA0", "#B86B52", "#6F8FA6", "#A9865B", "#B3607A"];
  function avColor(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return AV[Math.abs(h) % AV.length]; }
  function initials(s) { var p = String(s).trim().split(/\s+/); return ((p[0] || "")[0] || "?").toUpperCase() + (p[1] ? p[1][0].toUpperCase() : ""); }

  /* ---------------- views ---------------- */
  // board: one big tile per part of the page, with a peek at what's written there
  var DOTS = ["#D9667F", "#B8752F", "#5F8A68", "#6F8FA6", "#C9A24B", "#8A7BA0"];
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
  var spyOn = "";
  function stripHtml() {
    return sections().map(function (x, i) {
      return '<button class="pg" data-act="sec" data-s="' + x[0] + '"><span class="pg-shot" data-shot="' + x[0] + '"></span>' +
        '<span class="pg-cap"><em>' + (i + 1) + "</em>" + esc(x[1]) + "</span></button>";
    }).join("");
  }
  function markStrip() {
    var st = $("strip"); if (!st || !st.querySelectorAll || (S.tab === "char" && !curChar())) return;
    var on = sheetPath && sheetPath.indexOf("sec:") === 0 ? sheetPath.slice(4) : "", secs = sections();
    [].forEach.call(st.querySelectorAll(".pg"), function (b, i) {
      var id = b.getAttribute("data-s"), x = secs[i];
      b.className = "pg" + (id === on ? " on" : "") + (id === spyOn ? " seen" : "") + (x && !peek(x[2]) ? " blank" : "");
    });
  }
  // each picture is a real copy of the page, scaled down and cut to that part
  var shotFonts = false;
  function paintShots() {
    var f = $("pv"), st = $("strip"), d; if (!f || !st) return;
    try { d = f.contentDocument; } catch (e) { return; }
    if (!d || !d.body || !st.attachShadow) return;
    if (!shotFonts) {
      shotFonts = true;
      (D.commonCss.match(/@import\s+url\(["']?[^"')]+/g) || []).forEach(function (m) {
        var l = document.createElement("link"); l.rel = "stylesheet"; l.href = m.replace(/^@import\s+url\(["']?/, ""); document.head.appendChild(l);
      });
    }
    (d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(function () {
      if ($("pv") !== f || !d.body) return;
      var css = [].map.call(d.querySelectorAll("style"), function (x) { return x.textContent; }).join("\n")
        .replace(/@import\s+url\([^)]*\)[^;]*;/g, "").replace(/:root\b/g, ".pg-page").replace(/(^|[}\s,])html(?=[\s{,.:#\[>])/g, "$1.pg-page").replace(/(^|[}\s,])body(?=[\s{,.:#\[>])/g, "$1.pg-body");
      css += ":host{display:block;position:relative;overflow:hidden;pointer-events:none}.pg-page{position:absolute;left:0;top:0;transform-origin:0 0}" +
        ".pg-body{min-height:0!important}[data-ink]:empty::before{opacity:.35}";
      var clone = d.body.cloneNode(true);
      [].forEach.call(clone.querySelectorAll("script,.cv-bar,.cv-line,.pv-add,iframe"), function (x) { x.remove(); });
      var html = clone.innerHTML, W = d.documentElement.clientWidth;
      [].forEach.call(st.querySelectorAll("[data-shot]"), function (box) {
        var id = box.getAttribute("data-shot"), root = box.shadowRoot || box.attachShadow({ mode: "open" });
        root.innerHTML = "<style>" + css + '</style><div class="pg-page ' + esc(d.documentElement.className) + '" style="width:' + W + 'px"><div class="pg-body ' + esc(d.body.className) + '">' + html + "</div></div>";
        var page = root.querySelector(".pg-page"), el = root.querySelector('[data-sec="' + id + '"]');
        if (!el) { box.style.height = "44px"; page.style.display = "none"; return; }
        var p0 = page.getBoundingClientRect(), r = el.getBoundingClientRect(), top = r.top - p0.top, left = r.left - p0.left, w = r.width, h = r.height;
        if (h < 70) {
          // only the heading carries the mark: take the page down to the next part
          var next = [].map.call(root.querySelectorAll("[data-sec]"), function (x) { return x.getBoundingClientRect().top - p0.top; })
            .filter(function (y) { return y > top + 5; }).sort(function (a, b) { return a - b; })[0];
          h = (next || top + 320) - top;
          var blk = el.closest(".arc-bloque"); if (blk) { var br = blk.getBoundingClientRect(); left = br.left - p0.left; w = br.width; } else { left = 0; w = W; }
        }
        var pad = 10, bw = box.clientWidth || 150, sc = bw / (w + pad * 2);
        box.style.height = Math.round(Math.min(Math.max((h + pad * 2) * sc, 44), 118)) + "px";
        page.style.transform = "scale(" + sc + ") translate(" + (pad - left) + "px," + (pad - top) + "px)";
      });
    });
  }
  function board() { return '<section class="card board-card"><div class="pv-lbl">' + t("board") + '</div><div class="board" id="board">' + boardHtml() + "</div></section>"; }
  function renderBoard() { markStrip(); var b = $("board"); if (b && (S.tab === "home" || S.tab === "text" || (S.tab === "char" && curChar()))) b.innerHTML = boardHtml(); }

  function viewText() {
    return head("labels", t("tab_text")) + noteBox() + '<section class="card board-card"><div class="pv-lbl">' + t("textHint") + '</div><p class="intro sm">' + t("textsIntro") + "</p>" +
      '<div class="board two-tiles" id="board">' + boardHtml() + "</div></section>" + stage(currentDoc(), "");
  }

  function viewHome() {
    return head("home", t("tab_home")) + noteBox() + stage(currentDoc(), '<button class="link" data-act="undo">' + t("undo") + "</button>", true);
  }

  function renderPills() {
    var el = $("pills"); if (!el) return;
    el.innerHTML = charList().map(function (c) {
      var pk = "char:" + c.title, ok = S.chars[c.title] && S.pub[pk] === hash(charText(S.chars[c.title]));
      return '<button class="cpill' + (c.title === S.cur ? " on" : "") + '" data-act="sel" data-c="' + esc(c.title) + '">' +
        '<span class="av" style="background:' + avColor(c.title) + '">' + esc(initials(c.title)) + '<i class="' + (ok ? "ok" : "") + '"></i></span><span class="nm">' + esc(c.title) + "</span></button>";
    }).join("") + '<button class="cpill new" data-act="newchar"><span class="av">' + ICON.plus + '</span><span class="nm">' + t("newChar") + "</span></button>";
  }
  function viewChar() {
    if (!S.cur && charList().length) S.cur = charList()[0].title;
    var c = curChar();
    var pills = '<section class="card"><div class="pills" id="pills"></div></section>';
    if (!c) return pills + '<section class="card"><div class="empty">' + t("noChars") + "</div></section>";
    return pills + head("char", c.name || S.cur) + noteBox() + stage(currentDoc(), '<button class="link" data-act="rmchar">' + t("removeChar") + "</button>", true);
  }

  var HEALTH = null, healthAsked = false;
  function checkHealth() {
    if (healthAsked || !/^https?:$/.test(LOC.protocol || "") || !window.fetch) return;
    healthAsked = true;
    Promise.resolve().then(function () { return fetch("/api/wiki", { cache: "no-store" }); }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      HEALTH = j && j.service === "panthera-tigris" ? j : false; if (S.tab === "setup") render();
    }, function () { HEALTH = false; if (S.tab === "setup") render(); });
  }
  function checklist() {
    if (HEALTH === null) { checkHealth(); return '<p class="acheck">' + t("ck_wait") + "</p>"; }
    var srv = HEALTH !== false, cfg = srv && !!HEALTH.configured, rows = [];
    function row(ok, label, fix) {
      rows.push('<li class="' + (ok === true ? "ok" : ok === false ? "bad" : "") + '"><b>' + label + "</b>" + (ok === false ? "<small>" + fix + "</small>" : "") + "</li>");
    }
    row(srv, t("ck_server"), t("ck_server_no"));
    row(srv ? cfg : null, t("ck_keys"), t("ck_keys_no"));
    row(cfg ? HEALTH.pinLongEnough !== false : null, t("ck_pinlen"), t("ck_pinlen_no"));
    row(!!pin && autoWhy !== "pin", t("ck_pinhere"), autoWhy === "pin" ? t("off_pin") : t("ck_pinhere_no"));
    return '<p class="intro">' + t("ck_link") + " <b>" + esc(LOC.host || "") + '</b></p><ul class="checks">' + rows.join("") + "</ul>";
  }
  function viewSetup() {
    var n = D.steps.filter(function (_, i) { return setupState(i) === "ok"; }).length;
    var rows = D.steps.map(function (s, i) {
      var st = setupState(i);
      return '<div class="srow"><div class="t"><b>' + esc(S.lang === "es" ? s.label_es : s.label) + "</b><small>" + esc(S.lang === "es" ? s.tip_es : s.tip) + "</small></div>" +
        '<span class="chip ' + st + '">' + t(st === "ok" ? "stDone" : st === "upd" ? "stUpd" : "stPending") + "</span>" +
        '<button class="btn sm' + (st === "ok" ? "" : " pri") + '" data-act="scopy" data-i="' + i + '">' + t("open") + ICON.out + "</button>" +
        '<button class="btn sm go" data-act="sdone" data-i="' + i + '"' + (st === "ok" ? " disabled" : "") + ">" + t("markDone") + "</button></div>";
    }).join("");
    var pinBox = autoWhy !== "file" ? '<div class="pinrow"><input id="pinbox" type="password" autocomplete="off" placeholder="' + esc(t("pinLbl")) + '">' +
      '<button class="btn sm" data-act="setpin">' + t("setPin") + "</button></div>" : "";
    var auto = card(t("autoTitle"), AUTO
      ? '<p class="intro">' + ICON.check + " " + t("autoOn") + '</p><button class="btn sm" data-act="acheck">' + t("test") + '</button> <span id="acheck" class="acheck"></span>'
      : (autoWhy === "file" ? '<p class="whyoff">' + t("off_file") + "</p>" : checklist()) + pinBox +
        '<p class="intro">' + t("autoOff") + '</p><ol class="how"><li>' + t("a1") + "</li><li>" + t("a2") + "</li><li>" + t("a3") + "</li></ol>");
    return '<div class="setup">' + auto + card(t("setupTitle"),
      (AUTO && n < D.steps.length ? '<button class="btn pri" data-act="sall">' + t("installAll") + "</button>" : "") +
      '<p class="intro">' + t("setupIntro") + "</p>" +
      '<ol class="how"><li>' + t("h1") + "</li><li>" + t(TOUCH ? "h2t" : "h2") + "</li></ol>" +
      '<div class="lbl">' + n + " / " + D.steps.length + (n === D.steps.length ? " · " + t("allDone") : "") + "</div>" +
      '<div class="meter"><i style="width:' + Math.round(n / D.steps.length * 100) + '%"></i></div>' + rows) + "</div>";
  }

  function renderTabs() {
    var tabs = ["home", "char", "text"]; if (S.tab === "setup") tabs.push("setup");
    var dirty = { home: !isFresh("home"), char: false, text: hasLabels() && !isFresh("labels"), setup: setupPending() };
    $("tabs").innerHTML = tabs.map(function (k) {
      return '<button class="' + (S.tab === k ? "on" : "") + '" data-act="tab" data-tab="' + k + '">' + ICON[k] + t("tab_" + k) + (dirty[k] ? '<span class="dot"></span>' : "") + "</button>";
    }).join("");
    $("helper").innerHTML = esc(t("helper")) + (livePending() ? ' <span class="hdot"></span>' : "");
    var pa = $("puball"), n = AUTO ? pending().length : 0;
    if (pa) pa.innerHTML = n >= 2 ? '<button class="btn pri wide" data-act="puball">' + t("pubAll") + " (" + n + ")</button>" : "";
    ["en", "es", "ms"].forEach(function (l) { $("l-" + l).className = S.lang === l ? "on" : ""; });
  }
  function render() {
    closeSheet();
    document.documentElement.lang = S.lang;
    $("view").innerHTML = S.tab === "home" ? viewHome() : S.tab === "char" ? viewChar() : S.tab === "text" ? viewText() : viewSetup();
    spyOn = ""; var pf = $("pv"); if (pf && pf.addEventListener && $("strip")) pf.addEventListener("load", paintShots);
    renderTabs(); renderPills();
    if (S.tab !== "setup") refreshStatus();
  }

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
})();
