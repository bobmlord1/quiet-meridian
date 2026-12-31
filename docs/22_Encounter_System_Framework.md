# Encounter System Framework

**Document ID:** VM-ENCOUNTER-22  
**Version:** 0.2  
**Status:** Current design framework; numerical tuning and implementation details remain provisional  
**Scope:** Lightweight, story-driven encounters built from contextual actions, Learned Arts, proficiency checks, and authored branching scripts

## 1. Purpose and design direction

The Quiet Meridian uses a lightweight **encounter system** to resolve dangerous, urgent, or otherwise consequential situations through a short sequence of player choices.

This framework replaces the former real-time combat design. An encounter is not necessarily a fight. It may involve confronting a creature, protecting someone, escaping danger, containing an unusual event, crossing a hazardous area under pressure, or resolving another situation where a sequence of actions and consequences makes sense.

The encounter system should preserve the useful parts of an RPG conflict system—character capability, HP, a magical resource, meaningful choices, risk, and consequence—without making traditional combat the game's central activity.

The system is intended to serve the game's broader focus on exploration, investigation, character capability, relationships, and story.

### 1.1 Core principles

- **Story first:** An encounter exists to serve a situation and its story, not to provide combat for its own sake.
- **Context before convention:** The available actions must make sense for the specific situation. Do not assume every encounter is a battle.
- **Authored branches:** Every encounter has a small, bounded script with meaningful branches and a defined primary objective. Success and failure conclusions are required; a Special conclusion is optional.
- **Fail forward:** A failed choice can change the circumstances and expose another opportunity instead of immediately ending the encounter.
- **Knowledge matters:** What the player has discovered or experienced can change which choices are available and how effective they are.
- **Consequences fit the situation:** HP loss is appropriate for physical danger, but not every failure should cause physical damage.
- **Keep it lightweight:** No tactical battlefield, real-time combat simulation, elaborate enemy AI, or large set of combat-only statistics is required by this framework.
- **Do not force encounters:** Most exploration, investigation, dialogue, and ordinary problem-solving remain in the normal game systems.

## 2. Authority and relationship to existing systems

This document is the current design authority for encounter structure and replaces the former docs/11_Combat_System_Specification.md.

The following existing sources remain authoritative within their current scopes:

- docs/15_Proficiency_Framework.md defines approved proficiency meanings, attribute relationships, general proficiency principles, and the existing progression model. Encounter content must not silently redefine a proficiency or add new ones.
- docs/08_Vertical_Slice_Quest_Log_and_Dialogue_v0.5.md remains the source of truth for the vertical slice's specific quest content, dialogue, choices, and authored story outcomes.
- The relevant regional and character documents remain authoritative for established world and character facts.

This framework defines how an encounter is structured. It does not authorize changes to existing character canon, proficiency definitions, quest outcomes, or progression rules.

## 3. When to use an encounter

Use the encounter system when a situation benefits from a short sequence of consequential actions under immediate risk, pressure, or changing circumstances.

Suitable examples include:

- A hostile creature blocks a road while an NPC is in danger.
- The player must protect someone while a threat advances.
- A dangerous structure is collapsing and the player must get someone out.
- A magical disturbance must be contained before it worsens.
- The player must escape, distract, outmaneuver, or overcome a dangerous obstacle.
- A confrontation can be resolved through physical action, magic, knowledge, or another contextual approach.

Do not turn every challenge into an encounter. Examining an object, interviewing a villager, interpreting evidence, solving an ordinary puzzle, or making a routine dialogue choice should continue to use the normal exploration, investigation, and dialogue systems unless the situation genuinely calls for a sequence of pressured actions.

## 4. Party participation and character resources

Encounters are party-based. Each participating party member has their own character menu, available options, and individual resources. The player chooses which character acts and which available option they attempt; this is not a conventional initiative-based turn system.

Each character's menu is built from that character's own capabilities, learned Arts, current condition, equipment where relevant, and the party's story knowledge. A character should not automatically inherit another party member's proficiency or abilities. Companions can contribute through their own actions rather than being reduced to passive bonuses.

