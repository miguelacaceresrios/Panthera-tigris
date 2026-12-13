<p align="center"><img src="assets/banner.svg" alt="Panthera tigris" width="100%"></p>

<p align="center"><b>English</b> · <a href="README.es.md">Español</a> · <a href="README.ms.md">Bahasa Melayu</a></p>

With Panthera tigris you change **your Fandom wiki** without knowing any code. You see your page as it is, tap what you want to change, and one button saves it.

## How to use it

1. **Open your link** (the one you were given). It works on a computer and on a phone, even without internet.
2. **Pick what to change.** Tap one of the tiles at the top (Info, Main characters…) or tap the thing you want to change right on the page.
3. **Type** in the small card that opens and press **Done**. The page changes while you type, and **Saved here** tells you it's kept on your device.
4. Press the big orange button **Put it on the wiki**. If it says **Saved!**, you're done.

> If a window with steps shows up instead: press the button to open the wiki, put everything in the big text box (on a computer `Ctrl+A` then `Ctrl+V`; on a phone touch and hold → **Select all** → **Paste**) and press **Save**. When you come back, the tool checks the wiki by itself.

## Right on the page

- Tap a name or a text on the page and type. It's kept as you type.
- Move the pointer over a character (on a phone, tap them) and a small bar shows up: drag **⠿** to move them, **✎** opens all their boxes, **✕** removes them (**Undo** brings them back).
- Drop a picture from your computer onto a portrait, the profile photo or the gallery. With automatic saving on, it uploads by itself.
- **+ Add** on the page makes the new one right there, with the cursor on their name.
- Texts with bold, italics or links open their small card, so nothing gets lost.

## Characters

- Go to **Characters** and tap a character's circle to open their page.
- **+ New** makes one: type their name and press **Create**.
- To put them on the home page, go to **Home page**, tap the **Main characters** (or **Side characters**) tile and press **+ Add**. While you type, it suggests the characters that already exist.
- To remove or move one, tap it: **Remove**, **Move up** and **Move down** are in its small card.

## Pictures

- Tap the picture and press **Choose a picture**. It uploads to the wiki by itself.
- If you don't see that button, upload the picture to the wiki first and type its name (e.g. `Portrait.png`).

## Good to know

- **Orange** dot: not on the wiki yet. **Green** dot: it's there.
- If you changed several pages, the **Save everything** button in the menu saves them all at once.
- What you type stays saved on your device, even if you close it.
- If you see **Some improvements aren't on the wiki yet**, the wiki needs the new design: press the button next to it.
- Change the language at the bottom of the menu: **EN · ES · MS**.

## Your own wiki

Everything about one wiki lives in the `my-wiki/` folder, so the tool works for any Fandom wiki:

- `wiki.json`: the wiki's name, its address (`site`) and the title of its home page (`homePage`). In `texts` you can change default texts, such as `why` and `footer`.
- `home.wiki`: the home page the tool starts with. Delete it and the tool starts blank.

Then run `node build.mjs`. It makes `Panthera-tigris.html` and the `public/` folder that Vercel publishes. For automatic saving, the **Setup** tab shows what's missing.
