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
| `js/03-world.js` | camp, stair, gallery, chamber, shadows, the `person()` character builder |
| `js/04-movement.js` | walkable rectangles and obstacle circles, controls |
| `js/05-story.js` | save data, flags, camp dialogue, journal |
| `js/06-vault.js` | vault puzzle, optional camp and gallery scenes, report to Vessa |
| `js/07-dressing-sound.js` | seeded rubble and trees, dust and embers, generated sound |
| `js/08-look.js` | Fresco palette, storybook filter, painted camp ground and underground floors |
| `data/layouts.js` | **props for every area (Market Ward, Lantern Close, Upper Ward, Castellan's Hall, Slate Uplands; the Hollow Choir is built in code) as plain data**; edit by hand or with the map editor |
| `data/ward-gen.js` | seeded generator for the Market Ward, only used if `layouts.js` has no ward |
| `js/09-town.js` | Market Ward: walls, shops, people, quests, dialogue, journal text, debug buttons |
| `js/09b-districts.js` | Lantern Close, Upper Ward, Castellan's Hall, area changes with fades, the council meeting, companions |
| `js/09c-uplands.js` | Slate Uplands: the Old Pilgrim Road, Three-Stone Rise, quarry, shelter and the Choir Ridge approach |
| `js/09d-choir.js` | Hollow Choir Layer One (one continuous map), its puzzle, hazard, First Nave reveal and the final report |
| `js/09e-characters.js` | loads glb character models, converts them to the storybook material and animates them (Ilyra today) |
| `js/10-editor.js` | the in-game map editor |
| `js/11-tuning.js` | the "Camera and look" sliders and the Copy report button |
| `js/12-main.js` | layer setup and the main loop |
| `css/style.css` | page and interface styles |
| `vendor/three.min.js` | Three.js r149 (MIT license), included so it runs offline |
| `vendor/GLTFLoader.js` | Three.js glTF loader r149 (MIT), bundled as a plain script |
| `data/characters.js` | which models replace which stand-in characters, with height, outline and idle settings |
| `tools/make-character.py` | slims a Meshy glb into a data file the game can embed |
| `data/ilyra-glb.js` | Ilyra's model embedded as text (made in Meshy). The original slimmed file is `assets/ilyra.glb` |

## Where to tweak things
- Colors: `LOOKS` in `08-look.js` (the `'C Fresco'` entry is the live palette).
- Hatching, outlines, canvas texture: the `post` shader in `08-look.js` and `sketch()` in `01-engine.js`.
- Camera: sliders in the game, or the starting values in `index.html`.
- Walk speed: search `4.2` in `10-main.js`.
- Dialogue text: search for a line in `05-story.js`, `06-vault.js` or `09-town.js`.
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
Debug buttons (top left): jump to the city or camp, step to the next area, skip to Sera, skip to the Choir, skip to the final report, reset city quests. F2 opens the map editor.

## Working with Claude
After you edit files, send the changed files back so edits start from your version.

## Character models
Ilyra is a Meshy model (rigged with a Mixamo skeleton, 10,000 triangles, one Walking clip). The game draws a model with the
storybook material and hatching, and plays its walk clip by distance walked. When a character stands still, the legs and hips
go back to the rest pose.

To add another character (hands-on, no help needed):
1. Make and rig the model in Meshy, with a walk animation, and download the `.glb`.
2. Run `python3 tools/make-character.py path/to/model.glb Tamsin` (needs Python and `pip install pillow`).
   It writes `data/tamsin-glb.js` and prints the two lines to add.
3. Add the `<script src="data/tamsin-glb.js">` line to `index.html` and the registration line to `data/characters.js`.
   The name must match the character's name in the game (Tamsin, Corren, Vessa, Kael, Sive, Bram, Hesta, Pellia, Sera, ...).
   It replaces every stand-in with that name, including followers.
Each character has `height` (metres), `outline` (thickness) and `idle` (which moment of the walk clip to hold when standing).
Check your Meshy plan's licence terms: free-tier models usually need attribution.
