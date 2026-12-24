# Proficiency Framework

**Status:** All nine proficiency definitions complete; shared non-combat check and proficiency-growth rules and protagonist starting non-combat profiles established; authoritative source of truth for proficiency meaning and boundaries.

## Purpose and authority

This document defines what each proficiency represents, what it does and does not cover, its relationship to attributes, and its general principles for checks and growth.

It is the authoritative reference for proficiency meaning and system boundaries. The vertical-slice Quest Log remains authoritative for the specific places, dialogue, checks, branches, learning opportunities, and rewards through which proficiencies are used. Its Section 10.1 now records the vertical-slice integration audit, including the existing check registry, contextual applications, success/failure outcomes, and non-blocking recovery. The unified non-combat check and proficiency-growth rules are defined below. Combat-specific implementation remains separate and is not finalized here.

Do not create additional proficiencies, change these definitions, or infer specific content integrations without Project Owner approval.

## Shared principles

- **Attributes** represent underlying character capacities.
- **Proficiencies** represent learned abilities developed through knowledge, training, and application.
- **Feats** represent specialized capabilities that qualitatively expand what a character can do.
- A proficiency must describe a meaningful capability, not merely a number the game can inspect.
- Attributes and proficiencies are related, but a proficiency is not permanently tied to one attribute. The relevant attribute depends on the nature of the check.
- Checks must have a clear purpose and authored outcome. A proficiency should not become a universal solution to unrelated problems.
- Failure should not conceal critical information or make the main progression impossible. Where appropriate, it should provide a less complete interpretation or another route forward.
- Growth should come from meaningful learning and application, not repeated or trivial actions. Using a proficiency does not automatically award progress.
- Improved proficiency should expand the quality or range of what a character can understand or accomplish, not merely add arbitrary dialogue options.
- Numerical formulas, thresholds, growth rates, and advancement rules are defined by the unified progression specification, not independently by individual quest content.

## Unified numerical progression rules

This section is the single authority for shared attribute/proficiency checks and non-combat proficiency progression. The Quest Log specifies each authored check and its outcome. Combat-specific action rules remain in the Combat System Specification and are not finalized by this section.

### Character values and ceilings

- Attributes and proficiencies use a 0–100 base scale.
- Proficiency values are learned competence; they do not rise automatically when a character gains a level.
- Use the existing level-based proficiency ceiling schedule as the shared ceiling:
  - Levels 1–4: 30
  - Levels 5–9: 45
  - Levels 10–14: 60
  - Levels 15–19: 75
  - Levels 20–24: 90
  - Level 25 and above: 100
- A proficiency value cannot exceed the character's current ceiling. Raising the ceiling does not raise the proficiency value.
- Use the existing effective-attribute scaling rule consistently: `effectiveAttribute = baseAttribute * (1 + 0.01 * (level - 1))`. Do not apply a second level multiplier elsewhere in a general check.
- Starting attributes and proficiencies express a character's established capabilities. They are not class locks; any character may develop any proficiency through appropriate learning.

### Vertical-slice starting proficiency profiles

The following are the starting values for the three protagonists at the beginning of the vertical slice. They are deliberately modest specializations, not class restrictions. Every value is at or below 30, so the profiles fit within the lowest established proficiency-ceiling band (Levels 1–4). This table does not set or imply a character's starting level. These profiles initialize when the character enters the playable roster (Ilyra at new game; Tamsin and Corren when recruited). The five non-combat proficiencies are the only values established here.

| Character | Observation | Fieldcraft | Learned Arts | Historical Knowledge | Diplomacy |
|---|---:|---:|---:|---:|---:|
| Ilyra Dairn | 18 | 16 | 8 | 10 | 8 |
| Tamsin Keldran | 10 | 16 | 0 | 4 | 8 |
| Corren Aird | 12 | 4 | 6 | 16 | 18 |

**Profile rationale and boundaries**
- **Ilyra:** strongest in Observation and Fieldcraft, reflecting practiced investigation and practical Wayfinder work. Her Learned Arts and Historical Knowledge values reflect exposure and study, not mastery.
- **Tamsin:** strongest in Fieldcraft, with useful Observation and practical social competence. Her Warden experience does not establish combat proficiency values in this non-combat pass.
- **Corren:** strongest in Diplomacy and Historical Knowledge, supported by Observation. His Envoy training is not treated as universal expertise or automatic success in negotiation.
- A value of 0 means no developed training in that discipline, not inability to attempt ordinary actions. No protagonist receives a free proficiency increase merely for being recruited.
- Do not derive or initialize Martial, Guard, Evasion, or Rebuff values from these profiles. Their starting values and combat progression remain deferred with the combat phase; this document does not establish combat implementation.
- These are the complete approved starting non-combat profiles for the vertical slice. Do not infer additional starting values, hidden aptitude modifiers, or class locks.

### General proficiency checks

Resolve a general check using the attribute appropriate to the task and the relevant proficiency:

`checkRating = floor((effectiveAttribute + proficiency) / 2) + contextModifier`