The encounter remains one shared branching situation. A character's action changes the common encounter state and may create or remove opportunities for the other characters. The player can choose the order of contributions; the script determines when the situation advances or reaches a conclusion. There is no requirement that every party member act at every stage, and no character should be forced to choose an irrelevant action merely because they are present.

Damage and other character-specific consequences apply to the individual affected. For example, if a creature strikes one party member, that character loses HP rather than the party sharing a single health pool. Other consequences may also target an individual when appropriate.

The encounter framework assumes the existing character attributes and approved proficiencies, plus two tracked resources.

### 4.1 Health Points (HP)

HP represents the character's ability to withstand physical harm during dangerous situations.

- Actions and encounter consequences may cause HP loss when the character is exposed to physical danger.
- The amount and cause of damage must be authored or calculated from defined encounter data; it should not be arbitrary.
- A failed check does not automatically cause HP loss. The scripted situation determines what happens.
- HP is not a universal penalty for failing a social, investigative, or otherwise nonphysical action.
- Maximum HP, recovery, healing, zero-HP behavior, and the relationship between HP and existing attributes remain open for separate design and approval.

Do not carry forward the old combat document's health formula as an approved rule.

### 4.2 Magic resource (working label: MP)

A magic resource is used to perform Learned Arts during encounters. **MP** is a temporary shorthand, not a final name or finalized piece of world terminology.

- Each Learned Art defines its resource cost and effect.
- The player should be able to see the cost before selecting the Art.
- An Art cannot be used if the character lacks the required resource.
- An Art may have a dramatic, immediate effect: damage, protection, interruption, restraint, distraction, detection, manipulation of the environment, or another authored change to the situation.
- Learned Arts should not be limited to dealing damage.
- Maximum resource, recovery, replenishment, and any relationship to existing attributes or proficiency values remain open decisions.

Do not add additional encounter-only character resources or statistics without Project Owner approval.

## 5. Encounter choice structure

An encounter presents a small set of relevant choices for each participating character. The exact list can differ between characters and can change between encounters and between branches of the same encounter.

Each character's menu is built around **Action** and **Learned Arts**, supplemented by contextual options and withdrawal when appropriate. Options are character-specific: the player sees what that character can plausibly attempt, not a universal menu duplicated across the party.

### 5.1 Action

**Action** is the context-dependent, ordinary approach available to the character. It is not a universal Attack command.

The actual action must be defined by the current encounter and may be something like:

- Attack, strike, or drive off a hostile creature.
- Brace, block, or hold something in place.
- Draw attention away from an NPC.
- Move, climb, pull, push, or manipulate an object.
- Protect or assist another character.
- Use the environment to change the situation.
- Perform another practical action appropriate to the immediate circumstances.

An encounter may present one primary Action or a small set of direct actions. The label and effect should describe what the character is actually doing. In a creature confrontation the Action may be an attack; in an escape or rescue it may be something entirely different.

Action is the ordinary baseline approach, not an automatic best choice. Its risks, effectiveness, and consequences are authored for the encounter.

### 5.2 Learned Arts

Learned Arts are magical abilities the acting character has actually learned and can use in the current situation.

- Available Arts are determined by the character's learned abilities and the current encounter context.
- Each Art defines its MP cost and immediate effect.
- An Art may change the encounter state, bypass a branch, create an opportunity, or achieve an objective.
- Arts should provide meaningful options without making contextual actions or investigation irrelevant.
- The encounter should communicate resource costs and important limitations before the player commits.

Only show Arts that the character knows and can meaningfully attempt in the current context. A character should not be offered an ability they have not learned merely because it would be convenient for the encounter.

### 5.3 Contextual proficiency and story options

Additional choices may be exposed by the situation, the acting character's capabilities, or what the player has learned.

Examples include:

- [Relevant proficiency — chance] Use a practical technique to draw a creature away.
- [Relevant proficiency — chance] Recognize and exploit a creature's behavior.
- Use a clue discovered earlier to predict what will happen.
- Apply knowledge learned in another area.
- Use a relevant item or environmental feature.
- Ask for help from a companion who is present and able to contribute.

