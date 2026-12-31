# Combat System Specification (Superseded)

> **SUPERSEDED — NOT CURRENT DESIGN OR IMPLEMENTATION AUTHORITY**
>
> This historical specification is superseded by the [Encounter System Framework](22_Encounter_System_Framework.md). The encounter framework is the current design authority for how dangerous and consequential situations are structured and resolved. The real-time party-combat model, formulas, archetypes, and implementation requirements below are retained for historical reference only and should not be used as current requirements.


**Document ID:** VM-COMBAT-11  
**Version:** 0.1  
**Status:** Superseded by docs/22_Encounter_System_Framework.md; retained for historical reference only  
**Scope:** Real-time lead-controlled party combat for the first playable slice

## 1. Design contract

- Real-time combat; player directly controls the lead character.
- Companions perform basic attacks autonomously and use special abilities only when ordered.
- Command mode fully pauses simulation and switches to an elevated battlefield view. The player can issue or replace one active order per companion, then resume.
- Core encounter loop: **Identify → Break → Exploit**.
- No grid, stamina bar, player stagger meter, elemental-resistance matrix, or autonomous companion item use in this baseline.
- All combat simulation (AI, movement, cooldowns, projectiles, status effects and damage-over-time) freezes in command mode.

## 2. Progression integration

Use the existing progression model:

- **Level:** raises underlying capability and the ceiling for trained proficiency. Advancement is rare and is not awarded automatically by quests or individual encounters.
- **Attributes:** broad innate capability.
- **Proficiency:** learned competence, independently developed up to a level-based ceiling.
- **Feats:** specialized techniques or capability changes; not a substitute for proficiency.

### 2.1 Attributes

Use a provisional 0–100 attribute scale.

| Attribute | Combat use |
|---|---|
| Strength | Physical damage and heavy-weapon impact |
| Agility | Movement and evade distance/responsiveness |
| Endurance | Health and resistance to guard break/interruption |
| Intelligence | Magical action effectiveness |
| Perception | Awareness and target/opportunity recognition |

These attributes should retain non-combat uses in exploration and dialogue. Do not add Attack, Defense, Evasion, Accuracy, or Critical attributes.

### 2.2 Level scaling and proficiency ceiling

Effective attribute:

`effectiveAttribute = baseAttribute * (1 + 0.01 * (level - 1))`

Provisional proficiency ceiling:

| Level | Maximum proficiency |
|---:|---:|
| 1–4 | 30 |
| 5–9 | 45 |
| 10–14 | 60 |
| 15–19 | 75 |
| 20–24 | 90 |
| 25+ | 100 |

Level does not grant proficiency automatically. It permits further development.

### 2.3 Combat proficiencies

All use the shared 0–100 proficiency scale and level ceiling.

| Proficiency | Governs |
|---|---|
| Martial | Weapon attacks and weapon techniques |
| Guard | Maintaining guard and resisting guard break |
| Evasion | Dodge movement efficiency and recovery |
| Rebuff | Redirecting attacks during the weapon-glint window |
| Learned Arts | Magical attacks and techniques |

These are proposed additions to the proficiency catalogue. Diplomacy is not Rebuff: social reading may thematically inform Corren's technique, but physical redirection is a trained combat discipline.

## 3. Character combat calculations

### 3.1 Action rating and damage

For physical weapon actions:

`rating = 0.5 * effectiveRelevantAttribute + 0.5 * relevantProficiency`

`damage = baseDamage * (0.75 + 0.005 * rating)`

For ordinary physical attacks, use Strength + Martial. For magical actions, use Intelligence + Learned Arts unless the action definition specifies another attribute/proficiency pair.

This produces a 0.75–1.25 damage multiplier over the 0–100 rating range. Apply target armor/mitigation after this calculation. Do not multiply attribute and proficiency bonuses together.

### 3.2 Health

`maxHealth = 100 + 2 * (effectiveEndurance - 50)`

Clamp maxHealth to a minimum of 1. Example: Endurance 30 = 60 HP; 50 = 100 HP; 70 = 140 HP.

### 3.3 Equipment mitigation

Armor provides damage reduction, not a new attribute.

| Protection class | Damage reduction |
|---|---:|
| Clothing / minimal | 0–5% |
| Light armor | 10–15% |
| Medium armor | 20–25% |
| Heavy armor | 30–35% |

Use a specific value per equipment item within its class range. Apply armor reduction after action damage and before health loss.

## 4. Player defenses

The same defense input invokes a character-specific action. No shared timing minigame.

### 4.1 Ilyra — Evade