Compare the result against the authored difficulty:

| Difficulty | Target rating |
|---|---:|
| Routine | 25 |
| Standard | 40 |
| Demanding | 55 |
| Exceptional | 70 |

A result equal to or greater than the target succeeds. Otherwise, the check fails. The authored content defines what success and failure mean; the formula does not invent consequences.

Context modifiers are applied once, after the attribute/proficiency average:
- Minor favorable circumstance: +5.
- Major favorable circumstance: +10.
- Minor adverse circumstance: -5.
- Major adverse circumstance: -10.
- Combined context modifiers are capped at -15 to +15.
- Only authored, relevant circumstances may modify a check. Do not award a bonus merely because the player repeats an action, selects a particular tone, or possesses unrelated equipment.
- A prerequisite clue, preparation step, or companion contribution may provide a modifier only when the check's content record explicitly identifies it. The same evidence must not be counted twice.

A proficiency of 0 means the character has no developed training in that discipline; it does not mean they are incapable of attempting ordinary tasks. The attribute still contributes. Specialized actions may require a minimum proficiency or a feat, but that requirement must be explicitly authored rather than inferred from a low score.

The acting character performs the check. Do not silently substitute the highest-skilled party member. A companion may assist only when the authored scene identifies that companion, they are present and available, and the assistance is represented by an explicit context modifier or authored alternative. This preserves the distinction between the protagonist's capability and genuine party cooperation.

### Proficiency growth

Proficiency values increase through explicit, one-time learning events, not through passive use counters or repeated checks.

Use these standard awards:
- +1: a meaningful but limited application or discovery that develops an existing understanding.
- +2: a substantial new application, correction, or practical lesson.
- +3: a major instruction, breakthrough, or demonstrated mastery of a new technique.

The content author must identify the proficiency, event ID, amount, and reason the event constitutes learning. A check success, quest completion, journal entry, item reward, or dialogue choice does not automatically award growth. It awards growth only when a separate authored learning event says so.

Each learning event can award its proficiency increase only once, including across save/load and scene re-entry. Repeating the same action, inspecting the same object, retrying a failed check, or defeating the same trivial opponent cannot produce repeated growth. Values are clamped to the character's current proficiency ceiling.

No automatic level advancement is granted by proficiency growth, check success, quest completion, or completion of The Sorn Vault. Level advancement remains a separate metaphysical process and is not required or triggered by the vertical slice.

### Aptitude, feats, and NPC consistency

- Do not implement a separate numeric aptitude modifier in the vertical slice. Character specialization is expressed through starting attributes/proficiencies, authored instruction, and available learning opportunities. This avoids adding a second hidden growth modifier before the system demonstrates a need for one.
- Feats are discrete, authored capabilities. Each feat must define what it enables, its prerequisites, and how it is acquired. A proficiency value may be one prerequisite, but reaching that value does not automatically grant the feat. Do not implement a general feat tree or invent unlisted demo feats.
- NPCs use the same underlying attribute, proficiency, ceiling, and check rules when their capabilities matter to play. Do not build full stat sheets for incidental NPCs unless gameplay requires them.
- Do not introduce combat encounters, combat checks, combat growth awards, or new combat formulas as part of this progression pass. Martial, Guard, Evasion, and Rebuff retain their defined meanings; their practical implementation is deferred to a separately approved combat phase.

## Proficiency definitions

### Observation

**Definition**

Observation is the learned ability to interpret what a character perceives: recognize meaningful patterns, distinguish significant details from incidental ones, connect evidence, identify inconsistencies, and judge what the available evidence does or does not support.

**Attribute relationship**

- **Perception** supports noticing and interpreting subtle sensory or physical details.
- **Intelligence** supports comparing information, reasoning across evidence, and identifying relationships or contradictions.

These are different applications of the same proficiency, not separate proficiencies. The relevant attribute is determined by the task.

**Boundaries**

Observation does not represent simply seeing, hearing, or noticing something; those are primarily matters of Perception. It does not independently provide historical context, practical environmental expertise, magical understanding, or social judgment. Those belong to the relevant proficiency. Observation may contribute to a task involving another proficiency, but must not replace that proficiency's distinct contribution.

**Checks**

An Observation check must ask a specific interpretive question. It may determine whether a character can identify a pattern, infer a plausible relationship, recognize an inconsistency, or understand the limits of the evidence. It must not automatically solve a puzzle or perform the player's investigation. Important evidence remains available without a successful check; the check governs the depth or confidence of its interpretation.

**Growth**

Observation develops through meaningful interpretation and learning from evidence. Repeating the same trivial action must not generate additional progress. A use of Observation is not, by itself, proof that proficiency should increase.

**Potential benefits of improvement**

Greater Observation may enable more nuanced interpretations, recognition of subtler relationships, better identification of uncertainty, and access to specialized techniques or feats when separately justified. It must not become a universal key to optional information or critical-path progression.

### Fieldcraft

**Definition**

