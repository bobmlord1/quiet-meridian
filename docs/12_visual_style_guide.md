# The Quiet Meridian: Visual Style Guide

Version 0.1, written from the Shale Vault prologue slice. Living document: update it when the look changes.

## 1. Intent

The world should look like a storybook illustration printed on canvas, in the spirit of Valkyria Chronicles, with the softness of Little Dragon Cafe. It should be warm, readable and intimate. Shapes are simple and chunky, and the surface does the work: washes, pencil hatching and canvas grain.

## 2. Camera

Angled overhead follow camera at an intimate distance, closer to Tales of Symphonia on GameCube than to a 16-bit overhead view.

- Distance 9, angle 30 degrees, lens width 45 degrees (tunable with the in-game sliders)
- Fixed yaw, no rotation
- Keep walls on the near side low so they never block the view

## 3. Palette

Two palettes, chosen by time of day and mood. The role colors stay constant in both.

| Role | Fresco (day, default) | Lantern (night) |
| --- | --- | --- |
| Sky | #c9d2c9 | #2f3b5c |
| Dark / cave | #302d33 | #1c2036 |
| Grass | #8ba56f | #4f6a57 |
| Stone | #aaa299 | #7a7f9e |
| Ink (line tint) | #332a2e | #1a1730 |
| Warm (fire, lamps) | #dd9448 | #f0a64a |
| Magic (ancient things) | #4aa8a0 | #5fe0cf |
| Hemisphere sky / ground | #f4f3ee / #625863 | #aab4ff / #2e2450 |
| Sun | #ffeace at 0.72 | #ffb870 at 0.85 |

Fresco also lowers saturation to about 0.82 of the source colors. Lantern has not yet been tuned against the storybook filter.

**Color meaning**

- Teal glow is reserved for the ancient mystery: the panel, the Choir, the echoes.
- Amber marks warmth and safety: fires, lamps, inns, companions' light.

## 4. Shading: hatching, not blobs

Surfaces keep a flat local color. Shadow is drawn as ink strokes instead of a darker fill.

- Lit areas: no marks.
- Half shadow: single diagonal strokes.
- Deep shadow: crossed strokes.
- Strokes are attached to the object, so they move with it and do not swim across the screen.
- Stroke thickness varies, and strokes break up; avoid perfectly even stripes.
- Hatching fades out with distance (roughly 14 to 20 metres from the camera).
- Shading never makes a surface lighter than flat color or darker than about 0.7 of it before hatching.

## 5. Lines: sel-outs

The painted world has no full outlines.

- Only left and lower silhouettes get a line, as if the light came from the upper right.
- The line is the darkened color (about 40 percent) of whatever sits behind the edge, not a fixed black.
- Lines fade for distant, small objects.
- Characters are the exception: they keep a solid ink outline for readability (see section 7).

## 6. Surface and finish

- Soft wash: a slight blur over the whole image, with a hand-drawn wobble of about 2 pixels.
- Very faint pigment variation, never visible blotches that appear to sit on the screen.
- Richer darks: a gentle contrast curve, with highlights kept creamy.
- Canvas weave everywhere at low strength, stronger near the frame.
- Frame: paint breaks up raggedly into bare canvas, narrow and irregular, never a clean vignette and never behind text.

## 7. Layers and readability

What must be read instantly is drawn on top of the filter.

| Layer | What | Treatment |
| --- | --- | --- |
| Painted world | Ground, rocks, buildings, props, shadows | Full filter |
| On top | Characters | Sharp, solid ink outline, hatching and a faint weave |
| On top | Name labels, embers, dust motes | No filter |
| Interface | Dialogue, journal, prompts, title | Flat dark translucent panels, amber accent |

Walls and props still hide the on-top layer through a depth pass.

## 8. Grounding

Every character, rock cluster and large prop gets a soft contact shadow. Nothing floats. Ground is painted rather than flat: mottled greens, ragged path edges, scattered flecks.

## 9. Shapes and proportions

- Characters about 3.5 heads tall, one signature color each, and a silhouette that reads without a name label.
- Nature is chunky and faceted. Vary size, squash and cluster rocks; never repeat identical copies in a row.
- Ancient construction uses straighter, more regular lines than nature.
- Keep forms simple enough that hatching, not geometry, carries the detail.

## 10. Procedural dressing

- Quest-critical spaces and landmarks are authored.
- Rubble, grass, trees, flecks, ground textures and similar dressing are generated from fixed seeds, so every visit looks identical.
- Textures are painted into canvases in code rather than shipped as image files.

