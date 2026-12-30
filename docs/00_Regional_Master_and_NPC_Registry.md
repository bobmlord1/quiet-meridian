> **Geography update (implemented):** Barleyfold lies west, the Grey Orchard north, the Southern Meadows south across the river, and the Slate Uplands east and north-east. Town gates and the quay open when the investigation is authorized. Where older text below describes separate outdoor maps, this note takes precedence.

<PARSED TEXT FOR PAGE: 1 / 8>
                                                                  THE VEYR MARCH | REGIONAL DESIGN PACKAGE




The Veyr March — Regional Master
and Production Register
Game: The Veyr March (working title)
Package: First Vertical Slice — Regional Design
Document ID: VM-REG-00
Version: 0.3
Status: Working production baseline; new details are proposals unless explicitly marked approved.


1. Purpose and authority
This document coordinates the regional documents and the first vertical-slice quest log. It defines shared
facts, scope limits, terminology, named-character budget, cross-region continuity, implementation
conventions, and acceptance criteria.
The regional documents own local layout and content. The Character Voice, Whimsy, and JRPG Encounter Guide (VM-TONE-10) owns the tonal overlay and encounter calibration; the Quest Log incorporates its implementable dialogue inserts. The Vertical Slice Quest Log owns quest order, objectives, dialogue, scene staging, choice logic, and persistent quest flags. The Combat System Specification (VM-COMBAT-11) owns the current combat direction and prototype rules; its numerical values remain provisional until playtested and approved. The AI Developer Handoff defines implementation constraints but does not override these design authorities. If documents disagree, the owning document above is authoritative; record and reconcile the conflict rather than silently guessing.

2. Approved creative foundations
The following are approved directions:
   New heroic-fantasy game with distant, real deities and limited divine individuals.
   Diverse magical traditions rather than one universal spell system.
   A subtle, ambiguous science-fiction undertone beneath an otherwise recognizable fantasy
    adventure.
   Three interconnected protagonists: Warden, Envoy, and Wayfinder. The player controls one lead; the
    other two can join the party.
   Protagonists begin as rivals, with a mixture of institutional and personal tensions.
   Balanced tone: heroic-fantasy adventure and mystery, with character drama, warmth, humor, and
    emotional consequences.
   A light JRPG influence adds expressive character chemistry, colorful everyday encounters, gentle
    whimsy, and sincere emotional peaks without reducing the high-fantasy scope or making every
    scene comedic.
   Discovery is the primary emotional theme. The first game's stakes remain regional.
   The central antagonist or force is initially mysterious.
   The ending is bittersweet and includes a meaningful sacrifice, with an earned, emphatic act of
    cooperation among the protagonists.
   The first demo contains one complete protagonist prologue followed by the shared region. The
    Wayfinder is the proposed lead because this creates the strongest exploration/mystery vertical slice.
   The region is compact: castle town, connected countryside, and one multi-layer ancient structure.




                                          WORKING DESIGN DOCUMENT • 1
<PARSED TEXT FOR PAGE: 2 / 8>
                                                                      THE VEYR MARCH | REGIONAL DESIGN PACKAGE


3. Working canon and provisional names
The following names are retained as working names from the approved regional direction, but remain
subject to final creative approval:
        Region: Veyr March.
        Central settlement: Inverraigh.
        Ancient structure: The Sorn Vault.
        Returning settlement: Muirneth.
        Mysterious phenomenon/presence: the Hush.
        Working game title: The Veyr March.
The Hush is a label used by people in the region for an unexplained pattern of events. It is not yet
established as a person, deity, machine, or conscious entity.

