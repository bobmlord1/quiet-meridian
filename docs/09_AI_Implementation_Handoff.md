# AI Developer Handoff — Veyr March First Playable Vertical Slice

**Document ID:** VM-HANDOFF-09  
**Version:** 0.5  
**Package baseline:** Regional Design Package v0.3; handoff specification v0.5  
**Status:** Comprehensive implementation contract; engine-neutral  
**Primary playable lead:** Ilyra Senn (Wayfinder)  
**Target endpoint:** First Nave reveal in Hollow Choir, Layer One

---

## 1. Why this document exists

This document is the implementation-facing contract for an AI development agent or small development team building the first playable vertical slice of *The Quiet Meridian* (working title). It turns the approved creative direction and the regional content package into an implementation plan, data contract, architecture boundaries, acceptance tests, delivery requirements, and change-control process. It is intentionally engine-neutral: the agent must first inspect the existing repository and use its approved architecture rather than selecting a new engine or rebuilding project foundations by preference.

The goal is not to build a complete RPG framework, simulate an entire kingdom, or prove every proposed system. The goal is to deliver a compact, coherent, playable RPG excerpt that demonstrates the game's distinctive promise:

- An authored protagonist prologue with a capable, established character.
- A compact fantasy region that can be explored and remembered.
- Three interconnected protagonists with different histories, specialties, and points of view.
- A shared narrative mystery that unfolds through exploration, conversations, and a first ancient-dungeon expedition.
- Quest and dialogue choices that produce understandable consequences.
- A progression model that feels native to the fiction without requiring the final mathematical model to be finished.
- A restrained JRPG warmth layer: sincere wonder, party chemistry, ordinary-life details, eccentric local encounters, and emotional character moments within a serious heroic-fantasy world.

**Definition of success:** A player can start a new game, complete Ilyra's prologue, reach Caer Veyr, meet and recruit Tamsin and Corren, explore optional content across the region, enter the first layer of the Hollow Choir, complete the introductory dungeon sequence, and reach a meaningful demo endpoint. The game must preserve quest state, communicate objectives clearly, and remain completable when optional content is skipped or optional dialogue choices are declined.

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
| Ancient structure | Hollow Choir; ancient, strange, and subtly suggestive of an unfamiliar underlying technology or system, without explicit sci-fi presentation |
| Divine presence | Deities are real but distant; divine individuals are powerful and limited |
| Magic | Diverse traditions; do not collapse every supernatural effect into one universal explanation |
| Ending direction | Bittersweet, involving a meaningful sacrifice and an earned act of cooperation; final ending is outside this demo |
| Demo | One complete prologue followed by the shared region |
| Regional scope | Compact and dense: castle town, connected countryside, and first layer of one ancient structure |

### 2.2 Approved versus provisional content

The following are approved as creative directions: heroic fantasy; distant but real deities; limited divine individuals; diverse magic; three interconnected rival protagonists; lead-character control with party companions; discovery as the primary emotional theme; regional first-game stakes; mysterious antagonist; subtle science-fiction undertone; complex relationships; bittersweet long-term ending; and a touch of JRPG warmth and whimsy.

The following names and specific details remain working proposals unless the Project Owner separately approves them: *The Quiet Meridian*, Veyr March, Caer Veyr, Hollow Choir, Aldermere, the Hush, individual supporting-character biographies, local faction details, precise history, and quest content. They are implementation-baseline content for this demo, but are not permission to invent additional canon beyond the documents.

When the package labels a detail as proposed, working, provisional, or open, preserve it for the demo unless it blocks implementation. If it does block implementation, record the issue and choose the smallest reversible placeholder; do not silently convert it into permanent world canon.

### 2.3 Narrative truths that must be preserved

- The setting should first read as heroic fantasy. The science-fiction undertone appears through the Hollow Choir's impossible architecture, spatial inconsistencies, and strange interactions—not obvious computers, spaceships, robots, or modern terminology.
- The Hollow Choir is not simply a conventional temple, prison, weapon, or tomb. Its ultimate purpose is unknown in this slice.
- The Hush is a local label for an unexplained phenomenon or presence. Do not declare what it is.
- The existence and origin of levels are not the central mystery of this game. Level metaphysics is a secondary world property.
- The returning settlement of Aldermere contains people who behave like ordinary people. Do not portray Mira, Orin, or Dalen as holograms, illusions, quest props, or cryptic exposition devices.
- The emotional importance of Aldermere must be earned through ordinary interactions before later story developments reveal the full cost of the regional crisis.
- The demo does not implement or explain the final sacrifice, the full nature of the Hush, the origin of the Hollow Choir, or the ultimate cosmology.

