# Tallow

An isometric pixel-art roguelike for olid.is: Binding of Isaac's gear, worn, on a journey through six regions, and seven after the first win. Serve the
repository root (the music lives in `/music/`) and open `/tallow/`. No build step. three.js and the fonts are local copies.

You walk from Buttercup Hill through the Amber Wood, the Low Marsh, Tallow and the Watching Garden, dream you are back in the
village, and go through the house where the candles are made. There is no checklist: the boss is on the map from the start. When it dies a road opens and leads
straight into the next region, with no loading and nothing hidden. Roads leave up-right (`'N'`) or down-right (`'E'`),
never left. The tone: worn, dark medieval, grown-up proportions. Nothing cute. It starts pleasant and ends badly.

**The story.** At the end of the road stands a great candle. While it burns, everything is awake. It burns down, so every year the
village chooses somebody to take a new one there. Whoever does it stays to look after it. So at the end you meet whoever won last time.

**How long it is** (`progress`, `exitsOf` in `ending.js`). Five regions and the End of the Road at first. After a win
the Rendering House comes before it, with the dream on the road there. Every win also opens other versions of regions, a new candle
(`CDL` in `candles.js`) and one new piece of gear for that character (`GIFT`).

| File | What it is |
| --- | --- |
| `render.js` | Renderer. Draws small, matches every pixel to one palette (`PAL`), adds outlines and mist. Small builders |
| `heroes.js` | Who you can be (`HEROES`): fixed starting gear, life, speed, trait, way of walking, voice and lines |
| `models.js` | Enemies and bosses as loose shapes, split into moving parts. The game swaps these for the sculpted ones |
| `sculpts.js`, `flesh.js` | The sculpted heroes, and the code that bends their knees, elbows, skirts and cloaks. `tint` recolours a piece. `CHUNK` in `render.js` says how big the dabs of colour on people and creatures are |
| `creatures.js`, `whole.js` | The sculpted enemies, bosses and smith, and the code that puts them in. After changing a creature's shapes, make `creatures.js` again |
| `sculpting/` | How the sculptures are made (not used by the game). See its README |
| `gear.js` | All gear (`IT`), when it acts (`WHEN`), how rare it is (`RAR`, `pull`), the hero's outfit |
| `families.js` | What makes a build: the five families and their bonuses (`FAM`), and pairs that become something new (`PAIRS`, each needs a shape in `FAB`) |
| `scenery.js` | How trees, houses, hedges, rocks, crates, bridges and the rest are built. Builders only; `world.js` bakes them |
| `world.js` | The regions (`THEMES`), clearing sizes and shapes (`SIZES`, `shapeOf`), how they join (`WAY`, `plan`), building one |
| `edges.js` | The curved outline of the land: moves the outermost corners (`bendEdges`), and builds banks and hedges from them (`bank`, `face_up`). Never uses `Math.random` |
| `effects.js` | Sparks, blasts, rings, screen shake (`shake`, `kick`) and slow motion (`slowT`) |
| `liquids.js` | Everything wet on the floor. One layer, one liquid per spot, so spills never blend |
| `combat.js` | Damage, the attack pipeline all gear plugs into (`attack`, `shape`, `smite`), levels, skills, fusing |
| `enemies.js`, `bosses.js` | Enemy list (`KS`) and behaviour; one generator function per boss (`BOSS`) |
| `puzzles.js` | Shrines (`SHR`), what each clearing contains, and four puzzle rooms that are off (`PUZZLES` in `world.js`) |
| `play.js` | Controls, the hero, room logic, one step of the world |
| `view.js`, `ui.js` | Hero animation (`SWING`, `heroPose`), projectiles (`drawShots`), each frame; HUD, map, menus, hero picker |
| `worlds.js` | Every place by name (`WORLD`), which road leads where (`NEXT`, `UNL`, `exitsOf`), signs, and the rule each newer place has (`ruleStep`) |
| `beasts.js` | Who lives in the newer places: 14 enemies and seven bosses |
| `village.js`, `telling.js` | Where the journey starts, and the story in three pictures |
| `townsfolk.js` | The sculpted people of the village (standing and cheering), what colours they wear (`DYE`), and the man with the ledger |
| `title.js` | The first screen: the evening, the first press that lights the name, the menu's flames, keys and smoke |
| `casting.js` | How a spell looks as it is cast (hands, seal, the thing itself) and how a potion is drunk. What spells do is in `finds.js` |
| `bones.js` | The long bones in the marsh and elsewhere |
| `marks.js` | What being trapped, frozen, burnt, dizzy or stuck looks like |
| `story.js` | Openings and endings (`TALE`), what a win opens, and what the newest gear does |
| `more-foes.js` | Nine more enemies with their thinking (`AI`), and the second boss of every region |
| `growth.js` | The Shift special of each hero (`SPEC`), the choice of three every third level (`BOON`), and the man who sells gear for life after a boss (`dealer`) |
| `secrets.js` | The clearing hidden behind thin growth in every region, the twist some regions have (`TWIST`), the stone that makes a region harder and richer (`risk`), price tags |
| `road.js` | The walk from one region to the next. `ahead` builds the next region while the boss is dying, `onward` joins it to the end of the road, `dropSeam` lets the old one go once you are far away |
| `moves.js` | How it feels to move and break things: momentum, leaping gaps (`jumpTo`, `hop`), what each hero rides between fights (`RIDE`), the big versions of the Shift specials (`boost`), the bow being drawn, everything that breaks (`smash`, `BRK`) |
| `folk.js` | The four who arrive with four pieces of Storm, Grave, Wild or Fool: Vane, Digby, Bramble, Pell. Everything but their bodies is in this one file |
| `body.js` | How each hero is built (`BOD`), how gear changes the body under it (`CHG`, drawn by `PART`), and what six of one family turns you into (`CREA`) |
| `finds.js`, `spells.js` | Spells (`SPELL`). They have a button of their own (R), work once, and fill up again as you defeat enemies (`need`). `SPD` has their drawings. Also what the second batch of gear does |
| `skillpics.js` | The drawings on the skill buttons (`SKD`, and `RDD` for rides), and the gold |
| `fabled.js` | The shape of every fabled piece (`FAB`), and what those and the newer pieces add to your body (`PART`, `CHG`) |
| `trove.js` | Four weapons, bracing (`set_`, `heavyNow`), what the third batch of pieces does, the list of fabled pieces you could make (`ready_`) |
| `smithui.js` | Comparing gear with what you wear (`cmp_`), the smith's screen, the icons on the map (`MAPI`) |
| `open.js` | Open regions (`OPEN`, all but the Rendering House): the ground plan (`mixPlan`), heights of the ground (`HV`, `hgt`, `heights`), banks and ramps, camps, wanderers, the hour getting late |
| `rise.js` | The country round the clearings. `RISE` has one line per region: rock colours, how the rock is drawn (`ROCKS`), how much of the back edge has a hill behind it (`hilly`), what stands in the low country. One height map (`riseField`, `riseAt`) that never hides ground you can stand on. The hidden clearing is a cave in the hill (`riseOpen`). In town there are no hills: it is a house with a boarded door instead (`frontBuild`). The village has neither |
| `places.js` | The big places of each region (`PLACES`, three or four are drawn per journey), the recipes that fill them (`COOK`), their props, and the smith's yard |
- `lands.js`: the third version of regions 1 to 5 (Shearing Day, the Hollow Wood, the Salt Flats, Tallow Below, the Glasshouse) and their rules: bells, bouncing mushrooms, the tide, wax, glass. `wilds.js`: who lives there. A crossroads shows two of the three.
- `latecomers.js`: Isak (four Frost) and Marit (four Flock), everything about them in one file. Copy it for a new hero.
- `menu.js`: the title, choosing who goes, and the way in. All of it happens in the first clearing itself: `menuStep` moves the camera, `gather` puts everyone you have unlocked round the fire, `show_` lets somebody step in, `setOut` to `landed` is the jump into the game. `logo` draws the name in wax. `AIR` is what floats round each hero: a new hero needs a line there.
- `duels.js`: boss fights with a rhythm (`duel`): a fixed order of attacks, an `opening` after each round where damage counts nearly double, and a second half (`TURN`) that begins at half life. `GROUND` builds the arena. Barnaby and Margaret are here, the rest in `rivals.js` and `strangers.js`.
- Ordinary fights: `FEWER` and `JOB` in `play.js`. A blow that has begun is only stopped by a heavy one (right click, Shift, perfect dodge).
- `steeds.js`: what you ride while six of a family have changed you. `c_<family>` in `RIDE`.
- `kin.js`: the Frost and Flock families (geese, crows, snowballs), what their ten pieces do, how characters are earned, and drinking.
| `grips.js` | What the right button does with each weapon (`RM`), throwing enemies over edges, which region each piece belongs to (`HOME`), pictures and hints for pairs |
| `icons.js` | A drawing for each level-up choice (`DRAW`) |
| `gearui.js` | The gear screen (figure, bag, comparison) and the mouse pointers |
| `save.js` | The saved journey, unlocked heroes and records, and the lighter drawing modes (`QL`) |
| `settings.js` | The settings screen, chosen keys, and looking after saves |
| `music.js` | Plays the songs. They are Studio files, `/music/songs/tallow-*.json`. Parts named "Battle ..." only play in a fight. The scores are in `scoring/`: `score.py` writes every song, `orchestra.py` has the instruments |
| `sound.js` | Synthesised sound effects and the air of each region |

