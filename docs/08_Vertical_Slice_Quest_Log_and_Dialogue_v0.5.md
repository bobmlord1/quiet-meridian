<PARSED TEXT FOR PAGE: 1 / 31>
                                                                  THE VEYR MARCH | REGIONAL DESIGN PACKAGE




First Vertical Slice — Quest Log and
Dialogue Script
Document ID: VM-QUEST-08
Version: 0.5
Status: Multi-pass dialogue audit completed across authored and runtime content; proficiency and relationship-event audits retained; runtime parity defects recorded
Lead protagonist: Ilyra Dairn
Required endpoint: First Nave reveal in The Sorn Vault, Layer One


Dialogue pass v0.5 and repository-wide audit — Editorial note
This v0.5 pass reviews dialogue for first-read comprehension, natural spoken rhythm, clear physical
referents, consistent character voice, grammatical correctness, and continuity between spoken lines and
gameplay. It preserves the quest graph, branch structure, named-character budget, and demo endpoint
except where a specific continuity correction is recorded. Section 10.1 adds the subsequent proficiency
integration audit: stable check IDs, evaluated success/failure outcomes, non-blocking recovery, and one
persistent context flag. It supplements the dialogue pass without adding a quest or changing the critical
route. The pass also replaces unexplained field jargon and vague instructions with concrete actions the
player can understand.
The pass removes lines that sounded like polished slogans rather than spontaneous speech; clarifies who
or what a line refers to; reduces repeated abstract phrasing; and gives characters more concrete reasons
to say what they say. The high-fantasy tone and restrained JRPG warmth remain unchanged.

1. Scope
This document defines the quest sequence, objectives, dialogue choices, gates, state changes, and
recovery behavior for the first playable vertical slice. It covers Ilyra's Shale Vault prologue, arrival in
Inverraigh, the compact regional sandbox, and the first The Sorn Vault expedition.
The slice uses no more than 23 bespoke named characters. Ambient citizens are non-persistent filler and
are not quest actors.
Estimated first-playthrough duration: 2.5–4 hours depending on optional exploration and dialogue.

2. Dialogue design standard
The desired feel combines grounded heroic-fantasy characterization with a light JRPG warmth layer:
expressive party chemistry, memorable but believable eccentricities, playful local customs, sincere
wonder, and emotional openness. The high-fantasy world, divine distance, ancient mystery, and serious
consequences remain intact.
Use broad tonal qualities associated with Fallout 3 (distinctive local voices and memorable encounters),
The Outer Worlds (institutional friction and dry situational humor), classic CRPGs (compact branching
dialogue and consequential checks), and the warmer adventure/party chemistry of Dragon Quest, Breath
of Fire IV, and Persona 4. These are reference points, not templates. All dialogue and scenes must be
original.
Do not make every character witty or every encounter whimsical. Humor should arise from personality,
affection, practical inconvenience, or local custom. Never undercut grief, fear, injury, a serious reveal, or


                                        WORKING DESIGN DOCUMENT • 1
<PARSED TEXT FOR PAGE: 2 / 31>
                                                              THE VEYR MARCH | REGIONAL DESIGN PACKAGE


a character's vulnerability with a throwaway gag. Do not use contemporary internet slang or self-aware
game jokes.
Do not present every dialogue option as a moral alignment choice. Include curious, practical, skeptical,
playful, blunt, professionally informed, and vulnerable responses. Skill checks reward preparation and
specialization without being mandatory for critical progress.

3. Global quest-state flags
 Flag                      Type                       Initial value             Purpose

                                                                                Ilyra's approach in the
 PROLOGUE_TONE             enum                       unset
                                                                                Shale Vault

                                                                                Preserved, scarred, or
 VAULT_PANEL_STATE         enum                       unset                     PRESERVED or SCARRED only

 SIVE_RAPPORT              enum                       unset                     Rival-scholar relationship

 WAYFINDER_HAS_PATTER                                                           Ilyra carries the pattern
                           bool                       false
 N                                                                              copy

                                                                                ARRIVAL, ALERT,
 TOWN_STATE                enum                       ARRIVAL
                                                                                INVESTIGATING

 TAMSIN_RAPPORT            int                        0                         Ilyra–Tamsin relationship value (0–100)

 CORREN_RAPPORT            int                        0                         Ilyra–Corren relationship value (0–100)

 CORREN_JOINT_PROPOSAL_PREPARED bool                   false                     Prior Diplomacy check support for CV-03

 PARTY_TAMSIN_JOINED       bool                       false                     Companion availability

 PARTY_CORREN_JOINED       bool                       false                     Companion availability

 CHOIR_ACCESS_GRANTED      bool                       false                     Opens the first layer

 LYSA_TRUST                enum                       unset                     Optional local outcome

                                                                                DOCUMENTED, ERASED,
 GREY_MARKS                enum                       unset
                                                                                WATCH

                                                                                RESONANCE, CLOSED,
 EDRIC_REPORT              enum                       unset
                                                                                PATTERN

                                                                                PRACTICAL, ANOMALY,
 FERRY_REPORT              enum                       unset
                                                                                WITNESS

                                                                                RESPECTED,
 PILGRIM_MARK              enum                       unset                     DOCUMENTED,
                                                                                QUESTIONED




                                      WORKING DESIGN DOCUMENT • 2
<PARSED TEXT FOR PAGE: 3 / 31>
                                                     THE VEYR MARCH | REGIONAL DESIGN PACKAGE



                                                                     Sets the distant
ALDERMERE_VISIBLE       bool                 false                   manifestation reveal at
                                                                     the Overlook

                                                                     Records completion of the
ALDERMERE_SEEN          bool                 false
                                                                     first resident encounter

ALDERMERE_MIRA_MET      bool                 false                   Records meeting Mira

ALDERMERE_ORIN_MET      bool                 false                   Records meeting Orin

ALDERMERE_DALEN_MET     bool                 false                   Records meeting Dalen

                                                                     MAELIN, SERA, or
ALDERMERE_REPORT        enum                 unset
                                                                     CORREN

                                                                     Local scene state: guarded
ORIN_GUARD              enum                 GUARDED                 GUARDED or LOWERED

HARL_TRUST              enum                 unset                   WATCH or unset

                                                                     COPIED, RESTRICTED, or
REGISTER_ACCESS         enum                 unset
                                                                     COPIED, RESTRICTED, or SHARED

NESSA_MET               bool                 false                   Records first completed conversation with Nessa

INTERIM_PLAN            enum                 unset                   SECURE, CHARTER, EXPEDITION, or JOINT

CHOIR_FIRST_NAVE_SEEN   bool                 false                   Demo ending condition

HC_MISALIGNED_WALL_SEEN  bool                 false                   Prevents repeating the optional Misaligned Room interpretation

                                                                     Marks vertical-slice
DEMO_COMPLETE           bool                 false
                                                                     completion

                                                                     Prevents repeating the
CAMP_MEAL_SCENE_SEEN    bool                 false                   prologue camp-meal
                                                                     banter

                                                                     Records the optional Dust
CHALK_MITE_OBSERVED     bool                 false                   Gallery chalk-mite
                                                                     encounter

                                                                     Prevents repeating Bram's
BRAM_STEW_SCENE_SEEN    bool                 false
                                                                     house-special scene

                                                                     Prevents repeating the
MARKET_RUMOR_SCENE_S
                        bool                 false                   ambient fountain-rumor
EEN
                                                                     vignette

                                                                     Prevents repeating the
CV03_PARTY_BANTER_SEE
                        bool                 false                   post-meeting party walk
N
                                                                     conversation

BARLEYFOLD_LATCH_REPA                                                Records the optional bell-
                        bool                 false
IRED                                                                 goat fence/latch repair




                               WORKING DESIGN DOCUMENT • 3
<PARSED TEXT FOR PAGE: 4 / 31>
                                                                        THE VEYR MARCH | REGIONAL DESIGN PACKAGE



                                                                                        Prevents repeating the
 ALDERMERE_DOMESTIC_SC
                               bool                           false                     first household banter in
 ENE_SEEN
                                                                                        Muirneth

                                                                                        Prevents repeating Harl's
 BELLFINCH_SCENE_SEEN          bool                           false                     optional bellfinch
                                                                                        conversation

 EDRIC_RITUAL_SCENE_SEE                                                                 Prevents repeating Edric's
                               bool                           false
 N                                                                                      maintenance exchange

                                                                                        Prevents repeating the
 JORY_BANTER_SCENE_SEEN        bool                           false
                                                                                        ferry banter

                                                                                        Prevents repeating the
 NESSA_CUSTOM_SCENE_SE
                               bool                           false                     Three-Stone Rise custom
 EN
                                                                                        conversation

                                                                                        Prevents repeating the
 HC_ECHO_SCENE_SEEN            bool                           false                     Resonant Gallery echo
                                                                                        exchange

                                                                                        Prevents repeating the
 HC_NOTEBOOK_BANTER_S
                               bool                           false                     Split Passage notebook
 EEN
                                                                                        exchange



Relationship values should be bounded and used for dialogue nuance, not as a hidden approval meter
that blocks the central story.

Additional state definitions used by the authored scenes: `INTERIM_PLAN` is an enum with `SECURE`, `CHARTER`, `EXPEDITION`, and `JOINT`; `NESSA_MET` is a boolean set after Ilyra completes a conversation with Nessa at the Old Shrine or Three-Stone Rise. `ORIN_GUARD` initializes to `GUARDED` when BF-02 begins and each of its three choices sets it explicitly. `VAULT_PANEL_STATE` has only two values: `PRESERVED` and `SCARRED`; no authored path produces `UNSTABLE`.

4. Main quest flow
  PRO-01 Field Measure
   -> PRO-02 The Door That Waited
   -> PRO-03 Three Notes in Stone
   -> CV-01 A Room at the Wayfarer's Rest
   -> CV-02 The Unheard Tremor
   -> CV-03 Three Claims, One Door
   -> BF-01 A Field Out of Season (optional)
   -> BF-02 The House Beyond the Furrows (optional; requires Muirneth manifestation)
   -> GO-01 Marks in the Grey (optional)
   -> GO-02 A Bell Without a Rope (optional)
   -> SM-01 The Ferry That Returned (optional)
   -> SU-01 The Pilgrim's Measure (optional)
   -> CV-04 The Missing Register (optional)
   -> HC-01 The First Note
   -> HC-02 A Room Remembered
   -> DEMO COMPLETE

The optional quests can be completed in any order after CV-03, subject to their local unlock conditions.
BF-02 requires the Muirneth manifestation to have appeared. None is required to access HC-01.
Completing them adds context and dialogue but does not change the core resolution of the first
expedition.



                                            WORKING DESIGN DOCUMENT • 4
<PARSED TEXT FOR PAGE: 5 / 31>
                                                                    THE VEYR MARCH | REGIONAL DESIGN PACKAGE


5. Prologue quests

PRO-01 — Field Measure
Type: Main / Prologue
Start: Vessa Rell at Shale Vault camp
Objectives: Speak with Vessa; prepare for entry; speak with Kael or inspect supplies; acknowledge Sive's challenge;
enter the Broken Stair.
Reward: Basic field supplies; PROLOGUE_TONE set.
#### Dialogue: Vessa Rell
Vessa: "Before we go in, what do you think we will find? Not what you hope we will find. Hope is fine. It
just will not keep a ceiling from falling on us."
Player choices:
1. [Curious] "A structure older than the local records, with a feature no one has properly described."
Vessa: "Good. You have separated what we know from what we are guessing. Keep doing that."
Outcome: PROLOGUE_TONE = CURIOUS.
2. [Cautious] "Loose stone, stale air, and a dozen reasons to keep the expedition short."
Vessa: "Fair enough. If the stone looks unsafe, we leave and come back with better equipment. The ruin
can wait. We may not get a second chance."
Outcome: PROLOGUE_TONE = CAUTIOUS.
3. [Competitive] "A chance to prove the Collegium has been ignoring the wrong site."
Vessa: "Then bring back something they cannot dismiss. They have heard plenty of arguments already."
Outcome: PROLOGUE_TONE = COMPETITIVE.
4. [Joke] "I expect a comfortable chair and a very cooperative inscription."
Vessa: "Then we have brought the wrong expedition."
Outcome: PROLOGUE_TONE = CURIOUS.
Vessa follow-up: "Take the surface kit: the soft brush, the hand-lamp, and the field paper. Clear loose
dust with the brush, then use the lamp to bring out any marks. Do not scrape the panel or press anything
against it until we know how delicate the surface is. Sketch the marks on the field paper instead."
#### Dialogue: Kael Dorn
Kael: "Rope, lamp oil, food. All packed. I checked Sive's bag too. Three books for a one-day trip. Either
they expect to be bored or they plan to read us all to sleep."
Player choices:
5. "You expect trouble?"
Kael: "I expect old stairs, loose stones, and at least one person who says, ‘I can reach that.’ That is usually
when my day gets difficult."
6. "What should I watch for?"
Kael: "Watch your footing, mind the air, and do not take shortcuts. A shortcut in a ruin is usually just a
quicker way to get stuck."
7. "You don't sound impressed by scholarship."




                                          WORKING DESIGN DOCUMENT • 5
