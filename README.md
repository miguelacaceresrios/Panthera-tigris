# Panthera tigris

For changing **The Powerful Club Wiki** (https://the-powerful-club.fandom.com) without knowing any code. [Leer en español](README.es.md) · [Bahasa Melayu](README.ms.md)

## Step by step

### The first time

1. Open the **Panthera tigris link** (the Vercel page you were given). You can also download `Panthera-tigris.html` from this repo and open it.
2. In another tab, **log in** to the wiki on Fandom.
3. Pick your language at the bottom of the side menu: **EN · ES · MS**.

### Changing the home page

1. Go to **Home page** in the side menu.
2. At the top there are big tiles (Info, Main characters…): tap one to go straight to that part. You can also **tap whatever you want to change** on the page. A small card opens, type, then press **Done**. To add a character, tap **+ Add** on the page.
3. Press the big orange button **Put it on the wiki**. The text is copied and the wiki opens in a new tab.
4. In that tab, click inside the big text box. Press `Ctrl+A`, then `Ctrl+V`.
5. Press **Save**.
6. Come back to Panthera tigris and press **Done! It's saved**.

### Changing a character

1. Go to **Characters** in the side menu.
2. Click the character's round picture, or **New** to make one.
3. Tap whatever you want to change on their page. Empty things just show "Lorem ipsum" on the wiki.
4. Then do steps 3 to 6 from above.

### Good to know

- At the top it says **On the wiki** or **Not on the wiki yet**. An orange dot means something is waiting.
- What you type is saved in your browser, even if you close it.
- **Pictures:** upload them to the wiki first, then type their name (e.g. `Haley.png`).
- To remove a character from the home page or move it up, tap it: the buttons are in its small card.

## For the helper

### Installing the wiki design (once)

1. In Panthera tigris, open **Setup (for the helper)** at the bottom of the side menu.
2. For each item: **Copy & open**, paste into the wiki page that opens (`Ctrl+A`, `Ctrl+V`, **Save**), then **Mark done**.
3. Editing `MediaWiki:Common.css` needs wiki admin rights.

### Changing the tool or the design

1. Edit files in `ui/` (the tool) or `wiki-files/` (the wiki templates and design).
2. Run `node build.mjs`. It rebuilds `Panthera-tigris.html`.
3. Commit and push to GitHub. **Vercel publishes the new version by itself** within a minute or two.
4. If you changed something in `wiki-files/`, Setup marks it as *Updated*: redo only that item.

The previews copy `Plantilla-Portada.wiki` and `Plantilla-Perfil.wiki` by hand (`homePreview` and `charPreview` in `ui/app.js`). If you change those templates, update them too.

### Files

| File | What it is |
|---|---|
| `Panthera-tigris.html` | The tool, a single file. Don't edit it by hand |
| `ui/app.css`, `ui/app.js`, `ui/tiger.svg` | The tool's look, logic and Malayan tiger icon |
| `wiki-files/` | Wiki templates, design CSS and the default home page |
| `build.mjs` | Puts everything into the HTML: `node build.mjs` |
| `vercel.json` | Makes the main Vercel address open Panthera tigris |