## 11. Sound and interface

- Sound is generated in code: wind outdoors, a low hum and sparse drips underground. A mute control is always available.
- Interface type: Alegreya for headings, Alegreya Sans for body text.
- Interface accent: amber #f0b35a on dark translucent panels.

## 12. Bringing in external assets

Outside assets are welcome where they beat what we can build in code. Order of preference:

1. Built in code (default).
2. CC0 packs (Kenney, Quaternius and KayKit are good places to start; verify each pack's license before use).
3. Assets that require attribution, only if we record it.

**Fit checklist**

- Low poly and faceted, with flat colors; no baked lighting or realistic textures, because the shader draws the shading.
- Convert every material to the shared storybook material so it picks up hatching, sel-outs and the layer rules.
- Recolor to the palette: map the asset's main colors onto the role colors above.
- Remove baked outlines; sel-outs handle that.
- Scale characters to the same height and about 3.5 head proportions as the existing cast.
- Characters go on the "on top" layer; scenery goes in the painted layer.
- Keep polygon counts and animation sets small.

**Delivery limits**

A published page cannot load files from other sites, so assets must be embedded in the page. Keep the total small, and prefer compact formats. In a downloadable project export this limit is relaxed.

**License log** (one row per asset): name, source link, license, attribution required, file size, where used.

## 13. Open items

- Stair, gallery and chamber floors and walls are not yet painted.
- Lantern palette is untuned.
- Hatching thresholds and line sensitivity are estimates; adjust after more playtesting.
- Balance between sharp characters and the painted world needs more testing across areas.
- Check readability of every new surface type against the dialogue panels.

## 14. Heraldry: the Golden Bough

The **Golden Bough** is an approved national heraldic device associated with Corren Aird's homeland. It is a symbol of the nation, not Corren's personal or family crest. Its meaning and silhouette must remain consistent wherever it appears: official banners, seals, uniforms, documents, government buildings and other state materials.

### Canonical silhouette

The Golden Bough is a compact, upright, three-pronged emblem. Its silhouette is closer to a stylized trident than to a literal botanical branch.

- Three distinct prongs rise from one narrow, shared base.
- The central prong is vertical and taller than the two outer prongs.
- The outer prongs angle upward and outward, with a slight curve.
- Each prong ends in a sharp, leaf-like point.
- The overall form is symmetrical and vertically oriented.
- Render it as solid gold, without internal lines, veins, engraving or other internal decoration.

The three prongs must remain clearly separate and readable at small sizes; the shared base must remain visible. Do not reinterpret the device as a tree, leafy sprig, conventional crown or ordinary three-pointed fork. Do not add extra branches or decorative detail.

### Meaning

The three prongs represent the three foundations of the nation:

1. **Crown** — continuity and legitimate authority.
2. **Land** — the country itself and its inherited resources.
3. **People** — the communities that give the nation purpose.

They converge into one base to express shared responsibility for the country's future. The symbol therefore communicates stewardship and continuity, rather than military strength or the personal prestige of a ruling family.

### Existing character artwork

The approved design is the three-pronged gold emblem already visible on the right side of Corren's existing portrait. Preserve that silhouette and placement. This specification documents the established design; it does not authorize changing or regenerating existing portraits, 3D models or other approved artwork.

## 15. Character signature details

Character-specific keepsakes and inherited equipment are part of the approved designs. Their visual identity must remain stable across models, portraits, dialogue illustrations, and future asset revisions.

### Ilyra's chicken embroidery

Preserve the small chicken-head embroidery on the viewer-left (Ilyra's character-right) shoulder of her blue/indigo mantle. It is a personal keepsake embroidered by her mother when Ilyra left home. Keep it as a small stitched clothing detail; do not turn it into a badge, large graphic, magical mark, or separate mascot. Preserve the existing mantle and character silhouette.

### Tamsin's breastplate design

Preserve the design already present on Tamsin's breastplate. It was part of the armor when she received it; it is not a national emblem, Warden insignia, or rank marker. Its original maker and meaning are unknown. Do not replace it, redesign it, or add an invented heraldic interpretation. Tamsin's armor should continue to read as practical equipment accumulated and maintained through service, not as a newly commissioned ceremonial uniform.

### Corren's Golden Bough

The Golden Bough remains governed by Section 14. It is a national heraldic device, not Corren's personal or family crest. Preserve the existing three-pronged silhouette and existing character artwork.

