> **Geography update (implemented):** Inverraigh, Barleyfold, the Grey Orchard, Southern Meadows and Slate Uplands are one connected world; camp and Shale Vault, the Castellan’s Hall interior and Sorn Vault are separate. No backward compatibility for saves is required before release (positions saved in the old maps restart at the town gate). Where older text below describes separate outdoor maps, this note takes precedence.

# AI Developer Handoff — Veyr March First Playable Vertical Slice

**Document ID:** VM-HANDOFF-09  
**Version:** 0.5  
**Package baseline:** Regional Design Package v0.3; handoff specification v0.5  
**Status:** Comprehensive implementation contract; engine-neutral  
**Primary playable lead:** Ilyra Dairn (Wayfinder)  
**Target endpoint:** First Nave reveal in The Sorn Vault, Layer One

---

## 1. Why this document exists

This document is the implementation-facing contract for an AI development agent or small development team building the first playable vertical slice of *The Veyr March* (working title). It turns the approved creative direction and the regional content package into an implementation plan, data contract, architecture boundaries, acceptance tests, delivery requirements, and change-control process. It is intentionally engine-neutral: the agent must first inspect the existing repository and use its approved architecture rather than selecting a new engine or rebuilding project foundations by preference.

The goal is not to build a complete RPG framework, simulate an entire kingdom, or prove every proposed system. The goal is to deliver a compact, coherent, playable RPG excerpt that demonstrates the game's distinctive promise:

- An authored protagonist prologue with a capable, established character.
- A compact fantasy region that can be explored and remembered.
- Three interconnected protagonists with different histories, specialties, and points of view.
- A shared narrative mystery that unfolds through exploration, conversations, and a first ancient-dungeon expedition.
- Quest and dialogue choices that produce understandable consequences.
- A progression model that feels native to the fiction without requiring the final mathematical model to be finished.
- A restrained JRPG warmth layer: sincere wonder, party chemistry, ordinary-life details, eccentric local encounters, and emotional character moments within a serious heroic-fantasy world.

**Definition of success:** A player can start a new game, complete Ilyra's prologue, reach Inverraigh, meet and recruit Tamsin and Corren, explore optional content across the region, enter the first layer of the The Sorn Vault, complete the introductory dungeon sequence, and reach a meaningful demo endpoint. The game must preserve quest state, communicate objectives clearly, and remain completable when optional content is skipped or optional dialogue choices are declined.

This is a content and gameplay implementation specification. It does not replace the project's technical architecture, combat specification, art bible, or final progression specification. Where those documents do not yet exist, use the smallest reversible implementation necessary and record the assumption. Version 0.5 adds machine-readable content contracts, stable identifiers, state/persistence requirements, repository preflight, a risk register, test strategy, and final delivery criteria.

## 2. Project snapshot and approved creative contract

### 2.1 Game identity

| Field | Current direction |
|---|---|
| Project | New game; separate from Project Event Horizon |
| Genre | Character-driven heroic-fantasy RPG |
| Structure | Unique prologue followed by a shared, compact regional sandbox and chapter-based story |
| Lead control | Player controls one selected lead; this demo uses Ilyra |
| Protagonists | Warden, Envoy, and Wayfinder; other two can join as companions |
| Tone | Balanced adventure, mystery, character drama, humor, warmth, and emotional consequences |
| Emotional theme | Discovery and wonder |
| First-game stakes | Regional, not world-ending or cosmic in scope |
| Antagonistic force | Initially mysterious; the Hush is an in-world label, not a confirmed identity |
| Ancient structure | The Sorn Vault; ancient, strange, and subtly suggestive of an unfamiliar underlying technology or system, without explicit sci-fi presentation |
| Divine presence | Deities are real but distant; divine individuals are powerful and limited |
| Magic | Diverse traditions; do not collapse every supernatural effect into one universal explanation |
| Ending direction | Bittersweet, involving a meaningful sacrifice and an earned act of cooperation; final ending is outside this demo |
| Demo | One complete prologue followed by the shared region |
| Regional scope | Compact and dense: castle town, connected countryside, and first layer of one ancient structure |

### 2.2 Approved versus provisional content

The following are approved as creative directions: heroic fantasy; distant but real deities; limited divine individuals; diverse magic; three interconnected rival protagonists; lead-character control with party companions; discovery as the primary emotional theme; regional first-game stakes; mysterious antagonist; subtle science-fiction undertone; complex relationships; bittersweet long-term ending; and a touch of JRPG warmth and whimsy.

The following names and specific details remain working proposals unless the Project Owner separately approves them: The Veyr March, Inverraigh, The Sorn Vault, Muirneth, the Hush, individual supporting-character biographies, local faction details, precise history, and quest content. They are implementation-baseline content for this demo, but are not permission to invent additional canon beyond the documents.

When the package labels a detail as proposed, working, provisional, or open, preserve it for the demo unless it blocks implementation. If it does block implementation, record the issue and choose the smallest reversible placeholder; do not silently convert it into permanent world canon.

### 2.3 Narrative truths that must be preserved

- The setting should first read as heroic fantasy. The science-fiction undertone appears through the The Sorn Vault's impossible architecture, spatial inconsistencies, and strange interactions—not obvious computers, spaceships, robots, or modern terminology.
- The The Sorn Vault is not simply a conventional temple, prison, weapon, or tomb. Its ultimate purpose is unknown in this slice.
- The Hush is a local label for an unexplained phenomenon or presence. Do not declare what it is.
- The existence and origin of levels are not the central mystery of this game. Level metaphysics is a secondary world property.
- The returning settlement of Muirneth contains people who behave like ordinary people. Do not portray Mira, Orin, or Dalen as holograms, illusions, quest props, or cryptic exposition devices.
- The emotional importance of Muirneth must be earned through ordinary interactions before later story developments reveal the full cost of the regional crisis.
- The demo does not implement or explain the final sacrifice, the full nature of the Hush, the origin of the The Sorn Vault, or the ultimate cosmology.

## 3. Roles and decision boundaries

### 3.1 Project Owner

The Project Owner has final authority over canon, creative direction, scope changes, and approval of new named characters, quests, systems, or major story decisions.

### 3.2 AI Developer / Implementing Agent

The implementing agent is responsible for translating the approved package into a playable build, choosing appropriate reversible technical solutions within the existing architecture, creating the required content data and test coverage, and reporting contradictions or missing specifications.

The implementing agent does **not** have authority to:
- Add named characters to the vertical slice.
- Add new main or side quests beyond the listed quest set.
- Change the core mystery or reveal the hidden explanation of the Hush/The Sorn Vault.
- Change the selected lead or introduce protagonist switching.
- Change the approved regional or narrative scope.
- Make a level-up mandatory or routine in the demo.
- Replace the current high-fantasy/JRPG tonal blend with a different genre or comedic style.
- Rewrite authored dialogue because a different line is easier to implement.

### 3.3 What the implementing agent may decide

The agent may choose scene organization, data serialization, internal identifiers, collision implementation, simple UI layout, temporary numerical values for isolated prototypes, asset placeholders, and other technical details not established by an authoritative design document. Such decisions must be documented, kept reversible where practical, and must not change player-visible narrative meaning.

If a missing detail affects canon, character motivation, quest outcome, player freedom, or the scope budget, stop and raise a decision rather than inventing an answer.

## 4. Source package and authority hierarchy

The regional package contains the following documents. Use the Markdown source files as the easiest-to-diff source of truth and the Word documents as editable review copies.

| Document | Authority / purpose |
|---|---|
| `00_Regional_Master_and_NPC_Registry` | Shared constraints, approved direction, working names, exact 23-person roster, flags conventions, voice cards, continuity |
| `01_Prologue_Shale_Vault` | Prologue layout, Ilyra's opening, expedition interactions, puzzle and local implementation boundaries |
| `02_Caer_Veyr` | Town districts, service points, local interactions, town states, NPC placement |
| `03_Barleyfold_and_Muirneth` | Barleyfold geography, Lysa's quest, Muirneth manifestation and first resident contact |
| `04_Grey_Orchard_and_Old_Watchtower` | Woodland, watchtower, local encounters and quests |
| `05_Southern_Meadows` | River, ferry, wetlands, Jory and related optional content |
| `06_Slate_Uplands_and_Old_Pilgrim_Road` | Route to Sorn Ridge, shrine custom, quarry and pilgrim-road content |
| `07_Hollow_Choir_Layer_One` | First dungeon layer, spatial structure, puzzle/encounter requirements, endpoint room |
| `08_Vertical_Slice_Quest_Log_and_Dialogue` | **Exact source of truth for quest graph, dialogue, choices, gates, flags, branch outcomes, journal text, one-shot scenes, and recovery behavior** |
| `10_Character_Voice_Whimsy_and_JRPG_Encounter_Guide` | **Approved authority for tonal calibration, character acting, encounter rhythm, and whimsical inserts** |
| `14_Dialogue_Craft_and_Refinement_Protocol` | **Mandatory standard for all new and existing dialogue: seven-pass review, repository-wide audit, source/runtime parity, and acceptance** |
| `09_AI_Implementation_Handoff` | This implementation contract; governs implementation workflow and acceptance |

### 4.1 Conflict handling

Use this authority order for implementation details:

1. Explicitly approved Project Owner decisions in the conversation or a later approval register.
2. Regional Master and NPC Registry for shared scope, roster, approved histories, and continuity constraints.
3. Quest Log and Dialogue Script for all quest states, exact dialogue, choices, outcomes, and flags.
4. Character Voice and Encounter Guide for approved tone, acting, and optional encounter inserts.
5. Dialogue Craft and Iterative Refinement Protocol for the mandatory editorial process and runtime parity rules.
6. Individual area documents for local map layout and area-specific content.
7. This handoff for implementation workflow, sequencing, and acceptance tests.

If an individual area description disagrees with an exact quest line, flag, or quest condition in the Quest Log, the Quest Log wins for implementation. If two authoritative documents conflict in a way that affects story meaning, do not silently choose: add an entry to the implementation issue log and request owner direction. Never "resolve" a conflict by deleting content without recording it.

### 4.2 Required project records

Maintain these records in the development repository:
- `IMPLEMENTATION_STATUS.md`: phase, completed features, blockers, and current build status.
- `IMPLEMENTATION_DECISIONS.md`: reversible technical assumptions and their rationale.
- `CONTENT_ISSUES.md`: document conflicts, missing dialogue, unresolved content, and proposed owner questions.
- `TEST_RESULTS.md`: acceptance-test results for the current build.

Do not create parallel or conflicting copies of quest dialogue inside code. Reference stable content IDs from the Quest Log or create a single machine-readable data source derived from it. Every runtime copy must follow docs/14 and match docs/08 in wording, speaker, option availability/order, triggers, and outcomes. Any code-only dialogue must first be added to docs/08 and pass the seven-pass review. Treat the Quest Log as the writing source, not the runtime string as an alternate source.

## 5. Target experience and player journey

### 5.1 Expected playtime

Target first-playthrough duration: approximately 2.5–4 hours, depending on optional exploration, reading speed, dialogue choices, and player familiarity with RPG controls. Do not pad the slice with repeatable combat or artificial travel time to reach this duration.

### 5.2 Required player journey