<PARSED TEXT FOR PAGE: 6 / 31>
                                                                   THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Kael: "I like scholars. I just wish more of them remembered that a brilliant theory is no use in the dark.
Bring a spare lamp."
#### Dialogue: Sive Marr
Sive: "Vessa will probably ask you to inspect the panel first. She trusts a careful hand. I would rather
trust a good eye and a conclusion we can test."
Player choices:
8. "A decisive mind can still be wrong."
Sive: "True. But if we wait until we are certain, someone else will have made the discovery for us."
9. "You can have the first inspection."
Sive: "How generous. I will try not to mistake it for confidence."
Outcome: SIVE_RAPPORT = NEUTRAL.
10. "I intend to inspect the evidence myself."
Sive: "Good. I was worried this expedition might be dull."
Outcome: SIVE_RAPPORT = RIVALRY.
11. [Historical Knowledge Check | CHK-PRO01-SIVE-HIST] "Your last paper uses the same three-part interval as the local
    boundary marks."
Sive: "You read my paper? Most people do not get past the title. All right. At least I know I will have
someone to argue with."
Outcome: SIVE_RAPPORT = RESPECT.

PRO-02 — The Door That Waited
Type: Main / Prologue
Start: Entering the Broken Stair
Objectives: Inspect wall marks; recover three stone pieces; align them in the Sealed Chamber; record the exposed
pattern; return to camp.
Reward: Pattern copy; WAYFINDER_HAS_PATTERN = TRUE.
#### Environmental dialogue: Dust Gallery
Ilyra (journal): "The marks are spaced too evenly to be decoration, but they do not repeat like writing.
Three gaps, then a pause. I can see the pattern. I still do not know what it means."
If the player inspects the collapsed shelf:
Kael: "Found the missing piece. It was holding that shelf up. Let us put it back before the shelf comes
down to collect it."
If the player asks Sive to verify the marks:
Sive: "The spacing is consistent, but that does not make it writing. Do not call it a language yet. Someone
will publish a translation before lunch if we give them the chance."
#### Sealed Chamber choice
After the three stone pieces are aligned, the panel gives off three low tones. Fine lines appear across its
surface, linking a set of shallow recesses.
Player choices:
12. [Careful] "No one touches the panel yet. I want to copy the pattern before we do anything else."



                                         WORKING DESIGN DOCUMENT • 6
<PARSED TEXT FOR PAGE: 7 / 31>
                                                                     THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Kael: "Good. Copy it while the pieces are still in place. We can work out what it means once we are back outside."
Outcome: VAULT_PANEL_STATE = PRESERVED.
13. [Direct] "The third recess is still holding. I'll release it."
Kael: "Slowly, please. I would like you to come back with the same number of fingers you went in with."
Outcome: a minor surface scar; VAULT_PANEL_STATE = SCARRED. No critical content is lost.
14. [Learned Arts Check | CHK-PRO02-PANEL-ARTS] "The intervals are resonating against the wall, not the panel. I can dampen
    the response."
Sive: "That might work. It might also damage the panel. But we will not learn by standing here. Try
it."
Outcome: VAULT_PANEL_STATE = PRESERVED; optional research note.
After the pattern appears:
Ilyra: "It is not a map of roads. The marks seem to show how several places connect, but I cannot tell
what the lines measure."
Sive: "So it shows places, but not how to get between them. That is a very unhelpful sort of map."
Kael: "Take your time. We can argue about what it means once we are back outside."

PRO-03 — Three Notes in Stone
Type: Main / Prologue
Start: Return to Expedition Camp
Objectives: Report the result to Vessa; receive a sealed introduction to Provost Sera Vey; depart for Inverraigh.
Reward: WAYFINDER_HAS_PATTERN = TRUE; prologue complete.
#### Dialogue: Vessa
Vessa: "There is a mark like this in the March archive. Sera Vey knows that collection better than
anyone. Take her your copy; she may recognize the pattern, or at least tell us where to look next."
Player choices:
15. "You don't want to come?"
Vessa: "I would rather come with you. But someone has to stay and make sure nobody wanders into the
vault while we are gone. You are the one who needs to take the pattern to Inverraigh."
16. "Do you think the Collegium knows what this is?"
Vessa: "No. If she recognizes it, she may know where it came from. If she does not, she can help us rule
out a few possibilities."
17. "And Sive?"
Vessa: "Sive will probably claim they expected this. Do not let them convince you they did."
The player departs. Transition to Inverraigh.

6. Inverraigh quests

CV-01 — A Room at the Wayfarer's Rest
Type: Main / Arrival
Start: Enter Market Ward

                                           WORKING DESIGN DOCUMENT • 7
<PARSED TEXT FOR PAGE: 8 / 31>
                                                                   THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Objectives: Speak with Bram; secure lodging; deliver Vessa's introduction to the Collegium or accept Bram's
directions to the Upper Ward.
Reward: Rest point unlocked; Inverraigh map access.
#### Dialogue: Bram Hedd
Bram: "You look like you have been underground since breakfast. Get a room, eat something hot, and
sleep. You can ask your questions after supper. Before supper, I charge by the question."
Player choices:
18. "I have a letter for Provost Sera Vey."
Bram: "Lantern Close. Take the east stairs. Look for the building with the crooked roof. You cannot miss
it; the architect certainly tried to make sure of that."
19. "What's happening in town?"
Bram: "Depends who you ask. The Marchwardens say it is under control. The traders say something is
wrong with the roads. I trust the traders on that sort of thing. They notice when a journey takes longer
than it should."
20. "Do you always charge for questions?"
Bram: "Only the difficult ones. Directions are free. Questions about the state of the world cost extra."
21. "I'll take the room."
Bram: "Sensible. Clean bed, warm blanket, hot supper. None of them will ask what happened out in the
hills."

CV-02 — The Unheard Tremor
Type: Main
Start: Triggered after CV-01 when the player enters the Market Ward square
Objectives: Investigate the empty fountain; speak with the nearby authorities; meet Tamsin and Corren; report the
Shale Vault pattern to Sera.
 TAMSIN_RAPPORT            int                        0                         Ilyra–Tamsin relationship value (0–100)
The fountain emits the sound of flowing water while remaining dry. Nearby citizens remember it as
having worked in their childhood, although Edda's maintenance records show it was never connected to
a water source.
#### Dialogue: Tamsin Keldran
Tamsin: "Everyone, step back from the fountain. Give us room to look. If the stone shifts or someone falls
in, this crowd will make things worse."
Player choices:
22. "It made the sound of water."
Tamsin: "I heard it. Did you see anything move? Did anyone touch the fountain? Has anyone been hurt?
Start with what you know."
23. "You always begin with orders?"
Tamsin: "When a crowd is leaning over a fountain that is making water sounds without any water, yes."
24. "I have seen something similar beneath the Shale Vault."
Tamsin: "Then tell me what happened at the vault. Start with what you saw. We can work out what it
means later."



                                         WORKING DESIGN DOCUMENT • 8
<PARSED TEXT FOR PAGE: 9 / 31>
                                                                      THE VEYR MARCH | REGIONAL DESIGN PACKAGE


25. [Observation Check | CHK-CV02-FOUNTAIN-OBS] "The sound began after the shadow crossed the lower rim, not when the
    crowd moved."
Tamsin: "Good. That gives us something to check. Show me where you saw the shadow cross the stone."
#### Dialogue: Corren Aird
Corren: "I was told there was trouble at the fountain. No one mentioned that half the market would
come to watch."
Player choices:
26. "The fountain sounds like it works. It doesn't."
Corren: "That matters. I will ask the Castellan to keep people back until we know whether the fountain is
safe."
27. "Are you here to negotiate with the fountain?"
Corren: "If it has a representative, I would be delighted to hear their explanation."
28. "I have a pattern from an ancient structure."
Corren: "Then let us agree who keeps the original and who gets a copy. I would rather not spend our first
meeting arguing over paperwork."
29. [Diplomacy Check | CHK-CV02-CORREN-DIP] "The town needs a joint investigation, not three competing offices."
Corren: "That makes sense. I can put forward a joint proposal. It may be easier for the offices to agree if
no one has to surrender authority."
After both conversations, the player can speak with Sera.
#### Dialogue: Sera Vey
Sera: "Vessa's handwriting. Either she has found something interesting or she has found a problem for
me. Usually both."
Player choices:
30. "The panel responded to three intervals."
Sera: "Let me see the copy. Better yet, bring it inside. We can look at it properly there, without half the
market trying to read over your shoulder."
31. "The fountain did the same thing."
Sera: "Then we have heard the same sound in two different places. The vault may not be causing it. It
may be one part of something larger."
32. "Can you explain it?"
Sera: "I can tell you what the Collegium has recorded. I cannot explain it yet. I would rather admit that
than give you a confident answer that turns out to be wrong."
Outcome: Sera confirms that the pattern resembles a fragment associated with the The Sorn Vault. Main
quest advances to CV-03.

CV-03 — Three Claims, One Door
Type: Main
Start: Sera's confirmation
Objectives: Attend a meeting in Castellan's Hall; hear each institution's position; choose an interim investigative
arrangement; obtain access to the Old Pilgrim Road.
Reward: TOWN_STATE = INVESTIGATING; CHOIR_ACCESS_GRANTED = TRUE after the party is assembled.


                                           WORKING DESIGN DOCUMENT • 9
<PARSED TEXT FOR PAGE: 10 / 31>
                                                                THE VEYR MARCH | REGIONAL DESIGN PACKAGE


#### Meeting scene
Maelin: "Three offices have asked to lead this investigation. I have one town to protect. I will not send
three parties up the ridge."
Edrin: "Then close the road. No one goes near it until we know what we are dealing with."
Sera: "If we seal the entrance without understanding the disturbance, we may only move the problem
somewhere else."
Oren: "The Crown is responsible for what happens in its territory. That is not the same as claiming the
site."
Maelin: "It may look the same to anyone who sees a Crown guard at the gate."
Oren: "Then we should be precise about what the guard is there to do."
Edrin: "Keep people out of danger. That is the part I can answer for."
Sera: "And someone still has to examine the pattern. We cannot secure our way to an explanation."
Maelin: "Then what do you propose?"
Player choices:
33. [Warden-aligned] "Secure the approach first. No more visitors until we know the danger."
Tamsin: "Good. Put a guard on the road and keep people away from the ridge. That gives us one less
danger to worry about."
Corren: "A sensible first step. We will still need an agreement about what happens after that."
Outcome: INTERIM_PLAN = SECURE.
34. [Envoy-aligned] "The town needs one accountable agreement between the offices."
Corren: "Clear duties, agreed in writing. That is a plan people can be held to."
Tamsin: "A signed agreement will not stop anyone walking into danger. Someone still has to guard the
road."
Outcome: INTERIM_PLAN = CHARTER.
35. [Wayfinder-aligned] "We need a controlled expedition and a record of what we find."
Sera: "I can lend you the instruments you need and arrange for your findings to be recorded."
Edrin: "And I can send an escort. I would prefer to see you come back with the instruments."
Outcome: INTERIM_PLAN = EXPEDITION.
36. [Diplomacy Check | CHK-CV03-INTERIM-DIP] "All three are necessary. One party investigates, one secures, and one records
    the result."
Maelin: "Good. Each office has a clear job, and I know who to answer to if something goes wrong. We
will proceed on those terms."
Outcome: INTERIM_PLAN = JOINT.
Regardless of choice, Maelin authorizes one supervised expedition. The selected plan changes later
remarks, not access to the demo endpoint.
Tamsin and Corren join as companions after a short private exchange.
Tamsin: "I am coming with you. I want to see the site myself, not read about it after someone else has
decided what happened."
Player choices:
37. "I would have asked you anyway."
Tamsin: "Good. Then we agree on that much."
38. "You don't trust the Collegium to keep people safe?"
Tamsin: "I trust the Collegium to do its work. I do not trust a plan that leaves the town unprotected while
they do it."


                                       WORKING DESIGN DOCUMENT • 10
<PARSED TEXT FOR PAGE: 11 / 31>
                                                                      THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Corren: "I will come as the Crown's witness. It is harder to dispute what happened when someone
outside the expedition records it."
Player choices:
39. "Try not to negotiate with the walls."
Corren: "If they do, I hope they have a better grasp of procedure than the last three offices I met with."
40. "A witness would be useful."
Corren: "Then I will keep a careful record. I will try to leave out anything you say about the walls."
Set PARTY_TAMSIN_JOINED = TRUE; PARTY_CORREN_JOINED = TRUE.

7. Town service conversations (non-quest)
These are compact authored interactions. They do not create quests and do not add named characters to
the roster.

