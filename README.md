# Harimau

For changing **The Powerful Club Wiki** (https://the-powerful-club.fandom.com) without knowing any code. [Leer en español](README.es.md) · [Bahasa Melayu](README.ms.md)

## How to use

1. Open **Harimau.html** and log in to the wiki.
2. Type on the left. On the right you see how it will look.
3. Press the big button **Put it on the wiki**.
4. The wiki opens. Click in the text box, press `Ctrl+A`, then `Ctrl+V`, and press **Save**.
5. Come back and press **Done! It's saved**.

At the top it says whether the page is **on the wiki** or **not on the wiki yet**.

There are two tabs:

- **Home page**: Info, main and side characters, and "Why I made this fandom".
- **Characters**: pick a character (or press **+ New**) and fill in their profile.

Things that rarely change (wiki name, links, gallery…) are folded away in **More options**.

**Pictures:** upload them to the wiki first, then type their name (e.g. `Haley.png`).

## For the helper

The first time, the wiki design is installed from **Setup (for the helper)**, the link at the bottom of the side menu. It's done once. If you later change a template, it shows up there as *Updated* and only that one needs redoing.

| File | What it is |
|---|---|
| `Harimau.html` | The tool, a single file. Don't edit it by hand |
| `ui/app.css`, `ui/app.js`, `ui/tiger.svg` | The tool's look, logic and Malayan tiger icon |
| `wiki-files/` | Wiki templates, design CSS and the default home page |
| `build.mjs` | Puts everything into the HTML: `node build.mjs` |

After changing anything in `wiki-files/` or `ui/`, run `node build.mjs` and send the new HTML. The previews copy `Plantilla-Portada.wiki` and `Plantilla-Perfil.wiki` by hand (`homePreview` and `charPreview` in `ui/app.js`): if you change those templates, update them too.