These choices are authored for the encounter. They are not a fixed menu of generic skills.

The example proficiency labels and percentages in this document are illustrative. Use only approved proficiencies from the current source of truth unless the Project Owner approves a new proficiency or change.

### 5.4 Retreat or withdrawal

Retreat should be available when it makes sense for the situation.

Retreat is not automatically a failure or a game over. It may preserve HP while leaving an objective unresolved, cause an NPC or location to suffer a consequence, allow the player to return better prepared, or simply end an optional encounter safely.

The script must define what withdrawal means in that encounter. Do not provide a free retreat where the established circumstances make escape impossible, and do not prohibit retreat merely to force a fight.

## 6. Story-aware choice availability

Encounter choices must be able to respond to the player's prior experiences.

The encounter can evaluate established story state such as:

- Evidence or clues the player has discovered.
- Behaviors or patterns the player has observed.
- Information learned from NPCs or documents.
- Places or events the player has previously encountered.
- Relevant quest decisions or completed objectives.
- Items currently available to the acting character.
- Whether a relevant companion is present and able to assist.
- The current state of the encounter itself.

This can change:

- Whether an option appears at all.
- The option's wording or the character's understanding of it.
- The chance of success.
- The cost or consequence of attempting it.
- Which branch follows a success or failure.

For example, a player who previously learned that a creature reacts to loud noises might unlock an option to lure it away. A player who has not made that discovery should not automatically receive the same informed option.

Knowledge should have a meaningful payoff. It should not merely add decorative dialogue around an unchanged check.

Do not make critical-path progression depend on one obscure optional discovery. Where reasonable, alternative evidence or approaches should preserve a defensible route forward. A check should not be used to hide essential evidence that the player needs in order to understand the story.

## 7. Proficiency checks and displayed chances

A contextual choice may ask the acting character to make a proficiency check.

- The relevant attribute and proficiency must match the actual task.
- The check's purpose and possible outcomes must be authored.
- The acting character performs the check. Do not silently substitute the party member with the highest proficiency.
- A companion may assist only when the encounter explicitly identifies the companion, they are present and able to help, and the assistance has a defined effect.
- The encounter may display a percentage chance, such as 25%, to communicate risk before the player commits.
- A displayed percentage represents the estimated chance of that specific check succeeding, not the character's raw proficiency value.
- Relevant discoveries, preparation, equipment, or encounter states may modify the chance when the script explicitly identifies their effect.
- A prerequisite clue or circumstance must not be counted twice.
- Repeating the same failed action without a changed circumstance must not provide unlimited attempts.

**Numerical rule still to be resolved:** The existing general proficiency framework uses a deterministic check rating and difficulty threshold. A displayed encounter probability is a different presentation and may require a separate probability model or a clearly defined conversion. This document does not silently replace the formula in docs/15_Proficiency_Framework.md or establish a new formula. Resolve that relationship before implementing percentage-based encounter checks.

## 8. Branching encounter scripts

Every encounter must have a small, authored branching script. The script defines how the situation changes in response to player choices and how the encounter reaches one of its defined conclusions.

Every encounter begins with a clear, authored primary objective. The player should understand what they are trying to accomplish, even if later discoveries reveal additional context or alternative ways to achieve it. The objective should not be deliberately obscured as a routine source of complexity.

An encounter is not an open-ended simulation. It is a bounded sequence of authored states and transitions. The goal is to author meaningful decision points and state changes, not a unique branch for every possible combination of party actions.

### 8.1 Required encounter definition

Each encounter should identify:

1. **Trigger and entry conditions:** Where and when the encounter begins, including any story-state requirements.
2. **Opening situation:** What the player sees and understands when the encounter begins.
3. **Objective:** What the player is trying to accomplish. The objective may be something other than defeating an opponent.
4. **Initial state:** Relevant people, threats, environmental features, resources, and known story facts.
5. **Script nodes:** The sequence of situations the player can reach.
6. **Available choices per node:** The Action, applicable Learned Arts, contextual options, and withdrawal options.
7. **Choice resolution:** Any check, resource cost, immediate effect, and consequence.
8. **Branch transitions:** Which node or state follows each result.
9. **Success conclusion:** The authored conclusion when the primary objective is achieved.
10. **Failure conclusion:** The authored conclusion when the primary objective can no longer be achieved in the current sequence.
11. **Optional Special conclusion:** An alternative or exceptional resolution, when the encounter's premise supports one. Not every encounter needs a Special outcome.