1. Start a new game as Ilyra Dairn.
2. Arrive at the Shale Vault expedition camp and learn the immediate objective.
3. Interact with Vessa, Kael, and Sive; establish Ilyra's competence, curiosity, relationships, and approach.
4. Explore the Shale Vault, solve its low-risk environmental puzzle, and recover the pattern.
5. Return to camp, report the discovery, and transition to Inverraigh.
6. Establish lodging and basic town familiarity at the Wayfarer's Rest.
7. Witness the Unheard Tremor in the market square.
8. Meet Tamsin and Corren through the shared investigation, preserving their disagreements and different institutional responsibilities.
9. Complete the convergence meeting and recruit the two protagonists as party companions.
10. Explore the region and complete any subset of optional content.
11. Reach the Old Pilgrim Road and Sorn Ridge.
12. Enter the first layer of the The Sorn Vault with Ilyra, Tamsin, and Corren.
13. Complete the first-layer exploration and puzzle/encounter sequence.
14. Reach the First Nave, experience the demo-ending reveal, set `DEMO_COMPLETE = TRUE`, and save.

### 5.3 Player agency promise

The slice should provide multiple ways to express personality and approach a problem, but it is not a full branching campaign. Dialogue choices may change rapport variables, information, small quest outcomes, access, journal text, or later responses. Optional content must enrich the experience without blocking the main path. The player must never be forced to choose a joke, a cruel response, or a moralized alignment option to make progress.

## 6. Scope inventory

### 6.1 Areas and subareas

Implement the following locations. They may be separate maps, scenes, rooms, or connected submaps according to the existing technical architecture, but area transitions and quest persistence must be reliable.

| Area document | Required playable subareas / landmarks |
|---|---|
| Shale Vault | Expedition Camp, Broken Stair, Dust Gallery, Sealed Chamber, Return Camp |
| Inverraigh | Upper Ward, Market Ward, Lantern Close, Old Shrine, Low Quay; interiors or submaps as needed |
| Barleyfold / Muirneth approach | West Road, Marr Farm, Old Orchard Lane, Muirneth Track, Overlook; Muirneth itself is only a controlled manifestation encounter |
| Grey Orchard / Watchtower | Orchard Gate, Grey Path, Fallen Circle, Woodcutter's Shelter, Watchtower Rise, watchtower interior and roof |
| Southern Meadows | Southbank Track, Ferry Landing, Reed Flats, Old Crossing, Trade Rest |
| Slate Uplands / Old Pilgrim Road | Lower Pilgrim Road, Three-Stone Rise, Quarry Spur, Pilgrim Shelter, Sorn Ridge Approach |
| The Sorn Vault Layer One | Threshold Hall, Resonant Gallery, Split Passage, Misaligned Room, First Nave |

Do not create fully playable areas for later The Sorn Vault layers, the complete Muirneth settlement, the wider kingdom, or unseen regions. Distant scenery and inaccessible silhouettes are acceptable if they do not suggest the player can enter unfinished content.

### 6.2 Named character budget

**Hard cap: exactly the 23 bespoke characters in `00_Regional_Master_and_NPC_Registry`.** This budget covers the *entire vertical slice*, not each region separately. It includes Ilyra, Tamsin, Corren, all prologue expedition characters, every named service provider and quest giver, and Mira, Orin, and Dalen.

No new named NPC, named shopkeeper, named guard, named animal, quest giver, or historical active character may be introduced without Project Owner approval. Use role labels such as "gate guard", "market seller", "Collegium assistant", or "ferry passenger" for incidental speaking roles.

#### Ambient population rules

Ambient citizens may be used to make the town and region feel inhabited, in the manner of a populated hub in a JRPG. They must be:
- Generic and non-persistent.
- Free of unique quest states, personal schedules, inventory, or relationship records.
- Limited to short non-unique barks or a small shared set of ambient interactions.
- Allowed to despawn outside the active camera/streaming area.
- Never used to communicate critical quest information or unique story clues.
- Not visually or verbally confused with one of the 23 bespoke characters.

The chalk-mite, bell-goat, and bellfinch are generic creatures/species, not named companion creatures or persistent characters. Do not add pet systems or animal quest chains.

### 6.3 Quest inventory

Implement the quest IDs and titles exactly as listed. Do not add additional quest IDs without approval.

| Quest ID | Title | Type | Required for demo completion? |
|---|---|---|---|
| PRO-01 | Field Measure | Main / Prologue | Yes |
| PRO-02 | The Door That Waited | Main / Prologue | Yes |
| PRO-03 | Three Notes in Stone | Main / Prologue | Yes |
| CV-01 | A Room at the Wayfarer's Rest | Main / Arrival | Yes |
| CV-02 | The Unheard Tremor | Main | Yes |
| CV-03 | Three Claims, One Door | Main / Convergence | Yes |
| BF-01 | A Field Out of Season | Optional regional | No |
| BF-02 | The House Beyond the Furrows | Optional regional | No; requires Muirneth manifestation |
| GO-01 | Marks in the Grey | Optional regional | No |
| GO-02 | A Bell Without a Rope | Optional regional | No |
| SM-01 | The Ferry That Returned | Optional regional | No |
| SU-01 | The Pilgrim's Measure | Optional regional | No |
| CV-04 | The Missing Register | Optional town/archive | No |
| HC-01 | The First Note | Main / Dungeon | Yes |
| HC-02 | A Room Remembered | Main / Demo endpoint | Yes |

The exact quest flow and per-quest gates are defined in the Quest Log. The broad sequence is PRO-01 → PRO-02 → PRO-03 → CV-01 → CV-02 → CV-03 → optional regional content → HC-01 → HC-02. Optional content can be completed in any order after CV-03, subject to its local prerequisites. BF-02 requires the Muirneth manifestation to be visible. No optional quest is a prerequisite for HC-01 or HC-02.

### 6.4 Core services

At minimum, implement the services that the content package explicitly uses:
- Bram Hedd / Wayfarer's Rest: lodging/rest interaction and house-special conversation.
- Hesta Rill / Rill Forge: basic equipment maintenance or a clearly functional placeholder service.
- Pellia Reed / Reed Remedies: limited healing and field supplies.
- Sera Vey / Lantern Collegium: pattern consultation and Learned Arts context.
- Edda Quill / town archive: selected record access and CV-04.
- Nessa Orl / Old Shrine: local custom, religious context, and SU-01.

No elaborate economy, crafting progression, inn simulation, or stock rotation system is required.

## 7. Quest, dialogue, and narrative-state implementation

### 7.1 Quest state model

Each quest should support at least these states:
- `UNAVAILABLE`: prerequisites have not been met.
- `AVAILABLE`: the player can accept or begin the quest.
- `ACTIVE`: at least one objective is outstanding.
- `COMPLETED`: the quest's success condition has been reached.
- `FAILED`: only where a failure state is explicitly authored. Avoid permanent failure for this slice.

Optional objectives should be tracked separately from main objectives. Completing or abandoning an optional objective must not fail the main quest. If the UI needs fewer states, it may combine `AVAILABLE` and `UNAVAILABLE` for display, but the underlying logic must preserve the distinction.

### 7.2 Objective model

An objective must be represented as structured data, not inferred from free-text journal entries. Each objective needs:
- Stable quest and objective ID.
- Internal condition or event that completes it.
- Player-facing objective text.
- Optional/required designation.
- Visibility condition (when it should appear in the journal).
- Completion state.
- Optional map marker target.

Only show the current known objective. Do not expose hidden steps or designer-only information in the player journal.

### 7.3 Dialogue model

All authored dialogue must be stored as content data, separated from map/controller code. The exact serialization is an implementation choice, but each dialogue node must support:
- Stable node ID and speaker ID.
- Exact authored line text.
- Optional stage direction, portrait/expression cue, or companion context.
- Ordered player choices with exact display text.
- Optional availability condition / skill-check gate.
- Exact success response and, where authored, exact failure response.
- State changes and quest updates.
- Next node or conversation exit.
- One-shot or repeat policy.

Illustrative schema (not a mandated programming language or file format):

```json
{
  "node_id": "CV02_TAMSIN_INTRO",
  "speaker_id": "C02_TAMSIN_ROOK",
  "line": "Stand clear of the basin. I don't know what it did, but I know what a crowd does when it thinks something impossible is happening.",
  "choices": [
    {
      "choice_id": "CV02_TAMSIN_OBSERVATION",
      "text": "It made the sound of water.",
      "gate": null,
      "response": "I heard it. I am asking what touched it, what moved, and whether anyone was hurt. Start there.",
      "effects": [],
      "next_node": "CV02_TAMSIN_FOLLOWUP"
    }
  ],
  "repeat_policy": "repeatable_until_state_change"
}
```

The schema illustrates required concepts only. Integrate it into the chosen architecture and data pipeline.

### 7.4 Exact dialogue fidelity

- Use the Quest Log's exact authored player-facing dialogue, choices, and journal copy.
- Do not paraphrase dialogue to save implementation time.
- Do not combine separate choices into one generic response.
- Do not create new dialogue choices that change tone, information, or outcome without approval.
- Minor punctuation corrections may be made only if meaning and voice are unchanged; record edits in the content issue log.
- Preserve optional stage directions and one-shot triggers from the regional and tone documents.

### 7.5 Skill checks and alternate responses

The numeric non-combat check model is established in `docs/15_Proficiency_Framework.md`. The vertical-slice Quest Log Section 10.1 is authoritative for the exact check IDs, relevant attributes, difficulty assignments, context modifiers, and success/failure outcomes.

For every authored check:
- Treat bracketed proficiency labels as authoring metadata, not player-facing text or a completed mechanic.
- Resolve the check through the shared progression/check service using its stable check ID, relevant attribute, proficiency, difficulty tier, and explicitly authored context modifiers.
- Use the active acting character. Do not silently substitute the highest-skilled party member. Apply companion assistance only when the Quest Log explicitly identifies it.
- Do not place formulas, thresholds, or modifiers in dialogue strings, map scripts, or scene-specific code.
- Preserve the exact authored success response and failure/recovery response.
- If a failure response is missing, acknowledge the attempt, provide partial or ordinary information, and keep the quest completable. Do not invent a major reveal.
- A critical-path fact or access gate must not depend on passing an optional proficiency check.

The check service must use the approved formula and difficulty table from the framework. Unknown check IDs, missing difficulty assignments, or invalid proficiency/attribute references must fail content validation rather than silently pass.

### 7.6 Branch consequences

Choices may affect:
- Rapport values or enum states such as `TAMSIN_RAPPORT`, `CORREN_RAPPORT`, `SIVE_RAPPORT`, `LYSA_TRUST`, or `ORIN_GUARD`.
- Which explanation, clue, or follow-up line is available.
- A minor item, service, journal note, or local state.
- The tone of a later conversation.
- Optional scene playback flags.

Rapport is not a hidden approval meter and must not gate the main story or party recruitment. The three protagonists remain able to cooperate in the main path even if the player selects blunt, skeptical, or competitive dialogue.

For Ilyra's relationships with Tamsin and Corren, implement the bounded 0–100 values and authored, idempotent relationship events in Quest Log Section 10.2. Shared-experience awards and dialogue-choice awards are separate event types. Persist the applied event-ID ledger; never infer an increase from a generic conversation, quest completion, joke, or check success. Do not display raw rapport values. Express changes through authored dialogue nuance and optional interactions. The enum-based Sive relationship and local NPC states remain separate.

Do not create a karma/alignment system. Do not make humorous responses automatically produce better outcomes.

### 7.7 Persistent flags and event model

The Quest Log's Section 3 is the authoritative list of global quest flags and initial values. Implement those flags with their specified types and semantics. Do not rename them casually. If an implementation needs additional technical flags, prefix them clearly (for example `SYS_`) and keep them separate from narrative canon flags.

