// Panthera tigris — genera "Panthera-tigris.html" (un solo archivo) a partir de:
//   wiki-files/  → plantillas y portada del wiki
//   ui/          → aspecto (app.css) y lógica (app.js) de la herramienta
// Uso: node build.mjs   (vuelve a ejecutarlo tras cambiar algo en wiki-files/ o ui/)
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
const SITE = "https://the-powerful-club.fandom.com";
const WIKI = SITE + "/wiki/";
const HOME_PAGE = "The Powerful Club Wiki";
const read = (...p) => readFileSync(join(DIR, ...p), "utf8").replace(/^﻿/, "");

// Design pieces (Setup tab). [wiki page, file, title EN, explanation EN, title ES, explanation ES]
const STEPS = [
  ["Template:Archivo/styles.css", "Plantilla-Archivo-styles.css", "Design", "Colors, spacing and the look of every box.", "Diseño", "Colores, espacios y el aspecto de cada recuadro."],
  ["Template:EntradaMC", "Plantilla-EntradaMC.wiki", "Main character rows", "How each main character row looks.", "Filas de principales", "Cómo se ve cada fila de personaje principal."],
  ["Template:TarjetaSC", "Plantilla-TarjetaSC.wiki", "Side character cards", "How each side character card looks.", "Tarjetas de secundarios", "Cómo se ve cada tarjeta de personaje secundario."],
  ["Template:Perfil", "Plantilla-Perfil.wiki", "Character profile", "The layout of each character's page.", "Perfil de personaje", "La estructura de la página de cada personaje."],
  ["Template:Portada", "Plantilla-Portada.wiki", "Home page layout", "The skeleton of the home page.", "Estructura de la portada", "El esqueleto de la página principal."],
  ["MediaWiki:Common.css", "MediaWiki-Common.css", "Fonts", "The fonts the wiki uses.", "Fuentes", "Las tipografías que usa el wiki."],
];

const DATA = {
  wiki: WIKI,
  api: SITE + "/api.php",
  homePage: HOME_PAGE,
  homeText: read("wiki-files", "Pagina-principal.wiki"),
  // used by the home page preview
  designCss: read("wiki-files", "Plantilla-Archivo-styles.css"),
  commonCss: read("wiki-files", "MediaWiki-Common.css"),
  steps: STEPS.map(([page, file, label, tip, label_es, tip_es]) => ({
    label, tip, label_es, tip_es, url: `${WIKI}${page}?action=edit`, text: read("wiki-files", file),
  })),
};
// "<" escaped so nothing inside the data can close the <script> tag
const json = JSON.stringify(DATA).replace(/</g, "\\u003c");
// the chibi tiger: browser tab icon and the "put it on the wiki" window
const tiger = read("ui", "tiger.svg").trim();
const favicon = "data:image/svg+xml," + encodeURIComponent(tiger);

writeFileSync(join(DIR, "Panthera-tigris.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Panthera tigris</title>
<link rel="icon" href="${favicon}">
<style>
${read("ui", "app.css")}
</style></head><body>
<div class="app">
  <aside class="side">
    <div class="brand"><b>Panthera tigris</b><small>The Powerful Club</small></div>
    <nav id="tabs"></nav>
    <div class="side-foot">
      <div class="lang" title="Language / Idioma / Bahasa"><button data-act="lang" data-v="en" id="l-en">EN</button><button data-act="lang" data-v="es" id="l-es">ES</button><button data-act="lang" data-v="ms" id="l-ms">MS</button></div>
      <button class="helper" data-act="tab" data-tab="setup" id="helper"></button>
    </div>
  </aside>
  <main id="view"></main>
</div>
<div class="toast" id="toast"></div>
<template id="tiger-svg">${tiger}</template>
<script>window.DATA = ${json};</script>
<script>
${read("ui", "app.js")}
</script>
</body></html>`);
console.log("Panthera-tigris.html generado");