### 8.2 What a node contains

A script node should define only the information needed to resolve that beat:

- Situation description or narrative response.
- Current objective and encounter state.
- Choices available at this point.
- Conditions required for each choice to appear.
- Any proficiency check, chance, or resource cost.
- Success result and resulting state changes.
- Failure result and resulting state changes.
- Next node for each result, or a terminal success/failure conclusion.

Not every choice needs a proficiency check. Some actions may succeed automatically but carry a cost, require a resource, or change the situation in a defined way.

### 8.3 Check failure is not encounter failure

A failed choice and a failed encounter are different things.

A failed check may:
- Cause the character to take damage.
- Consume time or another resource.
- Make a threat more aggressive.
- Put an NPC in greater danger.
- Change the environment.
- Close one approach while exposing another.
- Move the encounter to a new script node with different opportunities.

The encounter only reaches its failure conclusion when the authored script determines that its objective can no longer be achieved in the current encounter. A failed check should not automatically end the whole encounter.

A script may include several different routes to Success and several degrees or forms of Failure, but every route must eventually reach a defined conclusion. A Special conclusion may be included when there is a worthwhile alternative resolution; it is not mandatory and should not be added merely to fill a category. Avoid accidental infinite loops or repeated attempts that leave the player in an unresolved state.

## 9. Example: creature blocking the road

This example demonstrates the intended structure. It is illustrative and does not establish canon, a new creature, a new Learned Art, or final numerical values.

**Opening situation:** A large creature blocks the road. A nearby villager is trapped on the other side.

**Initial choices might include:**

- **Action — Confront the creature:** A direct physical approach. It may deal damage or change the creature's state, but does not automatically rescue the villager.
- **Learned Arts:** Use an available Art if the character knows one and has enough MP. A suitable Art might restrain, distract, disorient, or otherwise change the situation.
- **[Relevant proficiency — illustrative 25%] Draw its attention and lead it away:** A contextual attempt to move the creature away from the villager.
- **[Relevant proficiency — illustrative 5%] Try to calm it:** A more difficult approach if the character has a plausible basis for attempting it.
- **Retreat:** Leave the immediate danger, with the consequences defined by the script.

### Example branch: the overturned cart

1. The player attempts to draw the creature away, but the check fails.
2. The creature lunges toward the character. The player takes an appropriate amount of HP damage.
3. The creature's movement overturns a nearby cart, changing the environment and the encounter state.
4. The script moves to a new node. The cart is now a visible, usable opportunity.
5. A new option appears: **Use the overturned cart as a distraction or makeshift barrier.**
6. The player can attempt this new approach, use a Learned Art, take another available Action, or retreat.

The failed attempt has changed the situation rather than simply subtracting HP and returning the player to an unchanged menu. The new opportunity exists because of the scripted consequence, not because the encounter randomly generated an unrelated option.

The branch can still end in failure if the player cannot or does not resolve the situation. For example, the creature may reach the villager or force the character to withdraw. The precise consequences belong to the encounter's authored script.

### Example conclusions

- **Success:** The villager is safe and the road is usable again. The creature may escape, retreat, or remain nearby; defeating it is not required. Different party approaches can reach this same conclusion.
- **Failure:** The player is unable to save the villager before the danger threshold is reached, and the villager dies. This is the defined failure outcome for this illustrative scenario; other encounters should author consequences appropriate to their own objectives.
- **Optional Special:** The party discovers a way to tame or befriend the creature. This is only an example of a possible exceptional resolution, not a required outcome. Its longer-term implications would need to be designed if used.

## 10. Consequences, rewards, and story integration

Encounter outcomes should matter beyond the encounter screen.

