# How the people and creatures are made

The game does not use anything in this folder. It is here so the models can be changed later.

- `sdf.py`: sculpting with distance fields. Shapes of one material melt into each other.
- `kit.py`: parts people share (faces, boots, sleeves, skirts, cloaks).
- `w_<name>.py`: one hero each. `COL` holds the colours.
- `make.py wick hazel ...`: sculpts heroes, thins them out in Blender (`bpy`) and packs them into `pk/`. `build.py` writes `sculpts.js`.
- `loose_shapes.py`: opens the game and saves every creature as the loose shapes in `models.js`, `more-foes.js` and `beasts.js`.
- `melt.py hood sheep ...`: melts those into one skin per moving part, into `mk/`. `folk_.py` holds the hand-made faces, coats and hands. `build2.py` writes `creatures.js`.
- `w_folk.py`: the village. Whole figures, each once standing and once cheering (`_up`). `mkf.py v3 v3_up` makes them one at a time (more at once runs out of memory), `vp.py out.png mkv v0 v1 ...` takes a picture. They are packed into `townsfolk.js`.
- People among the enemies have legs: `jacket` and `legs_` at the end of `folk_.py`.
- In the game, `flesh.js` bends the heroes and `whole.js` puts the creatures in.

Needs Python with `numpy scipy scikit-image libigl bpy`. The scripts have paths from the machine they were made on.

`make.py` is not in this folder: Oli has it as a separate file from the chat. `melt.py` needs it too.
- `w_bones.py`: the long bones, made with `mkbn.py` and packed into `bones.js`.