- Press defense + direction to initiate a short directional dodge.
- Invulnerability frames: **0.20 s** starting at dodge initiation (prototype value).
- The primary benefit is moving clear of the attack's damage window; i-frames are a safety margin, not the whole defense.
- Agility influences dodge distance and movement responsiveness.
- Evasion proficiency may improve movement efficiency and recovery; it does not extend i-frames in the initial implementation.
- Evade contributes **0 stability damage**.
- A dodge that fails to clear the damage area can still be hit when its i-frames end.

### 4.2 Tamsin — Block / Brace

- Hold defense to enter/maintain guard. No timing input.
- All ordinary attacks are blockable and have their damage reduced while guard is active.
- Initial mitigation: **50%** when guard is raised but not yet fully set.
- If guard has been established for at least **0.35 s** before impact, block reduces damage to **0**.
- Blocking contributes **10 stability damage** by default.
- Incoming attack impact is compared against guard resistance. If impact exceeds resistance, Tamsin is knocked out of guard and enters a **0.75 s** guard-recovery lockout; guard cannot be re-enabled during this period.
- Guard resistance is derived from Endurance, Guard proficiency and equipment guard rating. Suggested prototype formula: `guardResistance = 20 + 0.5 * effectiveEndurance + 0.5 * GuardProficiency + equipmentGuard`.
- A guard break does not make the triggering attack unblockable: apply the block mitigation first, then trigger the break.
- Story-specific attacks may override these rules.

### 4.3 Corren — Rebuff

- Press defense to attempt a timed redirection.
- A brief, deliberate **weapon glint** on the attacker marks the valid timing window. The effect belongs to the weapon/claw/magical focus and must remain readable in dark environments.
- Initial timing window: **0.18 s**. Rebuff proficiency may increase it, capped at **0.23 s**.
- A successful rebuff redirects the attack and contributes **25 stability damage** by default.
- A mistimed rebuff takes the full incoming attack; no stability damage is dealt.
- Rebuff can be attempted against **any non-AOE attack**, regardless of enemy size or species. This is attemptability, not guaranteed interruption: enemy disruption resistance determines how much the enemy is affected.
- AOE attacks have no weapon-glint cue and cannot be rebuffed. Use positioning, evade, or appropriate guard response.

## 5. Enemy stability and Broken state

- Standard enemy stability: **100**.
- Stability damage is accumulated from attacks and successful defensive interactions.
- When stability reaches 0, enter **Broken**.
- Broken duration: **3.0 s**.
- While Broken, enemy cannot initiate attacks and receives **1.5x incoming damage**.
- At the end of Broken, stability resets to **100**.
- Stability does not regenerate during active engagement. If the enemy has not taken or dealt damage for **4.0 s**, stability regenerates at **20 points/s** until full.
- Enemy-specific susceptibility multiplies incoming stability damage.

### 5.1 Starting stability damage

| Interaction | Base stability damage |
|---|---:|
| Ordinary basic attack | 5 |
| Attack exploiting a defined weakness | 15 |
| Tamsin successful block | 10 |
| Corren successful rebuff | 25 |
| Special ability | 10–25, set per action |

Enemy susceptibility multiplier is applied after base stability damage. Values are initial tuning targets.

## 6. Companion behavior

- Basic attacks are autonomous. Companion special abilities are player-directed only.
- Normal behavior: select an enemy near the lead, approach, attack, and retain the target until it is defeated or invalid.
- If the target becomes invalid, select another nearby enemy.
- One active player order per companion; a new order replaces the previous order. No order queue.
- Orders: select companion → select action → select target → confirm. If target dies or becomes invalid, companion returns to autonomous behavior.
- Basic self-preservation may temporarily override an order: evade clearly telegraphed area attacks, guard particularly dangerous attacks where appropriate, and avoid persistent environmental hazards. Resume the order when safe and still valid.
- Companions do not autonomously use special abilities or consumables.

## 7. Protagonist starting profiles

Illustrative tuning profiles only; not approved character canon. Attribute values are on the 0–100 scale.

| Attribute | Ilyra | Tamsin | Corren |
|---|---:|---:|---:|
| Strength | 38 | 65 | 42 |
| Agility | 65 | 38 | 52 |
| Endurance | 42 | 72 | 45 |
| Intelligence | 58 | 40 | 62 |
| Perception | 68 | 48 | 65 |

Starting proficiencies should express their histories and roles: Ilyra favors Martial/Evasion, Tamsin Martial/Guard, Corren Martial/Rebuff. These are tendencies, not class locks.

## 8. Enemy archetypes for prototype encounters

The following three archetypes exercise different parts of the combat loop. Values are prototype encounter data, not lore constraints. Enemy damage is listed as base damage before player armor/defense mitigation.