Possible consequences include:

- HP or magic-resource loss.
- Injury or a temporary disadvantage, if such a system is separately approved.
- NPC safety, injury, trust, or relationship changes.
- Quest-state changes or new dialogue.
- Access to a route, location, clue, or opportunity.
- Discovery of information or a new interpretation.
- Material rewards, assistance, or other practical benefits.
- A changed world or environmental state.

Rewards should reflect what the player accomplished and how they accomplished it. A peaceful resolution, a clever use of the environment, or saving an NPC may be more meaningful than defeating an opponent.

**Encounter rewards do not include routine experience points.** Leveling up is established as an extraordinary accomplishment in this world, not something expected from ordinary encounters. Suitable rewards may include items, newly learned skills or Learned Arts where the story justifies them, and relationship points or relationship progression. Information, access, assistance, and world-state changes may also serve as meaningful outcomes, but should be authored as consequences rather than automatic consolation prizes.

Failure should have consequences, but should not arbitrarily block the main story. Where possible, preserve a recovery route, alternate approach, or later opportunity without pretending the failure did not happen.

## 11. Encounter pacing and presentation

- Encounters should be relatively short and focused. The player is making a sequence of meaningful choices, not entering a second full game mode.
- Present the current situation clearly enough that the player understands the immediate stakes.
- Make important costs, chances, and risks visible before selection.
- After a choice, show the consequence and explain what changed before presenting the next set of options.
- Do not expose irrelevant options simply to make the menu look larger.
- Do not require the player to use every available action category in every encounter.
- Do not make every encounter a damage race or require an opponent health bar.
- An opponent may have health or another tracked state when that information is useful to the encounter, but the objective and script are primary.
- Avoid tactical movement, initiative timelines, autonomous enemy turns, and companion AI as default requirements. The encounter's authored response determines what happens after the player's choice.

### 11.1 Dedicated 2D encounter presentation

The preferred presentation direction is a **dedicated 2D encounter screen**, separate from the 3D exploration world. When an encounter begins, the game transitions to this screen; when the encounter reaches its conclusion, the player returns to the world.

The visual inspiration is classic RPG encounter presentation, particularly the feel of older Dragon Quest battle screens and dungeon-crawler encounter screens. These are references for clarity, atmosphere, and composition rather than a requirement to reproduce either format literally. The exact camera perspective, artwork treatment, and final layout remain open for experimentation.

The screen should present the **situation**, not assume that the player is simply fighting an enemy. A creature confrontation, rescue, dangerous crossing, magical hazard, or other pressured situation should all be able to use the same presentation framework.

Preferred presentation principles:

- **A distinct 2D scene:** Make the encounter feel like a deliberate mode of play rather than trying to stage every action in the 3D overworld. The encounter screen is a presentation layer for the existing authored encounter system, not a new tactical combat simulation.
- **Situation-first composition:** Give the current situation visual prominence. Show relevant characters, creatures, hazards, and environmental features where they help the player understand what is happening. Do not make an enemy the mandatory visual focus of every encounter.
- **Clear objective:** Keep the encounter's primary objective easy to see and understand. The player should know what they are trying to accomplish even when several approaches are available.
- **Visible party participation:** Show participating party members as distinct individuals, with their own condition and available choices. A possible arrangement is three side-by-side character portraits or panels, each exposing that character's options. The precise arrangement is not locked.
- **Character-specific choices:** Selecting or focusing a party member should make that character's own **Action** and **Learned Arts**, along with relevant contextual options, clear and accessible. Do not imply that the party shares one universal action list.
- **Readable resources and consequences:** Make individual HP and the provisional magic resource visible where useful, and communicate costs or risks before the player commits to a choice.
- **Visible state changes:** Reflect important changes in the encounter through the scene, character/creature presentation, descriptive text, or a combination of these. For example, if a failed action overturns a cart, the next presentation should make the cart's new position and potential use understandable.
- **Story-driven rather than battle-driven:** Do not make enemy health bars, attack commands, turn-order indicators, or conventional battle framing mandatory UI elements. Show tracked values only when they help explain the current situation.
- **Reusable presentation assets:** Prefer reusable backdrops, character/creature artwork, environmental elements, and UI components where practical. Reserve bespoke compositions for encounters whose narrative importance justifies them. The system should not require a unique illustration for every script node.