The scripts are plain (not modules) and share one scope, so `index.html` must load them in order. When you change a
file, raise its `?v=` number in `index.html`.

- **New hero**: an entry in `HEROES`, then a sculpture (`sculpting/w_<id>.py`) and a line in `SC_` in `flesh.js`. Traits are checked with `is('id')`.
  A `goal` makes a hero locked until `unlock('id')` is called somewhere.
- **Saving**: a region is grown from `P.seed`, so anything random in `buildFloor` or `furnish` must use `Math.random`
  (it is seeded there) and must not depend on what the player did in that region.
- **New gear**: `IT`, `WHEN` and the rarity list in `gear.js`, then react to `has('id')` in `combat.js`. A weapon also
  needs a branch in `shape` and three moves in `SWING`.
- **Combining**: same place only, two pieces at most, never undone (`full2`, `fuse`). A new pair goes in `PAIRS`, then
  react to `has('+name')`. Every new piece of gear needs a family in `FAM` (seven, which is as many as anyone can keep in their head). Bonuses are read with `fam('fire') >= 2`.
- **New hero**: also needs a line in `SPEC` and an icon in `sIC` (`growth.js`).
- **New choice**: a line in `BOON`; read it with `boon('name')`, or apply it in `growStats`.
- **New twist**: a line in `TWIST`, then ask `twist=='name'` where it matters (`secrets.js`).
- **New prop that moves, opens or vanishes**: add its name to `LIVE_`, or it is never drawn.
- **New gear** also needs a family (`families.js`), a rarity and a `WHEN` (`gear.js`) and a home region in `HOME`; a weapon needs a line in `RM` (`grips.js`).
- **New choice** also needs a drawing in `DRAW` (`icons.js`).
- **New hero**: an entry in `HEROES`, `TALE`, `SPEC`, `sIC`, `RIDE`, `BOD`, `FOLK` and `SC_`, plus a sculpture. Copy one from `folk.js`.
- **Shaking**: many small knocks at once count for less and less (`heat_` in `effects.js`), and hits only stop time through `hitStop`, which will not do it again straight away.
- **Hitting fast does not freeze a crowd**: after three interruptions in a row an enemy steadies itself (`e.po`, `e.set_` in `smite`) and swings anyway.
- **Phones** work upright and sideways. The sideways layout is the last part of `style.css`; check it at 844 by 390 and at 667 by 331.
- **Life** comes only from gear, choices, potions, shrines and some traits. Killing or clearing gives none by itself.
- **Armour**: there is no armour number. What you wear on your body gives life instead of damage (`lifeOf` in `gear.js`).
- **Balance**: damage comes from gear rarity (`pow` in `RAR`), and `easeK` in `enemies.js` eases enemy life in later regions to match. There are no item levels.
- **New spell**: an entry in `SPELL`. It has the same shape as a weapon's move in `RM`. It also needs `need` and a drawing in `SPD`.
- **Regions grow from a seed**, so shuffle with `mix()` and never by sorting on a random number.
- **New boss**: a model, a line in `KS`, a generator in `BOSS`, and `boss:` in its theme. Leaps use `e.arc`, never steps.
- **Attacks**: three in a row, the third is the big one (`fin`). Blows land as the swing passes (`soon`), not all at once.
- **Light**: the sun is fixed and torchlight is painted in when a region is built. No light may follow the hero.
- **Warnings**: never coloured shapes on the ground. `mark(..., {cue})` shows the danger itself: a growing shadow, a
  thing falling, earth heaving, a lit fuse. Enemies flash (`glint`) before a blow.
