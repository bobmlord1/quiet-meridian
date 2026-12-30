# Connected World: Implementation Report

## Implemented

- The connected world is now the game. Town, Barleyfold, Grey Orchard, Southern Meadows and Slate Uplands are one map of about 400 x 360 m with terrain, river, tributary, bridge, ferry, Old Crossing, walls, roads, forest and settlements.
- Every outdoor character, prompt and quest moved into it. Story rules and dialogue are unchanged.
- Gates and the quay stay shut until the investigation is authorized. The ferry waits for Jory's quest, then runs both ways.
- Town buildings are placed by hand, including the Upper Ward: the Hall with steps, Marchwarden House and the Accord Office.
- Sorn Ridge has a new silhouette; ridge viewpoints tilt upward to show it.
- Muirneth appears only after it is seen from the Overlook.
- The map editor works in the world.

## Retired

- The seven separate outdoor maps and their scenery, the old exits between them, and the generated Market Ward layout.
- The stand-in mode and its crowd, the Stage 1a benchmark, stand-in and diagnostic, all debug skips and resets, and the height lineup.
- Removed files (delete from the repository): `js/09g-uplands-sorn.js`, `js/09d-choir.js`, `data/ward-gen.js`. `js/09g-sorn-dressing.js` replaces the first.

**Debug menu now:** performance readout, map editor, benchmark, resolution, start fresh save.

## Documents changed

VM-REG-00, 02, 03, 04, 05, 06, VM-AI-09 and the README. The westward and valley views are reworded for the north-facing camera.

## Tests

`run.js` (main story from camp to final report), `quests.js` (all side quests, both ferry directions, check outcomes), `perf.js` and `world.js` (every prompt reachable, meadows reachable on foot, gates, footings, saving) pass. Screenshots were reviewed at about fifteen places in a software renderer.

| From the town gate to | Metres | Walking |
|---|---|---|
| Market Ward | 15 | 4 s |
| Castellan's Hall | 47 | 11 s |
| Marr Farm / Woodcutter's Shelter | 98 | 23 s |
| Watchtower | 165 | 39 s |
| Three-Stone Rise | 181 | 43 s |
| Sorn entrance | 262 | 62 s |
| Far bank, on foot | 187 | 45 s |

Steepest road section: 24% (the town steps to the Upper Ward).

## Performance

Draw calls seen at the places reviewed: 50 to 690 (the camp is the highest). The world builds in under 1 s at startup here. **Frame rate on real hardware is not yet measured:** run Debug → run benchmark on the laptop and on the phone held sideways.

## Saves

New saves work as before. A save made in the old maps keeps its story progress and restarts at the town gate.

## Unfinished and for review

- Countryside buildings and dressing are still blockouts; the fields, goat, marked trees and tent stand-ins need art.
- No handling for trees or houses that come between the camera and the player away from viewpoints.
- Short interface lines added without Quest Log entries: "Take the ferry", "Ask Jory about the crossing first.", gate and building labels.
- The camp is now the heaviest scene and was not part of this migration.
- Switchbacks remain skippable, as agreed for now.