4. Vertical-slice scope and named-character budget
Hard budget: 23 bespoke named characters in the complete first vertical slice. This includes the three
protagonists, all prologue characters, town NPCs, countryside NPCs, returning-settlement characters, and any
named character encountered in the first The Sorn Vault layer.
There are no additional named quest givers, named shopkeepers, named guards, or named ambient
citizens in this slice unless the owner explicitly approves a roster change. Use generic role labels where
needed (for example, "gate guard", "market seller", "Collegium assistant"). These ambient characters:
        Have no unique quest or branching dialogue.
        Have no persistent identity or individual schedule.
        Can despawn when outside the active camera/streaming area.
        Use a small set of non-unique greetings or barks.
        Must not be mistaken for any of the 23 bespoke characters.

4.1 Locked vertical-slice roster (23)

                                                                                                  Implementation
    ID                    Character            Role                     Primary area
                                                                                                  priority


                                               Wayfinder; player
    C01                   Ilyra Dairn                                    Shale Vault / all areas   Critical
                                               lead in demo


                                               Warden; recruitable
    C02                   Tamsin Keldran          protagonist              Inverraigh / all areas     Critical
                                               companion


                                               Envoy; recruitable
    C03                   Corren Aird          protagonist              Inverraigh / all areas     Critical
                                               companion


                                               Ilyra's mentor and
    C04                   Vessa Rell                                    Shale Vault               High
                                               expedition supervisor


                                               Expedition guide and
    C05                   Kael Dorn            practical field          Shale Vault               High
                                               companion




                                         WORKING DESIGN DOCUMENT • 2
<PARSED TEXT FOR PAGE: 3 / 8>
                                                                      THE VEYR MARCH | REGIONAL DESIGN PACKAGE



                                                                        Shale Vault / later
 C06                  Sive Marr               Rival scholar                                    High
                                                                        correspondence


                                              Civil authority of Caer
 C07                  Castellan Maelin Voss                             Upper Ward             Critical
                                              Veyr


                                              Marchwarden
 C08                  Marshal Edrin Holt                                Upper Ward             High
                                              commander


                                              Crown's Accord first
 C09                  Oren Pell                                         Upper Ward             High
                                              secretary


                                              Lantern Collegium
 C10                  Provost Sera Vey                                  Lantern Close          Critical
                                              head in the March


                                                                        Old Shrine / Pilgrim
 C11                  Nessa Orl               Hearthbound keeper                               High
                                                                        Road


 C12                  Bram Hedd               Innkeeper                 Market Ward            Critical


 C13                  Hesta Rill              Blacksmith                Market Ward            Medium


 C14                  Pellia Reed             Apothecary                Market Ward            Medium


                                                                        Lantern Close /
 C15                  Edda Quill              Town archivist                                   High
                                                                        archive


 C16                  Lysa Marr               Barleyfold farmer         Barleyfold             High


                                              Woodsman and local
 C17                  Harl Fen                                          Grey Orchard           High
                                              pathfinder


                                              Watchtower
 C18                  Edric Thorne                                      Old Watchtower         High
                                              caretaker


 C19                  Jory Fen                Ferryman                  Southern Meadows       High


                                                                        Old Pilgrim Road /
 C20                  Ansel Thatch            Itinerant road trader                            Medium
                                                                        meadows


                                              Returning Muirneth       Muirneth
 C21                  Mira Venn                                                                Critical
                                              resident                  manifestation


                                                                        Muirneth
 C22                  Orin Venn               Mira's brother                                   High
                                                                        manifestation


                                                                        Muirneth
 C23                  Dalen Venn              Muirneth miller                                 High
                                                                        manifestation



No other person receives a proper name in the first vertical slice. Historical persons may be referred to
by title or collective label, not introduced as active named NPCs.



                                         WORKING DESIGN DOCUMENT • 3
<PARSED TEXT FOR PAGE: 4 / 8>
                                                              THE VEYR MARCH | REGIONAL DESIGN PACKAGE