Fieldcraft is the practical, learned ability to operate effectively in unfamiliar or challenging environments. It covers understanding terrain, recognizing environmental conditions, preparing for fieldwork, and choosing practical methods to navigate, investigate, and work safely outdoors. It is broader than wilderness survival: it represents the practical competence of someone who knows how to work in the field.

**Attribute relationship**

- **Perception** supports recognizing environmental conditions, hazards, and subtle changes in terrain.
- **Intelligence** supports applying environmental knowledge, planning routes, and evaluating practical options.
- **Agility** supports precise movement through difficult terrain and handling equipment in demanding conditions.
- **Endurance** supports sustained physical effort and tolerating prolonged environmental demands.
- **Strength** supports overcoming physical resistance, moving heavy objects, and handling demanding field equipment.

The relevant attribute depends on the task. These attributes support different aspects of Fieldcraft; they do not create separate versions of the proficiency.

**Boundaries**

Observation interprets what evidence means; Fieldcraft understands what practical environmental conditions mean for action. Historical Knowledge provides context about past events, cultures, and records; Fieldcraft concerns practical knowledge of the environment. Learned Arts concerns understanding and applying magical or otherwise extraordinary principles; Fieldcraft does not independently explain supernatural phenomena. Martial concerns offensive combat technique, while Fieldcraft concerns practical movement and environmental interaction outside that role. Evasion concerns avoiding or escaping hostile attacks, not navigating ordinary terrain or environmental obstacles.

Fieldcraft must not become a catch-all for anything involving the outdoors. A character might recognize a strange footprint through Observation, understand how the terrain affected its formation through Fieldcraft, and determine what creature might have made it through other relevant knowledge.

**Checks**

A Fieldcraft check must answer a practical question: whether a route is viable, what environmental conditions will affect a task, what preparation or equipment is appropriate, how an obstacle can be approached, or what practical consequences may follow from current conditions.

A check must not automatically perform the task for the player. Recognizing a viable route does not mean the character automatically traverses it; identifying a hazard does not necessarily remove it.

Failure must not arbitrarily prevent exploration or critical progression. It may result in a less efficient route, an overlooked precaution, the need for another approach, or less detailed practical guidance. Where possible, the player should still be able to solve the problem through experimentation, equipment, assistance, or another route.

**Growth**

Fieldcraft develops through meaningful practical experience: applying environmental knowledge to unfamiliar conditions, learning from a difficult traversal or field task, discovering a better practical method, applying lessons from one environment to a substantially different one, or receiving instruction that meaningfully expands practical competence.

Repeatedly walking through familiar terrain, inspecting the same object, or performing routine actions must not generate automatic growth. Using Fieldcraft does not automatically mean it should improve; growth should reflect learning, not merely activity.

**Potential benefits of improvement**

Greater Fieldcraft may enable better assessment of difficult terrain and environmental conditions, recognition of subtler practical hazards, more effective preparation and equipment choices, identification of alternative routes or methods, and greater confidence when working in unfamiliar environments. It may support specialized field techniques or feats where justified.

Fieldcraft must not become a mandatory exploration tax. Players should not need a high score to experience ordinary environmental interaction or complete the main route.


### Learned Arts

**Definition**

Learned Arts represents the learned ability to understand and work with structured magical practices. It covers knowledge of magical principles, traditions, techniques, and the practical application of that knowledge. It is the proficiency of someone who has studied, practiced, or otherwise learned how particular forms of magic work.

It includes understanding the principles behind established magical practices, recognizing the structure or purpose of a magical working, applying known magical techniques, adapting familiar techniques to unfamiliar circumstances, identifying limitations and possible consequences, and understanding how different magical traditions approach similar phenomena.

Learned Arts is not simply a measure of how much magic a character possesses. It represents what they have learned to understand and do with magical practices.

**Attribute relationship**

- **Intelligence** supports understanding magical principles, reasoning through complex workings, and adapting techniques.
- **Perception** supports recognizing subtle magical structures, patterns, and changes.
- **Agility** supports executing techniques that require precise physical movements or coordination.
- **Endurance** supports sustaining demanding magical practices when prolonged exertion is involved.

The relevant attribute depends on the task. Understanding a magical mechanism and carefully executing a technique are not necessarily the same kind of check.

**Boundaries**

Observation interprets evidence and patterns; Learned Arts provides the specialized knowledge needed to interpret magical principles. Historical Knowledge establishes historical context for magical traditions, artifacts, and records; Learned Arts concerns understanding and applying the practices themselves. Fieldcraft handles practical environmental knowledge, even when the environment contains unusual phenomena.

Learned Arts does not automatically grant magical power, unlimited access to spells, or the ability to perform every magical tradition. It does not replace the need for appropriate tools, knowledge, training, or other prerequisites established by the game.

A character might recognize that an object behaves unusually through Observation, understand the magical principle responsible through Learned Arts, and discover the object's historical origin through Historical Knowledge.

The game must not imply that every extraordinary event is magical simply because Learned Arts exists. Some strange happenings may have mundane, misunderstood, or deliberately ambiguous explanations.

**Checks**