- **Difficulty**: `hpK` and `dK` in `enemies.js`, `BUD` in `play.js`, boss life in `spawn`, levels in `need`.
- **New version of a region**: an entry in `WORLD` made with `rel(original, {...})`, its name in `NEXT` and `UNL`, a line for
  each hero in `TALE`, some gear in `HOME`. A new `rule:` goes in `ruleStep`.
- **New candle**: a line in `CDL` and a shape in `CDM` (`candles.js`), then ask `is_c('name')` where it matters. The candle is chosen at the stall in the village, `P.cdl` is the one you carry. `nt` in `render.js` is the night of the black one.
- **Roads**: positions along one are `(u, o)`: `posF`, `uoF` and `cellF` turn them into the world and back, for either direction.
- **How a place is dressed**: `DRESS` in `world.js` says what stands in the way (`lump`), what lies along the edges (`edge`), and the
  colours of bushes and bridges. Everything beyond the clearings is sown with room around it (`RAD`), so nothing grows into a house.
- **Growing things** are `foliage`: rough lumps covered in tufts. Never a bare ball or box. Edge greenery is drawn most often, so keep it light.
- **Prices at the smith**: `joinC` in `combat.js`. A fabled piece costs more for each one you already have. How many potions you can carry: `potM`.
- **Dusk** is a tint over the finished picture (`dk` in `render.js`). Never change the sun slowly: everything is matched to a palette, so whole paths would jump from one colour to another.