5. Regional geography and streaming boundaries
Inverraigh and its countryside form one connected world (about 400 x 360 m). Interiors and dungeons are separate spaces:
1. Shale Vault Prologue — a compact expedition site outside the main March map.
2. Inverraigh — walled central town in the connected world; building interiors are separate spaces.
3. Barleyfold and Muirneth Approach — farms, lanes, and the first visible evidence of the returning
   settlement.
4. Grey Orchard and Old Watchtower — woodland paths, a small ruin/dungeon, and the northern
   lookout.
5. Southern Meadows — riverbank, ferry crossing, wetland paths, and a small trade stop.
6. Slate Uplands and Old Pilgrim Road — exposed highland route, shrines, quarry traces, and the
   approach to Sorn Ridge.
7. The Sorn Vault, Layer One — first playable dungeon layer only.
The vertical slice can show distant silhouettes or inaccessible paths to imply a larger world, but must not
expose unfinished areas as traversable content.

6. Tone and dialogue reference
The requested reference points are used as broad design principles, not as dialogue or character
imitation:
   Fallout 3: memorable local characters, direct speech, eccentricity grounded in lived circumstances,
    and player dialogue that can reveal values or challenge assumptions.
   The Outer Worlds: institutions with recognizable self-interest, bureaucratic language, ideological
    friction, and dry situational humor. Satire is occasional, not the default tone of every scene.
   Classic/old-school RPGs: compact dialogue trees, explicit knowledge and skill checks, multiple quest
    solutions, discoverable information, and consequences that can be understood without excessive
    handholding.
Every major NPC must have a distinct speech pattern, immediate objective, and contradiction or
pressure. Do not write every character as witty. Humor should emerge from personality and
circumstance, not constant quipping.

6.1 Voice cards — revised tonal direction
The following traits are additive refinements, not personality replacements. Each character must remain
recognizable in serious scenes and lighter scenes.
   Ilyra: curious, observant, and earnest. Her enthusiasm becomes unusually visible when she
    encounters something new; she sometimes narrates her own thought process, then realizes she has
    been doing it aloud. She can be dry and self-deprecating, but her wonder should feel sincere rather
    than aloof.
   Tamsin: economical, concrete, and protective. She has a quietly competitive streak in ordinary
    activities and is slightly awkward when expected to make small talk. Her humor is deadpan, often
    unintentional. She should show warmth through practical acts before she admits affection.
   Corren: polished, tactful, and strategic, with a theatrical sense of timing. He enjoys a well-turned
    phrase and sometimes over-prepares for a conversation that turns out to be about something
    wonderfully mundane. His courtesy is genuine as well as useful; avoid making him a smug
    aristocrat.

6.1a Protagonist personal histories and signature details

These approved details are character canon. Use them as continuity references for dialogue, incidental behavior, and flavor text. They do not authorize changes to existing character artwork or add new named characters.

**Ilyra Dairn — the chicken embroidery**

When Ilyra was young, a particularly stubborn hen around her family's home often followed her while she did chores, investigated anything she dropped, and appeared in places where it did not belong. Ilyra became fascinated by its habits and spent time observing it, trying to understand its behavior. When Ilyra left home to begin her work as a Wayfinder, her mother embroidered a small chicken onto Ilyra's mantle. The stitching is imperfect, but Ilyra has kept it. The embroidery is a personal keepsake: it connects her to home and reminds her that even ordinary things are worth noticing closely.

Use this detail with warmth and sincerity, not as a running gag or a magical mascot. Ilyra may compare an unfamiliar creature or curious behavior to the hen, and may become unexpectedly animated when explaining something that others consider trivial. If asked about the embroidery, she is likely to tell the story earnestly and only afterward realize how much she has said.

**Tamsin Keldran — the inherited armor**

Tamsin's armor reflects years of Warden service. It was assembled over time from issued pieces, replacements, repairs, and practical modifications rather than acquired as a single ceremonial set. She maintains it because damaged equipment can put someone else in danger. Its history is expressed through continued use and upkeep, not ornament or personal glory.