## 3. Roles and decision boundaries

### 3.1 Project Owner

The Project Owner has final authority over canon, creative direction, scope changes, and approval of new named characters, quests, systems, or major story decisions.

### 3.2 AI Developer / Implementing Agent

The implementing agent is responsible for translating the approved package into a playable build, choosing appropriate reversible technical solutions within the existing architecture, creating the required content data and test coverage, and reporting contradictions or missing specifications.

The implementing agent does **not** have authority to:
- Add named characters to the vertical slice.
- Add new main or side quests beyond the listed quest set.
- Change the core mystery or reveal the hidden explanation of the Hush/Hollow Choir.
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
| `03_Barleyfold_and_Aldermere` | Barleyfold geography, Lysa's quest, Aldermere manifestation and first resident contact |
| `04_Grey_Orchard_and_Old_Watchtower` | Woodland, watchtower, local encounters and quests |
| `05_Southern_Meadows` | River, ferry, wetlands, Jory and related optional content |
| `06_Slate_Uplands_and_Old_Pilgrim_Road` | Route to Choir Ridge, shrine custom, quarry and pilgrim-road content |
| `07_Hollow_Choir_Layer_One` | First dungeon layer, spatial structure, puzzle/encounter requirements, endpoint room |
| `08_Vertical_Slice_Quest_Log_and_Dialogue` | **Authority for quest graph, exact dialogue, choices, gates, flags, branch outcomes, journal text, one-shot scenes, and recovery behavior** |
| `10_Character_Voice_Whimsy_and_JRPG_Encounter_Guide` | **Authority for tonal calibration, character acting, encounter rhythm, and whimsical inserts** |
| `09_AI_Implementation_Handoff` | This implementation contract; governs implementation workflow and acceptance |

### 4.1 Conflict handling

Use this authority order for implementation details:

1. Explicitly approved Project Owner decisions in the conversation or a later approval register.
2. Regional Master and NPC Registry for shared scope, roster, and continuity constraints.
3. Quest Log and Dialogue Script for all quest states, exact dialogue, choices, outcomes, and flags.
4. Character Voice and Encounter Guide for tone and the optional JRPG encounter inserts.
5. Individual area documents for local map layout and area-specific content.
6. This handoff for implementation workflow, sequencing, and acceptance tests.

If an individual area description disagrees with an exact quest line, flag, or quest condition in the Quest Log, the Quest Log wins for implementation. If two authoritative documents conflict in a way that affects story meaning, do not silently choose: add an entry to the implementation issue log and request owner direction. Never "resolve" a conflict by deleting content without recording it.

### 4.2 Required project records

Maintain these records in the development repository:
- `IMPLEMENTATION_STATUS.md`: phase, completed features, blockers, and current build status.
- `IMPLEMENTATION_DECISIONS.md`: reversible technical assumptions and their rationale.
- `CONTENT_ISSUES.md`: document conflicts, missing dialogue, unresolved content, and proposed owner questions.
- `TEST_RESULTS.md`: acceptance-test results for the current build.

Do not create parallel or conflicting copies of quest dialogue inside code. Reference stable content IDs from the Quest Log or create a single machine-readable data source derived from it.

## 5. Target experience and player journey

### 5.1 Expected playtime

Target first-playthrough duration: approximately 2.5–4 hours, depending on optional exploration, reading speed, dialogue choices, and player familiarity with RPG controls. Do not pad the slice with repeatable combat or artificial travel time to reach this duration.

### 5.2 Required player journey

