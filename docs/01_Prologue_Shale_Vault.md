<PARSED TEXT FOR PAGE: 1 / 3>
                                                                THE VEYR MARCH | REGIONAL DESIGN PACKAGE




Region Document — The Shale Vault
Prologue
Document ID: VM-REG-01
Version: 0.2
Status: Proposed vertical-slice content
Playable lead: Ilyra Dairn (Wayfinder)

1. Area purpose
The Shale Vault is the Wayfinder's unique opening environment. It establishes Ilyra as an already-
trained field researcher rather than a novice adventurer. The player should understand her professional
competence, her curiosity, and the limits of her knowledge before entering the shared Veyr March
sandbox.
The prologue should take approximately 20–30 minutes on a first playthrough. It is compact and
authored, with a small amount of player choice. It is not an open-world tutorial.

2. Narrative setup
Ilyra is part of a Collegium expedition investigating a small pre-kingdom structure known as the Shale
Vault. The site is not the The Sorn Vault and is not a second major dungeon. It is an older, smaller ruin
containing an unusual geometric stone panel.
Vessa Rell supervises the expedition. Kael Dorn handles practical fieldwork and safety. Sive Marr is a
rival scholar whose expertise is genuine and whose competitive streak complicates the expedition.
The expedition is expected to produce an ordinary archaeological report. Instead, the stone panel
responds to a sequence of tones and markings that Ilyra recognizes from fragments in her research. The
panel reveals a pattern that resembles a route or alignment, but no one can identify its destination.

3. Area layout
A. Expedition Camp
A safe staging area. Contains a supply table, field notes, a small cooking fire, and the route into the vault.
Interactables:
   Expedition ledger: establishes the objective and optional notes.
   Supply case: grants a small healing/survival supply.
   Map board: marks the vault entrance.
   Vessa, Kael, and Sive: initial dialogue hubs.

B. Broken Stair
A short descending path with a loose stone section. Teaches movement, inspection, and environmental
interaction without a combat encounter.




                                        WORKING DESIGN DOCUMENT • 1
<PARSED TEXT FOR PAGE: 2 / 3>
                                                                THE VEYR MARCH | REGIONAL DESIGN PACKAGE


C. Dust Gallery
A narrow chamber with collapsed shelves and wall marks. Introduces observation-based discovery and
a harmless pressure mechanism.

D. Sealed Chamber
The central room. A seamless panel stands inside an otherwise conventional ruin. Three shallow
recesses and a low resonant tone are the primary puzzle language.

E. Return Camp
The player returns to the surface after the panel produces the alignment pattern. The expedition's
interpretation differs by character.

4. Area-specific mechanics
   Survey interaction: Ilyra uses the soft brush to clear loose dust, the hand-lamp to reveal shallow marks, and field paper to make a hand-drawn pattern copy. She can also record observations in her field journal. Do not scrape or press anything against the unknown surface.
   Safe environmental puzzle: The player aligns three physical stone pieces using visible marks. No
    timed input is required.
   Research interpretation: A Learned Arts or Historical Knowledge check can reveal an optional
    interpretation, but the critical path remains solvable through observation.
   No level-up: The prologue demonstrates existing proficiency and feats; it does not award a level.

5. Named characters present
   Vessa Rell — mentor and expedition supervisor.
   Kael Dorn — expedition guide.
   Sive Marr — rival scholar.
   Ilyra Dairn — player character.
No other bespoke named character appears in this area.

6. Prologue quest sequence
PRO-01 — Field Measure
Purpose: establish expedition roles, teach inspection, and let the player set Ilyra's initial attitude toward
the work.
Required interactions:
1. Speak with Vessa.
2. Speak with Kael or inspect the supply case.
3. Speak with Sive.
4. Enter the Broken Stair.
State created: PROLOGUE_TONE = CAUTIOUS, CURIOUS, or COMPETITIVE.

PRO-02 — The Door That Waited
Purpose: explore the vault and solve the central environmental puzzle.
Required interactions:
1. Inspect the wall marks in the Dust Gallery.
2. Find the three stone pieces.


                                        WORKING DESIGN DOCUMENT • 2
<PARSED TEXT FOR PAGE: 3 / 3>
                                                                THE VEYR MARCH | REGIONAL DESIGN PACKAGE


3. Align the pieces in the Sealed Chamber.
4. Inspect the exposed pattern.
5. Return to the surface.
Optional outcomes:
   Preserve the panel intact.
   Copy the visible pattern using the surface kit (soft brush, hand-lamp, and field paper) before touching the panel.
   Ask Sive to verify the sequence.
   Use a Learned Arts check to identify a repeated interval.
State created: VAULT_PANEL_STATE = PRESERVED or SCARRED; SIVE_RAPPORT = RESPECT, RIVALRY, or
NEUTRAL.

PRO-03 — Three Notes in Stone
Purpose: conclude the prologue and provide a narrative reason to travel to Inverraigh.
Vessa asks Ilyra to take a copy of the pattern to Provost Sera Vey at the Lantern Collegium's regional
office. The pattern resembles no known local script, but its final mark matches a fragment in the
Collegium's March archive.
The player departs with a hand-drawn pattern copy, not the original artifact. No rubbing, tracing paper, scraping, or contact transfer is used. The prologue cannot permanently alter or
destroy a critical object.
State created: WAYFINDER_HAS_PATTERN = TRUE.

7. Visual and audio direction
The Shale Vault should feel old, excavated, and materially believable. Most of its architecture is familiar
stonework. The central panel is subtly wrong: seamless surfaces, repeated proportions, and a resonance
that feels physical rather than musical.
Audio should emphasize wind, grit, distant drips, tool sounds, and a low three-part resonance. Avoid
obvious electronic beeps or overt science-fiction sound design.

8. Implementation boundaries
   One compact map or a small set of connected submaps.
   Three named NPCs besides Ilyra.
   No persistent companion party in the prologue.
   No branching that changes whether the Wayfinder travels to Inverraigh.
   Choices may change dialogue, notes, and relationship flags.
   The pattern is a narrative key, not a usable weapon or spell.

9. Exit condition
PRO-03 completes when Ilyra leaves the expedition site with the pattern copy and the player transitions
to the Inverraigh arrival scene.




                                       WORKING DESIGN DOCUMENT • 3