Hesta Rill — Rill Forge
Hesta: "Put it on the counter. If it is bent, I can fix it. If it is enchanted, I can probably fix it. If it is both, I
charge extra. I have to work out which part is going to bite me."
Player choices:
41. "Do you work with Collegium pieces?"
Hesta: "I work on anything that can be held together. The Collegium sometimes brings me things that
come apart if you look at them too closely."
42. "What have you heard about the ridge?"
Hesta: "People go up there with clean boots and come back muddy, quiet, and short on answers. I
stopped asking what they found."
43. "Can you improve my weapon?"
Hesta: "Not until I see how you use it. A fine weapon is no good if it does not suit the person holding it."
44. "Just browsing."
Hesta: "Then browse carefully. The expensive things are expensive for a reason. Usually a boring one."

Pellia Reed — Reed Remedies
Pellia: "If you are bleeding, sit down. If you are worried, tell me what happened. If it is both, we will deal
with the bleeding first."
Player choices:
45. "Have people been getting sick after the disturbances?"
Pellia: "A few people have complained of pressure in their ears. Others say they have lost a moment or
two and cannot remember what happened. No fever so far, and no pattern I can trust. I am keeping
notes."
46. "Can you treat the ringing?"
Pellia: "I can ease the headache. But if the sound is coming from somewhere other than your ears, I
cannot promise the ringing will stop."
47. "What supplies do you recommend for the ridge?"




                                           WORKING DESIGN DOCUMENT • 11
<PARSED TEXT FOR PAGE: 12 / 31>
                                                                   THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Pellia: "Bring bandages, clean water, and something for a sprain. People prepare for monsters and forget
they can break an ankle on an ordinary rock."
48. "Do you believe the local stories?"
Pellia: "I believe people tell stories because they notice things they cannot explain. Sometimes, years
later, someone finds a better explanation."

8. Optional regional quests

BF-01 — A Field Out of Season
Type: Side
Start: Lysa Marr at Marr Farm
Objectives: Inspect the anomalous field; examine the marker; report to Lysa; optionally consult Edda or Nessa.
Reward: supplies, local information, LYSA_TRUST.
#### Dialogue: Lysa Marr
Lysa: "I planted that row six days ago. It should be weeks from harvest. Unless the soil has learned to do
the work without me, something is wrong."
Player choices:
49. "Could the seed have been mixed?"
Lysa: "I checked. Same seed, same sack, and I kept the receipt. My nephew even offered the leftovers to
the goat. It eats old rope, but it would not touch those."
50. "Show me where it began."
Lysa: "It starts by the boundary stone. I have dug around it, but I cannot tell what I am looking at. I need
another pair of eyes, not another shovel."
51. "You think it is the Choir?"
Lysa: "I do not know if it is the Choir. I know my crop should not look like this. Let us start with what is
in front of us."
At the field, the player finds a wooden marker bearing a family name from the old boundary record.
Player resolution choices:
52. Harvest the unaffected rows.
Lysa: "Good. At least we can save the rest of the crop. There will be time to worry after the work is done."
Outcome: LYSA_TRUST = PRACTICAL; receive food supplies.
53. Preserve a sample and document the pattern.
Lysa: "Take a sample, but mark which plants you touch. I still need to harvest what is left."
Outcome: LYSA_TRUST = CAUTIOUS; research note.
54. Restore the boundary marker.
Lysa: "My grandmother used to set that marker straight before every harvest. I thought it was just a
family habit. Maybe she knew something I did not."
Outcome: LYSA_TRUST = RESPECTFUL; Hearthbound lore note.

BF-02 — The House Beyond the Furrows
Type: Side / character encounter


                                          WORKING DESIGN DOCUMENT • 12
<PARSED TEXT FOR PAGE: 13 / 31>
                                                                    THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Unlock trigger: On the first visit to the Overlook after BF-01 completes or TOWN_STATE = INVESTIGATING, play the
distant settlement reveal and set ALDERMERE_VISIBLE = TRUE.
Prerequisites: ALDERMERE_VISIBLE = TRUE.
Start: Muirneth Overlook
Objectives: Follow the newly visible lane; speak with Mira; respond to Orin; speak with Dalen; return to Inverraigh.
Reward: first-hand witness account; contact flags for Mira, Orin, and Dalen; one report route; ALDERMERE_SEEN =
TRUE.
At the Overlook, a lane that was not there on the previous visit now leads toward a single house. A warm
light shines through its window. The player can follow the lane into a small yard. The rest of the
settlement remains hidden beyond the bend.
#### Dialogue: Mira Venn
Mira: "You did not come up the lower road. It has been mud for days; I would have heard a cart. Are you
lost, or have you come to see the mill?"
Player choices:
55. [Honest] "I'm not sure where I am. This place wasn't here yesterday."
Mira: "It was here yesterday. I lit the stove, and Orin complained about the smoke just as he always
does."
Outcome: ALDERMERE_MIRA_MET = TRUE.
56. [Gentle] "We're travelers. We heard there was a settlement nearby."
Mira: "There are only a few houses, but the mill is just down the lane. Well, it should be. The river has
made a mess of the road lately."
Outcome: ALDERMERE_MIRA_MET = TRUE.
57. [Historical Knowledge Check | CHK-BF02-MIRA-HIST] "The records say Muirneth was abandoned generations ago."
Mira: "Then the records are wrong. We are standing in our own home. We have not abandoned
anything."
Outcome: ALDERMERE_MIRA_MET = TRUE; reveals that Mira knows the name Muirneth but does not
accept the historical date.
#### Dialogue: Orin Venn
Orin: "Mira, stay back a moment. We do not know these people."
Player choices:
58. "We're not here to take anything."
Orin: "People can say they mean no harm and still take what they want. Why are you here?"
Outcome: ALDERMERE_ORIN_MET = TRUE; Orin remains guarded.
59. "We are trying to understand why this road has appeared."
Orin: "Roads do not appear overnight. Someone built this one. Are you saying you found it, or that you
watched it appear?"
Outcome: ALDERMERE_ORIN_MET = TRUE; opens a follow-up question about the old boundary stones.
60. [Diplomacy Check | CHK-BF02-ORIN-DIP] "You have every reason to be cautious. Let us speak from the path, and you can
    decide when we've said enough."
Orin: "All right. Stay where you are and tell us why you came. We will decide what to do after that."



                                         WORKING DESIGN DOCUMENT • 13
<PARSED TEXT FOR PAGE: 14 / 31>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Outcome: ALDERMERE_ORIN_MET = TRUE; ORIN_GUARD = LOWERED (local scene flag only).
#### Dialogue: Dalen Venn
Dalen: "If you have come about the mill, it has stopped. The wheel quit turning when we heard those
three notes from under the hill. Not the shrine bells. Something else."
Player choices:
61. "You heard the same three tones we heard?"
Dalen: "Three. The last one seemed to hang there. I felt it in my teeth before I could make out the sound."
Outcome: ALDERMERE_DALEN_MET = TRUE; grants a journal note matching the The Sorn Vault's three-note
resonance.
62. "Can you show us the mill?"
Dalen: "Not today. The lane past the bend is wrong. It should lead to the mill, but it brings you back to
the same place. I can show you where the old road ran."
Outcome: ALDERMERE_DALEN_MET = TRUE; map annotation only; no mill exploration.
63. "What do you need?"
Dalen: "First I need the road to stay put. Then I need a new axle. We can talk about miracles after the
mill starts turning again."
Outcome: ALDERMERE_DALEN_MET = TRUE; reveals ordinary civilian stakes.
#### Scene conclusion
The three-note resonance begins again. Orin asks Mira to come inside. Dalen looks toward the unseen
mill road. The light in the window remains for a moment after the house becomes indistinct.
Ilyra: "Mira was waiting for the bread to cool. Orin knew exactly how long Dalen had been putting off
that axle. They were not repeating anything for us. They were just... at home."
Tamsin: "Orin kept Mira behind him. They are frightened. Whatever brought them here, they can still
be hurt."
Corren: "Then we should agree on what we tell the town. The facts first; no one gets to fill in the rest for
them."
After the three conversations, the party discusses whom to inform. The player chooses one report route:
   Tell Maelin first: "There are people in the manifestation. They are not an image, and they may be
    vulnerable."
Maelin: "I will put guards on the approach, not around their house. They are not prisoners, and I will not
have them treated like curiosities."
Outcome: ALDERMERE_REPORT = MAELIN.
   Tell Sera first: "The inhabitants have consistent memories and ordinary concerns. We need to
    record what they say before the site changes again."
Sera: "Agreed. We can write down what they tell us, if they are willing. Finding something unusual does
not give us the right to treat people like specimens."
Outcome: ALDERMERE_REPORT = SERA.
   Tell Corren first: "Someone will try to claim them or speak for them. We should agree on what we
    know before that happens."




                                      WORKING DESIGN DOCUMENT • 14
<PARSED TEXT FOR PAGE: 15 / 31>
                                                                    THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Corren: "For once, I do not want this report to give any office an advantage. I will make sure it separates
what we saw from what we think it means."
Outcome: ALDERMERE_REPORT = CORREN.
The player returns to Inverraigh. Set ALDERMERE_SEEN = TRUE. No resident is harmed, and no full
settlement map is unlocked.

GO-01 — Marks in the Grey
Type: Side
Start: Harl Fen at the woodcutter's shelter
Objectives: Inspect three marked trees; follow marks to Fallen Circle; decide how to handle them.
Reward: woodland route note; optional clue.
#### Dialogue: Harl Fen
Harl: "Someone has cut marks into these trees. Not a hunter; they are too high and too evenly spaced.
Whoever made them knew exactly where the path ran."
Player choices:
64. "Could it be a climbing animal?"
Harl: "Maybe. But whatever made these marks climbed higher than I can reach, and it made every cut at
the same angle."
65. "Why not erase them?"
Harl: "Because then I would not know if they came back. I would rather watch them for a while."
66. [Observation Check | CHK-GO01-MARKS-OBS] "The cuts face the ridge, not the path."
Harl: "You are right. They point toward the ridge. Follow them if you want, but stay on the firm ground."
Resolution choices:
   Document the marks: "I'll record the direction and spacing."
Harl: "Good. If the marks change, we will have something to compare them with."
Outcome: GREY_MARKS = DOCUMENTED.
   Erase the marks: "If they're drawing someone toward the stones, I don't want the route advertised."
Harl: "Then remember where they were. If they appear again, I want to know."
Outcome: GREY_MARKS = ERASED.
   Ask Harl to watch the route: "Leave them for now. Can you keep an eye on the path?"
Harl: "I will. And I appreciate being asked rather than ordered."
Outcome: GREY_MARKS = WATCH; HARL_TRUST = WATCH.

GO-02 — A Bell Without a Rope
Type: Side
Start: Edric Thorne at Old Watchtower
Objectives: Inspect bell chamber, rope socket, and roof notch; report findings.
Reward: roof access; Old Pilgrim Road note.
#### Dialogue: Edric Thorne
Edric: "The bell rang twice. The rope has been gone eleven years, and there was no wind. I checked
before anyone could tell me it was the weather."


                                          WORKING DESIGN DOCUMENT • 15
<PARSED TEXT FOR PAGE: 16 / 31>
                                                                     THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Player choices:
67. "I was going to ask whether the clapper moved."
Edric: "It did not. I checked it myself. I may be old, but I can still climb a ladder and look at a bell."
68. "What happened the first time?"
Edric: "Nothing. The second time, nothing happened again. Then half the town came up here to ask me
what it meant."
69. "The sound may have come from the ridge."
Edric: "Then it came from the ridge. What I want to know is how a sound from there made this bell ring."
After inspection, player choices:
   Report likely resonance: "The sound appears to come from the ridge. I cannot prove more than
    that."
Edric: "That is an honest answer. I would have liked a better one, but I will take what we have."
Outcome: EDRIC_REPORT = RESONANCE.
   Recommend closing the tower: "Until we know why the bell rings, no one should climb up here."
Edric: "I would rather keep the tower open, but I cannot argue with that. I will put a warning at the
bottom of the stairs and lock the hatch until we know more."
Outcome: EDRIC_REPORT = CLOSED.
   Show the pattern copy: "This mark may be connected to the sound."
Edric: "That mark resembles the notch beside the old pilgrim road. I always thought it was a mason's
mistake."
Outcome: EDRIC_REPORT = PATTERN.

SM-01 — The Ferry That Returned
Type: Side
Start: Jory Fen at Southern Meadows ferry landing
Objectives: Inspect mooring; cross or inspect far bank; find impossible footprints; report.
Reward: safe crossing, small trade supply, river anomaly journal entry.
#### Dialogue: Jory Fen
Jory: "A ferry is simple enough. Pull the rope, cross the river, pull it back. Yesterday mine crossed by
itself and came back before I touched the line."
Player choices:
70. "Could the rope have slipped?"
Jory: "Then it would have drifted downstream. This came back upstream. The river can be stubborn, but
it cannot row a boat."
71. "Did you see anyone aboard?"
Jory: "No one. The seat was wet, the rope was loose, and the boat came back from the far bank. I am
trying very hard not to make a story out of it."
72. "I have seen something similar elsewhere."
Jory: "Then help me work out if it is connected. I would rather have one strange problem than three
ordinary ones, for once."


                                          WORKING DESIGN DOCUMENT • 16
