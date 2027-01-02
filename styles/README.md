# The styles of olid.is

Customise (top right, the same place everywhere) lets a visitor pick how the whole site looks and works. Random picks for them.

| Style | What it is | Files |
| --- | --- | --- |
| main | The ordinary page in the new look. What visitors see first. | `main.js`, `styles.css` |
| core | Autumn 2026 (it was called Claude-core, then The old one): the ordinary page as it used to look. Plain `site.css`, with its themes, fonts and floaties. | none |
| heap | Every game is a thing in a pile (matter.js) | `heap.js` |
| loud | One huge word per game, moving like the game | `loud.js` |
| street | Every game is a house in Reykjavík, with the real time and sun | `street.js`, `houses.js` |
| page100 | Teletext. Type a page number. | `page100.js` |
| fall | Down the Ó: fall through the logo from picture to picture | `fall.js` |
| arcade, dolphins, school | Older versions from the git history: October 2025, September 2025 and March 2021. They have nothing to set in Customise, and Random never picks them (`old: true` in `LIST`). | `old.js` |

**main and core are the same page** (`index.html`, filled in by `site.js`). Only the CSS differs, so Pip's story, the player and the jokes work the same in both. `html[data-look=main]` in `styles.css` is the new look; without it nothing in `site.css` changes. `daily.html`, `jokes.html` and `programs.html` follow along.

**What can be changed in main** is in two places: the settings in `main.js` (pattern, letters, corners, size, moving pictures), which become `data-` attributes on `<html>` that `styles.css` acts on, and the background, floating things and themes in `site.js` (`MAIN_THEMES`: a theme sets everything at once). Main and core each remember their own floating things (`floaties-main` and `floaties`). The page is always the colour the visitor chose, and never takes one from a game.

**The others are places of their own.** Their file is only downloaded when somebody picks them. A game fills the window. The style it was opened from stays behind it, standing still (`off()` is called, and `on()` again when the game closes), and gives the bar over the game its colours with `stage(game)`, which returns `{ bar, ink }`. Down the Ó needs WebGL 2; without it the main style is used.

**No setting may change the colours of the games' pictures**, in any style. Page 100 is the one exception, because teletext only has eight colours.

## Adding a game

Add it to `data/projects.json` as always. It then shows up in every style: an ordinary house, a parcel in the heap, a word in Loud, and so on. To give it more, add an entry for its path in `games.json`:

- `id`: which house, thing and movement it gets (`HOUSES` in `houses.js`, `THINGS` in `heap.js`, `COL` and `MOVE` in `loud.js`)
- `clip`: a film in `clips/`, 640 x 400, four or five seconds, no sound, about 1 MB or less
- `tint`: not used at the moment (the main page used to take this colour)
- `hole`: where you fall through its picture in Down the Ó: x, y and radius, as parts of the width, the height and the height. Something round in the picture works best.
- `scene`: a bigger picture for Down the Ó, if the thumbnail is small

## Adding a style

1. Add it to `LIST` in `style.js`: name, a few words, and its files.
2. Write the file: `Styles.add('name', (root, data) => ({ on, off, set, controls }))`. `root` is an empty element that fills the screen, `data` has `games`, `daily`, `other`, `places` and `jokes`.
3. A choice in `opts` can have a small picture as its third part (`Styles.icon` for a line drawing, `Styles.chip` for a coloured dot); then the choices are shown as pictures. `controls` is a list, and Customise draws it: `range`, `pick`, `toggle`, `colour` or `hidden`. Randomise picks among the same values, so only offer values that still can be read.
4. Put a 400 x 250 picture of it in `previews/`.

Use `Styles.link(game)` or `Styles.open(game)` to open games, `Styles.nav` for the name and the list, and `Styles.free(event)` before reacting to keys. Leave the top right corner to Customise and the bottom right one to Pip.

## The letters

`fonts/make_font.py` draws the OliD font (needs `shapely` and `fonttools`). `make_font.py soft` draws the slimmer OliD Soft, which the headings use; the fat one is for the name of the site, and a choice in Customise. Every round letter is the Ó from the logo with its small hole. The dot on an i is round on purpose: the logo's slanted accent there reads as í.

## After a change

Raise `V` in `style.js` and the `?v=` on `styles.css`, `style.js`, `main.js`, `site.js` and `script.js` in the four pages, or browsers keep the old files.

What a visitor chose is kept in `localStorage.look`. To see the site as a new visitor: `localStorage.removeItem('look')`.
