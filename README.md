# For Monu 💛

A surprise birthday website: countdown → gift → password → quiz → 3D museum → magazine → game → cake → letter → thank-you card.
Plain HTML, CSS and JavaScript. No build step.

## Test it on your computer

Open a terminal in this folder and run:

```
npx serve .
```

Then open the address it prints (usually http://localhost:3000).
The VS Code **Live Server** extension also works (right-click `index.html` → *Open with Live Server*).

Don't open `index.html` by double-clicking it: the museum and the microphone need a local server.

While `DEV = true` (top of `app.js`), the countdown is skipped and the site opens straight on the gift screen, so you can test everything. You can also jump straight to any screen (`?step=countdown` shows the countdown):

```
?step=countdown   ?step=wish   ?step=password   ?step=quiz   ?step=museum
?step=magazine    ?step=game   ?step=cake       ?step=letter   ?step=thanks
```

For example: http://localhost:3000/?step=museum

The password is the proposal date (20 February 2020). Any format works: `20-02-2020`, `20/2/20`, `20 Feb 2020`, `২০.০২.২০২০`, and so on.

## Before going live

1. Open `app.js` and change line 7 from `const DEV = true;` to:

   ```js
   const DEV = false;
   ```

   Now the site opens on the countdown, and its gift only says "Not yet!" until **7 December 2026, 00:00 Bangladesh time**. At midnight the gift screen opens by itself. `?step=` no longer works.

2. Optional edits:
   - **The final letter:** the `LETTER` lines near the top of `app.js`.
   - **The thank-you card:** `ty_msg` (and the other `ty_` lines) in the `I18N` object in `app.js`, in English (`en`) and Bangla (`bn`).
   - **Photo titles:** `PHOTOS` in `app.js` (museum). Magazine text is in the `I18N` object (`en` and `bn`).
   - **Photos:** replace the files in `assets/photos/` and keep the same names (`01.jpg` …).
     The museum uses `photos/museum/thumbs/` in 3D and the full-size `photos/museum/` in "View big".

## Online (GitHub Pages)

The site is hosted from the GitHub repository `xehedihasansawon/for-monu` with GitHub Pages:
**https://xehedihasansawon.github.io/for-monu/**

To update it after changing files, run this in this folder (or use VS Code's Source Control panel):

```
git add -A
git commit -m "Update"
git push
```

GitHub rebuilds the site in about a minute. Phones keep a saved copy for up to 10 minutes, so after changing `app.js`, `style.css` or `museum.js`, also change the `?v=` number where they are loaded (`index.html`, and `museum.js` in `app.js`) so phones fetch the new files at once.

Private preview before midnight (only for Honu): add `?preview=honu` to the link to skip the countdown,
and `&step=museum` (or any screen name above) to jump to a screen, for example
https://xehedihasansawon.github.io/for-monu/?preview=honu&step=cake You can also upload changed files on github.com: open the repository → **Add file → Upload files**.

## Good to know

- The song starts when she taps the gift (browsers block sound before the first tap), and it keeps playing through every screen.
- The music-note button at the top right turns only the song on or off. The sound effects (fireworks, balloon pops, party poppers, taps) keep playing either way. The EN / বাং switch is at the top left. The language choice is remembered.
- Balloons sometimes pop on their own, and she can tap a balloon to pop it.
- On the https link the phone screen stays on while the site is open, and Android phones give small vibrations at the big moments.
- "Blow into the mic" needs the microphone permission and an `https://` link (GitHub Pages gives you one). If the mic is blocked, tapping a candle or pressing Enter still works.
- Internet is needed for the fonts, the 3D museum (three.js) and the page-flip magazine (both load from jsDelivr).
