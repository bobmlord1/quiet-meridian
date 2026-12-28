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

## Project Owner's computer: first run

Intel HD Graphics 620, inside the Claude desktop app, window 689 × 939 (portrait shape), drawing 1240 × 1690.

| Scene | Original fps | Optimized fps | Draw calls |
|---|---|---|---|
| Market Ward | 14 | 18 | 468 → 141 |
| Stand-in, normal view | 11 | 14 | 795 → 397 |
| Stand-in, landmark view | 9 | 14 | 1,919 → 696 |

**Result: does not pass.** This replaces the tentative recommendation above: viability is not yet shown, and terrain work should not start.

The optimizations cut draw calls and triangles sharply but gained only a few frames, so those are not the main limit on this machine. Leading suspect, unconfirmed: the number of pixels processed (about 2.1 million, with anti-aliasing and the storybook filter) on integrated graphics. A diagnostic (Debug → diagnose frame rate) now tests this.

One row is unexplained: Barleyfold draw calls rose from 254 to 551 when off-screen props were skipped.

## Diagnostic and phone results

**Computer diagnostic** (Market Ward, frame time): as it was 61 ms; 1x resolution 47; 0.6x resolution 39; no anti-aliasing 56; storybook off 31 (this also removes the extra scene passes); game logic only 2.

**Phone** (Apple GPU, held upright): stand-in with first optimizations 46 fps normal view and 43 fps landmark view. Passes the proposed 30 fps.

## Second round of optimizations

- **Other areas are left out of each frame.** About 5,800 of 7,500 scene objects were being processed while nowhere near the camera. No pixels changed in the views compared.
- **The extra depth pass for labels is gone.** The filter now copies the depth instead. A very small visible difference (0.01–0.11% of pixels): thin edges at characters' feet and behind props are no longer shaved by the world's invisible outline shells.

| Stand-in draw calls (Claude) | Original | First round | Now |
|---|---|---|---|
| Normal view | 1,347 | 685 | 316 |
| Landmark view | 3,679 | 1,355 | 682 |

**Awaiting:** a benchmark from the computer, and from the phone held sideways.

## Final runs (all optimizations)

| Scene | Phone, landscape (fps) | Laptop, cold start (fps) |
|---|---|---|
| Market Ward | 50 | 33 |
| Barleyfold | 55 | 38 |
| Stand-in, normal view | 35 (original 24) | 26 (original 20) |
| Stand-in, landmark view | 32 (original 18) | 33 (original 18) |

**Laptop conditions:** Intel HD Graphics 620, inside the Claude desktop app, 689 × 939 window drawing 1240 × 1690. This run was a cold start; the first run, after an hour or more of use, was about half as fast in the comparable unoptimized rows, consistent with the machine's known throttling. The laptop's normal view scoring below its landmark view suggests the runs vary by several fps.

**Hitches:** the Project Owner noticed them only when the benchmark switched setups, which normal play does not do.

## Final recommendation

- **Phone:** passes the proposed 30 fps.
- **Laptop:** borderline. One stand-in view passes and one is just short, cold. It is likely to be lower once throttled (not measured with the final code).
- **Accept Stage 1a** and allow Stage 1b, which keeps the ground flat and adds little to draw. Re-measure at Stage 2, when the connected terrain exists.
- **Before Stage 2, consider a resolution setting.** Draw calls are now low, so the remaining laptop cost is probably mostly pixels. In the earlier diagnostic, 1x resolution gained about 5 fps and softened the picture.
