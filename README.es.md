# Panthera tigris

Para cambiar **The Powerful Club Wiki** (https://the-powerful-club.fandom.com) sin saber nada de código. [Read in English](README.md) · [Bahasa Melayu](README.ms.md)

## Paso a paso

### La primera vez

1. Abre el **enlace de Panthera tigris** (la página de Vercel que te pasaron). También puedes descargar `Panthera-tigris.html` de este repo y abrirlo.
2. En otra pestaña, **entra a tu cuenta** del wiki en Fandom.
3. Elige tu idioma abajo en el menú lateral: **EN · ES · MS**.

### Cambiar la portada

1. Entra en **Portada** en el menú lateral.
2. Arriba hay fichas grandes (Info, Personajes principales…): toca una para ir directo a esa parte. También puedes **tocar lo que quieras cambiar** en la página. Se abre una tarjetita, escribe y pulsa **Listo**. Para añadir un personaje, toca **+ Añadir** en la página.
3. Pulsa el botón naranja grande **Ponerlo en el wiki**. El texto se copia y el wiki se abre en una pestaña nueva.
4. En esa pestaña, haz clic dentro del cuadro grande de texto. Pulsa `Ctrl+A` y luego `Ctrl+V`.
5. Pulsa **Guardar**.
6. Vuelve a Panthera tigris y pulsa **¡Listo! Ya lo guardé**.

### Cambiar un personaje

1. Entra en **Personajes** en el menú lateral.
2. Haz clic en la foto redonda del personaje, o en **Nuevo** para crear uno.
3. Toca lo que quieras cambiar en su página. Lo que está vacío sale como "Lorem ipsum" en el wiki.
4. Después, sigue los pasos 3 a 6 de arriba.

### Bueno saber

- Arriba dice **En el wiki** o **Aún no está en el wiki**. Un punto naranja significa que hay algo pendiente.
- Lo que escribes se guarda en tu navegador, aunque lo cierres.
- **Fotos:** súbelas primero al wiki y luego escribe su nombre (por ejemplo `Haley.png`).
- Para quitar o subir un personaje de la portada, tócalo: los botones están en su tarjetita.

## Para quien ayuda

### Instalar el diseño del wiki (una vez)

1. En Panthera tigris, abre **Instalación (para quien ayuda)**, abajo en el menú lateral.
2. En cada pieza: **Copiar y abrir**, pega en la página del wiki que se abre (`Ctrl+A`, `Ctrl+V`, **Guardar**) y pulsa **Marcar hecho**.
3. Para editar `MediaWiki:Common.css` hacen falta permisos de administrador del wiki.

### Cambiar la herramienta o el diseño

1. Edita los archivos de `ui/` (la herramienta) o de `wiki-files/` (plantillas y diseño del wiki).
2. Ejecuta `node build.mjs`. Vuelve a generar `Panthera-tigris.html`.
3. Haz commit y push a GitHub. **Vercel publica la nueva versión solo** en uno o dos minutos.
4. Si cambiaste algo en `wiki-files/`, Instalación lo marca como *Actualizado*: repite solo esa pieza.

Las vistas previas copian a mano `Plantilla-Portada.wiki` y `Plantilla-Perfil.wiki` (`homePreview` y `charPreview` en `ui/app.js`). Si cambias esas plantillas, actualízalas también.

### Archivos

| Archivo | Qué es |
|---|---|
| `Panthera-tigris.html` | La herramienta, en un solo archivo. No se edita a mano |
| `ui/app.css`, `ui/app.js`, `ui/tiger.svg` | Aspecto, lógica e icono del tigre malayo |
| `wiki-files/` | Plantillas del wiki, CSS del diseño y portada inicial |
| `build.mjs` | Lo junta todo en el HTML: `node build.mjs` |
| `vercel.json` | Hace que la dirección principal de Vercel abra Panthera tigris |