## Bosses

Every boss is a duel. `duels.js` has the rules (the round, the opening, the change at half life) and the first two. `rivals.js` has the other 22 from before, `strangers.js` the ten second bosses with their models. A new one needs: a line in `KS`, a model in `K_`, an `ANIM`, its name in `WORLD[region].boss`, `ground('name', room => ...)` for the arena, and `DU('name', round, 'what it says at half life', change, second round)`. Every arena has one thing the boss can be caught out with (`setThings`, `caught`).
`trials.js` has the challenges that put gear and spells on the road.
`tricks.js` gives eleven bosses a mechanic of their own. Tools in it: `part` makes a piece of a boss (an enemy with its own step function that belongs to the boss), `e.shut='text'` makes the boss untouchable and puts the text in its bar, `copyK` borrows another creature's model. Define fights with `duel()` or `DU()`, never by assigning to `DUEL`, because the generators are captured.

### Boss room
`dev.js`. "Boss room" on the title, only on localhost, a local network address, or with `?dev` in the address. Pick a boss, who you are, your gear, whether you can die. In the fight: R again, N next, H half life, G can or cannot die, B the list. It keeps a copy of all progress, puts it back when you leave, and `P.dev` stops anything being saved.

## The village
`village.js` is region 0: the square where they choose somebody every year, and where the journey starts. `WORLD.yard` is
its look (`k:'yard'` is an old name). It is built once, from the constant `YSEED`, and used for the title (seen from a
distance), for choosing (`P.yard` is set), and then as the beginning of the run (`P.vil`, `P.floor` 0). `setOut` swaps the
new journey in under your feet, opens the gate and has region 1 built, and `road.js` does the rest as it does between any
two regions. Nothing is saved before region 1. Journeys with `P.vil` come into region 1 by a road, older ones do not.

- `VHOUSE`, `VSTALL`, `VBENCH`: what stands where, in `vAt(u, v)`: u to the right on the screen, v away from you.
- The villagers are drawn from 16 kinds (`vf`, and arms down `va` or up `vb`). `muster` places them, `cheer(t)` sets them off.
- `gather` puts everyone you have unlocked round the stage. Those you have not are things (`shut_`): a snowman, a weathercock, a candle, one sheep too many.
- The stage is raised ground (`VL.H`), so everything on it is lifted by the same code as any hill.
- Nothing here is a flat picture. A painted backdrop and a painted sign were both tried, and looked stuck on. The arch over the stage (`vback`) and the gate (`vgate`) are the same idea: bent timber wound with leaves and flowers.
- `newCandle` is the new candle. It stands on the stage and is picked up as you leave (`VL.nw`). It is not shown on anybody's body: Oli did not like how that looked.
- `houseB(o)` makes a house, shingle by shingle. Everything here is baked with `bakeP`, without the coarse grain other things have, so it stays crisp. Few colours: brick red and slate roofs, cream walls, and red and gold for the stage, which should be the brightest thing in the picture.
- While somebody is being chosen the camera does not move at all. They hop up from where they stood.
- `telling.js`: what it is all about, in three pictures with one line each, before the first choice (`tallow-told` in localStorage) and under How to play. The pictures are drawn from the game's own models. `greatCandle(H, R)` is the candle at the end of the road.

