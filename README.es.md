# Harimau

Para cambiar **The Powerful Club Wiki** (https://the-powerful-club.fandom.com) sin saber nada de código. [Read in English](README.md) · [Bahasa Melayu](README.ms.md)

## Cómo se usa

1. Abre **Harimau.html** y entra a tu cuenta del wiki.
2. Escribe en la izquierda. A la derecha ves cómo va a quedar.
3. Pulsa el botón grande **Ponerlo en el wiki**.
4. Se abre el wiki. Haz clic en el cuadro de texto, pulsa `Ctrl+A` y luego `Ctrl+V`, y pulsa **Guardar**.
5. Vuelve y pulsa **¡Listo! Ya lo guardé**.

Arriba dice si la página está **en el wiki** o si **aún no está**.

Hay dos pestañas:

- **Portada**: Info, personajes principales y secundarios, y "Por qué hice este fandom".
- **Personajes**: elige un personaje (o pulsa **+ Nuevo**) y rellena su perfil.

Lo que casi nunca se cambia (nombre del wiki, enlaces, galería…) está plegado en **Más opciones**.

**Fotos:** primero se suben al wiki y luego se escribe su nombre (por ejemplo `Haley.png`).

## Para quien ayuda

La primera vez, el diseño del wiki se instala desde **Instalación (para quien ayuda)**, el enlace al pie del menú lateral. Se hace una vez. Si después cambias una plantilla, ahí aparece como *Actualizado* y solo hay que repetir esa.

| Archivo | Qué es |
|---|---|
| `Harimau.html` | La herramienta, en un solo archivo. No se edita a mano |
| `ui/app.css`, `ui/app.js`, `ui/tiger.svg` | Aspecto, lógica e icono del tigre malayo |
| `wiki-files/` | Plantillas del wiki, CSS del diseño y portada inicial |
| `build.mjs` | Lo junta todo en el HTML: `node build.mjs` |

Si cambias algo en `wiki-files/` o `ui/`, ejecuta `node build.mjs` y envía el HTML nuevo. Las vistas previas copian a mano `Plantilla-Portada.wiki` y `Plantilla-Perfil.wiki` (funciones `homePreview` y `charPreview` en `ui/app.js`): si cambias esas plantillas, actualízalas también.