Persist all flags that affect:
- Quest state or objective completion.
- Companion availability.
- Town/region state.
- One-time optional scenes.
- Muirneth visibility and resident encounters.
- Puzzle state if puzzle completion survives leaving the area.
- Demo completion and save location.

A one-shot scene must set its seen flag after successful playback (or at the authored point in its trigger sequence), so re-entering the area does not replay it indefinitely. Avoid setting the flag before a conversation can actually begin if interruptions could prevent the scene from being seen.

### 7.8 Journal implementation

The journal has at least:
- Main quest list.
- Optional quest list.
- Current objective per active quest.
- Completed quest history.
- Updated entries after significant revelations.

Keep internal quest conditions, secret triggers, skill thresholds, and hidden future information out of visible journal copy. Quest titles and player-facing objective wording must come from the Quest Log. Avoid a journal entry that gives away the solution to the current puzzle.

## 8. Protagonists, party, and companion behavior

### 8.1 Lead and party rules

Ilyra is the only controllable protagonist in this demo. Do not implement protagonist switching. Tamsin and Corren join as companions after CV-03 and can accompany Ilyra into the region and first dungeon layer.

The content assumes the following party contexts:
- Shale Vault: Ilyra with scripted expedition NPCs; no active combat party required.
- Early Inverraigh: Ilyra alone for most exploration.
- CV-02/CV-03: Tamsin and Corren are introduced through authored scenes.
- After CV-03: Tamsin and Corren are party companions.
- Selected regional scenes: use the companion context called for by the Quest Log; do not force both companions into every conversation.
- The Sorn Vault: Ilyra + Tamsin + Corren.

### 8.2 Companion minimum viable implementation

For this slice, companions must:
- Appear in the world/party presentation when recruited.
- Follow or otherwise remain visibly associated with Ilyra during exploration, if the chosen engine supports companion following.
- Never block doorways, exits, or puzzle interaction points.
- Be available to authored conversation triggers and party banter.
- Be represented in combat encounters if the combat prototype supports party participation.
- Preserve their own identity and specialization; they must not become interchangeable generic followers.

If full companion AI is out of scope, use a simple reliable follow/formation behavior or staged scene placement. Do not spend the milestone building complex autonomous schedules, tactical behavior trees, or companion simulation.

### 8.3 Combat direction and implementation authority

Use `docs/11_Combat_System_Specification.md` as the current combat design baseline. The direction is real-time, lead-controlled party combat with a full-pause command mode, autonomous companion basic attacks, and player-directed companion special abilities. Implement the rules and data contracts in that specification without inventing additional combat systems. All numerical values are provisional prototype values requiring playtesting and Project Owner approval; do not treat them as final balance or canon. If an implementation constraint conflicts with the specification, report the conflict and propose the smallest reversible solution rather than silently changing the design.

### 8.4 Character voice and party banter

Apply the Character Voice, Whimsy, and JRPG Encounter Guide. In brief:
- Ilyra: sincere curiosity, intellectual enthusiasm, occasional self-aware embarrassment.
- Tamsin: practical, protective, dry, and slightly awkward in mundane social moments.
- Corren: polished and tactful, with a theatrical streak and genuine appreciation of everyday pleasures.
- Vessa: warm, experienced, gently teasing.
- Kael: practical, observant, and dryly funny.
- Sive: competitive and incisive without becoming a one-note arrogant foil.

Keep party banter short and contextual. It must be interruptible or trigger-safe, one-shot where specified, and skippable. Never repeat a one-shot exchange on every map entry. Do not force instant friendship; warmth should emerge through shared work, small favors, teasing, and earned trust.

## 9. Progression implementation for the demo

### 9.1 Established non-combat rules

`docs/15_Proficiency_Framework.md` is authoritative for shared attributes, proficiencies, general check calculations, difficulty targets, proficiency ceilings, growth awards, and feat principles. Implement that model rather than creating a parallel scene-specific system.

The established rules are:
- Attributes and proficiencies use a 0–100 base scale.
- Effective attributes use the shared level scaling rule defined in the framework.
- General proficiency checks use the 50/50 effective-attribute/proficiency rating, plus only explicitly authored context modifiers.
- Difficulty tiers are Routine 25, Standard 40, Demanding 55, and Exceptional 70.
- Proficiency ceilings are 30 / 45 / 60 / 75 / 90 / 100 across the established level bands. Level raises the ceiling but does not automatically raise a proficiency.
- Proficiency growth is awarded only by explicit, one-time learning events (+1, +2, or +3 according to their authored significance). Repeated use and check success alone do not award growth.
- The five non-combat starting proficiency values for Ilyra, Tamsin, and Corren are defined in `docs/15_Proficiency_Framework.md`. Initialize Ilyra at new game and initialize Tamsin/Corren when recruited; do not infer additional values or initialize combat proficiencies in this phase.
- The Quest Log Section 10.1 contains the complete explicit non-combat learning-event registry, with stable IDs, precise triggers, recipients/proficiencies, and numeric awards. Implement only those events. Do not infer growth from a check success, quest completion, journal entry, item reward, or relationship event.
- Feats are discrete authored capabilities with explicit prerequisites and acquisition events; no general feat tree is part of the demo.
- NPCs follow the same underlying rules when their capabilities matter to play.

### 9.2 Deliberately excluded from the demo

- Do not implement a separate numeric aptitude modifier. Starting specialization and authored learning opportunities are sufficient for this slice.
- Do not implement a level-up formula, random advancement probability, or guaranteed level advancement. The metaphysical nature of level remains canon; the global mathematical advancement model is deferred and is not required by this demo.
- Do not grant levels for quest completion, check success, proficiency growth, or reaching The Sorn Vault's First Nave.
- Do not add repeatable actions that can be spammed for proficiency or experience.
- Do not invent feats or a broad feat tree. Implement only a feat whose acquisition and prerequisites have been explicitly authored and approved.
- Do not use qualitative tags or temporary check thresholds as substitutes for the established check model. All current checks must use their stable IDs and difficulty assignments in the Quest Log.

The demo should implement the established non-combat check and proficiency-growth rules while leaving global level advancement and combat-specific progression unimplemented.

## 10. Exploration, maps, transitions, and interactions

### 10.1 Area transitions

Each area must have:
- Stable area ID.
- Valid entry and exit points.
- Spawn coordinates or named spawn markers for every incoming route.
- Return destinations that match the route taken.
- Collision boundaries that prevent walking into unimplemented spaces.
- Persistent quest/world state when leaving and returning.

A single connected world map is not mandatory. Separate submaps are acceptable and may be preferable for the compact slice. Use loading transitions where technically appropriate, but communicate them clearly to the player.

### 10.2 Interaction standards

All critical interactables must have clear affordance and an interaction prompt or equivalent visual feedback. At minimum, the player must be able to interact with:
- NPCs and conversation triggers.
- Quest objects and evidence.
- Survey notes, records, and archive items.
- Puzzle components.
- Service providers.
- Doors, gates, and dungeon transitions.
- Rest/save points where used.

Quest objects should not be permanently missable if the player can accidentally leave their area. Use a reset, fallback placement, or re-entry restoration as appropriate.

### 10.3 Environmental puzzles

The Shale Vault and The Sorn Vault contain authored environmental puzzle sequences. Use the exact puzzle rules in the area and quest documents. Keep puzzle state explicit and recoverable.

Requirements:
- Communicate the puzzle's observable rules through environment, notes, or dialogue.
- Do not require pixel-perfect interaction or unexplained trial and error.
- Avoid time limits unless a source document explicitly requires one.
- Provide a reset or safe retry path.
- Preserve completion state when the quest requires persistence.
- Do not allow optional puzzle experimentation to permanently block the main quest.

### 10.4 Encounters and hazards

The demo requires at least one basic encounter or hazard and the environmental situations described by the area/quest documents. Do not add repeatable enemy spawn points for grinding. The encounter should teach the player's basic response model and reinforce the region's identity. Exact combat balance remains a systems decision.

## 11. Interface and player feedback

The minimum viable UI should include:
- Title/new game/continue flow appropriate to the existing project framework.
- Basic exploration HUD or equivalent control feedback.
- Dialogue presentation with speaker identity and selectable choices.
- Quest journal with active, optional, and completed groupings.
- Interaction prompts.
- Inventory for key quest items and simple supplies.
- Party display sufficient to show recruited companions.
- Save/load feedback and error handling.
- Clear indication when a check is unavailable, available, passed, or failed where the UI exposes checks.

Do not build a full menu suite, elaborate codex, full equipment comparison UI, complex relationship interface, or comprehensive bestiary unless the existing architecture already provides one cheaply. Prefer functional clarity over visual polish in the first build.

## 12. Save data, recovery, and failure handling

### 12.1 Persistence requirements

At minimum, save:
- Current area and spawn/return point.
- Completed and active quest states/objectives.
- All persistent narrative flags from the Quest Log.
- Party recruitment/availability.
- Relevant inventory/key items.
- Puzzle completion states where required.
- Demo completion state.

The actual save schema and manager must follow the project's technical architecture. If that architecture has no save implementation yet, create a minimal version with versioned data and safe defaults rather than writing ad hoc state into scene objects.

### 12.2 Recovery requirements

- Leaving an area does not reset completed quest objectives.
- Re-entering a town district does not replay one-shot dialogue.
- Failed checks do not softlock a critical quest.
- A failed or interrupted conversation does not permanently consume a one-shot trigger before it can be played.
- Puzzle reset returns the puzzle to a solvable state.
- A player cannot lose a required quest item through ordinary inventory actions.
- If a companion becomes separated by a transition, restore the expected party state at the next safe spawn point.
- A player who skips all optional quests can still complete HC-01 and HC-02.
- Loading a save after the first Nave reveal preserves `DEMO_COMPLETE = TRUE` and places the player at the defined post-demo state.

Do not add permanent death, irreversible protagonist loss, or fail-forward story branches unless explicitly authored.

## 13. Art, audio, and presentation requirements

### 13.1 Art direction

The final art bible is not part of this package. Use the project's approved art direction if one exists. Otherwise, use consistent temporary assets that preserve readability and tone. The world must still read as heroic fantasy; the ancient structure may use subtle geometric or material irregularities but should not visibly become conventional science-fiction hardware.

Placeholder priorities:
1. Player-readable map silhouettes and landmarks.
2. Distinguishable protagonist silhouettes and portraits.
3. Readable NPC interaction points.
4. Clear puzzle objects and doors.
5. Distinct lighting and atmosphere for town, countryside, and The Sorn Vault.

Do not create a broad new asset taxonomy or custom procedural pipeline solely for the demo.

### 13.2 Audio

Minimum requirements:
- Distinct ambient beds for town, countryside, and The Sorn Vault.
- Basic interaction and feedback sounds.
- A restrained audio interruption for the Unheard Tremor.
- Distinct resonance/echo behavior in the The Sorn Vault.
- Optional creature/environment sounds for the chalk-mite, bell-goat, and bellfinch if affordable.

Do not use a loud, generic magical explosion to represent every anomaly. Silence, missing expected sounds, and subtle spatial audio can be more effective.

### 13.3 Tonal guardrails

Use the broad qualities described in the character/encounter guide and in the Quest Log. The references are tonal guidance only; do not imitate specific scenes, characters, lines, music, UI, or visual designs from *Fallout 3*, *The Outer Worlds*, *Dragon Quest*, *Breath of Fire IV*, *Persona 4*, or classic CRPGs.