The design already present on her breastplate was there when she received the armor. It is not a national emblem, Warden insignia, or rank marker, and Tamsin did not commission or design it. Its maker, original meaning, and history are unknown. Tamsin has simply kept it as part of the armor. Do not assign it an official interpretation or turn it into a hidden institutional symbol without further approval.

Show her care for the armor through practical behavior: checking straps before travel, noticing damage to another person's equipment, and quietly making repairs. She remembers people she has protected but rarely makes speeches about duty.

**Corren Aird — the Golden Bough**

Corren wears the Golden Bough as a national heraldic device, not as a personal or family crest. Its approved shape, symbolism, and reproduction rules are defined in the Visual Style Guide, Section 14. It represents Crown, Land, and People, joined in shared responsibility for the nation's future. Corren's use of it reflects the public responsibility of an Envoy; do not recast it as a private family emblem.






                                       WORKING DESIGN DOCUMENT • 4
<PARSED TEXT FOR PAGE: 5 / 8>
                                                              THE VEYR MARCH | REGIONAL DESIGN PACKAGE


   Vessa: warm, experienced, and playfully exacting. She teaches by asking pointed questions, uses
    affectionate teasing to settle nerves, and has a knack for turning a small mistake into a useful lesson
    without humiliating anyone.
   Kael: practical, grounded, and observant. He has a dry sense of humor, strong opinions about food
    and equipment, and a collection of small field superstitions he insists are merely sensible habits.
   Sive: incisive, competitive, and intellectually proud. They enjoy a dramatic correction and can make
    even a minor disagreement sound like a formal debate. Beneath the vanity is a real desire to be
    taken seriously and a capacity for unexpected generosity.
   Maelin: measured civic authority with a dry, humane wit. She is accustomed to absurd requests and
    has learned to make room for small kindnesses without letting the town's business collapse.
   Edrin: concise and military-minded, but not humorless. He takes practical absurdities in stride and
    has an unexpectedly patient manner with civilians who are frightened or confused.
   Oren: procedural, precise, and ceremonially polite. His forms and protocols are not merely jokes;
    they are how he creates order. His composure occasionally slips when events become too ridiculous
    for the available paperwork.
   Sera: intellectually generous, energetic, and a little absent-minded when excited. She can move from
    scholarly caution to delighted speculation in a sentence, then remember that a report still needs to
    be written.
   Nessa: plain-spoken, warm, and quietly mischievous. Her traditions are practical community
    customs, not a constant stream of cryptic riddles. She enjoys watching clever outsiders discover the
    ordinary meaning behind an old ritual.
   Bram: hospitable, observant, and a natural storyteller. He treats a good meal as a minor civic service
    and takes the presentation of his inn's house special more seriously than its ingredients warrant.
   Hesta: direct, inventive, and fond of tools that have earned their keep. She occasionally talks to
    stubborn equipment as if it can hear her. Her affection is expressed through useful repairs and blunt
    advice.
   Pellia: patient, clinically observant, and gently funny. Her humor is calm and often arrives while she
    is doing something practical; she never uses a patient's distress as a joke.
   Edda: careful archivist with a fondness for footnotes, cross-references, and correcting mislabeled
    boxes. Her dry humor comes from treating the archive's minor absurdities as serious professional
    matters.
   Lysa: practical, spirited, and protective of her work. She is capable of laughing at a stubborn animal
    or a bad harvest, but not at someone who depends on the farm.
   Harl: laconic and attentive to tracks, weather, and small changes in the woods. His superstition is
    observational folklore rather than blind fear. Occasionally delivers a very odd local saying as if it
    were plain fact.
   Edric: wry caretaker who takes pride in a forgotten post. He has small rituals for maintaining the
    tower and talks to old mechanisms when they refuse to cooperate; he does not believe they answer.
   Jory: riverwise, risk-aware, and cheerfully argumentative. He treats the river as a difficult colleague
    whose moods must be respected. His jokes should sound like a working ferryman's, not a
    comedian's.
   Ansel: genial, fast-talking, and ledger-minded. He can make a dubious bargain sound like an act of
    public service, but he is not malicious; he likes people and likes being useful almost as much as he
    likes making a profit.
   Mira: lively, observant, and rooted in domestic details. She talks about food, chores, family habits,
    and small annoyances because those are the details that make her life feel real. Never make her
    speak like a supernatural puzzle.


                                       WORKING DESIGN DOCUMENT • 5