## Choosing a character
`menu.js` is the title and the choosing, `yard.js` the trying out: on the stage, with real combat, so every attack works on the straw men.

## Lettering
`fonts/pixelify-tallow.woff2` is Pixelify Sans with B E T Z e f j 2 5 7 redrawn. The license is next to it.

## Things lying on the ground
Give their material to `nigh_(material, d)` (render.js). It draws them a little nearer than they are, each kind by its own amount, so that no two fight over the same place: drawings on the floor .03, liquid, cracks and fire .09, shadows of what is coming .2, rings .24.

## Sculpted bosses
The Gander, the Strongest Man, the Dancing Master, the Bone Whale, the Captain, the Tallow King, the Oven and the Mayor are sculpted by hand in `sculpting/folk_.py`. In the game's own files the newer ones only say where a part turns, how much `room` it has, and what glows. After changing either: `loose_shapes.py`, `melt.py name`, `build2.py`.

## Beams, and bosses you cannot just hit
`beams.js`. Every beam is made of something (fire, yarn, a branch, a look) and starts at a place on the body: `from_(boss, right, up, forward)`. `beamLook` draws them. The same file has the ways to open a boss that are not "make him hit something": `hurl` (a ball to knock back), `ramAt` (strike in the moment he flashes white), `vigil_` (put out the King's candles), and the ways to be out of reach: `skyward`, `among`.

## Faces that change
A creature can have more heads in the same place, named `h2` to `h5`. `faceOf` at the end of `beams.js` says which one is showing. The Mayor has five and the Strongest Man three. A head is `mhead(f, mood)` in `sculpting/folk_.py`.

## Floors, leaves, thrown things
`calm_(material)` ignores the flash when something is hit. Give it to everything drawn on the floor, or it changes colour as you attack. Leaves on hedges are grown by `grow` in `world.js`, on every side that can be seen. The Captain's anchor is its own part (`ak`), left out while it is in the air. The Owl, Stag, Tree, Snowman, Crab, Big Cap, Eel and Eye are sculpted by hand like the others.

## Who is who
The shepherd is called Abel, but his id is `wick`, because every save knows him by it. Wick is the candle, id `wax`, and lives in `waxman.js`: he hits harder and gets shorter as his life goes down (`burnt_`), his Shift is a pool that runs along the ground (`me.pool`), and he comes along once the Tallow King is beaten.

In `SC_` (flesh.js) a person can have `fs` (how big the hands are) and `keep` (their hair stays on under a hat, for heads that are mostly hair: the bear, the nutcracker).

`?new` in the address loads `sculpts-new.js` and `looks-new.js`: looks that are being tried out and are not chosen yet. Their sources are in `sculpting/new/`.

**Designing a person**: one idea you can say in one word (a candle, a goose, a weathercock), one big shape, two or three flat colours, one strong face. Nothing hung on it, no patches, no texture. The family people should be the plainest possible picture of their family.

**Capes** are `bendCloth` in `flesh.js`: a chain that hangs from the shoulders. A `cloak` in a sculpture can be anything that should hang and trail (Hazel's is the two ends of a scarf). Keep hems nearly straight, rags look like spikes from the front.

## What it is about: the candle (the village is built, the end is not)
At the end of the road stands one great candle. While it burns, everything is awake: snowmen, scarecrows, weathercocks, nutcrackers.
It is burning down. Every year the village chooses somebody to carry a new one there and light it, or they all go back to being things.
Whoever does it stays there to look after it, which is why somebody has to be chosen again.

- The further along the road, the nearer the candle, and the longer things have been awake. That is why it gets stranger. A boss is a thing that has been awake far too long.
- Gear wakes up when somebody wears it. That is why it grows onto you.
- Some of them are people: Corbin, Abel, Agnes, Digby and Motley. The rest truly are what they look like, never a person in a costume.
- Forty-One is the forty-first sheep, who stood up on two legs one day and left. Tallow is the town that makes the candles and keeps them.
- The end, in two parts. First whoever got there last time (your last win, `chair.js`) will not let go. Then the candle itself gets up: huge, wax, with a flame for a head. It is its own health bar, so it gets shorter as you hurt it, the floor fills with wax, and it gets faster. Then you light a new one, and it starts over on Buttercup Hill.
- Say very little of this in words. Nothing Icelandic. This replaces the lost things and the count.

## Caught, frozen, burning, dizzy, stuck
`marks.js` draws these on the body: a steel trap that snaps shut, ice that grows and breaks, flames, stars, wax round the feet. A new state gets a thing you can see there, never only a tint or a circle on the ground. A limb that comes out of a body needs `hand:` (a point on the body), or it stays behind when the body moves.

## The one in the chair (being tried out)
`chair.js`, only in the boss room for now. Whoever wins sits down, and the next last boss is them. A sitter is a hero, what they wear, a spell, and how many pieces they have lost. `chAs(G, fn)` swaps the sitter in for the hero while `fn` runs, so `dress` and `heroPose` draw them with their real gear and real swings. What they carry becomes attacks, never strength: `WAYS` (weapon, every weapon needs one), `KINS` (the family they have most of), `SAYS` (spell), `TURNS` (Shift, gone with the boots). `chLift` is every windup: the real swing, held long enough to read. Losing to them takes a piece, in the order of `chOrder`. The boss room remembers who sat last under `tallow-chair`. To make it the real ending: put `chair` in a region's `boss`, save the sitter in `META`, and give the first journey somebody to find there.

## Fire
Every flame that stands somewhere is one material, `FLAME` in render.js: a drawing that always faces the camera, made of soft blobs that rise, run together, pinch off and go out. Never build a flame out of shapes, and never let two of them overlap: make one wide one.
- `fire(x,y,z,size,group,col)`: a candle below size .45, a torch above it. `blaze(x,y,z,halfwidth,height,group)`: wide, for wood, coals and bowls. `flameM(kind,halfwidth,height,col)` is the mesh itself.
- `col`: 0 fire, 1 violet, 2 green, 3 cold.
- `bake` keeps flames apart from the rest of a thing (`bakeFl`). They live on layer 1, so a camera that should see them needs `layers.enable(1)`.
- Fire that is breathed is `flameOn` in beams.js: the oven, the ghost, and Tinder (`fires.js`).
- Burning ground is painted flat by liquids.js. No standing flames there.

## Finding gear
`choice.js`. What you find in chests and from elites is one piece, `one_`. Bosses leave `trio(x, z, options)`: three pieces on pedestals, one to keep. One suits the family you have most of, one fits a place with room, one is anything. `s.tri` ties them together and is saved. Four a region are free (two treasures, the ones who guard something, the boss). The rest is bought. `purse:1` on a chest means gold and a potion, no gear. Under the counter: once per region.
The table at the end of `choice.js` keeps the weapons in reach of each other: from afar you hit one enemy harder, up close you hit a crowd.
`body.fg` is set while a fight is on. What you wear, the twist and most of the text hide.

## Camps and landmarks
`camps.js`. `CAMP_[region]` says what the camp is made of (`tent`, `barrel`; the shapes are in `H` and `B`) and what flies off when it breaks. In the code they are still `tent` and `barrel`; `look_` picks the shape. `L` has the landmarks. A place in `PLACES` with `big:1` is always part of its region and always the third on the way, with the treasure. `RIM_`: a lit edge on creatures where the ground is dark. `COAT_`: a colour over an enemy, by region.
A changed ground plan needs a new `P.v` (gear.js, save.js), or saved journeys grow back wrong.

## Groups
`fights.js`. `wave` makes one of three groups: a mixed handful, a crowd of small ones (`'s:rat'`), or one big one with a few small ones (`'A:brute'`). `spawn` reads the mark. The big one thinks with `AI.alpha`: swipe, leap, charge, and at half life it calls for help.
Tricks, by region: crows steal gold and run, the garden's eyes only move when you look away, sheep that die in the Rendering House get up again unless you hit it once more, a candle monk's light protects those near him, choristers can only be hit while they dive, the burnt leave fire, drowned sheep leave water, a clerk's stamp stops your dodge, whoever is crossed out steps behind you.

## The end of the road
`ending.js`. `WORLD.wax` is short (`short:1` in `plan`: two fights, one with a big one, the smith, the end). `META.sit` is who won last, with everything they wore; `META.sitLost` counts how often they beat you there, and each time they have one piece less. Before anybody has won it is a stranger, nearly all wax. They fight as in `chair.js`; `chCol` and `chK` say how much wax they are.
`finale.js` has the rest. At first it is an ordinary candle, a very big one. When whoever sat there lets go, the wax runs off (`CN.mt`) and there is somebody in it (`KS.cand`). It is rooted at the back of the floor and brings its hands down: `hTo(hand, x, y, z)` says where a hand should be, and the arms follow (`arm_`). At half its life it gets up and crawls. When the wax is gone it is dark, and then the fire stands up (`KS.ember`). Models: `sculpting/w_giant.py`, packed in `giant.js`.
The light: `nt` is what the night takes away and `np` a pool of light on the ground (x, z, how wide, how warm). `LTF` sets them here, `AR` in `arenas.js` for the other big fights.
The road ends there: `exitsOf` gives no way on. The ending is played by the game itself in three acts (`finLight`, `finVillage`, `finYears`), each a list of `[when, what]` for `act_`. A new hero needs a line in `STAY`.
`works.js`: the Rendering House (`WORLD.count`, the key is from when it was the Counting House). Its props, walls, people and rule: `LINE` is the rail across each room with the row of sacks that comes along it (`lineRun`). The boss is the Chandler (`chand`); lure him into a vat and it goes over him. The Good Shepherd lives here now too, since this is where the sheep went.

`dream.js`: the dream (`DRM`). A third of the way down the road to the Rendering House the road is put aside as it is (`DRM.k`), the village is built again in the dark, and you fight yourself there. Afterwards everything is put back and you are on the same spot. `WORLD.home` is only that square now. `P.drm`: 1 begun, 2 over.

The Counting House's people (`keeper`, `clerk`, `scales`) and the Last Page (`WORLD.last`) are still in `worlds.js` and `beasts.js`, but no road leads to them.

`turns.js`: how the big moves look. Hazel's three blows (`thr`: the line a thrust leaves in the air; the shaft slides through her hands in `heroPose`) and her leap after the spear (`hzT`), Barley as loose straw (`sw_`), Abel's ewe and the flock that runs round him while he spins, the Candlestaff's flames, gob and whole candle (`gobs`, `cands`), Forty-One's punches (`jabs`) and the ram he turns into (`fram`), the fishing line (`reels`), the mount that runs on into a fight without you (`freeR`, drawn by `ridePose` with nobody on it), the wooden cross Pell hangs people from (`pup`, `PEG`: where the strings sit), Sister Agnes' window (`win_`, `drawHoly`), what comes up out of a chest (`fromBox`, `drawBoxed`), what you hold in front of you to block (`held_`), and the barrow, the basket and the sledge. Sculpted parts: `sculpting/w_rides.py`, packed in `rides.js`. Camps are pitched off the path (`offPath`). At a crossroads the road that was left out last time is always there the next (`META.miss`).

`arenas.js` also closes the ground behind those tall things (`BACK`, read by `free` in world.js), because nobody could be seen there. Doors and exits keep their way through.

`arenas.js`: what stands round the other bosses (`ARENA`, one line each), how far the view moves back, and the light. Shapes: `sculpting/w_arena.py`, packed in `arena-shapes.js`.
In the boss room it is the last entry.

## Settings and saves

`settings.js`. One screen, from the title and from the pause menu, kept in `tallow-set`. The game only knows the keys it was made with: `trKey` turns a chosen key into one of those before anything else hears it, so a new keydown listener that reads a game key should use `trKey` too. Labels come from `KEYS.mouse` and `movK`, never typed in.

All saving goes through `STO` (save.js). An app around the game can set `window.tallowDisk` (getItem, setItem, removeItem) before the scripts load, and everything goes there. In a browser every save is also copied to IndexedDB (`tallow`), and put back at the start if `tallow-meta` is missing or broken. Clearing all data for the site empties both, so a file is the only copy that is safe from that. A new key that should follow the player to another computer has to be in `KEPT`. Loaded files are checked: known keys only, and nothing that looks like markup.