Keep the balance:
- Serious world, serious consequences.
- Warm ordinary life and recognizable human concerns.
- Distinctive character chemistry and occasional whimsical encounters.
- Mystery that is allowed to remain unsettling.
- Emotional sincerity without constant irony or quipping.

Specific optional inserts in Quest Log Section 13 must be implemented with their defined triggers and one-shot flags. They are not invitations to add additional named characters or systems.

## 14. Recommended implementation sequence

Deliver a playable milestone after each phase. Do not spend multiple phases producing documentation without a working build.

### Phase 0 — Package audit and technical fit

- Read every document in the package.
- Confirm the chosen engine/repository and current architecture.
- Identify existing movement, dialogue, scene, save, combat, and UI systems.
- Map the required areas and content IDs to the project's existing conventions.
- Produce a brief conflict/dependency report before changing architecture.

**Exit artifact:** implementation plan, issue register, area/quest/content inventory.

### Phase 1 — Playable movement and area transitions

- Create the project entry point and new-game start.
- Implement player movement and interaction.
- Implement area loading/transition and spawn points.
- Implement one Shale Vault camp-to-interior loop.
- Add simple collision and exit boundaries.

**Exit test:** player can move through the Shale Vault prototype and return to camp without losing state.

### Phase 2 — Dialogue, quests, flags, journal, and saving

- Implement the dialogue data model and node selection.
- Implement quest state and objective tracking.
- Implement persistent narrative flags.
- Implement the player-facing journal.
- Implement a minimal save/load path.
- Add one-shot conversation triggers and recovery.

**Exit test:** PRO-01 can be completed, saved, loaded, and resumed with correct dialogue and objective state.

### Phase 3 — Complete the Wayfinder prologue

- Build Broken Stair, Dust Gallery, and Sealed Chamber.
- Implement PRO-01, PRO-02, and PRO-03 exactly from the Quest Log.
- Implement the Shale Vault puzzle and safe reset behavior.
- Add optional chalk-mite/camp warmth inserts.

**Exit test:** a fresh player can complete the prologue and transition to Inverraigh.

### Phase 4 — Inverraigh hub and protagonist convergence

- Build the required Inverraigh districts and service interactions.
- Implement CV-01, CV-02, and CV-03.
- Introduce Tamsin and Corren with their distinct voices and institutional positions.
- Implement party recruitment and minimal companion presentation.
- Implement town state changes and one-shot banter.

**Exit test:** the player reaches the shared region, recruits both companions, saves, reloads, and retains party and town state.

### Phase 5 — Regional optional content

- Implement Barleyfold/Muirneth, Grey Orchard/Watchtower, Southern Meadows, Slate Uplands/Old Pilgrim Road.
- Implement BF-01, BF-02, GO-01, GO-02, SM-01, SU-01, and CV-04.
- Add the regional whimsical encounters and local interactions.
- Verify optional quests do not gate the main route.

**Exit test:** all optional quests can be completed in their allowed order, and the Muirneth scene is accessible only after its manifestation trigger.

### Phase 6 — The Sorn Vault Layer One and demo endpoint

- Build Threshold Hall, Resonant Gallery, Split Passage, Misaligned Room, and First Nave.
- Implement HC-01 and HC-02.
- Implement party-context dialogue and one-shot dungeon banter.
- Complete the first-layer environmental puzzle/encounter loop.
- Implement demo completion and save handoff.

**Exit test:** player can complete the first expedition with or without optional regional content and reach the demo endpoint.

### Phase 7 — Quality pass and packaging

- Fix blockers, softlocks, broken transitions, and state regressions.
- Verify all dialogue and quest IDs against source documents.
- Verify the 23-character cap and ambient NPC behavior.
- Verify save/load and all acceptance tests.
- Package a reproducible playable build and implementation notes.

**Exit artifact:** playable vertical slice, source project, build instructions, test report, known-issues list, and updated implementation decisions.

## 15. Acceptance criteria and test plan

The slice is not accepted because every scene exists in the editor. It is accepted when a player can complete it and the narrative/system state remains coherent.

### 15.1 New game and prologue

- [ ] New game starts as Ilyra in the Shale Vault expedition context.
- [ ] Vessa, Kael, and Sive are present and have their authored interactions.
- [ ] The player can choose among all authored responses in PRO-01.
- [ ] The player can enter, explore, and exit the Shale Vault.
- [ ] The Dust Gallery optional chalk-mite event is one-shot and does not block progress.
- [ ] All three stone pieces can be recovered and aligned.
- [ ] The Sealed Chamber allows the authored choice branches.
- [ ] A failed/unused skill check does not prevent pattern recovery.
- [ ] PRO-03 can be completed and transitions to Inverraigh.
- [ ] Saving/loading during the prologue preserves flags, quest state, and location.

### 15.2 Inverraigh and convergence

- [ ] The player enters the correct town district and can navigate to required districts.
- [ ] CV-01 can be completed without accepting optional services.
- [ ] Bram's meal scene plays no more than once.
- [ ] The Unheard Tremor occurs at the authored point.
- [ ] Tamsin's and Corren's introductory dialogue and choice branches are present.
- [ ] The player can complete CV-03 without maximizing any rapport value.
- [ ] Both companions become available after the authored convergence.
- [ ] The authored CV-03 dialogue choices apply only their specified rapport events; other introductory or teasing choices do not change rapport.
- [ ] The joint-plan rapport event applies only when `INTERIM_PLAN = JOINT`.
- [ ] Town state changes to the appropriate state and persists after leaving/re-entering.
- [ ] Ambient citizens do not have unique quest state, named identity, or persistent schedules.

### 15.3 Optional regional quests

- [ ] BF-01 supports its authored practical, research, and customary responses.
- [ ] BF-02 cannot begin before `ALDERMERE_VISIBLE = TRUE`.
- [ ] Mira, Orin, and Dalen are encountered in the authored sequence.
- [ ] The Muirneth domestic scene plays before heavy mystery exposition.
- [ ] The player can respond warmly, directly, or playfully as authored.
- [ ] GO-01 and GO-02 remain optional and one-shot scenes do not repeat.
- [ ] SM-01 supports the authored ferry responses and optional banter.
- [ ] SU-01 supports the authored offering/custom responses.
- [ ] CV-04 supports its archive access outcomes.
- [ ] Every optional quest can be skipped without blocking HC-01.
- [ ] Each listed shared-experience side-quest event awards rapport only when both companions are present and participating.
- [ ] BF-02's solo domestic-yard scene awards no companion rapport.

### 15.4 The Sorn Vault

- [ ] The player cannot enter Layer One before `CHOIR_ACCESS_GRANTED = TRUE`.
- [ ] The player enters Threshold Hall with the expected party context.
- [ ] Resonant Gallery echo scene triggers once and does not become repeatable comedy.
- [ ] Split Passage allows the authored route/choice interaction.
- [ ] The environmental puzzle has clear feedback and a safe reset.
- [ ] Misaligned Room and First Nave transitions work and preserve state.
- [ ] HC-02 reveals only the content authored for the demo endpoint.
- [ ] `CHOIR_FIRST_NAVE_SEEN = TRUE` and `DEMO_COMPLETE = TRUE` are set at the correct points.
- [ ] Reaching the First Nave applies the one-time shared-experience rapport event to both present companions.
- [ ] The completion save can be loaded without restarting the demo.

### 15.5 Scope, tone, and data integrity

- [ ] Exactly the 23 bespoke characters in the master registry are implemented as named characters.
- [ ] Ambient citizens and generic creatures do not add to the named roster.
- [ ] No new quest ID exists outside the approved quest list.
- [ ] All player-facing dialogue matches the Quest Log and tonal inserts.
- [ ] All new and existing authored/runtime dialogue has passed the seven-pass process in docs/14; substantial scenes have a concise review record.
- [ ] Runtime dialogue matches docs/08 in speaker, wording, option availability/order, triggers, check IDs, flags, and outcomes; no unregistered code-only scene or line is treated as canonical.
- [ ] Bracketed authoring metadata is never shown as player-facing choice text; check-tagged choices call the shared check service and never resolve as unconditional success.
- [ ] All known source/runtime parity defects are corrected or listed as open implementation issues; editorial review is not reported as playable completion.
- [ ] CV-03 includes the authored Diplomacy-check option 36 and resolves CHK-CV03-INTERIM-DIP through the shared check service; it must not be replaced by unconditional success.
- [ ] Optional banter is skippable and contains no critical-only clue.
- [ ] Serious scenes are not undercut by unrelated jokes.
- [ ] The The Sorn Vault remains strange and ancient, not explicit conventional sci-fi.
- [ ] The Hush remains unexplained beyond what the source documents allow.
- [ ] No level-up is mandatory or guaranteed.
- [ ] All eleven authored proficiency checks resolve through the shared check service using their registered difficulty and outcomes.
- [ ] Ilyra, Tamsin, and Corren initialize the exact five non-combat proficiency values in `docs/15_Proficiency_Framework.md`; Tamsin and Corren initialize on recruitment, and no unapproved combat values are inferred.
- [ ] Every learning event in Quest Log Section 10.1 awards only at its authored trigger, uses the registered proficiency and amount, and is applied at most once.
- [ ] Learning-event IDs and proficiency values survive save/load; repeating an event, quest, scene, or check cannot duplicate growth.
- [ ] Failed checks award no growth unless the specific learning-event trigger explicitly includes the attempt and feedback (currently only GROW-PRO02-LEARNED-ARTS-RESONANCE).
- [ ] The CV-03 prior-proposal modifier is applied once and never guarantees the joint plan.
- [ ] Rapport values remain within 0–100, raw values are not shown to the player, and no rapport value gates recruitment or critical progress.
- [ ] Repeating a dialogue choice, scene, quest completion event, or event delivery cannot award the same rapport increase twice.
- [ ] The demo contains no repeatable XP/proficiency farming loop.

### 15.6 Technical reliability

- [ ] No visible exit leads to an unimplemented or unreachable area.
- [ ] No quest item can be permanently lost.
- [ ] No failed check can softlock the main path.
- [ ] No optional quest is silently required by the main path.
- [ ] No one-shot scene is permanently consumed if interrupted before playback.
- [ ] Save/load preserves quest flags, companions, puzzle states, and current location.
- [ ] Save/load preserves both rapport values and the applied relationship-event ID ledger; interrupted or replayed scenes do not duplicate awards.
- [ ] Re-entering an area restores the correct NPC and environmental state.
- [ ] The game can be completed from a fresh save using a documented playthrough route.

## 16. Non-goals for this vertical slice

Do not implement these unless the Project Owner expands the milestone:

- Full Muirneth settlement exploration or its complete population.
- The final Muirneth sacrifice sequence or full regional ending.
- Deeper The Sorn Vault layers.
- Full explanation of the Hush, The Sorn Vault, ancient builders, gods, or cosmos.
- Full pantheon codex or divine questline.
- Final mathematical progression model or a guaranteed level-up.
- Full skill/feat tree, large class system, or unrestricted build respec.
- Complete crafting, economy, calendar, farming, survival, reputation, or relationship simulation.
- Protagonist switching or alternate full protagonist campaigns.
- Complex companion schedules or advanced autonomous combat tactics.
- Large open-world streaming, procedural world generation, or repeatable grind loops.
- Fully voiced dialogue unless separately approved.
- New named characters or quests.

## 17. Known dependencies and open decisions

The following are intentionally deferred. Implementers must not mistake their absence for permission to invent final values.