A Learned Arts check must answer a specialized magical question: what kind of magical principle or practice is involved; how a working functions; what might happen if it is disturbed or altered; whether a known technique can be applied; what limitations or risks should be considered; or whether the character recognizes an opportunity to interact with the phenomenon safely.

A check must not automatically resolve a magical puzzle or grant the character a technique they have never learned. Understanding a magical phenomenon and being capable of manipulating it must remain distinct.

Failure must not hide essential information or make the main progression impossible. It may leave the character uncertain about the underlying principle, prevent a more sophisticated interaction, or require experimentation, assistance, or another approach.

**Growth**

Learned Arts develops through meaningful study and application: studying a magical principle or technique, receiving meaningful instruction, applying an established technique in a new situation, experimenting and learning from the result, comparing different magical practices and recognizing underlying relationships, or applying previously learned magical knowledge in a new way.

Simply encountering magic, witnessing a spell, or repeatedly attempting an unfamiliar technique must not automatically award progress. Growth should reflect increased understanding or practical competence, not merely exposure.

**Potential benefits of improvement**

Greater Learned Arts may enable more sophisticated interpretations of magical phenomena, recognition of subtle structures or interactions, greater ability to adapt established techniques, more reliable or efficient execution of known practices, better understanding of magical limitations and risks, and eligibility for specialized techniques or feats when separately justified.

Improvement should broaden what a character can understand and accomplish without turning Learned Arts into a universal key for every strange occurrence. A high proficiency does not mean the character automatically knows every magical tradition or can solve every magical problem. Mystery must remain possible even for knowledgeable characters.


### Historical Knowledge

**Definition**

Historical Knowledge is the learned understanding of past events, peoples, institutions, cultures, and the records they leave behind. It represents a character's accumulated knowledge of history and their ability to place unfamiliar information within an established historical context.

It includes knowledge of significant historical events and periods; past civilizations, peoples, institutions, and political arrangements; historical customs, traditions, and social structures; artifacts, architecture, symbols, and written records; chronology and the development of ideas or institutions; and the limitations of surviving historical accounts.

Historical Knowledge is more than memorizing dates and names. It is the ability to understand how the past informs the present.

**Attribute relationship**

- **Intelligence** supports recalling, comparing, and contextualizing historical information, including chronology and historical relationships.
- **Perception** supports recognizing physical features, inscriptions, symbols, or construction details that may identify historical material.

Intelligence will usually be the primary attribute, but the task determines the relevant contribution. Recognizing a physical feature and knowing what period it belongs to are distinct capabilities.

**Boundaries**

Observation identifies patterns, inconsistencies, and relationships in available evidence; Historical Knowledge supplies the historical context that gives those findings meaning. Learned Arts concerns understanding and applying magical practices; Historical Knowledge concerns their past development, use, and cultural context. Diplomacy concerns interacting effectively with people; knowing about a historical custom does not automatically mean knowing how to navigate a living social situation. Fieldcraft concerns practical environmental knowledge, not the historical interpretation of a landscape or structure.

Historical Knowledge must not function as an automatic database of every fact in the world. A character's knowledge should remain plausible given their education, experiences, and access to information. It must not automatically establish that a historical account is true. Records may be incomplete, biased, contradictory, or deliberately misleading.

**Checks**

A Historical Knowledge check should answer a contextual question: whether the character recognizes a historical period or tradition; understands the purpose of an institution, custom, or artifact; knows of a relevant historical event, figure, or place; can place a reference or record within its broader context; or understands what is known, disputed, or uncertain about a subject.

A check must not manufacture knowledge that the character could not reasonably possess, nor automatically resolve an investigation simply because the subject has historical significance.

Failure may leave the character without the relevant context, provide only general information, or require research, consultation, or another source. Critical information must remain accessible through other means where it is necessary for progression.

**Growth**

Historical Knowledge develops through meaningful acquisition and synthesis of information: studying historical records or accounts, learning from a knowledgeable teacher or source, examining artifacts and understanding their historical context, connecting previously learned information to new discoveries, comparing different accounts of the same event, or researching an unfamiliar period, people, or institution.

Simply picking up every readable object or repeatedly asking about familiar subjects must not automatically award progress. Growth should represent a meaningful expansion of historical understanding, not the accumulation of arbitrary collectible facts.

**Potential benefits of improvement**

Greater Historical Knowledge may enable recognition of more obscure historical references and traditions, better understanding of the origins and purposes of institutions and customs, more complete contextual interpretations of historical records, greater ability to connect events across different periods, recognition of disputed or incomplete accounts, and eligibility for specialized research techniques or feats when separately justified.

Improvement should expand historical understanding without turning the proficiency into a universal lore unlock. A knowledgeable character should still encounter unfamiliar history, conflicting accounts, and information that requires actual investigation.


### Diplomacy

**Definition**

Diplomacy is the learned ability to communicate effectively in situations where trust, disagreement, competing interests, or social expectations matter. It represents the ability to navigate interpersonal and institutional relationships through communication, tact, negotiation, and an understanding of other people's perspectives.

