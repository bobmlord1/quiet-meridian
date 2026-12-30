# The Quiet Meridian: playable slice

A browser game built with Three.js. No build step and no install.

## Run it
Open `index.html` in a browser. If anything refuses to load, run `python3 -m http.server` in this folder
and open http://localhost:8000. Internet is only used for the Google fonts, which fall back if offline.

## Files (loaded in this order; they share one global scope)
| File | What lives there |
|---|---|
| `js/00-config.js` | areas and live-tunable numbers |
| `js/01-engine.js` | renderer, camera, shading |
| `js/02-materials.js, 02b-paint.js` | painted textures and the house builder |
| `js/03-world.js` | camp, Shale Vault, the person builder |
| `js/04-movement.js` | walking, collision, controls |
| `js/05-story.js, 05b-checks.js` | save data, camp story, proficiency checks |
| `js/06-vault.js` | vault puzzle and report |
| `js/07-dressing-sound.js, 08-look.js, 08b-models.js` | sound, storybook filter, model loading |
| `js/09-town.js, 09b, 09c, 09d, 09d4` | story only: town, districts and Hall, uplands, Sorn Vault, side quests |
| `js/09d2, 09e, 09f, 09g` | character looks and animation, vault and camp dressing |
| `js/10-editor.js` | map editor (F2) for props in the world and Hall |
| `js/11-tuning.js` | look sliders and debug menu |
| `js/13-perf.js` | visibility, merging, performance readout |
| `js/14-world.js` | **the connected world**: terrain, water, town, countryside, gates, ferry, viewpoints, benchmark |
| `js/12-main.js` | main loop |
| `data/world.js` | **the geography**: places, roads, rivers, hills, people, prompt positions, houses, viewpoints. Edit and reload |
| `data/layouts.js` | props, written by the map editor |
| `data/quest-script.js` | generated from the Quest Log by `tools/build-script.py` |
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