<PARSED TEXT FOR PAGE: 17 / 31>
                                                                    THE VEYR MARCH | REGIONAL DESIGN PACKAGE


If asked about a witness (only if Ansel has already been met in the Southern Meadows and is physically present at the Ferry Landing):
Ansel Thatch: "I saw it cross. Same boat, same paint—only the paint looked new. You can put that in your
notebook. I would rather not put it in my ledger."
Resolution choices:
   Practical explanation: "The rope and current need repair. Keep the ferry tied until the line is
    replaced."
Jory: "I can work with that. The river gives me enough trouble without adding mysteries to the
timetable."
Outcome: FERRY_REPORT = PRACTICAL.
   Share the anomaly: "I don't think the boat returned by ordinary means."
Jory: "I was hoping you would tell me I had imagined it. I am glad you did not lie."
Outcome: FERRY_REPORT = ANOMALY.
   Ask Ansel for his account: "Someone else saw it. Let's hear exactly what he saw."
Ansel: "Same boat, same shape. The paint just looked new. I know that is not much of a report, but it is
what I saw."
Outcome: FERRY_REPORT = WITNESS.

SU-01 — The Pilgrim's Measure
Type: Side
Prerequisite: CV-03 complete.
Start: Nessa Orl at Old Shrine. Set NESSA_MET = TRUE after Ilyra's first completed conversation with Nessa.
Objectives: Visit Three-Stone Rise; restore offering or document alignment; return or leave a note.
Reward: local history entry; Nessa rapport.
#### Dialogue: Nessa Orl
Nessa: "There are three stones beside the old road. Travelers leave something small at the middle one. It
is not payment for a safe journey. It is a way of remembering the people and places they mean to return
to."
Player choices:
73. "Who is the promise for?"
Nessa: "Whoever is waiting for you. It might be a god, your family, a friend. Sometimes it is simply the
thought of having somewhere to go back to."
74. "Does it actually protect travelers?"
Nessa: "Not by magic, if that is what you mean. But if it reminds someone to be careful and think of who
is waiting for them, it has helped."
75. "The grooves match my pattern."
Nessa: "Then make a note of it. Just remember that the people who made these marks may have
understood them differently from us."
Resolution choices:
   Restore the offering: "I'll leave the stone as people have left it before."
Nessa: "That is enough. The custom is simple. Remembering why it matters is the hard part."
Outcome: PILGRIM_MARK = RESPECTED.



                                         WORKING DESIGN DOCUMENT • 17
<PARSED TEXT FOR PAGE: 18 / 31>
                                                                      THE VEYR MARCH | REGIONAL DESIGN PACKAGE


   Document the alignment: "I can respect the custom and still record what I see."
Nessa: "You can. Just do not assume the written record tells the whole story."
Outcome: PILGRIM_MARK = DOCUMENTED.
   Question the custom: "I don't know whether the promise means anything to the road."
Nessa: "Perhaps it does nothing to the road. But it can matter to the person who leaves it, and to the
person waiting for them."
Outcome: PILGRIM_MARK = QUESTIONED.

CV-04 — The Missing Register
Type: Side
Start: Edda Quill at the public archive
Objectives: Compare the town maintenance register with the old boundary record; find the Muirneth entry;
decide whether to copy or restrict the page.
Reward: historical record and additional Muirneth context.
#### Dialogue: Edda Quill
Edda: "The archive does not lose books. It misfiles them. That is a much more respectable problem. I
have found one page copied twice, and the two copies give different dates."
Player choices:
76. "Which date is correct?"
Edda: "That is the problem. One date says the settlement was here before the current road was built. The
other says it came later. Both copies are in the same handwriting."
77. "Could someone have altered it?"
Edda: "It is possible. But the ink and paper match the rest of the register. Whoever altered it went to a
great deal of trouble."
78. [Historical Knowledge Check | CHK-CV04-REGISTER-HIST] "The boundary marks use a counting system older than the town
    charter."
Edda: "Then perhaps it is not a mistake. It may be describing the land as it was before the town records
were written."
Resolution choices:
   Copy the page for the Collegium: "Sera should see the conflicting dates."
Edda: "I will make a copy and note that the original remains here. There is a difference between sharing evidence
and surrendering it."
Outcome: REGISTER_ACCESS = COPIED.
   Leave it in the archive: "The page is safer here until we know what it means."
Edda: "A conservative choice. I am relieved to hear one today."
Outcome: REGISTER_ACCESS = RESTRICTED.
   Share it with the Hearthbound: requires `NESSA_MET = TRUE` (a completed conversation with Nessa at the Old Shrine or Three-Stone Rise). "The old shrine may
    understand the boundary tradition better than the archive does."
Edda: "Then I will prepare a copy for Nessa. Let the record travel without losing its place."
Outcome: REGISTER_ACCESS = SHARED.



                                           WORKING DESIGN DOCUMENT • 18
<PARSED TEXT FOR PAGE: 19 / 31>
                                                                    THE VEYR MARCH | REGIONAL DESIGN PACKAGE


9. Main dungeon quests

HC-01 — The First Note
Type: Main
Prerequisites: CV-03 complete; CHOIR_ACCESS_GRANTED = TRUE.
Start: Sorn Ridge entrance
Party: Ilyra lead; Tamsin and Corren present.
Objectives: Enter Threshold Hall; inspect Resonant Gallery; solve three-recess sequence; choose route through Split
Passage; reach First Nave.
Reward: first expedition record; access to HC-02.
#### Entrance dialogue
Tamsin: "I will go first. If the floor shifts, we stop. If the walls start moving, we get out. Quickly."
Corren: "Good. I appreciate a plan that includes what we do when things go wrong."
Ilyra: "These recesses match the pattern we found at Shale Vault. Whatever made that panel, it was
meant to be used here."
Player choices:
79. "Then let's see what it opens."
Tamsin: "After we make sure we can get back out."
80. "We should document everything first."
Corren: "I agree. I would just like us to finish the expedition before we spend the rest of our lives writing
it up."
81. "You two can argue while I inspect the wall."
Tamsin: "I can manage both."
#### Puzzle sequence
The player identifies three shallow recesses. The correct sequence is visible in the pattern copy from
PRO-02. If the player did not preserve the panel, the pattern remains readable but one interval is less
distinct; an Observation check (CHK-HC01-RECESS-OBS) or companion hint can recover it.
Wrong input causes a low tone and resets the sequence. It never triggers a permanent hazard.
Companion responses:
   Tamsin: "The sound came from behind that wall. I checked. There is no space back there."
   Corren: "Then perhaps it is not behind the wall in the usual sense."
   Ilyra: "They are not ordinary locks. The recesses respond when we use the pattern in the right
    order."
#### Split Passage choice
Route A — short, unstable ledge: faster, small hazard, no unique required reward.
Route B — longer gallery: safe, optional record fragment.
Player choice is not moralized. Tamsin recommends the safer route; Corren notes time pressure; Ilyra
chooses.

HC-02 — A Room Remembered
Type: Main / Demo endpoint


                                         WORKING DESIGN DOCUMENT • 19
<PARSED TEXT FOR PAGE: 20 / 31>
                                                                    THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Start: First Nave
Objectives: Inspect central depression; record the three-note resonance; compare the reflection with Ilyra's pattern;
return to the surface; report to Maelin and Sera.
Completion: CHOIR_FIRST_NAVE_SEEN = TRUE; DEMO_COMPLETE = TRUE.
At the First Nave, the party hears three low notes. The shallow central depression reflects a settlement
beneath a different sky. The image includes a mill wheel, a road, and a lit window.
#### Dialogue at the First Nave
Ilyra: "That is not a reflection. There is a road, a mill, and a light in one of the windows."
Tamsin: "Can we get there?"
Corren: "And if we tell the wrong people, someone will try to claim it before we know what it is."
Player choices:
82. [Available only if BF-01 has been completed] "It matches the boundary pattern from the field."
Ilyra: "Yes. The marks line up the same way. Whatever we are seeing, it is connected to this region."
83. "It could be a memory."
Tamsin: "Whose?"
84. "We should tell Maelin before anyone else acts."
Corren: "Agreed. A rare moment when all three of us can leave with the same plan."
85. "We should stay and learn more."
Tamsin: "Not until we know how to get back out. We have learned that this place can show us things. We
have no idea what happens if we stay."
On return to Inverraigh, Maelin asks for a concise report and Sera asks to examine the pattern copy. The
player chooses how the discovery should be handled; the demo ends after the report is delivered.
Final player choices:
86. Joint report: "The three of us saw the same thing. Put our accounts together."
Maelin: "Then I will record all three accounts together. At least no one can claim we changed our stories
to suit our offices."
87. Collegium-first: "Sera should examine the pattern before the offices decide what it means."
Sera: "I will study it. I cannot promise I will understand it."
88. Security-first: "Secure the ridge. We can argue over the record after no one is in danger."
Tamsin: "I will put guards on the road before nightfall."
The selected report approach changes the closing dialogue and saved report flag. All routes end on the
same unresolved image of Muirneth.

10. Progression opportunities (non-numeric)
These are authored opportunities for the proficiency/feat system, not automatic XP awards. The systems
specification will determine how learning is recorded, how often proficiency changes, and what
constitutes sufficient practice. Repeating the same trivial action must not grant additional progress.

 Quest                        Demonstrated learning        Potential discipline          Reward behavior




                                          WORKING DESIGN DOCUMENT • 20
<PARSED TEXT FOR PAGE: 21 / 31>
                                                                    THE VEYR MARCH | REGIONAL DESIGN PACKAGE



                             Field preparation and                                      Establishes baseline
    PRO-01                                                 Fieldcraft / Observation
                             reading site conditions                                    competence; no free level

                             Pattern analysis and safe     Learned Arts / Historical    Optional research note;
    PRO-02
                             interaction                   Knowledge                    feat prerequisite evidence

                             Assessing soil, season, and                                Optional practice
    BF-01                                                  Observation / Fieldcraft
                             anomalous growth                                           opportunity

                             Interviewing witnesses
                                                                                        Relationship and journal
    BF-02                    and distinguishing            Diplomacy / Observation
                                                                                        outcome
                             memory from record

                             Tracking marks and                                         Optional technique
    GO-01                                                  Fieldcraft / Observation
                             interpreting a route                                       prerequisite evidence

                             Inspecting a structure and    Observation /                Optional investigation
    GO-02
                             testing a hypothesis          Fieldcraft (practical structural assessment)       record

                             Reading current, rope
    SM-01                    tension, and witness          Fieldcraft / Observation     Practical route access
                             accounts

                             Understanding custom          Historical Knowledge /
    SU-01                                                                               Local tradition record
                             without dismissing it         Diplomacy

                             Comparing conflicting         Historical Knowledge /
    CV-04                                                                               Archive clue
                             historical documents          Observation (research activity, not a separate proficiency)

                             Applying pattern
                                                           Observation                   First-layer record and
    HC-01                    knowledge under                                              possible feat eligibility
                             pressure

                             Coordinating expertise                                     Narrative relationship
    HC-02                                                  No proficiency value (authored party coordination / relationship outcome)
                             under uncertainty                                          outcome




### 10.1 Proficiency integration audit

This section maps the existing vertical-slice content to the nine-proficiency framework. It does not add new quests or mandatory progression gates, and it does not redefine the global numerical rules in `docs/15_Proficiency_Framework.md`.

#### Check implementation contract

A bracketed proficiency-check label in this document is authoring metadata, not a completed mechanic and not player-facing text. Each listed check must be implemented as an evaluated check, not as an unconditional dialogue option.

When the player selects a check-tagged option, the game must:
1. Evaluate the character's relevant proficiency and the contextually appropriate attribute.
2. Apply any authored contextual modifier or prerequisite evidence.
3. Resolve to the specific success or failure outcome listed below.
4. Record any stated quest, journal, or relationship consequence.
5. Preserve the non-blocking alternate route. A failed optional check must not remove critical information, stop a quest, or prevent access to the demo endpoint.

The dialogue option may remain selectable regardless of current capability; selecting it must still invoke the check. The bracketed label must not itself be treated as the check, and the success response must not play automatically. Thresholds and formulas remain centralized in the unified progression model and must not be hard-coded into dialogue or map scripts.

The relevant attribute is determined by the task, not permanently assigned to the proficiency. Attribute pairings below are design intent for this slice, not final numerical formulas.

#### Check difficulty assignments

Use the difficulty targets defined in `docs/15_Proficiency_Framework.md`. These assignments are part of the authored check data, not values to be inferred by the implementation.

| Check ID | Difficulty | Target rating |
|---|---|---:|
| CHK-PRO01-SIVE-HIST | Standard | 40 |
| CHK-PRO02-PANEL-ARTS | Demanding | 55 |
| CHK-CV02-FOUNTAIN-OBS | Standard | 40 |
| CHK-CV02-CORREN-DIP | Standard | 40 |
| CHK-CV03-INTERIM-DIP | Demanding | 55 |
| CHK-BF02-MIRA-HIST | Standard | 40 |
| CHK-BF02-ORIN-DIP | Standard | 40 |
| CHK-GO01-MARKS-OBS | Standard | 40 |
| CHK-CV04-REGISTER-HIST | Demanding | 55 |
| CHK-PRO02-CHALKMITE-OBS | Standard | 40 |
| CHK-HC01-RECESS-OBS | Demanding | 55 |