It includes negotiating and finding compromise; communicating across differences in status, background, or interests; recognizing and responding appropriately to social expectations; presenting arguments in ways others can understand; de-escalating tension; building trust through consistency and respect; and recognizing when cooperation, compromise, or disengagement is the most constructive course.

Diplomacy is not simply friendliness, charm, or telling people what they want to hear. It is the learned ability to handle social situations thoughtfully and effectively, including when interests conflict.

**Attribute relationship**

- **Intelligence** supports understanding competing interests, planning a negotiation, constructing an argument, and anticipating the likely consequences of different approaches.
- **Perception** supports recognizing conversational cues, emotional reactions, shifts in manner, and signs that a particular approach is or is not working.

These attributes contribute to different parts of a social interaction. Recognizing that someone is uncomfortable and knowing how to address that discomfort constructively are related but distinct capabilities.

**Boundaries**

Observation helps a character interpret evidence and patterns, including what they notice about another person's behavior. Diplomacy concerns how they communicate and respond to that person. Historical Knowledge may provide an understanding of a custom or institution, but does not automatically confer the ability to navigate a live social situation. Intelligence supports reasoning and planning, but does not by itself represent interpersonal skill.

Diplomacy does not grant automatic access to another person's motives, secrets, or true feelings. It does not guarantee agreement, forgiveness, cooperation, or trust. It is not a universal persuasion ability: other characters retain their own interests, beliefs, loyalties, boundaries, and agency. Someone may understand a proposal perfectly and still have a legitimate reason to refuse it.

**Checks**

A Diplomacy check must address a specific interpersonal challenge: presenting a proposal in a way that addresses another person's concerns; finding a workable compromise between competing interests; communicating a sensitive point without unnecessarily escalating tension; choosing an appropriate approach in an unfamiliar social situation; establishing enough trust to continue a difficult conversation; or navigating a formal exchange where social expectations matter.

A check should not replace the player's choice of what to say or what position to take. Not every conversation requires a Diplomacy check, and not every dialogue option marked as diplomatic should automatically be treated as one. The player's chosen approach should remain meaningful regardless of proficiency; a check may affect how effectively that approach is delivered or received, but should not routinely lock the most constructive or interesting option behind a score.

Failure may produce a less favorable response, leave a disagreement unresolved, or require the player to try another approach. It should not automatically create hostility or permanently close a relationship unless that consequence is specifically justified by the situation and authored choice.

**Growth**

Diplomacy develops through meaningful social experience: navigating a negotiation with competing interests, learning from a disagreement or failed approach, finding a workable resolution to a difficult interpersonal problem, receiving relevant instruction, applying a learned approach in a substantially different social context, or recognizing and correcting a communication mistake.

Ordinary conversation, speaking to every available character, selecting every friendly response, or repeatedly attempting the same check must not automatically award progress. Growth should represent improved social judgment and communication, not conversation volume.

**Potential benefits of improvement**

Greater Diplomacy may enable more effective negotiation, recognition of nuanced social approaches, better handling of unfamiliar expectations, more constructive de-escalation, and access to specialized social techniques or feats when separately justified.

Improvement must not make every character easier to persuade or guarantee favorable outcomes. Relationships should remain grounded in what characters do, what they value, and what has happened between them—not in a hidden approval meter that can be raised by selecting agreeable dialogue.

**Distinction from Observation**

Observation helps a character understand what they have noticed about another person; Diplomacy helps them decide how to communicate and respond constructively. A character might use Observation to recognize that a witness is withholding something, then use Diplomacy to approach the subject without making the witness defensive. Neither proficiency reveals the truth automatically or guarantees cooperation.

**Design safeguard**

Diplomacy should improve the quality and range of social interaction, not make successful diplomacy a requirement for the best story outcomes. Blunt, unconventional, or unsuccessful conversations can still produce interesting and meaningful narrative consequences.


### Martial

**Definition**

Martial is the learned proficiency in offensive combat technique: the practical ability to use weapons, unarmed techniques, and trained fighting methods effectively against an opponent. It represents combat skill developed through instruction, practice, experience, and the ability to apply technique under pressure.

It includes executing attacks with control and purpose; choosing and applying appropriate offensive techniques; managing reach, timing, and striking distance; exploiting openings; maintaining offensive pressure; and adapting familiar techniques to an opponent's behavior or the immediate demands of a fight.

Martial measures learned offensive competence, not raw physical power, general athleticism, aggression, or a character's willingness to fight.

**Attribute relationship**

- **Strength** supports attacks that depend on force, leverage, or the ability to drive through resistance.
- **Agility** supports speed, coordination, precision, and attacks that depend on controlled movement or timing.
- **Intelligence** may support the deliberate application of a technique when its execution depends on understanding a tactical or mechanical principle.
- **Perception** may support attacks that depend on reading an opponent's movement or recognizing an opening.

The relevant attribute depends on the technique and the situation. Martial is not permanently tied to one attribute, and a character's physical capacity does not substitute for learned technique.

