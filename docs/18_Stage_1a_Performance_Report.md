# Stage 1a: Performance Baseline and Optimization

**Status:** built and tested. **Not yet accepted:** measurements from the Project Owner's computer and phone are still needed. Stage 1b is not started.

## What changed

| File | Change |
|---|---|
| `js/13-perf.js` (new) | Character visibility, Market Ward batching, readout (F3), benchmark |
| `js/08b-models.js` | Static models may be skipped when off screen; counts models still loading |
| `js/09e-characters.js` | Unseen characters skip animation |
| `js/12-main.js`, `index.html` | Hooks and load order |
| `tools/headless/perf.js` (new) | Safety checks for batching and visibility |

## How it works

- **Characters** are hidden only when outside the camera view (with a wide margin) or past the point where fog is solid. Quest visibility is a separate switch and is not touched.
- **Static props** had been set to draw always. Only animated characters still are.
- **Market Ward batching** merges 316 meshes into 51, in 16 m cells. People and exit arches are excluded. The originals are kept and restored whenever the map editor opens.

## Measured by Claude (software renderer, 900 × 560)

These counts do not depend on hardware. **Frame rates and timings from this environment are meaningless and are not reported.**

| Scene | Setup | Draw calls | Triangles |
|---|---|---|---|
| Market Ward | original | 549 | 639k |
| | + hide unseen characters | 507 | 504k |
| | + skip off-screen props | 325 | 134k |
| | + batched ward | 216 | 150k |
| Barleyfold | original | 724 | 633k |
| | + hide unseen characters | 654 | 428k |
| | + skip off-screen props | 466 | 42k |
| Stand-in, normal view | original | 1,347 | 929k |
| | all optimizations | 685 | 404k |
| Stand-in, landmark view | original | 3,679 | 1,182k |
| | all optimizations | 1,355 | 684k |

Batching adds a few triangles because it skips off-screen geometry in larger pieces.

**Stand-in:** the Market Ward repeated nine times, 32 extra characters (on top of the existing cast) and a 400 × 360 m ground mesh of 72k triangles. It approximates load. It does not include real terrain shading, trees at forest density or a river.

**Visual check:** eight views across the camp, Market Ward, Barleyfold, Lantern Close and Uplands were drawn with optimizations on and off at the same instant. No pixels differed.

**Tests:** `run.js`, `quests.js` and `perf.js` all pass.

## To be measured by the Project Owner

Open the game, then Debug → **Debug: run benchmark**. Leave the tab in front until the results box appears (a few minutes), copy the text and send it back. Do this once on the computer and once on the phone in landscape. The benchmark does not change the save.

**Proposed pass marks (for agreement):** in both stand-in rows with all optimizations, at least 55 fps on the computer and 30 fps on the phone, with no long stutters.

## Remaining concerns

- The landmark view is the heaviest case, at 1,355 draw calls in the stand-in.
- Name labels are drawn correctly by re-drawing the whole scene's depth, which roughly doubles static draw calls. Removing that is the next large saving, and it touches the post filter.
- The camp (about 1,300 draw calls) and the Uplands are not batched.
- Batching each new area needs its quest-changed objects listed as exclusions, and the safety test extended.

## Decisions recorded

- **Ferry time:** the six seconds in Revision 2 was a single allowance, not a designed sequence. Proposed: about 2 s boarding, 2 s crossing, 2 s landing.
- **North gate:** no document or code contains one. It would be genuinely new infrastructure. The nearest reference is the orchard's own timber gate (VM-REG-04).
- **Document rewording** (west and south-west views, geography) is held until the layout passes the Stage 2 checkpoint.

## Recommendation

The connected world looks viable on draw counts: with optimizations, the nine-ward stand-in in normal view costs about as much as a single area did before. This is **provisional** until the hardware results are in, particularly the phone in the landmark view.