1. Start a new game as Ilyra Senn.
2. Arrive at the Shale Vault expedition camp and learn the immediate objective.
3. Interact with Vessa, Kael, and Sive; establish Ilyra's competence, curiosity, relationships, and approach.
4. Explore the Shale Vault, solve its low-risk environmental puzzle, and recover the pattern.
5. Return to camp, report the discovery, and transition to Caer Veyr.
6. Establish lodging and basic town familiarity at the Wayfarer's Rest.
7. Witness the Unheard Tremor in the market square.
8. Meet Tamsin and Corren through the shared investigation, preserving their disagreements and different institutional responsibilities.
9. Complete the convergence meeting and recruit the two protagonists as party companions.
10. Explore the region and complete any subset of optional content.
11. Reach the Old Pilgrim Road and Choir Ridge.
12. Enter the first layer of the Hollow Choir with Ilyra, Tamsin, and Corren.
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
| Caer Veyr | Upper Ward, Market Ward, Lantern Close, Old Shrine, Low Quay; interiors or submaps as needed |
| Barleyfold / Aldermere approach | West Road, Marr Farm, Old Orchard Lane, Aldermere Track, Overlook; Aldermere itself is only a controlled manifestation encounter |
| Grey Orchard / Watchtower | Orchard Gate, Grey Path, Fallen Circle, Woodcutter's Shelter, Watchtower Rise, watchtower interior and roof |
| Southern Meadows | Southbank Track, Ferry Landing, Reed Flats, Old Crossing, Trade Rest |
| Slate Uplands / Old Pilgrim Road | Lower Pilgrim Road, Three-Stone Rise, Quarry Spur, Pilgrim Shelter, Choir Ridge Approach |
| Hollow Choir Layer One | Threshold Hall, Resonant Gallery, Split Passage, Misaligned Room, First Nave |

Do not create fully playable areas for later Hollow Choir layers, the complete Aldermere settlement, the wider kingdom, or unseen regions. Distant scenery and inaccessible silhouettes are acceptable if they do not suggest the player can enter unfinished content.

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
| BF-02 | The House Beyond the Furrows | Optional regional | No; requires Aldermere manifestation |
| GO-01 | Marks in the Grey | Optional regional | No |
| GO-02 | A Bell Without a Rope | Optional regional | No |
| SM-01 | The Ferry That Returned | Optional regional | No |
| SU-01 | The Pilgrim's Measure | Optional regional | No |
| CV-04 | The Missing Register | Optional town/archive | No |
| HC-01 | The First Note | Main / Dungeon | Yes |
| HC-02 | A Room Remembered | Main / Demo endpoint | Yes |

The exact quest flow and per-quest gates are defined in the Quest Log. The broad sequence is PRO-01 → PRO-02 → PRO-03 → CV-01 → CV-02 → CV-03 → optional regional content → HC-01 → HC-02. Optional content can be completed in any order after CV-03, subject to its local prerequisites. BF-02 requires the Aldermere manifestation to be visible. No optional quest is a prerequisite for HC-01 or HC-02.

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

Current dialogue checks are qualitative labels, not finalized numeric thresholds. Examples include `Diplomacy Check`, `Observation Check`, `Learned Arts Check`, `Fieldcraft Check`, and `Historical Knowledge Check`.

Until the final progression and proficiency specification is approved:
- Isolate all provisional pass/fail values in configuration or content data.
- Do not bake temporary thresholds into dialogue strings or map scripts.
- Use a simple capability tag, test proficiency value, or deterministic temporary gate as needed.
- Preserve the exact authored success response.
- Where the Quest Log provides a failure response, implement it exactly.
- Where it does not provide a failure response, use the safest non-blocking fallback: acknowledge the attempt, provide partial or ordinary information, and keep the quest completable. Do not invent a major reveal.

A critical-path fact or access gate must not depend on passing an optional skill check. Checks should reward specialization, preparation, or prior discovery rather than punish a player for not building the intended character.

### 7.6 Branch consequences

Choices may affect:
- Rapport values or enum states such as `TAMSIN_RAPPORT`, `CORREN_RAPPORT`, `SIVE_RAPPORT`, `LYSA_TRUST`, or `ORIN_GUARD`.
- Which explanation, clue, or follow-up line is available.
- A minor item, service, journal note, or local state.
- The tone of a later conversation.
- Optional scene playback flags.

Rapport is not a hidden approval meter and must not gate the main story or party recruitment. The three protagonists remain able to cooperate in the main path even if the player selects blunt, skeptical, or competitive dialogue.

Do not create a karma/alignment system. Do not make humorous responses automatically produce better outcomes.

### 7.7 Persistent flags and event model

The Quest Log's Section 3 is the authoritative list of global quest flags and initial values. Implement those flags with their specified types and semantics. Do not rename them casually. If an implementation needs additional technical flags, prefix them clearly (for example `SYS_`) and keep them separate from narrative canon flags.

Persist all flags that affect:
- Quest state or objective completion.
- Companion availability.
- Town/region state.
- One-time optional scenes.
- Aldermere visibility and resident encounters.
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
- Early Caer Veyr: Ilyra alone for most exploration.
- CV-02/CV-03: Tamsin and Corren are introduced through authored scenes.
- After CV-03: Tamsin and Corren are party companions.
- Selected regional scenes: use the companion context called for by the Quest Log; do not force both companions into every conversation.
- Hollow Choir: Ilyra + Tamsin + Corren.