For `CHK-CV03-INTERIM-DIP`, `CORREN_JOINT_PROPOSAL_PREPARED = TRUE` supplies one minor favorable context modifier (+5). It is applied once and is not an automatic success. No other check receives an implicit modifier; any future modifier must be authored explicitly.

#### Existing check registry

| Check ID | Existing location and proficiency | Relevant attribute | Success outcome | Failure outcome / recovery |
|---|---|---|---|---|
| CHK-PRO01-SIVE-HIST | PRO-01, Sive's paper and boundary-mark comparison — Historical Knowledge | Intelligence | Play the authored recognition response; set SIVE_RAPPORT = RESPECT. | The character cannot substantiate the comparison. Do not set RESPECT; continue with the ordinary Sive responses. The player can still complete PRO-01 and PRO-02. |
| CHK-PRO02-PANEL-ARTS | PRO-02, dampening the panel's resonance — Learned Arts | Intelligence; Perception may be relevant if the action is framed as sensing the intervals | VAULT_PANEL_STATE = PRESERVED; award the optional research note. | The character cannot safely dampen the response. Set VAULT_PANEL_STATE = SCARRED; do not award the research note. The pattern remains recoverable and no critical content is lost. |
| CHK-CV02-FOUNTAIN-OBS | CV-02, identify the shadow/rim timing — Observation | Perception | Play the authored response and record the optional observation in the journal: the sound followed the shadow crossing the lower rim. Do not state that this proves a cause. | No additional correlation is recorded. The fountain investigation and CV-02 continue through the ordinary dialogue. |
| CHK-CV02-CORREN-DIP | CV-02, propose a joint investigation to Corren — Diplomacy | Intelligence; Perception may support reading the institutional concerns | Corren agrees to prepare or support a joint proposal. Set CORREN_JOINT_PROPOSAL_PREPARED = TRUE; this provides contextual support to the later CV-03 joint-plan check but does not guarantee success. | Corren explains that the offices have competing responsibilities and does not prepare the proposal. Do not set the flag. The CV-03 meeting and all four authored approaches remain available. |
| CHK-CV03-INTERIM-DIP | CV-03, propose a shared division of responsibilities — Diplomacy | Intelligence | Set INTERIM_PLAN = JOINT and play the authored success response. If CORREN_JOINT_PROPOSAL_PREPARED is true, apply it as contextual support to this check. | The offices do not accept the full shared arrangement. Resolve to the already-authored supervised expedition using INTERIM_PLAN = EXPEDITION. The player still gains access to the Old Pilgrim Road and the demo's main route. |
| CHK-BF02-MIRA-HIST | BF-02, compare Muirneth's recorded abandonment with Mira's account — Historical Knowledge | Intelligence | Play the authored response. Record that Mira recognizes the name Muirneth but disputes the historical record's account of abandonment. | The character cannot place the record in context. Mira's ordinary responses remain available; the player still meets Mira and can continue the encounter. |
| CHK-BF02-ORIN-DIP | BF-02, acknowledge Orin's caution and set conversational boundaries — Diplomacy | Perception; Intelligence may support framing the proposal | Set ORIN_GUARD = LOWERED for this local scene and play the authored success response. | ORIN_GUARD remains GUARDED. Orin continues the conversation from the path; Dalen's conversation and the scene conclusion remain accessible. |
| CHK-GO01-MARKS-OBS | GO-01, identify the direction of the tree cuts — Observation | Perception | Play the authored response and add the ridge direction to the optional route note. | The direction is not inferred. The player can still inspect the marked trees, follow Harl's guidance, and complete GO-01. |
| CHK-CV04-REGISTER-HIST | CV-04, identify the older counting system — Historical Knowledge | Intelligence | Play the authored interpretation. Preserve all three archive-resolution choices. | The character cannot identify the system's period. The conflicting dates and the page itself remain available; copying, restricting, or sharing the record remains possible. |
| CHK-PRO02-CHALKMITE-OBS | PRO-02 optional chalk-mite vignette — Observation | Perception | Play the authored response and award the optional field note. | Do not award the field note. The creature still retreats and Kael retrieves the chalk; CHALK_MITE_OBSERVED is set after any branch. |
| CHK-HC01-RECESS-OBS | HC-01, reconstruct the less-distinct interval when the panel was SCARRED — Observation | Intelligence | Recover the interval and allow the player to enter the correct recess sequence. | Offer the authored companion hint or allow safe experimentation. Wrong input only resets the sequence; no permanent hazard or critical-path block. |

The bell-goat response in BF-01 was previously marked as an Observation Check, but it has no capability-dependent outcome: Lysa's reply directly undercuts the proposed inference, and the player can independently choose to repair the latch. Treat this as an ordinary observational dialogue choice, not a proficiency check. Remove the check metadata from that option; do not evaluate it or award proficiency growth for selecting it.

#### Proficiency-to-content coverage

| Proficiency | Existing slice applications and learning evidence | Current status |
|---|---|---|
| Observation | PRO-02 pattern reading; CV-02 fountain timing; BF-01 crop and marker inspection; GO-01 marks; GO-02 bell/structure inspection; SM-01 ferry, current, rope, and footprint evidence; CV-04 comparison of conflicting records; HC-01 recess pattern. | Several explicit checks and multiple authored investigation opportunities. Growth is tied to meaningful interpretation, not every inspection. |
| Fieldcraft | PRO-01 field preparation and site conditions; BF-01 soil, season, and practical fieldwork; GO-01 route and terrain; GO-02 safe structural inspection; SM-01 current, rope tension, crossing conditions, and practical route assessment. | Authored practical applications exist, but the current slice has no explicit Fieldcraft check. Do not invent a check solely to make the proficiency appear. |
| Learned Arts | PRO-02 attempt to dampen the panel's resonance. | One explicit check. HC-01's pattern sequence is not automatically a Learned Arts check; use Learned Arts there only if a distinct magical-principle interaction is authored. |
| Historical Knowledge | PRO-01 Sive's paper comparison; BF-02 Muirneth records; SU-01 local custom and its history; CV-04 conflicting historical documents. | Explicit checks and contextual applications. Do not turn every lore conversation into a check. |
| Diplomacy | CV-02 institutional proposal to Corren; CV-03 division of responsibilities; BF-02 conversation with Orin; SU-01 respectful engagement with local custom. | Three explicit checks and one contextual application. Success changes the quality or local outcome of an interaction, not access to the main story. |
| Martial | No current non-combat quest application. | No current check or growth event. Reserved for authored combat encounters. |
| Guard | No current non-combat quest application. | No current check or growth event. Reserved for authored combat encounters. |
| Evasion | No current non-combat quest application. | No current check or growth event. Reserved for authored combat encounters. |
| Rebuff | No current non-combat quest application. | No current check or growth event. Reserved for authored combat encounters. |

#### Reconciliation of contextual labels

The following terms in the earlier progression table are activities or contextual descriptions, not additional proficiency values:

- **Research** is an activity that may develop Historical Knowledge and, where evidence interpretation is involved, Observation.
- **Cultural Knowledge** is contextual knowledge represented by Historical Knowledge; Diplomacy governs how the character applies that understanding in a live social exchange.
- **Engineering-like craft** is not a proficiency in the approved catalogue. For GO-02, use Observation to interpret the structure and Fieldcraft for practical assessment or safe field interaction. Do not add a craft proficiency.
- **Tactics** is not a standalone proficiency. In HC-01, use Observation for interpreting the pattern; any distinct combat-tactical action must use the existing combat rules and relevant combat proficiencies.
- **Leadership / Party Tactics** in HC-02 describes an authored narrative outcome from coordinating the party. It is not a proficiency check, proficiency value, or automatic growth award. Preserve the relationship outcome without creating a tenth proficiency.

#### Growth and reward safeguards

- The existing progression-opportunity table records possible learning evidence, not automatic proficiency awards. A check success, quest completion, journal entry, or item reward does not automatically increase a proficiency.
- Award learning only when the event represents meaningful acquisition, application in a new context, instruction, or a demonstrable correction in understanding or technique. Do not award growth for every repeated inspection or dialogue check.
- Optional notes and records are evidence/rewards, not hidden mandatory keys. No optional proficiency check or optional quest may be required to reach HC-01 or HC-02.
- The current route contains no combat encounter. Martial, Guard, Evasion, and Rebuff therefore have no current vertical-slice growth opportunity. Their first practical demonstrations must be designed with the combat encounters and reconciled against the Combat System Specification; do not simulate combat proficiency growth through unrelated exploration actions.
- The check registry above is the complete set of existing proficiency checks identified in this document after removing the non-functional bell-goat label. Any new check must be added here with a proficiency, relevant attribute, success outcome, failure outcome, and non-blocking recovery before implementation.

#### Explicit proficiency-growth event registry

The following are the complete one-time non-combat proficiency-growth awards for the current vertical slice. Each row is a learning event, not a reward for merely completing a quest or passing a check. The trigger must be implemented at the described point of demonstrated learning; do not replace it with a generic quest-completion award.

| Learning event ID | Trigger and learning evidence | Proficiency | Award |
|---|---|---|---:|
| GROW-PRO01-FIELDCRAFT-PREPARATION | After Vessa explains the field kit, Ilyra inspects the supplies and identifies the intended use of the brush, hand-lamp, and field paper. Speaking with Kael instead of inspecting the supplies does not trigger this event. | Fieldcraft | +1 |
| GROW-PRO02-LEARNED-ARTS-RESONANCE | Ilyra selects the Learned Arts approach to the panel resonance and completes the attempt, receiving its authored result/feedback. Award on either success or failure because the attempt and feedback are the learning event; do not award for the other panel approaches. | Learned Arts | +1 |
| GROW-BF01-OBSERVATION-SOIL | Ilyra examines the field evidence and connects the observed soil/season details to the anomalous growth. | Observation | +1 |
| GROW-BF01-FIELDCRAFT-ASSESSMENT | Ilyra uses the soil, season, and field conditions to make a practical assessment of the site. | Fieldcraft | +1 |
| GROW-BF02-OBSERVATION-TESTIMONY | Ilyra hears the relevant witness accounts and actively compares remembered events with the available record. | Observation | +1 |
| GROW-BF02-DIPLOMACY-WITNESSES | Ilyra completes the witness conversations after hearing the concerns and boundaries expressed by the people involved. This is practice in handling a difficult exchange, not a reward for passing CHK-BF02-ORIN-DIP. | Diplomacy | +1 |
| GROW-GO01-OBSERVATION-MARKS | Ilyra examines the tree marks and interprets the evidence about their direction. | Observation | +1 |
| GROW-GO01-FIELDCRAFT-ROUTE | Ilyra applies the terrain and route conditions to follow the marked route safely; merely accepting Harl's direction without engaging with the route does not trigger this event. | Fieldcraft | +1 |
| GROW-GO02-OBSERVATION-STRUCTURE | Ilyra inspects the watchtower/bell evidence and tests a specific structural hypothesis. | Observation | +1 |
| GROW-GO02-FIELDCRAFT-INSPECTION | Ilyra uses practical knowledge of the structure and its condition to carry out the safe inspection. | Fieldcraft | +1 |
| GROW-SM01-FIELDCRAFT-CROSSING | Ilyra assesses the current and rope tension, then applies that assessment to the ferry crossing. This is a substantial new practical application. | Fieldcraft | +2 |
| GROW-SM01-OBSERVATION-CURRENT | Ilyra interprets the relationship between the visible current, rope behavior, and other crossing evidence. | Observation | +1 |
| GROW-SU01-HISTORICAL-CUSTOM | Ilyra hears the relevant account of the local custom and places it in its historical context. | Historical Knowledge | +1 |
| GROW-SU01-DIPLOMACY-CUSTOM | Ilyra completes the exchange after considering how the custom matters to the people who maintain it. This is not a reward for agreeing with an NPC or passing a hidden approval test. | Diplomacy | +1 |
| GROW-CV04-HISTORICAL-REGISTER | Ilyra compares the conflicting records and identifies the older counting system or the limits of what the records establish. | Historical Knowledge | +2 |
| GROW-CV04-OBSERVATION-CONTRADICTION | Ilyra identifies a meaningful discrepancy between the documents without assuming that either record is wholly reliable. | Observation | +1 |
| GROW-HC01-OBSERVATION-RECESS | Ilyra independently reconstructs or applies the pattern interval and completes the First Nave sequence. Do not award this if a companion supplies the decisive answer and Ilyra only repeats it. | Observation | +2 |

**Award rules and exclusions**