<PARSED TEXT FOR PAGE: 6 / 8>
                                                                  THE VEYR MARCH | REGIONAL DESIGN PACKAGE


   Orin: protective and quick to challenge strangers, but easy to fluster when Mira teases him. His
    defensiveness comes from fear and responsibility, not simple hostility.
   Dalen: patient and practical, with a craftsperson's affection for routine. He can become passionately
    specific about millstones, grain, and maintenance even while the world behaves impossibly.

6.2 JRPG warmth, whimsy, and tonal restraint
The intended direction remains heroic high fantasy. The new tonal layer should add warmth and
expressive character life, not turn the setting into parody, low fantasy, or a comedy adventure.
Use the following broad influences as design vocabulary only: the welcoming adventure spirit and
memorable eccentric townsfolk associated with Dragon Quest; the painterly, emotionally sincere
contrast between ordinary life and mythic mystery associated with Breath of Fire IV; and the strong
party chemistry, recurring local routines, and warm everyday interludes associated with Persona 4. Do
not imitate their characters, dialogue, plot devices, or distinctive scenes.
Tone balance
   The world remains wondrous, old, dangerous, and genuinely magical.
   Characters are allowed to be funny, awkward, enthusiastic, fussy, theatrical, sentimental, or odd
    without becoming caricatures.
   Most humor comes from personality, circumstance, local custom, or the contrast between grand
    events and ordinary concerns.
   Give the player quiet moments to enjoy the cast: meals, travel conversations, small competitions,
    misunderstood customs, practical favors, and familiar routines.
   Let serious scenes remain serious. Do not place a joke immediately after grief, injury, betrayal, or a
    major revelation unless the specific character is clearly using humor defensively and the scene
    acknowledges it.
   Whimsy should make the world more inhabited, not make every magical event cute or harmless.