**Boundaries**

Martial concerns offensive technique. Guard concerns defending against incoming attacks through trained defensive action; Evasion concerns avoiding or escaping attacks through movement; Rebuff concerns disrupting, turning aside, or countering an opponent's action. These proficiencies may interact during a fight, but they represent distinct combat capabilities and must not be treated as interchangeable forms of general combat skill.

Strength and Agility describe underlying physical capacities, not the learned ability to fight effectively. Observation may help a character recognize an opponent's pattern or opening, but Martial represents the ability to exploit an opening through offensive technique. Tactical judgment may inform a combat decision, but Martial does not by itself represent broad command, party leadership, or knowledge of every opponent.

Martial does not grant proficiency with every weapon, fighting tradition, or specialized technique automatically. A character's access to particular actions remains subject to the techniques, equipment, training, and other prerequisites established by the game. Nor does high Martial guarantee that an attack will hit, overcome an opponent's defense, or succeed regardless of circumstances.

**Checks and combat application**

Martial should be evaluated when the system needs to determine the effectiveness of a character's learned offensive technique. Its contribution may concern the execution, control, or effectiveness of an attack, or whether the character can apply a known offensive technique in the circumstances.

A Martial check or combat calculation must have a defined relationship to the action being performed. It must not become a generic check for every action taken during combat, and it must not replace the distinct defensive roles of Guard, Evasion, or Rebuff.

The proficiency represents the character's capability, not an automatic victory. Opponent defenses, positioning, equipment, physical attributes, conditions, and the specific action remain relevant according to the combat system. A character should not be granted an unfamiliar technique merely because their Martial proficiency is high.

Outside combat, Martial should not be used as a catch-all for physical intimidation, athletic challenges, or practical tasks that do not involve offensive fighting technique.

**Growth**

Martial develops through meaningful combat learning and practice: applying offensive techniques against varied opponents, learning from a difficult encounter, receiving instruction, refining a technique, adapting a familiar method to a new fighting situation, or demonstrating improved control and judgment under pressure.

Simply initiating attacks, defeating weak opponents repeatedly, or accumulating kills must not automatically award progress. Repetition without meaningful learning is not sufficient. Growth should represent increased offensive competence, not reward combat volume or encourage unnecessary encounters.

**Potential benefits of improvement**

Greater Martial may improve the control, consistency, and effectiveness with which a character applies known offensive techniques. It may support more demanding or specialized techniques, better exploitation of openings, and eligibility for offensive feats when their separate prerequisites are met.

Improvement should not erase the importance of attributes, equipment, positioning, opponent behavior, or player decisions. It should not make every weapon or technique equally familiar to a character, and it must not collapse the distinctions between the four combat proficiencies.

**Design safeguard**

Martial is one part of a character's combat capability, not a complete measure of how dangerous they are. The combat system should preserve meaningful differences between characters who attack effectively, withstand attacks, avoid them, or disrupt an opponent's actions. A character can be highly capable in one of these areas without being equally capable in the others.


### Guard

**Definition**

Guard is the learned proficiency in active defense: the ability to protect oneself or another from an incoming attack by using trained defensive technique, sound positioning, and controlled use of a weapon, shield, or other appropriate means. It represents the skill of meeting or containing an attack rather than simply enduring its effects.

It includes maintaining a defensible stance; positioning a weapon, shield, or body to protect a vulnerable area; absorbing or managing the force of an attack through technique; protecting an ally when circumstances and equipment permit; and recovering a stable defensive position after contact.

Guard is not simply toughness or the ability to survive injury. It is the learned ability to defend deliberately and effectively.

**Attribute relationship**

- **Strength** supports holding a defensive position, managing force, and resisting an opponent's pressure through leverage.
- **Agility** supports timely positioning, coordination, and precise defensive movement.
- **Endurance** may support maintaining defensive effort over a prolonged exchange.
- **Perception** may support recognizing the immediate direction or nature of an incoming attack.
- **Intelligence** may support applying a learned defensive method when timing or technique depends on understanding an opponent's action.

The relevant attribute depends on the defensive action and its demands. Guard is not permanently tied to one attribute.

**Boundaries**

Guard concerns actively defending against an attack. Evasion concerns avoiding or escaping an attack through movement rather than meeting it. Rebuff concerns disrupting or countering an opponent's action. Martial concerns offensive technique. These proficiencies can work together in combat, but they must retain distinct purposes.

Endurance represents the capacity to sustain effort and withstand physical strain; it does not by itself represent the skill to block or manage an attack. Strength may help a character hold a shield or resist force, but raw strength does not replace defensive training. Fieldcraft concerns practical movement and hazards in the environment, not defending against hostile combat actions.

Guard does not guarantee that an attack can be stopped. The character's equipment, position, timing, physical capacity, the nature of the incoming attack, and the opponent's capabilities remain relevant. A character cannot defend with equipment or techniques they do not possess or know how to use.

**Checks and combat application**

