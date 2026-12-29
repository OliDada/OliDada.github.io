# Tallow

An isometric pixel-art roguelike for olid.is: Binding of Isaac's gear, worn, on a journey through six regions. Serve the
repository root (the music lives in `/music/`) and open `/tallow/`. No build step. three.js and the fonts are local copies.

You walk from Buttercup Hill through the Amber Wood, the Low Marsh, Tallow and the Watching Garden, back to Buttercup
Hill gone wrong. There is no checklist: the boss is on the map from the start. When it dies a road opens and leads
through mist into the next region, which is built while the mist covers the screen. Exploring is optional and pays in
gear, gold and levels. The tone: worn, dark medieval, grown-up proportions. Nothing cute. It starts pleasant and ends badly.

| File | What it is |
| --- | --- |
| `render.js` | Renderer. Draws small, matches every pixel to one palette (`PAL`), adds outlines and mist. Small builders |
| `heroes.js` | Who you can be (`HEROES`): fixed starting gear, life, speed, trait, way of walking, voice and lines |
| `models.js` | What heroes, enemies and bosses look like, split into moving parts |
| `gear.js` | All gear (`IT`), when it acts (`WHEN`), how rare it is (`RAR`, `pull`), the hero's outfit |
| `families.js` | What makes a build: the five families and their bonuses (`FAM`), and pairs that become something new (`PAIRS`) |
| `world.js` | The regions (`THEMES`), clearing sizes and shapes (`SIZES`, `shapeOf`), how they join (`WAY`, `plan`), building one |
| `effects.js` | Sparks, blasts, rings, screen shake (`shake`, `kick`) and slow motion (`slowT`) |
| `liquids.js` | Everything wet on the floor. One layer, one liquid per spot, so spills never blend |
| `combat.js` | Damage, the attack pipeline all gear plugs into (`attack`, `shape`, `smite`), levels, skills, fusing |
| `enemies.js`, `bosses.js` | Enemy list (`KS`) and behaviour; one generator function per boss (`BOSS`) |
| `puzzles.js` | Shrines (`SHR`), what each clearing contains, and four puzzle rooms that are off (`PUZZLES` in `world.js`) |
| `play.js` | Controls, the hero, room logic, one step of the world |
| `view.js`, `ui.js` | Hero animation (`SWING`, `heroPose`), projectiles (`drawShots`), each frame; HUD, map, menus, hero picker |
| `more-foes.js` | Nine more enemies with their thinking (`AI`), and the second boss of every region |
| `save.js` | The saved journey, unlocked heroes and records, and the lighter drawing modes (`QL`) |
| `music.js` | Plays the songs. They are Studio files, `/music/songs/tallow-*.json`. Parts named "Battle ..." only play in a fight |
| `sound.js` | Synthesised sound effects and the air of each region |

The scripts are plain (not modules) and share one scope, so `index.html` must load them in order. When you change a
file, raise its `?v=` number in `index.html`.

- **New hero**: an entry in `HEROES`, then clothes for that id in `hero()` in `models.js`. Traits are checked with `is('id')`.
  A `goal` makes a hero locked until `unlock('id')` is called somewhere.
- **Saving**: a region is grown from `P.seed`, so anything random in `buildFloor` or `furnish` must use `Math.random`
  (it is seeded there) and must not depend on what the player did in that region.
- **New gear**: `IT`, `WHEN` and the rarity list in `gear.js`, then react to `has('id')` in `combat.js`. A weapon also
  needs a branch in `shape` and three moves in `SWING`.
- **Combining**: same place only, two pieces at most, never undone (`full2`, `fuse`). A new pair goes in `PAIRS`, then
  react to `has('+name')`. Every new piece of gear needs a family in `FAM`. Bonuses are read with `fam('fire') >= 2`.
- **New boss**: a model, a line in `KS`, a generator in `BOSS`, and `boss:` in its theme. Leaps use `e.arc`, never steps.
- **Attacks**: three in a row, the third is the big one (`fin`). Blows land as the swing passes (`soon`), not all at once.
- **Light**: the sun is fixed and torchlight is painted in when a region is built. No light may follow the hero.
- **Warnings**: never coloured shapes on the ground. `mark(..., {cue})` shows the danger itself: a growing shadow, a
  thing falling, earth heaving, a lit fuse. Enemies flash (`glint`) before a blow.
- **Difficulty**: `hpK` and `dK` in `enemies.js`, `BUD` in `play.js`, boss life in `spawn`, levels in `need`.
