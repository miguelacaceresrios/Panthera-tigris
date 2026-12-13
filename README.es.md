<p align="center"><img src="assets/banner.svg" alt="Panthera tigris" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <b>Español</b> · <a href="README.ms.md">Bahasa Melayu</a></p>

Con Panthera tigris cambias **tu wiki de Fandom** sin saber nada de código. Ves tu página tal cual, tocas lo que quieres cambiar y un botón lo guarda.

## Cómo se usa

1. **Abre tu enlace** (el que te pasaron). Funciona en el ordenador y en el móvil, incluso sin internet.
2. **Elige qué cambiar.** Toca una parte en la tira de miniaturas al lado de la página (Info, Personajes principales…) o toca directamente en la página lo que quieras cambiar.
3. **Escribe** en la tarjetita que se abre y pulsa **Listo**. La página cambia mientras escribes, y **Guardado aquí** te avisa que quedó en tu dispositivo.
4. Pulsa el botón grande **Ponerlo en el wiki**. Si sale **¡Guardado!**, ya está.

> Si en vez de eso sale una ventana con pasos: pulsa el botón para abrir el wiki, pon todo en el cuadro de texto grande (en el ordenador `Ctrl+A` y luego `Ctrl+V`; en el móvil mantén pulsado → **Seleccionar todo** → **Pegar**) y pulsa **Guardar**. Al volver, la herramienta revisa el wiki sola.

## Directo en la página

- Toca un nombre o un texto en la página y escribe. Se guarda mientras escribes. Mientras escribes, **B** y *I* (o `Ctrl+B` / `Ctrl+I`) lo ponen en negrita o cursiva.
- Pasa el puntero por encima de algo (en el celular, tócalo) y sale una barrita con lo que puedes hacer ahí:
  - en un personaje o una línea: arrastra **⠿** o usa las flechas para moverlo, **✎** abre todas sus casillas y **✕** lo quita (**Deshacer** lo trae de vuelta). En *Amigos y familia* también puedes duplicar una línea;
  - en una foto: cambiarla o quitarla; en la galería: añadir fotos.
- **Añadir**, arriba de la página, abre una listita con lo que puedes agregar ahí: personajes, un dato, un amigo, fotos a la galería o una página de personaje nueva.
- Suelta una foto de tu computadora sobre un retrato, la foto del perfil o la galería. Con el guardado automático activo, se sube sola.
- La tira al lado de la página muestra cada parte en chiquito y marca dónde estás. Toca una para ir ahí.
- También enlaces: mientras escribes, el botón de enlace (o `Ctrl+K`) te pide una página del wiki (te sugiere tus personajes) o una dirección web. Los textos con fotos, plantillas o listas abren su tarjetita, para que no se pierda nada.

## Personajes

- Entra en **Personajes** y toca el círculo de un personaje para abrir su página.
- **Nuevo** (o **Añadir → Página de personaje**) crea uno: escribe su nombre y pulsa **Crear**. Entra solo a la lista de la portada; si lo cambias a *secundario*, pasa a esa lista.
- **Quitar este personaje de la lista** lo saca de la portada y de la lista de aquí (la página del wiki se queda). **Deshacer** lo trae de vuelta.
- La tarjeta de un secundario sin foto propia usa la foto de su perfil.

## Fotos

- Toca la foto y pulsa **Elegir foto**. Se sube sola al wiki.
- Si no ves ese botón, sube primero la foto al wiki y escribe su nombre (por ejemplo `Retrato.png`).

## Bueno saber

- Punto **naranja**: falta ponerlo en el wiki. Punto **verde**: ya está.
- Si cambiaste varias páginas, el botón **Subir todo** del menú las guarda todas juntas.
- Lo que escribes se queda guardado en tu dispositivo aunque lo cierres.
- Si ves **Hay mejoras que aún no están en el wiki**, el wiki necesita el diseño nuevo: pulsa el botón que está al lado.
- El idioma se cambia abajo en el menú: **EN · ES · MS**.

## Tu propio wiki

Todo lo de un wiki vive en la carpeta `my-wiki/`, así la herramienta sirve para cualquier wiki de Fandom:

- `wiki.json`: el nombre del wiki, su dirección (`site`) y el título de su portada (`homePage`). En `texts` puedes cambiar textos de fábrica, como `why` y `footer`.
- `home.wiki`: la portada con la que arranca la herramienta. Si la borras, arranca en blanco.

Después ejecuta `node build.mjs`. Crea `Panthera-tigris.html` y la carpeta `public/`, que es lo que publica Vercel. Para el guardado automático, la pestaña **Instalación** muestra lo que falta.