### 8.2 Companion minimum viable implementation

For this slice, companions must:
- Appear in the world/party presentation when recruited.
- Follow or otherwise remain visibly associated with Ilyra during exploration, if the chosen engine supports companion following.
- Never block doorways, exits, or puzzle interaction points.
- Be available to authored conversation triggers and party banter.
- Be represented in combat encounters if the combat prototype supports party participation.
- Preserve their own identity and specialization; they must not become interchangeable generic followers.

If full companion AI is out of scope, use a simple reliable follow/formation behavior or staged scene placement. Do not spend the milestone building complex autonomous schedules, tactical behavior trees, or companion simulation.

### 8.3 Combat architecture remains open

The narrative package does not choose turn-based, real-time, or hybrid combat. The implementer must use the project's approved combat specification if one exists. If not, create the smallest combat prototype needed to satisfy the vertical-slice encounter, with clean separation between combat rules and narrative content. Report the chosen temporary model and do not treat it as final canon or final design.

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

### 9.1 Design intent

The established design direction is:
- Level is a measurable metaphysical property and a measure of developmental potential.
- A level advancement involuntarily increases underlying capability and raises the ceiling for trained proficiency.
- Training and application develop learned proficiencies.
- Feats provide qualitative/specialized capabilities and require relevant prerequisites.
- Advancement becomes progressively more difficult.
- Characters at the same level can have very different knowledge, training, and practical expertise.
- NPCs follow the same underlying rules as protagonists.

### 9.2 Demo constraint

The full formulas for level thresholds, attribute scaling, proficiency ceilings, aptitude, feat prerequisites, and advancement probability are not approved. Do not invent and lock these formulas in this vertical slice.

For the demo:
- Show each protagonist's established starting identity and specialization through authored content and available actions.
- Use qualitative capability gates or temporary isolated numeric test values where needed.
- Support a small number of proficiency/feat opportunities if they are specified in the Quest Log.
- No level-up is guaranteed by completing the demo.
- Do not add repeatable actions that can be spammed for proficiency or experience.
- Do not make the Hollow Choir or an optional quest automatically grant a level.
- If a placeholder level display is needed, label it as prototype data and keep it replaceable.

The demo should demonstrate how the progression model could fit the world, not prematurely settle its mathematics.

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

The Shale Vault and Hollow Choir contain authored environmental puzzle sequences. Use the exact puzzle rules in the area and quest documents. Keep puzzle state explicit and recoverable.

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
5. Distinct lighting and atmosphere for town, countryside, and Hollow Choir.

Do not create a broad new asset taxonomy or custom procedural pipeline solely for the demo.

### 13.2 Audio

Minimum requirements:
- Distinct ambient beds for town, countryside, and Hollow Choir.
- Basic interaction and feedback sounds.
- A restrained audio interruption for the Unheard Tremor.
- Distinct resonance/echo behavior in the Hollow Choir.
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

**Exit test:** a fresh player can complete the prologue and transition to Caer Veyr.

### Phase 4 — Caer Veyr hub and protagonist convergence

- Build the required Caer Veyr districts and service interactions.
- Implement CV-01, CV-02, and CV-03.
- Introduce Tamsin and Corren with their distinct voices and institutional positions.
- Implement party recruitment and minimal companion presentation.
- Implement town state changes and one-shot banter.

**Exit test:** the player reaches the shared region, recruits both companions, saves, reloads, and retains party and town state.

### Phase 5 — Regional optional content

- Implement Barleyfold/Aldermere, Grey Orchard/Watchtower, Southern Meadows, Slate Uplands/Old Pilgrim Road.
- Implement BF-01, BF-02, GO-01, GO-02, SM-01, SU-01, and CV-04.
- Add the regional whimsical encounters and local interactions.
- Verify optional quests do not gate the main route.

**Exit test:** all optional quests can be completed in their allowed order, and the Aldermere scene is accessible only after its manifestation trigger.

### Phase 6 — Hollow Choir Layer One and demo endpoint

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
- [ ] PRO-03 can be completed and transitions to Caer Veyr.
- [ ] Saving/loading during the prologue preserves flags, quest state, and location.

### 15.2 Caer Veyr and convergence