- Every event ID is persistent and idempotent. Apply its award once only across save/load, retries, re-entry, and duplicate event delivery. Clamp the resulting value to the character's current proficiency ceiling.
- The event trigger, not a check result or quest flag alone, authorizes the award. A check may succeed without teaching anything; a failed attempt may teach something only where the event row explicitly says that the attempt and feedback constitute learning.
- Do not award proficiency growth merely for CHK-PRO01-SIVE-HIST, CHK-CV02-FOUNTAIN-OBS, CHK-CV02-CORREN-DIP, CHK-CV03-INTERIM-DIP, CHK-BF02-MIRA-HIST, CHK-BF02-ORIN-DIP, CHK-GO01-MARKS-OBS, CHK-CV04-REGISTER-HIST, CHK-PRO02-CHALKMITE-OBS, or CHK-HC01-RECESS-OBS succeeding. Those checks retain only their separately authored outcomes unless a learning event above is independently triggered.
- No proficiency-growth event is assigned to CV-02 introductions, CV-03 negotiation, HC-02 reporting, the optional chalk-mite observation, companion recruitment, rapport awards, journal entries, or quest completion by itself.
- BF-02 is an Ilyra-only scene. Its learning events award Ilyra only and do not change the companion-presence or rapport rules.
- No learning events are defined for Martial, Guard, Evasion, or Rebuff. Combat remains deferred; do not create combat growth through exploration or dialogue.
- No catch-up award is granted for an event the player bypasses. Optional content remains optional and no listed growth award is required to reach HC-01, HC-02, or the demo endpoint.


No quest awards a character level by itself. Any actual level advancement remains governed by the
separate metaphysical progression system.

### 10.2 Relationship development and event registry

 TAMSIN_RAPPORT            int                        0                         Ilyra–Tamsin relationship value (0–100)

Relationship values increase through two kinds of authored event:

- **Shared experience:** a meaningful story or side-quest event experienced together. These awards do not depend on choosing a flattering dialogue response.
- **Dialogue choice:** a specific response that demonstrates recognition, trust, respect, or a meaningful moment of mutual understanding.

Use only the event awards listed below. Do not increase rapport for every conversation, quest completion, joke, check success, or companion bark. A character may disagree with Ilyra and still grow closer through working together. No negative rapport awards are defined for this slice.

#### Relationship event contract

1. Each relationship event has a stable event ID and an authored recipient/value amount.
2. Apply the increase once only. Persist the applied event ID so scene re-entry, quest replay, save/load, or duplicate event delivery cannot award it again.
3. Clamp each value to 100. Do not allow values below 0.
4. A shared-experience event awards only the characters who are explicitly present and participating at that event. A companion who is absent receives no award and no later catch-up award.
5. A dialogue-choice event awards only the named recipient(s), and only when that exact choice is selected.
6. Do not display raw rapport values to the player. Express relationship development through authored changes in tone, familiarity, optional follow-up dialogue, and party interactions.
7. Rapport may support optional dialogue nuance or availability, but it must never gate recruitment, required quest progress, critical information, or the demo endpoint. Do not use a single rapport threshold as a hidden pass/fail approval test.
8. Keep relationship values distinct from local states such as `ORIN_GUARD`, `LYSA_TRUST`, and the enum-based `SIVE_RAPPORT`. Do not convert those local or rival relationships into this companion-value system without a separate content decision.
9. Use an explicit `increase_rapport` effect with `event_id`, `character_id`, and positive `amount`. It must be idempotent. Do not implement increases by setting a hard-coded replacement value.

#### Authored event registry

| Event ID | Trigger | Recipient | Increase |
|---|---|---|---:|
| REL-SHARED-CV03-JOINT-PLAN | CV-03 resolves to `INTERIM_PLAN = JOINT`; both companions take part in the agreed division of responsibilities. | Tamsin and Corren | +1 each |
| REL-DIALOGUE-CV03-TAMSIN-REASSURE | After Tamsin joins, select stable choice ID `CV03_TAMSIN_JOIN_CHOICE_37_REASSURE` (numbered choice 37): “I would have asked you anyway.” | Tamsin | +1 |
| REL-DIALOGUE-CV03-CORREN-ACKNOWLEDGE | After Corren joins, select stable choice ID `CV03_CORREN_JOIN_CHOICE_40_WITNESS` (numbered choice 40): “A witness would be useful.” | Corren | +1 |
| REL-SHARED-CV03-PARTY-WALK | The optional three-person companion walk `SCN_CV03_PARTY_WALK` (scene 13.5) plays to completion. | Tamsin and Corren | +1 each |
| REL-SHARED-BF01-FIELDWORK | Complete BF-01 with Tamsin and Corren both present as active companions during the field investigation and resolution. | Tamsin and Corren | +1 each |
| REL-SHARED-GO01-GREY-MARKS | Complete GO-01 with Tamsin and Corren both present as active companions during the investigation and resolution. | Tamsin and Corren | +1 each |
| REL-SHARED-GO02-WATCHTOWER | Complete GO-02 with Tamsin and Corren both present as active companions during the investigation and resolution. | Tamsin and Corren | +1 each |
| REL-SHARED-SM01-FERRY | Complete SM-01 with Tamsin and Corren both present as active companions during the investigation and resolution. | Tamsin and Corren | +1 each |
| REL-SHARED-SU01-PILGRIM-MEASURE | Complete SU-01 with Tamsin and Corren both present as active companions during the investigation and resolution. | Tamsin and Corren | +1 each |
| REL-SHARED-CV04-MISSING-REGISTER | Complete CV-04 with Tamsin and Corren both present as active companions during the archive investigation and resolution. | Tamsin and Corren | +1 each |
| REL-SHARED-HC01-FIRST-NAVE | The party reaches the First Nave and completes the shared first expedition sequence (`HC01_FIRST_NAVE_REACHED`). | Tamsin and Corren | +2 each |
| REL-DIALOGUE-HC02-JOINT-REPORT | At the demo endpoint, select stable choice ID `HC02_FINAL_REPORT_CHOICE_86_JOINT` (numbered choice 86): “The three of us saw the same thing. Put our accounts together.” | Tamsin and Corren | +1 each |

The following exclusions are deliberate:

- CV-02 introductions do not award rapport. They establish first impressions before the companions join.
- The other CV-03 joining dialogue options do not award rapport automatically. In particular, teasing or challenging a character is not inherently a positive or negative relationship action.
- BF-02's domestic yard scene explicitly has Ilyra enter alone while the companions remain at the lane entrance without dialogue or reactions. It awards no shared-experience rapport.
- The optional HC-01 notebook banter is comic logistics, not by itself a relationship milestone. Do not award rapport for choosing who carries the notebook.
- Proficiency-check success, quest rewards, and local NPC trust outcomes do not independently award companion rapport unless a relationship event above explicitly says so.

The side-quest awards represent the companions sharing meaningful fieldwork and decisions, not simply receiving credit for a quest flag. The active-party/presence condition is mandatory. If a future scene is staged with Ilyra alone, it must not use one of these shared-experience awards.

#### Save and implementation requirements

Persist both rapport values and the set of applied relationship event IDs. Apply the value increase and record its event ID as one atomic state change. If an event is received twice, the second delivery must have no effect. Save/reload must preserve both the value and the event ledger.

11. Quest recovery and failure behavior
     If the player refuses an optional quest, it remains available until the end of the demo.
     If the player fails a skill check, provide partial information or a second investigative route.
     If the player leaves a regional area mid-quest, quest state persists.
     No NPC can die in the first slice as a result of an optional decision.
     No single optional quest is required to enter the The Sorn Vault.
     If WAYFINDER_HAS_PATTERN is true but the panel was scarred, the puzzle is still solvable with a
      companion hint.
     Companion availability is guaranteed after CV-03; relationship choices change dialogue, not
      recruitment.


                                        WORKING DESIGN DOCUMENT • 21
<PARSED TEXT FOR PAGE: 22 / 31>
                                                                   THE VEYR MARCH | REGIONAL DESIGN PACKAGE


12. Demo completion and handoff state
The demo ends after HC-02. Save the following:
   All completed quest IDs.
   All persistent flags in Section 3.
   Current lead and active party.
   Current map and position.
   Inventory and quest items.
   Any optional clue records.
   Tamsin and Corren relationship values and the applied relationship-event ID ledger.
   The selected final report approach.
The closing scene should communicate that the The Sorn Vault is connected to a place that the March's
accepted history says should not exist. It must not reveal the final sacrifice, the full nature of the Hush,
or the complete cosmological explanation.

13. JRPG warmth and character-encounter inserts
This section adds small authored character moments to the existing quest graph. These scenes do not
add quest IDs, bespoke named characters, required progression gates, or level rewards. Each insert uses
the existing 23-character roster. The scenes should be implemented as optional dialogue or brief
environmental encounters so players can enjoy them without slowing the main story.

13.1 PRO-01 — Camp meal: The respectable portion
Trigger: Optional conversation at the Shale Vault camp before entering the Broken Stair.
Participants: Ilyra, Vessa, Kael, Sive.
State: Set CAMP_MEAL_SCENE_SEEN = TRUE; do not replay after it is set.
Kael: "Four portions. I gave myself the larger one because I carried the pot all the way up here."
Sive: "That is not how sharing works."
Kael: "It is how carrying a heavy pot works."
Vessa: "We have not entered the ruin and already we are arguing over supplies. Excellent."
Ilyra: "Should I record the extra portion as a field expense?"
Kael: "Only if you record the smaller portions as a failure of leadership."
Player choices:
89. [Playful] "I can resolve this scientifically. Everyone trades bowls until they are satisfied."
Sive: "That is not science. That is a committee with spoons."
Vessa: "A promising idea. You may have a future in the Collegium. They love a committee."
90. [Practical] "We should eat before the weather changes."
Kael: "At last, someone who understands that food gets cold while we argue."
91. [Curious] "What did the previous expedition eat?"
Vessa: "Hard bread, cold beans, and a cook who believed pepper could fix anything."

13.2 PRO-02 — Dust Gallery: The chalk-mite
Trigger: Inspect the pale mineral seam after recovering the first stone piece. Set CHALK_MITE_OBSERVED = TRUE
when the scene resolves.
Participants: Ilyra, Kael, Sive.



                                          WORKING DESIGN DOCUMENT • 22
<PARSED TEXT FOR PAGE: 23 / 31>
                                                                    THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Encounter: A tiny stone-colored, gecko-like creature emerges from a crack and steals Ilyra's survey chalk. It is harmless,
not a named pet, and not a persistent companion.
Ilyra: "Is that a little animal? It has just run off with my chalk."
Kael: "It seems more interested in the pale seam than in us."
Sive: "It may feed on the mineral residue. Do not scare it; I want to see where it goes."
Kael: "I can manage that. We are the ones trespassing in its home."
Player choices:
92. [Gentle] "Leave a little chalk near the crack. It can have that instead."
The creature drops the stolen chalk, takes the offered piece, and slips back into the crack. Ilyra: "A fair trade. I am putting that in the report."
93. [Observation Check | CHK-PRO02-CHALKMITE-OBS] "It is following the pale mineral seam. It may be feeding on the residue."
Sive: "That is plausible. Annoyingly plausible." Gain optional field note.
94. [Playful] "I think it has already claimed the site."
Kael: "Then we should ask its permission before we leave."
For choices 93 and 94, the creature slips back into the crack and Kael retrieves the stolen chalk once it is clear of the opening. All three branches therefore resolve with Ilyra recovering her survey chalk. Set CHALK_MITE_OBSERVED = TRUE after any branch resolves.

13.3 CV-01 — Wayfarer's Rest: The house special
Trigger: Optional meal conversation after lodging is secured. Set BRAM_STEW_SCENE_SEEN = TRUE after the
conversation.
Participant: Bram, with Ilyra.
Bram: "House special tonight: root vegetables, river barley, and a little pepper. There is one more
ingredient, but I only tell you what it is if you guess wrong."
Ilyra: "Is that part of the recipe, or part of the entertainment?"
Bram: "It is now. The last version was too easy to guess."
Player choices:
95. [Curious] "What is the hidden ingredient?"
Bram: "Patience. It has to simmer all afternoon."
Ilyra: "Patience is not an ingredient."
Bram: "Not if you are determined to be difficult."
96. [Playful] "I would like to file a formal challenge against the stew."
Bram: "Very good. The stew has been expecting you."
97. [Sincere] "It smells wonderful. Thank you."
Bram: "There. Someone who knows how to accept a meal. Eat while it is hot."

13.4 CV-02 — Market square: Three explanations
Trigger: Optional ambient interaction after the Unheard Tremor. Set MARKET_RUMOR_SCENE_SEEN = TRUE after the
vignette.
Actors: Generic ambient citizens only; they are not named or persistent NPCs.
Three citizens offer competing explanations for the dry fountain: a blessing, a hidden water pipe, or a
decorative basin that people have somehow misremembered. A child places a copper button on the rim
and says, "For the water, when it remembers." An adult gently guides the child away from the crowd.
This scene creates warmth and local color without establishing the button as a magical object or creating
a new quest.


                                          WORKING DESIGN DOCUMENT • 23