| Dependency | Current status | Temporary handling |
|---|---|---|
| Dialogue runtime parity and check execution | Partially implemented; docs/08 is canonical, but several authored optional scenes are not present in runtime code and multiple check-tagged choices are missing or do not call the shared check service | Reconcile runtime dialogue to docs/08, implement every registered check and fallback, hide authoring metadata from player-facing UI, and follow docs/14 for all revisions |
| Engine and repository architecture | Use existing approved project architecture | Audit before implementation; do not replace core architecture without approval |
| Combat encounters and implementation | Deferred for this phase; `docs/11_Combat_System_Specification.md` remains a reference document only | Do not add encounters, combat checks, combat growth awards, or revise combat rules in this phase |
| Global level advancement formula/probability | Deferred; not required for the demo | Do not implement or invent a level-up trigger |
| Effective attribute scaling for checks | Defined in `docs/15_Proficiency_Framework.md` | Use the shared formula; do not add a second scaling pass |
| Proficiency ceilings, check formula, and growth awards | Defined in `docs/15_Proficiency_Framework.md` | Implement the central model and authored learning events |
| Starting proficiency profiles and slice learning-event registry | Established in docs/15 and docs/08 Sections 10.1/10.2 | Implement the exact starting non-combat profiles and the 17 registered one-time learning events; do not infer additional awards or combat values |
| General feat tree | Out of demo scope; individual feat rules remain content-authored | Implement only explicitly authored and approved feats |
| Final map dimensions and movement speed | Open | Use compact, readable layouts and report values |
| Final art bible and sprite specification | Open | Use consistent placeholders |
| Final audio direction | Open | Use restrained placeholder ambience and feedback |
| Vendor stock and prices | Open | Small fixed test inventory |
| Detailed divine pantheon and magic taxonomy | Open | Use only details explicitly contained in current documents |
| Final names and lore of wider kingdom/continent | Open | Do not invent beyond local implementation needs |
| Full-game endings and long-term character arcs | Open | Demo must stop at HC-02 without revealing later ending |

## 18. Implementation reporting and handoff expectations

At the end of each phase, report:
1. What is playable now.
2. Which quest IDs and areas are complete.
3. Which acceptance tests pass/fail.
4. What technical assumptions were made.
5. What content discrepancies or missing data were discovered.
6. What remains blocked and what owner decision is required.
7. How to launch the current build and reproduce the test route.

Do not report a system as complete merely because a placeholder exists. Distinguish `implemented`, `placeholder`, `not implemented`, and `blocked`.

Before final handoff, provide:
- Reproducible source project.
- Playable build or clear build/run instructions.
- Content data files for dialogue, quests, flags, and journal text.
- Map/scene inventory and transition table.
- Save schema and migration/version note if applicable.
- Acceptance-test report.
- Known issues and limitations.
- Updated implementation decisions and content issue logs.

## 19. Final developer instruction

Build the smallest coherent playable version that satisfies this contract. Prioritize a complete, well-paced player journey over breadth. Preserve authored voice, the 23-character budget, quest integrity, player-facing choice, and the emotional purpose of each encounter.

Do not replace the mystery with exposition. Do not turn the world into a simulation project. Do not make the player grind. Do not treat every optional character interaction as a quest. Do not expand the map simply because more space is available.

When in doubt, choose the simplest reversible technical implementation that preserves the approved fiction, record the choice, and continue. When a decision changes canon, narrative meaning, or project scope, stop and ask the Project Owner.

---



---

# Implementation Appendices — Version 0.5

The following appendices make the handoff more directly actionable for an implementation agent. They do not authorize new narrative content or finalize systems that the Project Owner has deliberately left open.

## 21. Implementation principles and repository preflight

### 21.1 First action: inspect before building

Before editing the project, the implementing agent must inspect the repository and report:

1. Engine, engine version, language, build system, and supported target platform(s).
2. Existing scene/map organization and how transitions are implemented.
3. Existing player movement, collision, interaction, dialogue, UI, inventory, save, audio, and combat systems.
4. Existing architecture documents and code ownership conventions.
5. How to install dependencies, run the project, run tests, and produce a build.
6. Current repository state: branch, uncommitted changes, known failing tests, and generated files that must not be overwritten.
7. Which parts of the current architecture can be reused for the vertical slice.

Do not start by creating a replacement project, changing the engine, replacing the scene manager, or rewriting existing core managers. If the repository is empty or genuinely lacks a required subsystem, propose the smallest implementation that fits the existing stack and record the decision.

### 21.2 Pre-implementation audit output

Before Phase 1, create `IMPLEMENTATION_PLAN.md` containing:

- Repository and engine summary.
- Existing systems mapped to this handoff's requirements.
- Reusable components and missing components.
- Area/scene mapping.
- Quest and dialogue content-loading plan.
- Save/persistence plan.
- Test/build commands.
- Risks and blocking conflicts.
- Proposed phase order and a playable milestone for each phase.

The Project Owner should be asked only about decisions that alter canon, required player experience, budget, or core architecture. Technical details that are reversible and do not alter player-visible behavior may be decided by the implementing agent and recorded.

### 21.3 No hidden assumptions

Every temporary choice must be classified:

- `APPROVED`: explicitly approved by the Project Owner or authoritative source.
- `PROVISIONAL_CONTENT`: authored in the package but still awaiting creative approval.
- `TECHNICAL_ASSUMPTION`: reversible implementation choice made by the agent.
- `PLACEHOLDER`: temporary art, sound, value, or behavior used to make the build playable.
- `BLOCKED`: cannot be completed without a decision or missing dependency.

Never present a placeholder as final design. Never silently promote provisional lore into approved canon.

## 22. Architecture boundaries and subsystem responsibilities

The exact class names and folder structure are engine-dependent. The responsibilities below are required even if several are implemented in one existing system.

| Responsibility | Required ownership | Must not own |
|---|---|---|
| Area/scene controller | Loading, exits, spawn points, area-local setup | Quest narrative truth or dialogue text |
| Interaction router | Detecting and dispatching player interaction | Directly editing arbitrary flags from UI code |
| Dialogue runtime | Conversation sequencing, choice availability, one-shot playback | Hard-coded quest flow inside individual NPC scripts |
| Quest/state service | Quest states, objective completion, persistent narrative flags | Rendering UI or owning scene objects |
| Content registry/loader | Loading validated quest, dialogue, NPC, and area data | Runtime narrative decisions not in content data |
| Journal UI | Displaying authored player-facing objectives and entries | Deriving hidden conditions or inventing objective text |
| Party service | Recruitment state, party membership, formation/follow state | Controlling story outcomes or rewriting character identity |
| Inventory/service layer | Items and service transactions used by this slice | Unapproved crafting/economy simulation |
| Save service | Versioned persistence and recovery | Treating scene memory as the only source of truth |
| Combat adapter | Invoking the current combat implementation or isolated prototype | Owning quest progression or authored dialogue |
| Audio/presentation layer | Ambience, feedback, music cues, scene presentation | Changing narrative flags without a defined event |

### 22.1 Dependency direction

Prefer the following dependency direction:

`Content Data -> Content Loader/Validator -> Runtime Services -> UI/Scenes`

Scenes may request an interaction or emit a named event. They should not duplicate quest conditions or mutate multiple unrelated managers directly. UI reads state from services and submits player actions through defined interfaces.

### 22.2 Event-driven narrative state

Use named events for meaningful world actions. Examples:

- `QUEST_STARTED(quest_id)`
- `OBJECTIVE_COMPLETED(quest_id, objective_id)`
- `DIALOGUE_CHOICE_SELECTED(node_id, choice_id)`
- `ITEM_ACQUIRED(item_id)`
- `AREA_ENTERED(area_id, entry_id)`
- `PUZZLE_SOLVED(puzzle_id)`
- `COMPANION_RECRUITED(character_id)`
- `ONE_SHOT_SCENE_COMPLETED(scene_id)`

The state service evaluates the relevant conditions and applies the defined effects. Event names are examples; the agent may align them to existing architecture, but equivalent events must be testable and observable.

### 22.3 Idempotency and duplicate prevention

Quest start, objective completion, reward grant, party recruitment, and one-shot scene completion must be safe to receive the same event more than once. Re-entering an area or reloading a save must not duplicate quest items, rewards, rapport changes, journal entries, or companion recruitment.

Use explicit completion markers and validate state before applying an effect. Do not rely on an NPC disappearing from the scene as the only record that an interaction occurred.

## 23. Stable content identifiers and data contracts

### 23.1 Identifier conventions

Use stable uppercase identifiers for content references. Human-readable display names remain separate from IDs.

| Content | ID pattern | Example |
|---|---|---|
| Character | `C##` | `C01` |
| Quest | Existing authored prefix and number | `PRO-01` |
| Objective | `<QUEST_ID>_OBJ_##` | `PRO-01_OBJ_01` |
| Dialogue node | `<QUEST_OR_SCENE>_<SPEAKER>_<PURPOSE>` | `CV02_TAMSIN_INTRO` |
| Dialogue choice | `<NODE_ID>_CHOICE_##` or descriptive suffix | `CV02_TAMSIN_INTRO_OBSERVATION` |
| Area | `AREA_<REGION>_<SUBAREA>` | `AREA_SHV_DUST_GALLERY` |
| Interaction | `INT_<AREA>_<OBJECT>` | `INT_SHV_PANEL` |
| Puzzle | `PUZ_<AREA>_<NAME>` | `PUZ_SHV_THREE_PART_PANEL` |
| One-shot scene | `SCN_<AREA>_<NAME>` | `SCN_CV_MARKET_TREMOR` |
| Item | `ITEM_<CATEGORY>_<NAME>` | `ITEM_QUEST_PATTERN_COPY` |
| Narrative flag | Existing uppercase snake case | `WAYFINDER_HAS_PATTERN` |
| Relationship event | `REL-<SCOPE>-<QUEST_OR_SCENE>-<EVENT>` | `REL-SHARED-HC01-FIRST-NAVE` |
| Technical flag | `SYS_<SUBSYSTEM>_<NAME>` | `SYS_SAVE_RECOVERY_PENDING` |

Once an ID is used in a save file or released build, do not rename it casually. If a rename is necessary, provide a migration mapping and update all references.

### 23.2 Quest data contract

Each quest record must be data-driven and contain, at minimum:

```json
{
  "id": "PRO-01",
  "title": "Field Measure",
  "category": "main",
  "chapter": "prologue",
  "start_conditions": [],
  "state": "unavailable",
  "objectives": [
    {
      "id": "PRO-01_OBJ_01",
      "text": "Speak with Vessa.",
      "required": true,
      "visible_when": [],
      "completion_event": "DIALOGUE_NODE_COMPLETED",
      "completion_condition": {
        "node_id": "PRO01_VESSA_OPENING"
      }
    }
  ],
  "completion_conditions": [
    {"all_objectives_complete": true}
  ],
  "failure_conditions": [],
  "journal_entry_ids": [],
  "reward_effects": [],
  "repeat_policy": "never"
}
```

This is an illustrative schema. The agent may adapt serialization to the existing engine, but must preserve the fields and behavior. Do not duplicate objective text in code if it exists in the quest data.

### 23.3 Dialogue data contract

Each dialogue node must support exact authored content, conditional choices, and state effects.