- [ ] The player enters the correct town district and can navigate to required districts.
- [ ] CV-01 can be completed without accepting optional services.
- [ ] Bram's meal scene plays no more than once.
- [ ] The Unheard Tremor occurs at the authored point.
- [ ] Tamsin's and Corren's introductory dialogue and choice branches are present.
- [ ] The player can complete CV-03 without maximizing any rapport value.
- [ ] Both companions become available after the authored convergence.
- [ ] Town state changes to the appropriate state and persists after leaving/re-entering.
- [ ] Ambient citizens do not have unique quest state, named identity, or persistent schedules.

### 15.3 Optional regional quests

- [ ] BF-01 supports its authored practical, research, and customary responses.
- [ ] BF-02 cannot begin before `ALDERMERE_VISIBLE = TRUE`.
- [ ] Mira, Orin, and Dalen are encountered in the authored sequence.
- [ ] The Aldermere domestic scene plays before heavy mystery exposition.
- [ ] The player can respond warmly, directly, or playfully as authored.
- [ ] GO-01 and GO-02 remain optional and one-shot scenes do not repeat.
- [ ] SM-01 supports the authored ferry responses and optional banter.
- [ ] SU-01 supports the authored offering/custom responses.
- [ ] CV-04 supports its archive access outcomes.
- [ ] Every optional quest can be skipped without blocking HC-01.

### 15.4 Hollow Choir

- [ ] The player cannot enter Layer One before `CHOIR_ACCESS_GRANTED = TRUE`.
- [ ] The player enters Threshold Hall with the expected party context.
- [ ] Resonant Gallery echo scene triggers once and does not become repeatable comedy.
- [ ] Split Passage allows the authored route/choice interaction.
- [ ] The environmental puzzle has clear feedback and a safe reset.
- [ ] Misaligned Room and First Nave transitions work and preserve state.
- [ ] HC-02 reveals only the content authored for the demo endpoint.
- [ ] `CHOIR_FIRST_NAVE_SEEN = TRUE` and `DEMO_COMPLETE = TRUE` are set at the correct points.
- [ ] The completion save can be loaded without restarting the demo.

### 15.5 Scope, tone, and data integrity

- [ ] Exactly the 23 bespoke characters in the master registry are implemented as named characters.
- [ ] Ambient citizens and generic creatures do not add to the named roster.
- [ ] No new quest ID exists outside the approved quest list.
- [ ] All player-facing dialogue matches the Quest Log and tonal inserts.
- [ ] Optional banter is skippable and contains no critical-only clue.
- [ ] Serious scenes are not undercut by unrelated jokes.
- [ ] The Hollow Choir remains strange and ancient, not explicit conventional sci-fi.
- [ ] The Hush remains unexplained beyond what the source documents allow.
- [ ] No level-up is mandatory or guaranteed.
- [ ] The demo contains no repeatable XP/proficiency farming loop.

### 15.6 Technical reliability

- [ ] No visible exit leads to an unimplemented or unreachable area.
- [ ] No quest item can be permanently lost.
- [ ] No failed check can softlock the main path.
- [ ] No optional quest is silently required by the main path.
- [ ] No one-shot scene is permanently consumed if interrupted before playback.
- [ ] Save/load preserves quest flags, companions, puzzle states, and current location.
- [ ] Re-entering an area restores the correct NPC and environmental state.
- [ ] The game can be completed from a fresh save using a documented playthrough route.

## 16. Non-goals for this vertical slice

Do not implement these unless the Project Owner expands the milestone:

- Full Aldermere settlement exploration or its complete population.
- The final Aldermere sacrifice sequence or full regional ending.
- Deeper Hollow Choir layers.
- Full explanation of the Hush, Hollow Choir, ancient builders, gods, or cosmos.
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
| Engine and repository architecture | Use existing approved project architecture | Audit before implementation; do not replace core architecture without approval |
| Combat style and party command model | Open | Small isolated prototype only if required; report assumption |
| Level advancement formulas | Open | No level-up required; placeholder values isolated |
| Attribute scaling | Open | Do not finalize numerical multipliers |
| Proficiency caps and growth formulas | Open | Capability tags or test values isolated in data |
| Feat tree and prerequisites | Open | Implement only authored demo feats/availability |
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
| Item | `ITEM_<CATEGORY>_<NAME>` | `ITEM_QUEST_PATTERN_RUBBING` |
| Narrative flag | Existing uppercase snake case | `WAYFINDER_HAS_PATTERN` |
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