A hybrid presentation may be worth exploring: the clarity and command-menu readability of a classic Dragon Quest screen, combined with the atmospheric, situation-focused staging associated with dungeon-crawler encounters. This is a direction to test, not a finalized mockup.

The dedicated screen must preserve the framework's existing interaction model: the player chooses which participating character acts, selects one of that character's available options, and the authored script resolves the result and updates the shared encounter state. There is no conventional initiative system, tactical grid, real-time battlefield movement, or requirement that every party member act at every stage.

The screen should make the encounter's stakes and choices easier to understand, not turn each encounter into a larger or more complicated production. The underlying branches, checks, resources, and conclusions remain governed by the rest of this document.
 
## 12. Encounter authoring checklist

Before an encounter is considered ready for implementation, its author should be able to answer:

- What immediate situation makes this an encounter rather than an ordinary interaction?
- What is the clear primary objective presented when the encounter begins?
- Does the encounter have a worthwhile optional Special conclusion, or are Success and Failure sufficient?
- Which party members can participate, and what character-specific options can each access?
- What does the player know at the start?
- What is the context-dependent Action?
- Which Learned Arts are relevant, and what do they cost?
- Which proficiency or story options can appear, and what makes them available?
- How can prior discoveries or experiences change the available choices or their chances?
- What happens when each check succeeds?
- What happens when each check fails?
- Can a failed choice create a new opportunity or change the situation?
- What are the encounter's success and failure conclusions?
- Can the player get stuck in a loop or lose access to all meaningful choices?
- Are damage, resource costs, and story consequences appropriate to the situation?
- Does failure preserve a reasonable route forward where appropriate?
- Does the encounter add something to exploration, investigation, relationships, or meaningful player agency?

## 13. Open design decisions

The following items require further design or playtesting before implementation values are treated as final:

- Final name, fiction, maximum value, cost model, and recovery rules for the magic resource currently called MP.
- Maximum HP, HP scaling, healing, recovery, and zero-HP behavior.
- Whether encounter checks use visible random probabilities, deterministic ratings, or a defined bridge between the two.
- The formula translating character attributes, proficiencies, and relevant circumstances into displayed encounter chances.
- Whether encounters may consume time, items, or other resources in addition to HP and the magic resource.
- How companion participation or assistance is represented without silently replacing the acting character's capabilities.
- How encounter state and consequences persist through save/load and leaving/re-entering an area.
- Which existing combat-oriented proficiencies remain useful in this broader system and whether any require owner-approved revision.

These questions should be resolved through focused design and a small playable prototype. They are not a reason to reintroduce the superseded real-time combat architecture.

## 14. Acceptance criteria for a first prototype

A prototype demonstrates the framework when:

1. It presents a context-defined Action rather than assuming Attack is universal.
2. It offers Learned Arts only when the acting character knows an appropriate Art and can pay its cost.
3. Contextual choices respond to approved proficiencies and relevant story experience.
4. A failed choice changes the situation and can expose a new scripted opportunity.
5. The encounter has clear success and failure conclusions, with no accidental dead ends or infinite retry loops.
6. HP loss and other consequences fit the situation rather than being applied as a universal failure penalty.
7. The encounter can be resolved without defeating an opponent when its objective allows another solution.
8. The encounter remains a short authored sequence, not a tactical or real-time combat simulation.
9. Ordinary exploration and investigation remain outside the encounter system unless immediate pressure makes an encounter appropriate.
10. The resulting experience supports The Quiet Meridian's focus on exploration, investigation, relationships, and meaningful player agency.
11. The encounter is presented on a distinct 2D screen, separate from 3D exploration, without requiring a tactical battlefield or conventional turn system.
12. The 2D presentation clearly communicates the situation and objective, shows participating party members as individuals, and exposes each character's own available choices and resources.