```json
{
  "node_id": "CV02_TAMSIN_INTRO",
  "speaker_id": "C02",
  "line_id": "CV02_TAMSIN_INTRO_LINE",
  "line": "Stand clear of the basin. I don't know what it did, but I know what a crowd does when it thinks something impossible is happening.",
  "stage_direction": null,
  "one_shot": false,
  "choices": [
    {
      "choice_id": "CV02_TAMSIN_INTRO_OBSERVATION",
      "text": "It made the sound of water.",
      "availability": [],
      "check": null,
      "response_node_id": "CV02_TAMSIN_FOLLOWUP_OBSERVATION",
      "effects": [],
      "next_node_id": null
    }
  ],
  "fallback_node_id": null,
  "exit_policy": "player_choice"
}
```

Use one stable node per distinct spoken response when needed. Do not collapse distinct branches into a single generic line. Do not use free-form executable expressions inside content data.

### 23.4 Condition vocabulary

Conditions must use a small, validated set of operators. An implementation may provide equivalents, but each authored condition must be inspectable and testable.

| Condition | Meaning |
|---|---|
| `flag_equals` | Persistent flag equals an explicit value |
| `flag_is_true` | Boolean narrative flag is true |
| `quest_state_is` | Quest is in a specified state |
| `objective_complete` | Specific objective is complete |
| `has_item` | Inventory contains a required item |
| `party_has` | Character is currently in the party |
| `character_recruited` | Character has joined the campaign party |
| `scene_seen` | One-shot scene has completed successfully |
| `capability_check` | Provisional capability check resolves through the progression adapter |
| `all` / `any` / `not` | Boolean composition of supported conditions |

Unknown operators must fail validation rather than silently evaluate as true.

### 23.5 Effect vocabulary

Effects must be explicit, typed, logged, and idempotent where applicable.

| Effect | Purpose |
|---|---|
| `set_flag` | Set a persistent narrative flag to an authored value |
| `set_quest_state` | Change a quest state |
| `complete_objective` | Complete a specific objective |
| `grant_item` / `remove_item` | Modify inventory when explicitly authored |
| `grant_access` | Open a defined route, location, or service |
| `set_rapport` | Set a defined enum/local relationship response value when explicitly authored |
| `increase_rapport` | Apply a positive, bounded, idempotent companion relationship event using its event ID, character ID, and amount |
| `add_journal_entry` | Reveal a player-facing authored journal entry |
| `recruit_companion` | Add an approved protagonist to the party |
| `play_scene` | Queue an authored scene by stable ID |
| `set_area_state` | Change a defined regional or environmental state |

Do not create hidden effects not visible in the content record. Critical actions should be logged for debugging and reproducible tests.

### 23.6 Content validation

Before a build is considered content-complete, validate:

- Every referenced character ID exists in the master registry.
- Every quest ID exists in the approved quest list.
- Every referenced dialogue node exists.
- Every `next_node_id`, fallback, and response node resolves.
- Every flag reference exists in the flag dictionary or is explicitly registered as a new technical flag.
- Every item and area reference resolves.
- Every quest objective has a completion condition.
- No required objective depends exclusively on an optional quest or optional skill check.
- Every one-shot scene has a persistent completion marker.
- Every relationship event ID is unique, has a valid recipient and positive amount, and is applied idempotently through `increase_rapport`.
- No dialogue node is unreachable unless explicitly marked as archival/unused.
- No authored dialogue is duplicated under conflicting IDs.

A simple validation script is preferred. If the engine has no validation framework, implement a lightweight offline checker rather than relying only on manual inspection.

## 24. Area registry, transitions, and interaction specification

### 24.1 Stable area IDs

The following logical IDs should be used or mapped to the project's existing naming system. These IDs do not require every subarea to be a separate scene; they identify stable gameplay spaces and transition targets.

| Logical area ID | Display area | Required landmarks / subareas |
|---|---|---|
| `AREA_SHV_CAMP` | Shale Vault Camp | Expedition Camp, Return Camp |
| `AREA_SHV_BROKEN_STAIR` | Broken Stair | Main descent, rubble, return exit |
| `AREA_SHV_DUST_GALLERY` | Dust Gallery | Wall marks, collapsed shelf, chalk-mite insert |
| `AREA_SHV_SEALED_CHAMBER` | Sealed Chamber | Three-piece panel, pattern copy, exit |
| `AREA_CV_UPPER_WARD` | Upper Ward | Castle approach, offices, Marchwarden presence |
| `AREA_CV_MARKET_WARD` | Market Ward | Market square, Wayfarer's Rest, Rill Forge, Reed Remedies |
| `AREA_CV_LANTERN_CLOSE` | Lantern Close | Collegium, archive |
| `AREA_CV_OLD_SHRINE` | Old Shrine | Hearthbound shrine and Nessa's interaction |
| `AREA_CV_LOW_QUAY` | Low Quay | Riverfront and southern exit |
| `AREA_BF_WEST_ROAD` | West Road | Town approach and farm lanes |
| `AREA_BF_MARR_FARM` | Marr Farm | Farmyard, affected field, animal pen |
| `AREA_BF_OLD_ORCHARD_LANE` | Old Orchard Lane | Boundary wall and optional resource route |
| `AREA_BF_ALDERMERE_TRACK` | Muirneth Track | Boundary stones and manifestation approach |
| `AREA_BF_OVERLOOK` | Overlook | Distant Muirneth reveal |
| `AREA_GO_ORCHARD_GATE` | Orchard Gate | Woodland entrance |
| `AREA_GO_GREY_PATH` | Grey Path | Main woodland trail |
| `AREA_GO_FALLEN_CIRCLE` | Fallen Circle | Marks and investigation site |
| `AREA_GO_SHELTER` | Woodcutter's Shelter | Rest and local clue location |
| `AREA_GO_WATCHTOWER_RISE` | Watchtower Rise | Tower approach |
| `AREA_GO_WATCHTOWER_INTERIOR` | Watchtower Interior | Lower room and maintenance interaction |
| `AREA_GO_WATCHTOWER_ROOF` | Watchtower Roof | Lookout and report interaction |
| `AREA_SM_SOUTHBANK` | Southbank Track | Meadows entrance |
| `AREA_SM_FERRY` | Ferry Landing | Ferry interaction and landing |
| `AREA_SM_REED_FLATS` | Reed Flats | Wetland path and resource node |
| `AREA_SM_OLD_CROSSING` | Old Crossing | Historical crossing and anomaly clue |
| `AREA_SM_TRADE_REST` | Trade Rest | Ansel's stop and optional interaction |
| `AREA_SU_LOWER_ROAD` | Lower Pilgrim Road | Initial upland approach |
| `AREA_SU_THREE_STONE_RISE` | Three-Stone Rise | Shrine stones and Nessa's custom |
| `AREA_SU_QUARRY_SPUR` | Quarry Spur | Quarry trace and optional evidence |
| `AREA_SU_PILGRIM_SHELTER` | Pilgrim Shelter | Shelter and route context |
| `AREA_SU_CHOIR_RIDGE` | Sorn Ridge Approach | Dungeon entrance approach |
| `AREA_HC_THRESHOLD` | Threshold Hall | First entry and route orientation |
| `AREA_HC_RESONANT_GALLERY` | Resonant Gallery | Echo interaction and environmental clue |
| `AREA_HC_SPLIT_PASSAGE` | Split Passage | Branch choice and companion notebook exchange |
| `AREA_HC_MISALIGNED_ROOM` | Misaligned Room | Spatial inconsistency and puzzle transition |
| `AREA_HC_FIRST_NAVE` | First Nave | Demo endpoint reveal |

### 24.2 Transition record

Every transition must define:

- `from_area_id` and `from_exit_id`.
- `to_area_id` and `to_entry_id`.
- Any access condition.
- Whether the transition is one-way, two-way, or story-gated.
- Whether party members are restored at arrival.
- Whether the source area state persists.
- A fallback destination if a save is loaded after a map change or an entry point becomes invalid.

Never use raw coordinates embedded in dialogue or quest logic. Use stable named entry points. Validate that every outgoing route has a valid return path unless explicitly authored otherwise.

### 24.3 Spawn and collision requirements

- Every area entry point must have a safe spawn position with enough clearance for the player and companion formation.
- Companion followers must not spawn inside collision, on an exit trigger, or on a puzzle object.
- A blocked or invalid spawn falls back to the area's default safe entry and logs a warning.
- Collision must prevent access to unfinished spaces without making invisible walls the primary navigation language.
- Every doorway, ladder, ferry, or region transition needs a clear visual or interaction affordance.

### 24.4 Interaction contract

An interactable should expose: stable ID, area ID, display prompt, interaction type, availability condition, activation range, interaction response, and optional state effect. Critical interactables must be testable without relying on pixel-perfect positioning.

A disabled interaction should explain why when the reason is relevant to the player (locked, too far away, requires a clue, etc.). Do not expose internal flag names in the player-facing prompt.

## 25. Persistent state and flag dictionary

The Vertical Slice Quest Log Section 3 is authoritative. The full list is reproduced here for developer convenience; if a value differs, the Quest Log wins and the mismatch must be reported.

| Flag | Type | Initial value | Persistence / purpose |
|---|---|---|---|
| `PROLOGUE_TONE` | enum | `UNSET` | Ilyra's approach in Shale Vault |
| `VAULT_PANEL_STATE` | enum | `UNSET` | `PRESERVED` or `SCARRED` panel condition |
| `SIVE_RAPPORT` | enum | `UNSET` | Rival-scholar relationship response |
| `WAYFINDER_HAS_PATTERN` | bool | `FALSE` | Ilyra carries the pattern copy |
| `TOWN_STATE` | enum | `ARRIVAL` | `ARRIVAL`, `ALERT`, or `INVESTIGATING` |
| `TAMSIN_RAPPORT` | int 0–100 | `0` | Ilyra–Tamsin relationship value; authored events only; not a recruitment gate |
| `CORREN_RAPPORT` | int 0–100 | `0` | Ilyra–Corren relationship value; authored events only; not a recruitment gate |
| `PARTY_TAMSIN_JOINED` | bool | `FALSE` | Tamsin companion availability |
| `PARTY_CORREN_JOINED` | bool | `FALSE` | Corren companion availability |
| `CHOIR_ACCESS_GRANTED` | bool | `FALSE` | Opens first The Sorn Vault layer |
| `LYSA_TRUST` | enum | `UNSET` | Optional Barleyfold outcome |
| `GREY_MARKS` | enum | `UNSET` | `DOCUMENTED`, `ERASED`, or `WATCH` |
| `EDRIC_REPORT` | enum | `UNSET` | `RESONANCE`, `CLOSED`, or `PATTERN` |
| `FERRY_REPORT` | enum | `UNSET` | `PRACTICAL`, `ANOMALY`, or `WITNESS` |
| `PILGRIM_MARK` | enum | `UNSET` | `RESPECTED`, `DOCUMENTED`, or `QUESTIONED` |
| `ALDERMERE_VISIBLE` | bool | `FALSE` | Distant manifestation reveal at Overlook |
| `ALDERMERE_SEEN` | bool | `FALSE` | First resident encounter completed |
| `ALDERMERE_MIRA_MET` | bool | `FALSE` | Mira introduction recorded |
| `ALDERMERE_ORIN_MET` | bool | `FALSE` | Orin introduction recorded |
| `ALDERMERE_DALEN_MET` | bool | `FALSE` | Dalen introduction recorded |
| `ALDERMERE_REPORT` | enum | `UNSET` | `MAELIN`, `SERA`, or `CORREN` report route |
| `ORIN_GUARD` | enum | `UNSET` | Muirneth scene state: guarded/lowered |
| `HARL_TRUST` | enum | `UNSET` | Optional Harl outcome |
| `REGISTER_ACCESS` | enum | `UNSET` | `COPIED`, `RESTRICTED`, or `SHARED` |
| `CHOIR_FIRST_NAVE_SEEN` | bool | `FALSE` | Demo endpoint scene recorded |
| `DEMO_COMPLETE` | bool | `FALSE` | Vertical-slice completion marker |
| `CAMP_MEAL_SCENE_SEEN` | bool | `FALSE` | One-shot Shale Vault camp meal |
| `CHALK_MITE_OBSERVED` | bool | `FALSE` | Optional Dust Gallery encounter |
| `BRAM_STEW_SCENE_SEEN` | bool | `FALSE` | One-shot Wayfarer's Rest meal scene |
| `MARKET_RUMOR_SCENE_SEEN` | bool | `FALSE` | One-shot market fountain rumor |
| `CV03_PARTY_BANTER_SEEN` | bool | `FALSE` | One-shot post-meeting party walk |
| `BARLEYFOLD_LATCH_REPAIRED` | bool | `FALSE` | Optional bell-goat fence/latch repair |
| `ALDERMERE_DOMESTIC_SCENE_SEEN` | bool | `FALSE` | One-shot Muirneth domestic exchange |
| `BELLFINCH_SCENE_SEEN` | bool | `FALSE` | One-shot bellfinch conversation |
| `EDRIC_RITUAL_SCENE_SEEN` | bool | `FALSE` | One-shot watchtower maintenance exchange |
| `JORY_BANTER_SCENE_SEEN` | bool | `FALSE` | One-shot ferry banter |
| `NESSA_CUSTOM_SCENE_SEEN` | bool | `FALSE` | One-shot Three-Stone Rise custom conversation |
| `HC_ECHO_SCENE_SEEN` | bool | `FALSE` | One-shot Resonant Gallery echo exchange |
| `HC_NOTEBOOK_BANTER_SEEN` | bool | `FALSE` | One-shot Split Passage notebook exchange |

