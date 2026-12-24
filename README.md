# The Quiet Meridian: playable slice

A browser game built with Three.js. No build step and no install.

## Run it
Open `index.html` in a browser. If anything refuses to load, run `python3 -m http.server` in this folder
and open http://localhost:8000. Internet is only used for the Google fonts, which fall back if offline.

## Files (loaded in this order; they share one global scope)
| File | What lives there |
|---|---|
| `js/00-config.js` | live-tunable numbers (`TUNE_DEFAULTS`): hatching, wobble, sel-out, canvas, frame, walk and run speed |
| `js/01-engine.js` | renderer, camera, the shared toon material, hatching shader, outline shell |
| `js/02-materials.js` | painted stone textures made in code, `tbox` (box with steady texture scale) |
| `js/02b-paint.js` | hand-painted textures made in code (plaster, wood, shingles, stone, leaves) and the detailed house builder |
| `js/03-world.js` | camp, stair, gallery, chamber, shadows, the `person()` character builder |
| `js/04-movement.js` | walkable rectangles and obstacle circles, controls |
| `js/05-story.js` | save data, flags, camp dialogue, journal |
| `js/06-vault.js` | vault puzzle, optional camp and gallery scenes, report to Vessa |
| `js/07-dressing-sound.js` | seeded rubble and trees, dust and embers, generated sound |
| `js/08-look.js` | Fresco palette, storybook filter, painted camp ground and underground floors |
| `data/layouts.js` | **props for every area (Market Ward, Lantern Close, Upper Ward, Castellan's Hall, Slate Uplands; the Sorn Vault is built in code) as plain data**; edit by hand or with the map editor |
| `data/ward-gen.js` | seeded generator for the Market Ward, only used if `layouts.js` has no ward |
| `js/09-town.js` | Market Ward: walls, shops, people, quests, dialogue, journal text, debug buttons |
| `js/09b-districts.js` | Lantern Close, Upper Ward, Castellan's Hall, area changes with fades, the council meeting, companions |
| `js/09c-uplands.js` | Slate Uplands: the Old Pilgrim Road, Three-Stone Rise, quarry, shelter and the Sorn Ridge approach |
| `js/09d-sorn.js` | Sorn Vault Layer One (one continuous map), its puzzle, hazard, First Nave reveal and the final report |
| `js/09e-characters.js` | loads glb character models, converts them to the storybook material and animates them (Ilyra today) |
| `js/10-editor.js` | the in-game map editor |
| `js/11-tuning.js` | the "Camera and look" sliders and the Copy report button |
| `js/12-main.js` | layer setup and the main loop |
| `css/style.css` | page and interface styles |
| `vendor/three.min.js` | Three.js r149 (MIT license), included so it runs offline |
| `vendor/GLTFLoader.js` | Three.js glTF loader r149 (MIT), bundled as a plain script |
| `data/portraits.js` | dialogue portraits: one wide image (three 360 px squares) plus the name-to-position list |
| `data/characters.js` | which model replaces which named stand-in figure |
| `data/model-config.js` | how each model is sized and used (heights, fit, which built-in props it replaces) |
| `js/08b-models.js` | loads, paints and places models |
| `tools/make_model.py`, `tools/build-models.py`, `tools/models.json` | slim Meshy glb files into `data/models/*.js` (see Models below) |

## Where to tweak things
- Colors: `LOOKS` in `08-look.js` (the `'C Fresco'` entry is the live palette).
- Hatching, outlines, canvas texture: the `post` shader in `08-look.js` and `sketch()` in `01-engine.js`.
- Camera: sliders in the game, or the starting values in `index.html`.
- Walk speed: search `4.2` in `10-main.js`.
- Dialogue text: `docs/08_Vertical_Slice_Quest_Log_and_Dialogue_v0.5.md` is the canonical source. Revise dialogue there first, then synchronize runtime copies in `js/05-story.js`, `js/06-vault.js`, `js/09-town.js`, `js/09b-districts.js` and `js/09d-sorn.js` as needed. Follow `docs/14_Dialogue_Craft_and_Refinement_Protocol.md` for every new or revised passage; do not treat runtime strings as an independent writing source.
- Building positions: the `house(...)`, `stall(...)` and `arch(...)` calls in `09-town.js`. Coordinates are x and z in metres; the Market Ward uses `Z0` (300) as its centre z.

## Map editor
Use **Debug: city**, then press **F2** (or the Map editor button). Click an object to select it and drag to move it.
The view opens zoomed out and nearly top-down: the wheel or +/− zooms, T tilts between top-down and angled, WASD pans. Q/E turn, R/F resize, C copies, Delete removes. Houses also have size, color and window buttons.
**Add** places a new house, stall, barrel, crate, tree, lamp or rock at the view centre.
Edits autosave in your browser, per area (the editor works in whichever city area you are standing in). To keep them in the project, press **Save layout**, then **Download** (or Copy) and
replace `data/layouts.js`. **Discard my edits** goes back to the file. Shops, gates, the fountain and named people are
not editable yet.

## Tuning panel
Open **Camera and look** (top right). Slide values while you watch the result, then **Copy values** and paste them over
`TUNE_DEFAULTS` in `js/00-config.js`. **Copy report** copies your position and save flags for bug reports.

## In-game keys
WASD or arrows move, Shift runs, E interacts, J opens the journal, B toggles the storybook filter.
Debug buttons (top left; add `?nodebug` to the page address to hide them and the editor button): jump to the city or camp, step to the next area, skip to Sera, skip to the Sorn, skip to the final report, reset city quests. F2 opens the map editor.

## Working with Claude
After you edit files, send the changed files back so edits start from your version.

## Models (characters, crowd and props)
Raw Meshy files live in `assets/raw-models/` (characters, npcs, props). `python3 tools/build-models.py` (needs Python and
`pip install pillow`) slims every file listed in `tools/models.json` into `data/models/<name>.js`: the colour texture is shrunk
to 512 or 1024 px and the other maps are dropped, which takes about 55 MB of raw files down to about 10 MB. The game loads each
model's data on demand.

To add a model:
1. Put the raw `.glb` under `assets/raw-models/` and add a line to `tools/models.json`, then run `python3 tools/build-models.py <name>`.
2. Describe it in `data/model-config.js`. Characters get a `height` in metres. Props get a `fit` (width `w`, height `h`, or `max`
   footprint), because Meshy exports every prop at about the same size.
3. Use it:
   - a named character: add `Name:'modelname'` to `data/characters.js`;
   - a built-in prop type (barrel, crate, stall, tree, lamp): edit `PROP_MODELS` in `data/model-config.js`;
   - anything else: place it in the map editor from its **Models** row.
The old built-in shapes stay as a fallback if a model fails to load. Meshy models walk with the `Walking` clip, and use a
`Running` clip when moving fast, if the model has one.

Check your Meshy plan's licence terms: free-tier models usually need attribution.

## Dialogue portraits
`data/portraits.js` holds one wide image with a square portrait per character (Tamsin, Corren, Ilyra so far). A speaker with a
portrait gets it beside the dialogue; everyone else gets the text alone. To add one: append a 360 px square to the image
(save it as a JPEG, base64-encode it into `PORTRAITS_IMG`), add the name to `PORTRAIT_INDEX` and raise `PORTRAIT_COUNT`.

## Sound
Everything is generated in code: wind, drips, a low hum near the ridge, footsteps that change with the surface, crowd murmur in the
Market Ward and a quiet generative score. Music and effects have volume sliders in the "Camera and look" panel.