Guard should contribute when a character deliberately meets, blocks, braces against, or otherwise contains an incoming attack using a defensive method. Its role must be distinct from calculations for avoiding an attack or disrupting the opponent before the attack resolves.

A Guard check or combat calculation must reflect the defensive action actually available to the character. It should not be applied as a generic defense value to every threat or environmental hazard. Nor should a successful Guard result imply that the character can protect an ally, block an area-wide effect, or stop an overwhelming attack unless the action, equipment, and circumstances support that outcome.

The combat system should make the distinction between reducing or containing an attack and avoiding it legible to the player. Guard should not automatically negate all damage or make defensive play consequence-free.

**Growth**

Guard develops through meaningful defensive experience: learning to manage different kinds of attacks, improving a defensive technique through instruction, recognizing and correcting a defensive mistake, protecting an ally when circumstances demand it, or applying a familiar method against a substantially different opponent or attack.

Repeatedly allowing weak attacks to be blocked, holding a defensive action without meaningful pressure, or grinding against harmless opponents must not automatically award progress. Growth should reflect improved defensive judgment and technique, not simply the number of attacks received.

**Potential benefits of improvement**

Greater Guard may improve the consistency and effectiveness of known defensive methods, allow more demanding attacks to be managed, improve the character's ability to maintain a defensive position, and support specialized defensive techniques or feats when separately justified.

Improvement must not make a character impervious to attacks or erase the value of equipment, attributes, positioning, timing, and player decisions. A highly skilled defender can still be outmatched, surprised, poorly positioned, or forced to choose which threat to address.

**Design safeguard**

Guard should represent deliberate defense, not passive durability. The combat system must preserve a meaningful distinction between a character who can take a great deal of punishment and one who knows how to prevent or manage an incoming attack.


### Evasion

**Definition**

Evasion is the learned proficiency in avoiding or escaping hostile attacks through movement, timing, and spatial awareness. It represents the ability to recognize an immediate threat and move in a way that prevents the attack from connecting or reduces the chance of being caught by it.

It includes moving clear of an incoming strike; using footwork, balance, and timing to avoid an attack; changing position to make an opponent's aim or approach ineffective; recovering from a dodge without losing control; and escaping immediate danger when movement offers a viable response.

Evasion is not simply speed, agility, or the ability to move quickly. It is the learned ability to move defensively and deliberately under threat.

**Attribute relationship**

- **Agility** supports speed, coordination, balance, and precise movement needed to avoid an attack.
- **Perception** supports recognizing an incoming threat, reading movement, and judging when and where to move.
- **Intelligence** may support anticipating an attack when the character can interpret a familiar pattern or tactical setup.
- **Endurance** may support repeated or sustained evasive movement when a prolonged exchange places physical demands on the character.

The relevant attribute depends on the action and circumstances. Agility will often be important, but Evasion is not permanently tied to it.

**Boundaries**

Evasion concerns avoiding or escaping an attack through movement. Guard concerns meeting or containing an attack through active defense. Rebuff concerns disrupting or countering an opponent's action. Martial concerns offensive technique. These proficiencies may interact, but they must not become interchangeable measures of general combat competence.

Agility represents underlying physical coordination and movement capacity; it does not by itself represent trained defensive timing or judgment. Fieldcraft concerns navigating terrain and environmental obstacles, not avoiding hostile attacks. Observation may help interpret an opponent's patterns, but Evasion represents the ability to act on an immediate threat through defensive movement.

Evasion does not guarantee that a character can avoid every attack. Available space, terrain, movement restrictions, attack coverage, timing, physical condition, and the opponent's capabilities remain relevant. An attack that covers an area, limits escape routes, or catches a character without room to move may not be avoidable through ordinary evasive action.

**Checks and combat application**

Evasion should contribute when a character attempts to avoid an incoming attack through movement, footwork, timing, or a change of position. Its role must remain distinct from blocking or containing the attack with Guard, and from disrupting the opponent's action with Rebuff.

An Evasion check or combat calculation must reflect whether movement is a plausible response to the particular threat. It should not be used as a universal defense against every attack, hazard, restraint, or environmental effect. Nor should a successful Evasion result imply that the character can move through impassable terrain, evade an attack with unavoidable coverage, or escape a position with no viable route.

When an evasive action succeeds, its consequences should follow the combat rules and the actual movement performed. Avoiding an attack may change position or expose the character to a different threat; it should not automatically grant an offensive advantage unless a separate rule or technique provides one.

**Growth**

Evasion develops through meaningful defensive movement and learning: responding to varied attacks, improving footwork or timing through instruction, learning from a failed dodge, adapting movement to a different opponent or environment, and applying evasive technique while managing space and other immediate threats.

Repeatedly dodging harmless attacks, moving without pressure, or grinding against predictable weak opponents must not automatically award progress. Growth should reflect better timing, judgment, and control under threat rather than movement volume.

**Potential benefits of improvement**

Greater Evasion may improve the consistency and effectiveness of defensive movement, help a character respond to more demanding or varied attacks, and support specialized movement techniques or feats when separately justified.