<PARSED TEXT FOR PAGE: 24 / 31>
                                                                      THE VEYR MARCH | REGIONAL DESIGN PACKAGE


13.5 CV-03 — Companion walk: Three unresolved disputes
Trigger: Optional party conversation after CV-03 while walking from Castellan's Hall toward the Market Ward. Set
CV03_PARTY_BANTER_SEEN = TRUE after playback.
Participants: Ilyra, Tamsin, Corren.
Corren: "You volunteered before the Castellan had finished her sentence."
Tamsin: "You waited until she had finished."
Corren: "I was listening."
Tamsin: "You were preparing your reply."
Corren: "Both can be true."
Ilyra: "I thought that went better than expected."
Tamsin: "It did. We all left with the same assignment."
Corren: "And we left with only three disagreements. I would call that progress."

13.6 BF-01 — Barleyfold: The bell-goat
Trigger: Optional inspection near the affected field. Set BARLEYFOLD_LATCH_REPAIRED = TRUE only if the player
repairs the latch.
Participant: Lysa.
Encounter: A farm goat repeatedly steps over the same low fence instead of using the open gate. It wears an
ordinary small bell with an uneven two-note jingle.
Lysa: "The gate is open. It knows the gate is open. It has known for six years. It still jumps the fence."
Ilyra: "Perhaps it likes the fence better."
Lysa: "It dislikes being told what to do. We have that much in common."
Player choices:
98. [Playful] "Have you tried asking politely?"
Lysa: "Every morning. Still waiting for an apology."
99. "It steps over the same loose board each time. The board may be easier than
    the gate latch."
Lysa: "I fixed that board twice. I am starting to think the goat is doing it on purpose."
100.    [Practical] "I can mend the latch while I'm here."
Lysa: "That would help. Do not tell the goat. It will think I am taking its side."
Outcome: BARLEYFOLD_LATCH_REPAIRED = TRUE; minor supplies. Do not overwrite LYSA_TRUST, which
records the main BF-01 resolution.

13.7 BF-02 — Muirneth: Ordinary things first
Trigger: After Mira's first greeting and before the player asks about the settlement's history. Set
ALDERMERE_DOMESTIC_SCENE_SEEN = TRUE after the exchange.
Participants: Mira, Orin, Dalen, Ilyra. Ilyra enters the yard alone; any recruited companions remain at the lane entrance and have no dialogue or reactions during this scene. Dalen is physically at the mill, offscreen; his lines are called from there and should be staged as a distant voice, not as if he were standing in the yard.
Mira is keeping a cloth over a cooling loaf while Orin insists the visitors should remain outside. Dalen
calls from the mill because the wheel has stopped again. Set ORIN_GUARD = GUARDED when this scene begins; each player choice below explicitly updates it.
Mira: "If you have questions, ask me after the bread cools. If you ask now, Orin will answer for me. He
has never been good at describing bread."
Orin: "I can describe bread perfectly well."
Mira: "You once described a loaf as 'structurally sound'."


                                           WORKING DESIGN DOCUMENT • 24
<PARSED TEXT FOR PAGE: 25 / 31>
                                                                     THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Dalen: "It was structurally sound. You could have built a wall with it."
Orin: "It kept for a week."
Mira: "So would a paving stone."
Player choices:
101.    [Warm] "I would be happy to wait. It smells wonderful."
Mira: "Good. Someone here understands the important questions."
Outcome: ORIN_GUARD = LOWERED.
102.    [Direct] "We need to understand why this place has appeared."
Orin: "Then ask. But don't speak about us as if we're an exhibit."
Outcome: ORIN_GUARD = GUARDED.
103.    [Playful] "I have met scholars who would classify that loaf as a building material."
Dalen: "Then I would like to see their oven."
Outcome: ORIN_GUARD = LOWERED.
This scene deliberately grounds the impossible settlement in food, family teasing, and a miller's practical
concern. Its inhabitants do not know they are supernatural.

13.8 GO-01 — Grey Orchard: The bellfinch
Trigger: Optional conversation with Harl near the woodland path. Set BELLFINCH_SCENE_SEEN = TRUE after the
exchange.
Ilyra: "Does the bellfinch always sing before it rains?"
Harl: "No. Sometimes it sings after the rain. Sometimes it sings because it is a bird and birds do that."
Ilyra: "That makes it a poor weather guide."
Harl: "It is a very reliable bird. Just not at predicting weather."
The bellfinch is a recurring local bird species, not an individual named creature or an explicit omen. Its
three-note descending call can recur faintly near Sorn Ridge.

13.9 GO-02 — Old Watchtower: Maintenance ritual
Trigger: Optional interaction with Edric after inspecting the bell chamber. Set EDRIC_RITUAL_SCENE_SEEN = TRUE
after the exchange.
Edric: "The bell casing sticks when the weather changes. I tap it twice. Does not fix a thing, but I have
done it for twenty years. Hard habit to break."
Ilyra: "You think the bell knows you are doing it?"
Edric: "No. But after twenty years, I have earned the right to complain about it."

13.10 SM-01 — Southern Meadows: The river has right of way
Trigger: First conversation with Jory after he explains the empty crossing. Set JORY_BANTER_SCENE_SEEN = TRUE
after the exchange.
Jory: "People think a ferry is just a boat and a rope. It is mostly a way of arguing with the river and
hoping the river lets you win."
Ilyra: "Does the river ever agree?"
Jory: "No. That is why I do all the talking."
If Ansel is present:



                                          WORKING DESIGN DOCUMENT • 25
<PARSED TEXT FOR PAGE: 26 / 31>
                                                                     THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Ansel: "I brought a weatherproof map of the crossing."
Ilyra: "It is already wet."
Ansel: "The weather has been unusually persistent."
Jory: "That map has more river on it than the actual river."
Ansel: "It is a useful feature. Shows you where not to stand."

13.11 SU-01 — Three-Stone Rise: A pocket-sized promise
Trigger: Optional conversation with Nessa at the Three-Stone Rise while SU-01 is available. Set NESSA_MET = TRUE and NESSA_CUSTOM_SCENE_SEEN = TRUE after the exchange.
Ilyra: "Does it have to be something valuable?"
Nessa: "No. It should be something small you will notice is missing. That is what makes you remember
leaving it."
Ilyra: "Why a button, then?"
Nessa: "Everyone has a button. Most people do not miss one until the wind gets through the gap."
Player choices:
104.     [Warm] "I'll leave a button from my travel coat."
Nessa: "Then you will remember this road. And you will have to mend your coat when you get home."
105.     [Curious] "Does anyone collect the offerings?"
Nessa: "Sometimes the rain takes them. Sometimes the birds do. Sometimes a child finds one. The
promise belongs to the person who left it."
106.     [Skeptical] "It won't change whether someone gets home."
Nessa: "No. But it might remind them to watch their step and keep going carefully."

13.12 HC-01 — Resonant Gallery: An echo with poor manners
Trigger: After the party speaks near the first recess. The room repeats the final word of a spoken sentence a
moment later, from the wrong direction. Set HC_ECHO_SCENE_SEEN = TRUE after the first response.
Tamsin: "Keep your voices low."
Echo: "Low."
Corren: "I have been interrupted by people with better manners."
Echo: "Architecture."
Ilyra: "It is only repeating the last word. It is not answering us."
Tamsin: "Then stop talking to it. We have work to do."
Corren: "At last, a plan we can all follow without another meeting."
The echo stops after the party moves deeper into the chamber. It is a moment of uncanny levity, not a
sentient comic character.

13.13 HC-01 — Split Passage: Who carries the notebook?
Trigger: Optional party banter before choosing a route. Set HC_NOTEBOOK_BANTER_SEEN = TRUE after playback.
Corren: "Ilyra, are you writing all of this down?"
Ilyra: "Yes."
Tamsin: "Then why are you carrying the field kit, the lamp, and the notebook?"
Ilyra: "Because you both said you had a free hand."
Corren: "I said I would help. I did not offer to carry the entire archive."

                                          WORKING DESIGN DOCUMENT • 26
<PARSED TEXT FOR PAGE: 27 / 31>
                                                                     THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Tamsin: "I am carrying the rope."
Ilyra: "It is tied to your belt. You are not actually holding it."
Tamsin: "It is still with me. That counts."
Player choice: "I'll carry the notebook. You two can negotiate the lamp." / "Corren, you have the free
hand." / "Tamsin, you volunteered for the rope; take the notebook too."
Each option produces a short companion response only. No inventory penalty or hidden relationship
gate. After the party settles the equipment, the route discussion continues:
Tamsin: "The longer gallery is the safer route."
Corren: "The shorter passage saves time. I mention it only because someone should."

13.14 HC-01 — Misaligned Room: The wall that retreats
Trigger: Optional inspection of the far wall in the Misaligned Room before reaching the First Nave. Set
HC_MISALIGNED_WALL_SEEN = TRUE after any response, including choosing to move on.
Participants: Ilyra and Tamsin.
The far wall appears to move farther away as the party approaches. The effect is visual; the room remains
navigable and no impossible geometry is required.
Player choices:
- "The ribs seem farther apart as we approach."
  Tamsin: "Then the wall has not moved. It only looks that way."
- "The spacing repeats the three-part interval from the pattern copy."
  Ilyra: "Three, a pause, then three again. I'll note it."
- "Move on."
These are ordinary interpretive choices, not proficiency checks. They grant no proficiency growth,
relationship change, item, or required clue. The player may leave without inspecting the wall.

13.15 Tonal safety and implementation rules
   The inserts are optional except where explicitly listed as a required quest step.
   No insert adds a named character; the chalk-mite, bell-goat, and bellfinch are generic
    creatures/species and do not have quest identity.
   The bellfinch's three-note call is an atmospheric motif, not a confirmed explanation for the Hollow
    Choir.
   The chalk-mite must not become a combat pet or recurring mascot.
   The Muirneth domestic scene must precede any heavy exposition about the settlement's impossible
    status.
   The The Sorn Vault echo must be brief and must not turn the dungeon into a comedy space.
   Character affection should emerge through shared history, practical help, and teasing; do not force
    instant friendship.
   Keep scene lengths short. Most optional inserts should take 20–60 seconds to read or play.



13.16 Runtime narration and environmental interaction text

The following exact player-facing narration and interaction text currently appears in runtime scripts. It is included here so it remains part of the authored content source rather than code-only prose.

**CV-02 — Market square event**
On entering the square, event narration reads: “The fountain begins to sound like flowing water. The basin is dry.” It is followed by: “A shadow crosses the lower rim just as the sound starts. Nearby citizens say the fountain worked when they were children.”
After Sera reviews the pattern copy, confirmation narration reads: “Sera studies the pattern copy and confirms that it resembles a fragment associated with the Sorn Vault.”

**PRO-01 — Supply case**
Trigger: Inspect the supply case during expedition preparation.
Interaction text: “You pack the field supplies.”

**PRO-02 — Wall marks and floor niche**
After Ilyra studies the wall marks, the interaction feedback reads: “You count one, two and three marks.”
When the floor plate opens the east-wall niche, the feedback reads: “The floor clicks. A niche opens in the east wall.” The niche reveals the third stone piece required for the existing puzzle objective.

**HC-01 — Resonant Gallery**
First Nave entrance narration: “Three low notes sound. The shallow depression in the floor shows a settlement beneath a different sky: a road, a mill wheel, and a lit window.”
Recess interaction prompt: “Three shallow recesses are set into the wall. Touch them in order.”
If the panel was preserved, the pattern copy reads: “Fine lines link three recesses. The line leaves the second recess for the first, then runs on to the third.”
If the panel was scarred, the pattern copy reads: “The line leaves the second recess for the first. The last link is too faint to read.” The prompt when inspecting the damaged copy is: “One link is hard to make out.”
After the correct sequence is entered, the party may inspect the recesses again; Ilyra says: “The recesses are lit. The way north is open.”
After an incorrect sequence, feedback reads: “A low tone sounds. The sequence resets.”
Optional record fragment in the longer gallery: “A shallow tablet records a row of marks: three gaps, a pause, then three again. It echoes the pattern copy.” This is optional corroborating evidence, not a required puzzle key.
If the player steps onto the unstable slab, feedback reads: “A slab gives way. You slide back to the start of the passage, unhurt.”

**Sorn Ridge approach**
View narration: “The ridge rises above the plateau. A narrow cleft cuts into the stone, and the wind coming out of it carries a faint, low note.”
If access has not been granted, follow-up narration: “The approach is closed off with a barricade.”

**HC-02 — Closing report**
After the report choice, the closing narration is the same for all routes:
- “The accepted histories of the March say that no settlement ever stood where the stone showed one.”
- “On the table, the pattern copy shows the same three marks in a row. Somewhere beyond the records, a mill wheel turns and a window stays lit.”
End card: “The first expedition is complete. This is the end of the vertical slice. Thank you for playing.”

These passages are presentation text, not additional dialogue choices, checks, relationship events, or quest gates. Preserve the unresolved nature of the First Nave image.


