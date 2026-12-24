<PARSED TEXT FOR PAGE: 1 / 3>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE




Region Document — The Sorn Vault,
Layer One
Document ID: VM-REG-07
Version: 0.2
Status: Proposed vertical-slice content

1. Area purpose
The first layer of the The Sorn Vault is the vertical slice's principal dungeon experience. It should reward
the player's regional exploration and make the Shale Vault pattern meaningful without explaining the
entire ancient system.
The dungeon is not a generic monster cave. It is an ancient structure whose rooms, transitions, and
mechanisms feel designed for a purpose the player does not yet understand.

2. Entrance and access
The entrance lies beneath Sorn Ridge, reached from the Slate Uplands. A later stone shelter and shrine
marks the modern pilgrimage approach.
Access is granted by the main quest after the town investigation and the party convergence. The first
expedition should include Ilyra, Tamsin, and Corren.
The dungeon can be revisited after the first expedition, but the deeper layers remain sealed for the
demo.

3. Layer One layout
A. Threshold Hall
A broad entrance chamber with no obvious altar or central statue. The walls are smooth and slightly
reflective. Sound carries unusually far.
Gameplay: tutorial for dungeon interaction, inspectable surfaces, and companion observations.

B. Resonant Gallery
A long chamber with three shallow wall recesses and a floor pattern. The player uses the pattern copy
from the Shale Vault to understand the sequence.
Gameplay: simple environmental puzzle. Failure causes a harmless reset with new companion
commentary; no permanent softlock.

C. Split Passage
Two routes reconnect. One is physically shorter but contains a minor hazard; the other is longer and
provides an optional record fragment.
Gameplay: choice of risk versus discovery. Neither route is mandatory for completion.




                                       WORKING DESIGN DOCUMENT • 1
<PARSED TEXT FOR PAGE: 2 / 3>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE


D. Misaligned Room
A rectangular room whose far wall appears farther away when approached. The effect is subtle and
visual; do not implement impossible geometry that confuses navigation.
Gameplay: a visual observation puzzle with an optional Learned Arts-flavored interpretation. Both approaches are ordinary dialogue choices, not proficiency checks or growth events; see the exact exchange in docs/08.

E. First Nave
A large circular chamber with a shallow central depression. It produces three low tones when the party
enters. The tones match the Shale Vault pattern, but the chamber does not respond like a conventional
mechanism.
Gameplay: story encounter and vertical-slice endpoint.

4. Dungeon rules
   No random encounter spawning.
   One authored minor encounter or hazard at most before the First Nave.
   The puzzle uses visible clues and can be solved without a specific protagonist feat.
   Companion dialogue reacts to observations but must not reveal the late-game truth.
   No named dungeon NPC is introduced in Layer One.
   The Hush may be suggested through sound or memory fragments, but it must not appear as a fully
    characterized speaking villain.

5. The first expedition's reveal
At the First Nave, the party hears the three-note sequence. The central depression briefly reflects a scene
of a settlement under a different sky. The reflection includes a road, a mill wheel, and a lit window.
The scene vanishes. The player does not yet see Mira, Orin, or Dalen inside the dungeon.
The party returns to the surface with a new question: why does the structure appear to be showing a
place that the region's records say no longer exists?

6. Companion contributions
   Ilyra: interprets the pattern and records the sequence.
   Tamsin: identifies safe approach and watches for physical hazards; challenges speculative
    conclusions.
   Corren: notices the political implications of any discovery and asks who should be informed.
Their commentary should be short, reactive, and optional where possible. Avoid long exposition while
the player is moving.

7. Art and audio direction
The first layer should be solemn and beautiful, not overtly hostile. Use stone-like surfaces, repeated
proportions, carefully controlled light, and very little clutter. The science-fiction influence comes from
impossible construction and functional ambiguity, not visible machinery or recognizable computer
interfaces.
The three-note resonance should be a signature motif, used sparingly.




                                       WORKING DESIGN DOCUMENT • 2
<PARSED TEXT FOR PAGE: 3 / 3>
                                                          THE VEYR MARCH | REGIONAL DESIGN PACKAGE


8. Implementation acceptance criteria
   One entrance map and four to five connected room maps, or one continuous map with equivalent
    navigation clarity.
   One simple puzzle with no hard fail.
   One optional path.
   One short encounter/hazard at most.
   Three-party dialogue triggers.
   One story reveal that ends the vertical slice.
   No deeper dungeon layers implemented.




                                    WORKING DESIGN DOCUMENT • 3