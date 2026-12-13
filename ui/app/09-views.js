// Panthera tigris — icons, the page strip, the add panel and each tab.
// One piece of the app; build.mjs joins ui/app/*.js in order inside a single function.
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