### 25.1 Flag semantics

- Boolean values are true/false only. Do not store strings such as `"TRUE"` in a boolean field.
- Enums must be validated against their allowed values. Use `UNSET` for an absent selection where appropriate.
- Rapport values are bounded or categorical and affect only authored nuance. They must not silently gate the main story, party recruitment, or demo completion.
- Temporary UI selection state is not a narrative flag unless the Quest Log says it persists.
- Technical flags use a `SYS_` prefix and must be documented separately.
- Do not delete unknown flags from saves during loading; preserve forward-compatible data where practical.

## 26. Save format, versioning, and recovery contract

The save service must persist enough state to resume the exact player journey without replaying or corrupting completed content.

### 26.1 Minimum logical save payload

The physical format is engine-dependent. The logical payload must include:

```json
{
  "save_version": 1,
  "package_version": "0.3",
  "build_id": "development-build",
  "timestamp_utc": "ISO-8601",
  "player": {
    "lead_character_id": "C01",
    "area_id": "AREA_CV_MARKET_WARD",
    "entry_id": "ENTRY_FROM_UPPER_WARD",
    "position": {"x": 0, "y": 0},
    "inventory": [],
    "party_character_ids": ["C01", "C02", "C03"]
  },
  "quests": {},
  "narrative_flags": {},
  "area_states": {},
  "puzzle_states": {},
  "journal_entry_ids": [],
  "completed_one_shot_scenes": [],
  "system_state": {}
}
```

Coordinates are illustrative only. The engine may serialize transforms differently. Never store scene object references or transient memory addresses in a save file.

### 26.2 Save lifecycle

- Create a new save after new-game initialization and after the prologue transition where appropriate.
- Allow manual save at safe points if consistent with the existing project.
- Autosave at major safe transitions only if the existing save architecture supports it reliably.
- Write saves atomically: write a temporary file or slot, validate it, then replace the prior save.
- Keep at least one recoverable prior save or backup if practical.
- Do not save halfway through a dialogue effect transaction or an uncommitted puzzle state.
- Show a clear result when saving or loading fails.

### 26.3 Migration and defaults

Every save includes a schema version. When fields are added, provide safe defaults. When IDs are renamed, provide explicit migration mappings. Unknown non-critical fields should be preserved where possible; invalid critical fields should trigger a safe fallback or a clear error rather than corrupting the player's progress.

### 26.4 Recovery test cases

Test saves made:
- In Shale Vault camp.
- Inside the Shale Vault before puzzle completion.
- After the puzzle but before leaving the prologue.
- In Inverraigh before the tremor.
- After CV-03 and companion recruitment.
- In the middle of each optional regional quest.
- After the Muirneth encounter.
- Inside the The Sorn Vault before and after the environmental puzzle.
- After `DEMO_COMPLETE = TRUE`.

The game must never strand the player in an unloaded area or restore a quest to a state that contradicts the inventory, companion state, or visible environment.

## 27. Party and companion implementation contract

### 27.1 Party invariants

- Ilyra remains the controlled lead for the entire vertical slice.
- Tamsin and Corren are recruited only by the authored CV-03 convergence sequence.
- Recruitment sets both the corresponding narrative flag and the party service state in one atomic action.
- Party availability is not determined by rapport.
- The active party after convergence is Ilyra, Tamsin, and Corren unless an authored scene temporarily stages them differently.
- Do not implement protagonist swapping in this slice.

### 27.2 Exploration behavior

Companion following can be simple. Use a lightweight formation, navigation target, or staged companion positions. The required behavior is visual continuity and scene availability, not sophisticated autonomous simulation.

Companions must:
- Stay near the lead without obstructing movement or camera framing.
- Teleport/reposition to a safe point after a long transition if pathfinding fails.
- Avoid blocking exits, interactables, puzzle objects, narrow bridges, and doorways.
- Be hidden or staged intentionally in scenes where the dialogue script says they are absent.
- Never duplicate the lead actor or spawn more than one copy after reload.

### 27.3 Companion dialogue and banter

- Use authored party-context conditions; do not let all three characters comment on every interaction.
- Banter is short, optional, skippable, and one-shot when the flag says so.
- Banter must not contain a critical clue that is unavailable elsewhere.
- If a scene is interrupted, do not mark it complete until the authored completion point.
- Avoid repeated automatic banter on every step or map entry.

### 27.4 Combat implementation boundary

Implement against `docs/11_Combat_System_Specification.md`. Keep character stats, action definitions, and encounter data separate from dialogue and quest logic. Numerical values are provisional and must remain data-driven so they can be tuned after playtesting. Do not add unapproved combat mechanics or silently change the specified real-time/command-mode model. If the existing engine architecture cannot support a requirement, report the conflict and propose a reversible adapter or minimal change for Project Owner review.

## 28. UI, input, accessibility, and player feedback

### 28.1 Minimum UI screens and components

- Title screen or existing project start flow.
- New Game / Continue.
- Exploration presentation with readable interaction cues.
- Dialogue window with speaker identity, line text, and ordered selectable choices.
- Journal with Main, Optional, and Completed sections.
- Objective tracker showing only current known objectives.
- Inventory or key-item view sufficient for authored quest items.
- Party display indicating recruited companions.
- Save/load confirmation and failure feedback.
- Simple settings access if already supported by the project framework.

### 28.2 Dialogue UI behavior

- Preserve authored choice order.
- Indicate unavailable skill-gated choices without exposing hidden numeric thresholds unless the intended game design later calls for it.
- Show an explicit pass/fail or alternate result when a check is resolved if the content provides one.
- Allow the player to advance, select, and exit using the existing input model.
- Prevent double submission from a held key/button or repeated click.
- Do not cut off authored lines; support line wrapping and scrolling/paging appropriate to the UI.

### 28.3 Journal and objective feedback

- Update the journal after the associated event has committed.
- Do not reveal future objective steps.
- A completed optional quest remains in history.
- If a quest has a branch, record only the player-facing consequence or summary specified in the Quest Log.
- When an objective is blocked by a story condition, explain the visible reason only if it makes sense in-world.

### 28.4 Accessibility baseline

At minimum:
- Text must be readable at the target resolution and UI scale.
- Dialogue and journal text must not rely on color alone to communicate status.
- Interactables must have a visible cue beyond color change alone.
- Provide adequate contrast between text and panel backgrounds.
- Avoid mandatory rapid button sequences or time-limited dialogue choices.
- Keep important audio cues paired with visual feedback where feasible.
- Use configurable or engine-standard input mapping where available.

Do not expand the demo into a full accessibility settings suite if the project framework lacks one, but avoid choices that create needless barriers.

## 29. Art, audio, and asset pipeline contract

### 29.1 Asset priority

Prioritize assets in this order:

1. Player and companion readability.
2. Core navigation landmarks and environmental silhouettes.
3. Named NPC readability and dialogue portraits/sprites if used.
4. Critical quest objects and puzzle states.
5. Area atmosphere and lighting.
6. Optional decorative props and ambient population variation.

### 29.2 Placeholder rules

- Use a consistent placeholder visual language for characters, interactables, enemies, and scenery.
- A placeholder must be recognizable by role and interaction type.
- Do not mix incompatible art styles within one scene unless deliberate and documented.
- Mark placeholder assets in filenames or metadata so they can be replaced without searching scene code.
- Do not block the playable milestone on final illustrations, full animations, or bespoke visual effects.
- Do not create a procedural asset generator or large sprite pipeline solely for this demo unless the repository already contains one.

### 29.3 Visual tone

Keep recognizable heroic fantasy in the town, countryside, clothing, tools, shrines, and creatures. Add JRPG warmth through expressive character acting, inviting color in ordinary spaces, food and market details, distinctive silhouettes, and small eccentric encounters. Keep the The Sorn Vault's geometry, material, and spatial behavior unsettling and subtly unfamiliar rather than displaying overt science-fiction hardware.

### 29.4 Audio asset checklist

- Inverraigh ambience: market activity, footsteps, river, distant work sounds.
- Countryside ambience: wind, birds, insects, water, sparse livestock.
- Shale Vault ambience: enclosed air, grit, low structural resonance.
- The Sorn Vault ambience: restraint, silence, spatially unusual resonance.
- UI feedback: interaction, choice, objective update, item acquisition, save/load result.
- Story cue: the Unheard Tremor, distinct from ordinary magic effects.
- Optional local motifs: bellfinch three-note call and location-specific creature sounds.

If final audio is unavailable, use quiet, consistent placeholders. Do not use the same generic magical blast for every anomaly.

## 30. Testing strategy and quality gates

### 30.1 Test layers

| Test layer | What it verifies | Required before |
|---|---|---|
| Content validation | IDs, references, conditions, quest/dialogue graph integrity | Every content import/build |
| Unit tests | State transitions, flag evaluation, idempotent effects, save serialization | Phase 2 exit |
| Scene tests | Entrances, exits, spawn points, collision, interaction range | Each area milestone |
| Quest integration tests | Main and optional quest completion, branches, skip paths | Each quest batch |
| Save/load tests | State round-trip and migration | Every release candidate |
| Full playthrough test | Complete required route from new game to demo endpoint | Phase 7 |
| Regression tests | Previously completed quests/flags still work after changes | Every integration build |

### 30.2 Required automated checks

Where tooling permits, automate:

- All quest IDs referenced by data exist.
- No undeclared quest IDs exist.
- Exactly 23 named character IDs are registered for the slice.
- Dialogue links resolve and no required node is unreachable.
- All runtime dialogue scene/choice IDs resolve to the Quest Log source or an approved content-data entry derived from it.
- No runtime dialogue choice tagged with a proficiency check bypasses the shared check service or plays a success response unconditionally.
- A source-to-runtime dialogue parity check or documented manual comparison confirms that implemented speaker lines, choice labels, branch order, and outcomes match docs/08.
- All code-only dialogue is either migrated into docs/08 or explicitly logged as a temporary non-production placeholder.
- All flag references resolve and enum values are valid.
- Quest completion conditions are satisfiable.
- No main-path objective is gated behind optional content.
- No required path depends solely on a skill check.
- Every one-shot scene has a completion flag.
- Every area transition points to a valid destination and entry.
- Every referenced asset exists or is explicitly marked as a placeholder.
- Save serialization/deserialization preserves the required state fields.
- Every starting non-combat proficiency value is initialized from the profile in `docs/15_Proficiency_Framework.md` and is within the current level ceiling.
- Every learning-event ID in Quest Log Section 10.1 is unique, references a defined proficiency, uses an allowed +1/+2/+3 award, and triggers only from its authored learning condition.
- The applied learning-event ID ledger and proficiency values persist atomically across save/load; replaying or duplicating an event cannot award growth twice.
- No combat proficiency values or combat-growth events are initialized by this non-combat implementation phase.

### 30.3 Required manual playthroughs

Run at least these routes:

**Route A — Critical path only:** Complete the prologue, town convergence, skip every optional quest, enter the The Sorn Vault, and finish HC-02.

**Route B — Broad regional exploration:** Complete every optional quest available in the slice, including the Muirneth encounter, then finish the main route.

**Route C — Alternate dialogue:** Select skeptical, blunt, playful, and cautious options across the game; verify the main story remains completable and responses remain coherent.

**Route D — Failed or unavailable checks:** Fail every optional skill check or omit required companion context where possible; verify fallback content and no softlock.

**Route E — Save/reload regression:** Save at multiple mid-quest points, reload, and verify state, items, NPC placement, party, puzzle state, and one-shot scenes.

### 30.4 Defect severity

- `BLOCKER`: prevents new game, main-path progression, save/load, or demo completion.
- `CRITICAL`: corrupts quest state, loses required content, duplicates party/NPCs, or causes unrecoverable softlock.
- `MAJOR`: breaks an optional quest, major dialogue branch, area transition, or required presentation cue.
- `MINOR`: visual/audio/polish issue with a safe workaround.
- `COSMETIC`: non-blocking alignment, spacing, or placeholder issue.

No Blocker or Critical defect may remain in the handoff build. Major defects must be documented and accepted explicitly if deferred.

## 31. Expanded implementation milestones and exit artifacts

The phase sequence in Section 14 remains authoritative. The following details make each phase's expected output explicit.

| Phase | Required artifacts | Exit gate |
|---|---|---|
| 0. Repository audit | `IMPLEMENTATION_PLAN.md`, architecture map, issue register, build/test commands | Owner can understand what will be reused and what is missing |
| 1. Movement and area flow | Playable movement, interaction test object, two connected spaces, spawn/return table | No lost state across an area transition |
| 2. Narrative foundation | Dialogue runtime, quest state service, flag registry, journal, save/load, validation script | PRO-01 survives save/reload without duplicated effects |
| 3. Shale Vault prologue | Required Shale Vault spaces, PRO-01/02/03, puzzle, camp/creature inserts | Prologue playable end-to-end from a fresh save |
| 4. Inverraigh convergence | Required town districts, CV-01/02/03, party recruitment, town state | Ilyra meets and recruits both companions; state survives reload |
| 5. Regional content | All optional area content and quests, Muirneth first contact | Optional routes work and cannot block the critical route |
| 6. The Sorn Vault | Layer One spaces, HC-01/02, endpoint reveal, completion save | Full slice reaches demo endpoint from critical-path-only route |
| 7. Release candidate | Final regression, content validation, build instructions, changelog, test report | Reproducible build with no Blocker/Critical defects |

A phase is not complete because the relevant files exist. It is complete only when its exit gate has been played or tested and the evidence is recorded.

## 32. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Existing architecture does not support data-driven dialogue/quests | Scope and refactor risk | Audit first; add a small adapter rather than replacing core architecture |
| Quest logic duplicated in scenes and content | State drift and difficult revisions | Single content source; validation and stable IDs |
| Optional content accidentally gates the main path | Softlock/player frustration | Automated skip-path check and critical-path-only playthrough |
| Companion followers obstruct navigation | Broken exploration | Simple formation, safe reposition, staged scenes at narrow points |
| Ambiguous skill-check values become hard-coded | Future progression rework | Capability adapter and externalized temporary thresholds |
| 23-character cap expands through ambient dialogue | Content and production creep | Lock registry IDs; ambient NPCs use generic non-persistent barks only |
| Mystery is explained too early | Narrative damage | Keep hidden truth out of player-facing content; restrict implementation to authored reveals |
| Whimsy undercuts serious scenes | Tone drift | Apply tonal guide; optional inserts; scene-level tone review |
| Map grows beyond playable slice | Production overrun | Implement only area registry and defined subareas; block off distant content |
| Placeholder assets become permanent by accident | Visual inconsistency | Placeholder naming/registry and replacement checklist |
| Save interruption corrupts data | Lost progress | Atomic save/write validation and multi-point recovery tests |
| Agent adds new content to solve a missing link | Canon drift | Report blockers; use reversible neutral fallback only when non-canonical |

## 33. Change control and content revisions

Any change to the following requires Project Owner approval:

- Protagonist identity, motivation, relationship, starting specialization, or selected demo lead.
- Named-character roster or 23-person budget.
- Quest count, quest title, main/optional status, or critical-path order.
- Authored dialogue branch that changes character meaning or consequence.
- Hush/The Sorn Vault/Muirneth revelation or any full-game ending detail.
- Scope, region boundary, or demo endpoint.
- Level/proficiency/feat rules that establish final numerical behavior.
- Engine, core architecture, combat model, or save-system replacement.

The agent may make reversible technical improvements and correct obvious implementation defects without approval if player-facing meaning, scope, and content remain unchanged. Every such change must be recorded.

### 33.1 Change request format

Use this record for proposed changes:

```text
CHANGE ID:
AFFECTED DOCUMENT / ID:
CURRENT REQUIREMENT:
PROPOSED CHANGE:
REASON:
PLAYER-FACING IMPACT:
SCOPE / TECHNICAL IMPACT:
REVERSIBILITY:
OWNER DECISION: OPEN / APPROVED / REJECTED
```

Do not merge unapproved canon changes into the main content branch.

## 34. Final deliverable package

The final vertical-slice handoff is not just an executable. It must include:

1. Source project in its reproducible repository state.
2. Playable build or exact build/run instructions for the supported platform.
3. README with controls, install/run steps, known limitations, and demo completion route.
4. Content data for quests, objectives, dialogue, flags, areas, encounters, and items.
5. Area and transition registry.
6. Character/party registry and list of implemented versus staged companions.
7. Save schema/version and migration note.
8. Automated content validation output.
9. Acceptance-test results with pass/fail and reproducible steps.
10. Known-issues list with severity and workarounds.
11. `IMPLEMENTATION_STATUS.md`, `IMPLEMENTATION_DECISIONS.md`, and `CONTENT_ISSUES.md`.
12. Build identifier and package/change log.

### 34.1 Final completion definition

The vertical slice is complete only when:

- A new player can start from a clean save and reach the endpoint without developer intervention.
- The required prologue, convergence, and The Sorn Vault content is implemented.
- All 15 authored quest IDs are present, with optional quests skippable.
- All 23 registered named characters are handled within the budget; no extra named character is introduced.
- All required authored dialogue and branches are represented accurately.
- The player can save, quit, reload, and continue without state corruption.
- The demo ends at HC-02 with `DEMO_COMPLETE = TRUE` and does not reveal later story secrets.
- The complete test route and package instructions are reproducible by another developer.

## 35. Required implementation report template

At each milestone, the agent should provide a concise report in this form:

```text
MILESTONE:
BUILD ID:
PLAYABLE ROUTE:
AREAS COMPLETE:
QUESTS COMPLETE:
SYSTEMS IMPLEMENTED:
SYSTEMS PLACEHOLDER:
ACCEPTANCE TESTS: PASS / FAIL / NOT RUN
SAVE/LOAD RESULT:
KNOWN DEFECTS: [ID, severity, reproduction, workaround]
TECHNICAL ASSUMPTIONS ADDED:
CONTENT ISSUES / OWNER DECISIONS NEEDED:
FILES CHANGED:
HOW TO RUN THE BUILD:
NEXT MILESTONE:
```

Do not report a milestone as complete if its exit gate has not been run. Distinguish implemented, placeholder, blocked, and not implemented.

## 36. Glossary for implementation

| Term | Meaning in this package |
|---|---|
| Project Owner | Final authority for canon, scope, and major design decisions |
| Implementing Agent | AI or developer building the playable slice |
| Vertical slice | A compact playable section demonstrating the intended game experience |
| Bespoke named character | One of the 23 rostered characters with authored identity and content |
| Ambient NPC | Generic non-persistent population filler with no unique quest or schedule |
| Lead | Ilyra, the character directly controlled in this demo |
| Companion | Tamsin or Corren after recruitment; not independently player-controlled |
| Main quest | Required for demo completion |
| Optional quest | Adds world/character depth but is not required for the critical path |
| One-shot scene | Authored encounter that should play once after successful completion |
| Narrative flag | Persistent state used by authored quest/dialogue logic |
| Technical assumption | Reversible implementation choice not established by the design package |
| Placeholder | Temporary asset or value, explicitly replaceable |
| Critical path | Minimum main-quest route from new game to demo endpoint |
| Demo endpoint | First Nave reveal after HC-02 |

---

## Revision history

- **0.3:** Initial implementation handoff for the regional package and JRPG warmth pass.
- **0.4:** Added the project contract, source authority, player journey, content scope, quest/dialogue behavior, party rules, progression constraints, UI, save/recovery, phases, acceptance tests, and reporting.
- **0.5:** Added repository preflight, architecture boundaries, formal quest/dialogue schemas, stable area IDs, complete narrative-flag dictionary, save/versioning contract, expanded testing strategy, risk register, change control, final delivery requirements, and implementation report template.
## Runtime implementation status — dialogue parity and checks (2026-12-24)

Verified by `tools/headless/run.js` (main route) and `tools/headless/quests.js` (checks and side quests).

**Implemented**
- One check service (`js/05b-checks.js`, data in `data/progression.js`) for all 11 registered checks and the 17 growth events.
- CV-02 Corren and CV-03 interim-plan Diplomacy options restored. Bracketed authoring labels are stripped from all buttons.
- BF-01, BF-02, GO-01, GO-02, SM-01, SU-01 and CV-04, with their Section 13 inserts. Lines are generated from the Quest Log by `tools/build-script.py`.

**Open, needs Project Owner decision**
- Starting level and attributes are not approved. The runtime provisionally uses level 1 and the docs/11 illustrative Intelligence 58 and Perception 68. With these, only CHALKMITE-OBS, FOUNTAIN-OBS and GO01-MARKS-OBS can succeed at starting proficiency.
- No authored failure responses or inspection feedback exist for the side quests; the runtime shows none, or a plain "You inspect …" prompt.
- BF-02 is described as Ilyra-only but its conclusion gives Tamsin and Corren lines. The runtime plays them when the companions have joined.
- SM-01 does not define when Ansel counts as met. The runtime sets it after the ferry banter in which he speaks.
- Short UI strings not in the Quest Log (travel menu, inspect prompts, journal objectives, resolution headings) need review.
- New regions are placeholder blockouts.