### 8.1 Quick Skirmisher — mobility and commitment

| Property | Value |
|---|---:|
| Health | 90 |
| Stability | 100 |
| Armor reduction | 0% |
| Stability susceptibility | 1.0x |
| Basic attack | 12 base damage; 5 stability |
| Committed lunge | 18 base damage; impact 18; single-target; rebuffable |
| Recovery after missed lunge | 1.2 s |

Behavior: circle/approach, use quick attacks, periodically commit to a lunge. The lunge has a clear wind-up and weapon glint. A missed lunge creates a punish opportunity. High movement speed; low durability. Designed to reward Ilyra's repositioning and Corren's timing.

### 8.2 Armored Bulwark — physical resistance and blunt weakness

| Property | Value |
|---|---:|
| Health | 180 |
| Stability | 120 |
| Armor reduction | 25% |
| Stability susceptibility: slash | 0.75x |
| Stability susceptibility: blunt | 1.5x |
| Stability susceptibility: successful rebuff | 1.0x |
| Basic heavy swing | 22 base damage; impact 35; single-target; rebuffable |
| Guard-splitting overhead | 30 base damage; impact 55; single-target; rebuffable |

Behavior: slow approach, heavy committed attacks, long recovery after overhead. All attacks remain blockable, but impact 55 is likely to break a lightly developed guard. Blunt attacks are the intended stability weakness. A successful rebuff still works but does not automatically interrupt the Bulwark; apply its susceptibility and interruption threshold.

### 8.3 Spell Channeler — concentration and interruption

| Property | Value |
|---|---:|
| Health | 110 |
| Stability | 100 |
| Armor reduction | 5% |
| Stability susceptibility: physical | 0.8x |
| Stability susceptibility: Learned Arts | 1.5x |
| Basic bolt | 16 base damage; impact 12; single-target projectile; rebuffable |
| Charged burst | 24 base damage; impact 25; AOE; not rebuffable |
| Channel interrupt threshold | 20 stability damage within 1.0 s |

Behavior: maintain distance and channel ranged attacks. The basic bolt has a visible projectile and glint cue at the point it becomes redirectable; it can be rebuffed. The charged burst is telegraphed as an area attack, has no glint, and must be avoided or mitigated by positioning/appropriate defense. Reaching the channel interrupt threshold interrupts the current cast and briefly exposes the Channeler.

## 9. Attack data contract

Each enemy attack should expose:

- `baseDamage`
- `impact` (used against guard resistance)
- `attackShape` (`single_target` or `aoe`)
- `rebuffable` (false for AOE; true for eligible non-AOE attacks)
- `stabilityDamage`
- `windupDuration`
- `activeDuration`
- `recoveryDuration`
- `glintWindowStart` and `glintWindowDuration` for rebuffable attacks
- `damageArea` / collision definition
- Optional target susceptibility and interruption threshold

Separate an attack's **rebuffability** from its **disruption effect**. Corren may attempt any non-AOE attack; the enemy may resist interruption without invalidating the successful redirection.

## 10. Prototype acceptance tests

1. Command mode freezes all combat simulation and changes to the elevated view; resuming restores the same simulation state.
2. Each companion executes one order; replacing an order cancels the previous one.
3. Ilyra's evade moves her out of a damage area when correctly directed; i-frames cover the initial 0.20 s; evade adds no stability damage.
4. Tamsin's guard always reduces blockable attack damage; a guard established for 0.35 s prevents damage; impact above guard resistance breaks guard and starts the 0.75 s lockout.
5. Corren can attempt rebuff against every non-AOE attack; the glint identifies the 0.18–0.23 s window; mistiming takes full damage; success adds 25 stability before susceptibility.
6. AOE attacks cannot be rebuffed and do not display the glint cue.
7. Enemy stability reaches Broken at zero; Broken lasts 3.0 s and applies 1.5x incoming damage.
8. Skirmisher, Bulwark and Channeler each create a distinct tactical response and can be defeated using the Identify → Break → Exploit loop.
9. Attributes, proficiency, equipment and level calculations are independently testable; no hidden second scaling pass is applied.

## 11. Balance and implementation notes

- All numerical values in this document are prototype starting values and require playtesting.
- Do not silently add combat-only attributes. If a required calculation cannot be represented by the listed attributes, proficiency, equipment or per-attack data, record the gap for owner review.
- Avoid multiplicative stacking of level, attributes, proficiency and equipment. Apply the formulas in the order specified.
- Feats may add or modify actions, but should not bypass the core rules without an explicit feat definition.
- This document supplements the progression philosophy; it does not finalize the metaphysics or global advancement probability model.
