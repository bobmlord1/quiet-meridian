# Stage 1b: Connected-World Stand-in

**Status:** built and tested. Not yet walked or benchmarked on the Project Owner's devices. No dimensions or terrain are approved by this stage.

**Open it:** Debug → **world stand-in**. "Next stand-in place" jumps around the map. The story does not run there and nothing is saved.

## What was built

- **Shared systems:** terrain height and walkability that any area can use. Existing areas behave as before.
- **The world** (about 400 × 360 m): terrain from the approved map, river and tributary, roads and optional routes, town walls and blockout houses, the Hall, watchtower, ferry, Old Crossing, forest, rocks, meadows and 42 standing people.
- **Camera:** ten authored viewpoints ease to a flatter, longer view.
- **Ferry:** works both ways; about 2 s boarding, 2 s crossing, 2 s landing.
- **Performance:** terrain and scenery in 40 m chunks, merged scenery, one draw per shape for trees, rocks and grass.
- **Extras:** a long touch drag runs (stand-in only); a resolution setting (100 / 75 / 60%, default 100); "start fresh save".

The layout is data in `data/world.js`: named places, roads, hills, river and viewpoints, in metres.

## Measured by Claude

Walking distances on the built walk map (times follow from 4.2 and 7.0 m/s):

| From Market Ward to | Metres | Walk | Run | Revision 2 estimate (m) |
|---|---|---|---|---|
| Lantern Close | 44 | 11 s | 6 s | about 50 |
| Marr Farm | 121 | 29 s | 17 s | 122 |
| Woodcutter's Shelter | 123 | 29 s | 18 s | 138 |
| Watchtower | 162 | 39 s | 23 s | 222 |
| Three-Stone Rise | 154 | 37 s | 22 s | 180 |
| Sorn entrance | 236 | 56 s | 34 s | 360 |
| Trade Rest, by ferry | 174 | 47 s | 31 s | 190 |
| Trade Rest, by Old Crossing | 316 | 75 s | 45 s | 419 |

Draw calls in the stand-in: 95 to 496. Triangles: 47k to 384k. These are no higher than the earlier nine-ward stand-in (316 to 682 draw calls). Frame rate could not be measured here.

**Tests:** `run.js`, `quests.js`, `perf.js` and `world.js` pass. Every named place can be walked to, the meadows are reachable without the ferry, and the stand-in does not write to the save.

## Findings for Stage 2

1. **Switchbacks can be skipped.** Open hillside is walkable, so the climbs to the Watchtower and Sorn are much shorter than planned. Decide whether that is welcome exploration, or add cliffs and rock bands to hold the player to the path.
2. **Sorn Ridge is weak as a landmark.** It reads as a grey slope and the entrance does not stand out. It needs a distinct silhouette.
3. **Foreground objects matter with flat views.** The south town wall was lowered and nearby name labels are hidden. Trees and houses can still crowd a viewpoint.
4. **The Market Ward viewpoint covers the busiest spot**, so nearby people loom large. It may be better placed at the ward's south edge.
5. **Town space:** houses are placed automatically. The Upper Ward buildings are not laid out yet.

## Not done

- The real areas still sit on the old one-axis arrangement. Their quest prompts move to named places during migration.
- No story gating at the gates, no Muirneth reveal and no interiors in the stand-in.
- Existing saves remain compatible. They will stop being so when the story moves into the new world.
- Geographical documents are not yet reworded.

## Stage 2 recommendation

Proceed to Stage 2 as a review of this stand-in: walk it, judge size, slopes, crossings and views, and adjust the map. Before dressing anything, run **Debug → benchmark world** on both devices. The laptop was borderline in Stage 1a, so treat the resolution setting as the fallback.

## After the Project Owner's first walk

**Laptop benchmark (passes, in the Project Owner's judgment):** 45 to 60 fps across the stand-in (lowest at the Quay, 45). Reducing resolution changed little, so it stays at 100%. Phone not yet run.

**Feedback:** size and freedom feel good; the low-poly trees are a keeper.

**Changed:**
- Buildings sit on stone footings on slopes; smaller objects rest on the ground.
- The ferry stages are decks on piles that the player walks on; the bridge has piers.
- The open-world camera is pulled back and slightly higher (13.5 m, 32 degrees), further in tall, narrow windows. Settings are in `data/world.js`.
- Trees are kept out of the camera's line at viewpoints.
