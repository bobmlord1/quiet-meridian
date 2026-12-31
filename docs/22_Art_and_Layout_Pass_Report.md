# Connected World: Art and Layout Pass

## City
- Inverraigh is a half ellipse, flat on the river and curving north, with a tall crenellated wall, towers and four gatehouses. The fence-height south section and the gap at the south gate are gone.
- Three terraces (waterfront, lower town with a raised Lantern Close, Upper Ward) joined by stairways, with retaining walls.
- Paved flagstone streets on cobbled groundwork; houses placed in rows along them; lamps and waterfront goods.
- Wall sections, gates and houses that would hide Ilyra drop to low stubs.

## Landscape
- Tiling ground textures (grass, cobble, flagstone, dirt, rock) replace the single stretched image.
- Water with depth shading, moving ripples and shoreline foam, carved banks and reeds. It can no longer be walked into outside the bridge, ferry stages and Old Crossing.
- Grass, flowers, bushes and barley as instanced low-poly tufts.
- Paved roads between main places; dirt tracks elsewhere.
- Blockouts replaced with low-poly pieces: fences, haystacks, well, goat, marked trees, standing stones, watchtower, lean-to, shelter, quarry crane, cairns, ferry boat, stepping stones, Sorn entrance.

Gameplay, dialogue, quest placement and camera direction are unchanged. Lantern Close's instrument, Nessa and a few house rows moved slightly to suit the streets and terraces.

All geography (city shape, terraces, stairs, streets, paved roads, houses) is editable in `data/world.js`.

## Tests
The four suites pass. Every story prompt is reachable, and a new check confirms the river cannot be walked into. Town gate to Sorn is 271 m (65 s walking). The steepest stairway is 33%.

## Performance
Claude's Market Ward count is about 480 draw calls, against about 445 on the phone before this pass. The new ground and water shading costs extra per pixel, which draw calls do not show. **Frame rate has not been measured on real hardware.** Please rerun the benchmark on both devices.

## For review
- Do foreground houses dropping to low footings look acceptable, or should the camera or layout handle it another way?
- The town is spacious; more buildings or market clutter would make it denser.
- Most countryside pieces are simple first versions.
- A few spots are still occluded by trees or rock away from viewpoints.