14. Dialogue pass notes and remaining continuity checks
   Primary dialogue edits: Vessa, Kael, Sive, Bram, Tamsin, Corren, Sera, Maelin, Edrin, Oren, Hesta,
    Pellia, Lysa, Mira, Orin, Dalen, Harl, Jory, Ansel, Nessa, and the party exchanges in the The Sorn Vault.
   Voice calibration: Vessa now teaches through practical advice; Kael speaks in concrete field terms;
    Sive remains incisive without sounding like a debate exercise; Tamsin favors observable facts and
    safety; Corren remains polished but speaks plainly when action is needed; Ilyra expresses curiosity
    through specific observations; Nessa is warm and grounded rather than cryptic.
   Clarity edits: lines now identify the relevant object, event, or uncertainty more explicitly. Several
    replies that previously sounded like aphorisms have been rewritten as direct answers to the
    question asked.
   Continuity correction: Vessa is not present in the Sealed Chamber and no remote communication
    method is established. Her response has been moved to the return-to-camp scene. Do not spawn her
    in the chamber or play a remote voice.
   Continuity item for implementation: the main quest-flow arrow lists optional quests in sequence, but
    Section 4 states they are freely orderable after CV-03. Implement them as parallel optional branches,
    not a mandatory chain.
   Continuity item for implementation: BF-02 is described as available after the Muirneth
    manifestation appears, while its unlock condition references either BF-01 completion or
    TOWN_STATE = INVESTIGATING. Use ALDERMERE_VISIBLE as the actual gate; the first Overlook
    visit should set it through the scripted reveal.
   Continuity item for implementation: the First Nave report choice refers to the same three-note
    phenomenon, but the final line says the closing image is Muirneth. Stage the reflection as an
    identifiable settlement image without implying the full settlement has already materialized.


                                         WORKING DESIGN DOCUMENT • 27
<PARSED TEXT FOR PAGE: 28 / 31>
                                                           THE VEYR MARCH | REGIONAL DESIGN PACKAGE


   Continuity item for implementation: Sive uses they/them pronouns in this document. Preserve those
    pronouns in dialogue tags, barks, journals, and implementation data.
   No numerical proficiency thresholds, new named characters, new quests, or new level rewards are
    introduced by this dialogue pass.




                                    WORKING DESIGN DOCUMENT • 28
<PARSED TEXT FOR PAGE: 29 / 31>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE



14.1 Repository-wide multi-pass dialogue audit — 2026-12-24

The audit covered the complete authored dialogue inventory in this Quest Log, all optional/tonal inserts and runtime text registers in Section 13, the Regional Master voice cards, the Character Voice and Encounter Guide, the Dialogue Craft and Iterative Refinement Protocol, and runtime dialogue-bearing JavaScript files. The regional area documents were also checked for dialogue or voice guidance that could conflict with the Quest Log.

**Material revisions made in this pass**
- CV-03 meeting: converted the opening institutional position statements into a responsive exchange. Maelin's civic concern now prompts Edrin's immediate safety proposal, Sera's concern about merely displacing the disturbance, Oren's jurisdiction distinction, and a practical clarification between them. The four positions and all four player approaches remain intact.
- BF-02 scene conclusion: replaced repeated declarations that the inhabitants are people with specific details the party has just witnessed. Ilyra notices domestic familiarity, Tamsin notices Orin's protective action and the residents' vulnerability, and Corren turns that recognition into a careful reporting decision. The scene's ethical conclusion and report branches remain unchanged.
- HC-02 First Nave: made Ilyra's first response identify the visible details rather than explain the image abstractly. The discovery remains unresolved and the settlement is not given a confirmed explanation.
- PRO-02 Learned Arts response: clarified Sive's warning to refer to possible panel damage rather than calling the unknown object an instrument.
- Migrated the existing Misaligned Room runtime exchange into Section 13.14 as ordinary interpretive choices, not proficiency checks; removed the false check labels and unused Learned Arts state from js/09d-sorn.js. Clarified the area design in docs/07.
- Added Section 13.16 as the canonical register for existing runtime narration and interaction text: CV-02 fountain event and Sera confirmation, supply case and wall-mark feedback, floor-niche feedback, both pattern-copy descriptions, damaged-copy prompt, recess prompt/success response, incorrect-sequence feedback, optional record fragment, slab hazard feedback, Sorn Ridge view narration, First Nave entrance narration, and HC-02 closing text.
- Runtime copies were synchronized for the audited CV-03 meeting exchange (js/09b-districts.js), the HC-02 First Nave reaction and Misaligned Room exchange (js/09d-sorn.js), and the chalk-mite and Learned Arts panel exchanges (js/06-vault.js). The chalk-mite gentle branch now reads “A fair trade” in both sources.
- Removed a duplicate Nessa sample answer from docs/06; the area overview now points to the exact SU-01 dialogue in this Quest Log.

**Dialogue retained after review**
The prologue exchanges, Bram and the service conversations, Tamsin/Corren introductions, the rural witness conversations, Harl/Edric/Jory/Nessa/Edda exchanges, camp meal, house special, market rumor, party walk, bell-goat, Muirneth domestic scene, bellfinch, maintenance ritual, river banter, pocket-sized promise, Sorn echo, notebook banter, and the three HC-02 report approaches were reviewed. They were retained because their voices, scene functions, clarity, and tonal scale already meet the project's standard; no synonym-only changes were made.

**Repository synchronization and outstanding implementation checks**
- This Quest Log remains the exact dialogue and branch authority. Runtime dialogue must be synchronized to it; do not let copied JavaScript strings become a second authoring source.
- The runtime CV-03 meeting currently omits the authored Diplomacy-check option 36 and its registered CHK-CV03-INTERIM-DIP outcome. This is an implementation/content-parity defect, not permission to remove the authored branch or make it an unconditional option. Implement it through the shared check service before treating CV-03 dialogue as complete.
- Several optional regional quest conversations are authored here but are not all present in the current playable JavaScript. Their absence is an implementation scope/completion issue; do not invent substitute dialogue or mark them complete based only on this editorial audit.
- Remaining runtime check-parity defects: js/05-story.js exposes the Sive Historical Knowledge option without evaluating CHK-PRO01-SIVE-HIST; js/06-vault.js exposes the Learned Arts panel option without evaluating CHK-PRO02-PANEL-ARTS; js/09-town.js exposes the fountain Observation option without evaluating CHK-CV02-FOUNTAIN-OBS and omits Corren's CHK-CV02-CORREN-DIP option; js/09b-districts.js omits CV-03 Diplomacy option 36 and CHK-CV03-INTERIM-DIP; js/09d-sorn.js exposes the scarred-panel Observation option without evaluating CHK-HC01-RECESS-OBS. These are implementation blockers already covered by docs/09 acceptance requirements; do not present bracket labels as player-facing text or allow unconditional success. These check-service gaps were not implemented as part of the dialogue editorial pass.

This is an editorial and source-alignment pass. It does not add quests, named characters, new flags, new mechanics, or a new explanation for the Hush, Muirneth, or the Sorn Vault.


15. Dialogue QA — v0.5 editorial standard and corrections
This pass treats dialogue as spoken performance, not polished lore prose. A line must make sense when
heard once, in context, without the player having to reread it to infer the intended meaning. Characters
may be clever, poetic, formal, or eccentric, but they must still be clear about what they mean.

15.1 First-read clarity rules
   Name the object before giving instructions about it. If a character mentions a tool, explain what it is
    or show it in the scene before relying on the term.
   Give the reason for a warning when the reason is not obvious. “Do not touch that” should be
    followed by what could happen, or by a visible demonstration.
   Avoid metaphors that obscure the practical meaning of a line. A memorable phrase is not useful if
    the player cannot tell what action it describes.
   Keep player choices answer-shaped. A response to “What happened?” should report an observation,
    not introduce an unrelated slogan or abstract position.
   Use concrete nouns and active verbs. Avoid chains of abstract terms such as “the pattern’s
    relationship to the region’s continuity” in ordinary conversation.
   Do not make characters explain information they have no reason to know. Separate observation,
    inference, rumor, and confirmed fact.
   Read every exchange aloud. If a line sounds like a written maxim rather than something this
    character would say in this situation, rewrite it.

15.2 Tool and archaeology continuity: the surface kit
The earlier “rubbing kit” instruction was unclear and implied an unsafe or unexplained procedure. The
revised scene uses a surface kit containing a soft brush, a hand-lamp, and field paper. The brush clears
loose dust; the lamp reveals shallow marks through angled light. The player is explicitly told not to
scrape the panel or press paper or tools against it until its surface has been examined. Ilyra sketches the
visible marks on the field paper and makes a hand-drawn pattern copy. The quest item is therefore
called “pattern copy,” not “rubbing.” Metal tools are not forbidden as an unexplained rule; the concern is
scratching an unknown, potentially delicate surface.

15.3 Character voice guide
Character                                             Voice direction

Ilyra / Wayfinder                                     Curious, observant, earnest, occasionally playful.
                                                      She asks specific questions and describes what
                                                      she sees. She should not sound like a detached
                                                      lecturer or a constant source of quips.
Tamsin / Warden                                       Direct, practical, protective. Uses short sentences
                                                      under pressure. Humor is dry and usually
                                                      accidental. Avoid making her bark orders in
                                                      every scene.
Corren / Envoy                                        Polished and socially alert, but not needlessly
                                                      ornate. Uses wit to defuse tension or expose a
                                                      contradiction. In danger, he becomes plain-
                                                      spoken.


                                      WORKING DESIGN DOCUMENT • 29
<PARSED TEXT FOR PAGE: 30 / 31>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Vessa                                                 Experienced expedition leader. Gives concrete
                                                      instructions and explains the reason for
                                                      precautions. Authority comes from competence,
                                                      not aphorisms.
Kael                                                  Practical field hand with warm, grounded humor.
                                                      Talks about equipment, weather, footing, food,
                                                      and people. Avoid generic “wise companion”
                                                      phrasing.
Sive                                                  Competitive scholar: precise, skeptical,
                                                      occasionally cutting. Their intelligence should
                                                      appear in what they notice, not in elaborate
                                                      debate-club sentences. Preserve they/them
                                                      pronouns.
Nessa                                                 Warm, patient, rooted in local practice. She
                                                      explains customs plainly without becoming
                                                      cryptic or delivering universal life lessons.
Bram                                                  Hospitable, gently theatrical, fond of small jokes.
                                                      He should sound like an innkeeper entertaining a
                                                      guest, not a narrator delivering punchlines.
Lysa and other rural characters                       Practical and specific. They begin with the
                                                      immediate problem affecting their work or
                                                      family, not with theories about the ancient
                                                      mystery.


15.4 Continuity and clarity corrections still required during implementation
   The surface kit must be shown and briefly explained during expedition preparation before Vessa
    refers to its contents. Do not make “surface kit” a mysterious item name with no explanation.
   The Sealed Chamber scene must not play Vessa’s response remotely unless a communication device
    or magical communication method has already been established. Preferred implementation: move
    Vessa’s approval to the return-to-camp conversation.
   The optional regional quests are parallel branches after CV-03. The quest-flow diagram must not
    imply they form a mandatory sequence.
   BF-02 is gated by ALDERMERE_VISIBLE. The first Overlook visit after the regional investigation
    begins triggers the reveal and sets the flag. BF-01 completion is not a mandatory requirement.
   At HC-02, the reflection should show only a partial, distant settlement image: mill wheel, road, and lit
    window. Do not imply the full settlement has physically appeared at this point.
   The three-note sound is heard at the fountain, the Muirneth manifestation, and the The Sorn Vault.
    Dialogue should describe the similarity without claiming a proven common cause.
   The “rubbing” item is renamed “pattern copy” throughout quest text and UI. Update item registry,
    objective text, journal entries, and companion barks to match.
   The dialogue choice in the Shale Vault must not offer a “rubbing” action after the surface-kit
    instruction. Use “copy the pattern” consistently.




                                      WORKING DESIGN DOCUMENT • 30
<PARSED TEXT FOR PAGE: 31 / 31>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE


15.5 Editorial acceptance checklist
☐ A first-time player can identify every object, person, location, and action referenced in the line.
☐ The response answers the question or reacts to the immediately preceding action.
☐ The line can be spoken naturally in one breath or is intentionally broken into playable beats.
☐ The character’s vocabulary and humor match their established voice.
☐ No metaphor replaces an instruction the player needs to understand.
☐ No unexplained technical or scholarly term is required to understand a critical interaction.
☐ The dialogue does not state an inference as a confirmed fact.
☐ Player choices are meaningfully distinct without forcing a moral-alignment reading.
☐ Branch outcomes, flags, pronouns, quest gates, and scene triggers remain consistent.

15.6 Scope of this pass
216 existing dialogue or instruction paragraphs were directly rewritten, with terminology normalized
across the document. The quest structure and progression rules were not redesigned. This is an editorial
revision, not a canon expansion. Any new factual detail about tools or procedures must remain
consistent with the surface-kit definition above.




                                      WORKING DESIGN DOCUMENT • 31