Improvement must not make a character untouchable or eliminate the importance of available space, positioning, physical capacity, equipment, attack coverage, and player decisions. A skilled evasive fighter can still be cornered, surprised, exhausted, or confronted with an attack that cannot reasonably be avoided.

**Design safeguard**

Evasion should be an active defensive choice with meaningful spatial and tactical consequences, not a passive chance to ignore attacks. The combat system should preserve a clear distinction between avoiding an attack, meeting it with a defense, and disrupting it before it can be completed.


### Rebuff

**Definition**

Rebuff is the learned proficiency in disrupting, deflecting, or countering an opponent's action through timely and purposeful intervention. It represents the ability to recognize an opponent's commitment and interfere with the action before it can be completed, using a trained response, controlled contact, or a tactical interruption.

It includes deflecting an opponent's weapon or limb away from its intended path; interrupting a committed attack; breaking an opponent's rhythm or control; creating an opening by disrupting an action; and applying trained countering methods when an opponent exposes an opportunity.

Rebuff is not simply aggression, reflex speed, or the ability to overpower an opponent. It is the learned ability to interfere with an opponent's action at the right moment and in an effective way.

**Attribute relationship**

- **Perception** supports recognizing an opponent's commitment, identifying the moment an action can be disrupted, and reading immediate changes in movement.
- **Agility** supports the timing, coordination, and precision needed to intervene effectively.
- **Strength** supports physical techniques that require leverage, force, or the ability to displace an opponent's weapon or body.
- **Intelligence** may support recognizing a tactical pattern or selecting an appropriate counter to a familiar action.

The relevant attribute depends on the technique and situation. Rebuff is not permanently tied to one attribute; the same proficiency may involve different physical or tactical demands depending on how the character disrupts an opponent.

**Boundaries**

Rebuff concerns disrupting or countering an opponent's action before it is completed. Guard concerns meeting or containing an incoming attack through active defense. Evasion concerns avoiding an attack through movement. Martial concerns executing offensive techniques. These proficiencies can interact, but Rebuff must retain its specific role as an intervention against an opponent's action.

Observation may help a character recognize a pattern or opening, but Rebuff represents the trained ability to act on that opportunity. Agility and Perception contribute underlying capacities, but do not independently provide the learned timing and technique. Rebuff is not a general interruption proficiency for conversations, environmental events, or non-combat activities.

Rebuff does not guarantee that every action can be interrupted. The opponent's action, timing, relative capability, distance, equipment, and circumstances determine whether an intervention is possible. An action that is already complete, too powerful to displace, outside the character's reach, or otherwise not meaningfully interruptible cannot be countered merely because the character has high Rebuff.

**Checks and combat application**

Rebuff should contribute when a character attempts to interfere with an opponent's action through a trained counter, deflection, interruption, or other deliberate disruption. Its use must be tied to an identifiable opportunity and an action that can plausibly be disrupted.

A Rebuff check or combat calculation must remain distinct from defending against an attack that is already resolving. If the character meets an incoming attack as it arrives, that is generally Guard; if they move clear of it, that is Evasion. If they act to disrupt the opponent's committed action before it completes, that is Rebuff. The precise classification should follow the action's intended function, not simply the animation or weapon used.

A successful Rebuff should have an authored and mechanically clear consequence, such as disrupting the action, changing its timing, creating a temporary opening, or forcing the opponent to recover, as appropriate to the combat rules. It should not automatically grant a free attack, stun every opponent, or cancel actions that the system has not defined as interruptible.

**Growth**

Rebuff develops through meaningful experience in disrupting opponents: recognizing and exploiting a genuine opening, learning from a mistimed or ineffective counter, receiving instruction in a countering technique, adapting a response to a different kind of attack, or successfully applying a learned method under unfamiliar pressure.

Repeatedly attempting to interrupt harmless or predictable actions, farming weak opponents, or triggering the same counter without meaningful learning must not automatically award progress. Growth should represent improved timing, judgment, and execution rather than the number of interruptions attempted.

**Potential benefits of improvement**

Greater Rebuff may improve the reliability and effectiveness of known disruption techniques, allow a character to respond to more demanding or varied openings, and support specialized countering or interruption techniques and feats when separately justified.

Improvement must not make every opponent interruptible or turn Rebuff into a universal answer to combat threats. Opponent capability, action commitment, timing, range, equipment, and the player's decision to attempt an intervention must remain meaningful.

**Design safeguard**

Rebuff should create opportunities by disrupting an opponent's action, not replace Guard or Evasion as a general defensive statistic. Its distinctive value is the ability to change what an opponent is able to do in the moment. The combat system should make that opportunity, its risk, and its consequence understandable to the player.

---

## Remaining proficiencies

All nine proficiencies have working definitions. The vertical-slice integration audit is recorded in Section 10.1 of `docs/08_Vertical_Slice_Quest_Log_and_Dialogue_v0.5.md`. The next phase is implementation planning for the approved non-combat checks, proficiency growth, and relationship events. Combat-specific integration remains deferred.