Encounter rhythm
   Each region should contain at least one memorable warm or playful encounter, but not every room
    needs a gag.
   Each major character should receive at least one moment outside their professional function.
   Optional interactions may reward curiosity with a small character beat, practical item, journal note,
    or relationship nuance.
   Use a few recurring visual/audio motifs (for example, the local bellfinch's three-note call) rather than
    adding new named mascots or expanding the named-character budget.
Visual expression
   Preserve the established high-fantasy architecture, clothing, magic, and mythic scale.
   Add color and charm through market details, expressive silhouettes, unusual but plausible tools,
    food, handmade decorations, small magical flora/fauna, and readable character animation.
   Do not default to chibi proportions, slapstick animation, mascot overload, or exaggerated cartoon
    faces.
Dialogue calibration
   A character can be witty in one scene and quiet in the next.
   Banter should reveal affection, irritation, insecurity, or differing priorities; it must not exist only to
    fill silence.
   Avoid contemporary internet slang and self-aware references to game mechanics.



                                        WORKING DESIGN DOCUMENT • 6
<PARSED TEXT FOR PAGE: 7 / 8>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE


   Keep dialogue choices varied: curious, earnest, playful, skeptical, blunt, professional, and
    occasionally vulnerable.
   A playful option should not make the protagonist seem unserious when the situation is dangerous.

7. Dialogue and choice implementation conventions
Every authored dialogue node uses:
   Speaker: character delivering the line.
   Line: exact spoken text.
   Player choices: exact selectable text.
   Gate: any required proficiency, feat, item, quest flag, or companion presence.
   Response: exact NPC response.
   Outcome: state change, information, relationship change, or branch.

Provisional skill-check labels use capability names rather than final numeric values: Diplomacy Check,
Observation Check, Learned Arts Check, Fieldcraft Check, and Historical Knowledge Check. Numeric
thresholds are deliberately deferred to the systems specification so narrative design does not invent
unapproved balance values.
A failed check should normally produce a different response or partial information rather than silently
deleting the quest. No critical-path objective may require a single optional side quest or one specific
protagonist feat.

8. Quest and world-state conventions
Quest IDs:
   PRO- = prologue.
   CV- = Inverraigh.
   BF- = Barleyfold.
   GO- = Grey Orchard / Watchtower.
   SM- = Southern Meadows.
   SU- = Slate Uplands / Old Pilgrim Road.
   HC- = The Sorn Vault.

Flag names use uppercase snake case. Persistent flags are saved. Temporary dialogue selections are not
persistent unless explicitly listed.
The quest log distinguishes:
   Main quest: required for demo completion.
   Side quest: optional, but authored to deepen region or character understanding.
   Local task: a small optional activity with limited branch scope.
Rewards should primarily be information, access, relationships, equipment, supplies, and
proficiency/feat opportunities. This vertical slice does not award a character level by default. Level
advancement remains rare and is not guaranteed by completing any single quest.

9. Party assumptions for the vertical slice
Ilyra is the controlled lead throughout the demo. Tamsin and Corren become available as party
companions after the first convergence sequence. Party membership is not the same as protagonist
control.


                                        WORKING DESIGN DOCUMENT • 7
<PARSED TEXT FOR PAGE: 8 / 8>
                                                              THE VEYR MARCH | REGIONAL DESIGN PACKAGE


The first slice should support:
   Ilyra-only prologue.
   Ilyra + Tamsin for a short security-oriented segment.
   Ilyra + Corren for a short social/investigative segment.
   Ilyra + Tamsin + Corren for the first The Sorn Vault expedition.
The current combat direction is real-time, lead-controlled party combat with a full-pause command mode, as defined in VM-COMBAT-11. Narrative content may assume that direction for staging and encounter design. Numerical combat values in VM-COMBAT-11 remain provisional and must not be treated as final balance.

10. Content and production acceptance criteria
The regional package is ready for implementation when:
8. All seven area documents agree on entrances, exits, NPC locations, quest access, and region-state
    changes.
9. The 23-character roster is not exceeded.
10. Every quest in the first-slice log has prerequisites, steps, dialogue, choices, outcomes, and
    failure/recovery behavior.
11. All required dialogue is original and assigned to a voice card.
12. Optional content cannot softlock the main quest.
13. The first The Sorn Vault expedition can be completed even if optional regional quests are skipped.
14. The demo ends at a meaningful narrative reveal, not an arbitrary locked door.
15. The scope excludes full Muirneth materialization, later dungeon layers, final sacrifice sequence,
    and any full-game ending content.

11. Open decisions deliberately deferred
   Final game title and final proper nouns.
   Exact kingdom, continent, and divine pantheon names.
   Final explanation of the Hush and The Sorn Vault.
   Exact numerical level/proficiency formulas.
   Final combat balance and progression formulas; use VM-COMBAT-11 as the provisional implementation baseline.
   Exact map dimensions and movement speed.
   Final economy and item pricing.
   Full-game ending mechanics and branching structure.

12. Tonal guide authority
Document VM-TONE-10 is the companion tonal reference for v0.3. It defines the JRPG warmth layer,
encounter rhythm, acting guidance, visual restraint, dialogue rules, and acceptance criteria. It does not
replace the high-fantasy creative foundations or authorize additional named characters. The exact
optional scene inserts appear in the Vertical Slice Quest Log, Section 13.




                                      WORKING DESIGN DOCUMENT • 8