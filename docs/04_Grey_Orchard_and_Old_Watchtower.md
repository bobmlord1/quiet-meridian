> **Geography update (implemented):** The orchard rises north of the town from the North gate; Old Orchard Lane links the Fallen Circle to Barleyfold. Where older text below describes separate outdoor maps, this note takes precedence.

<PARSED TEXT FOR PAGE: 1 / 3>
                                                              THE VEYR MARCH | REGIONAL DESIGN PACKAGE




Region Document — The Grey Orchard
and Old Watchtower
Document ID: VM-REG-04
Version: 0.2
Status: Proposed vertical-slice content

1. Area purpose
The Grey Orchard provides the region's wooded exploration space. The Old Watchtower provides a
compact, contained sub-dungeon and a physical reminder of earlier border conflicts.
This area should deliver a different mood from the Barleyfold: less domestic, more atmospheric, and
moderately dangerous without becoming a horror level.

2. Geography and traversal
The Grey Orchard lies north of Inverraigh. The main road enters through a timber gate and follows an
old forestry path. A side path leads to a clearing and then to the Old Watchtower.
Subareas:
1. Orchard Gate: transition from road to woodland; signs warn of unstable branches.
2. Grey Path: winding route with distinctive pale-barked trees and visible tracks.
3. Fallen Circle: clearing with old boundary stones and a gathering point.
4. Woodcutter's Shelter: a practical camp, not a full settlement.
5. Watchtower Rise: exposed slope and broken stair to the tower.
6. Old Watchtower Interior: two compact floors and a roof platform.

3. Named characters
   Harl Fen: woodsman who knows the safe paths. Laconic, observant, and reluctant to discuss the old
    stories unless asked directly.
   Edric Thorne: caretaker of the abandoned watchtower. Wry, proud, and irritated that the town only
    remembers the tower when it needs something.
Neither character is an all-purpose quest board. Their quests emerge from specific local events.

4. Quest GO-01 — Marks in the Grey
Quest giver: Harl Fen.
Premise: Harl finds three fresh cuts on a pale tree, each matching an old mark carved into the stones
near the Fallen Circle. He believes someone has been marking a route, but the marks appear too high on
the trunk to have been made from the ground.
Objectives:
1. Speak with Harl at the woodcutter's shelter.
2. Inspect the three marked trees.


                                      WORKING DESIGN DOCUMENT • 1
<PARSED TEXT FOR PAGE: 2 / 3>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE


3. Follow the marks to the Fallen Circle.
4. Examine the central boundary stone.
5. Decide whether to report, erase, or document the marks.
Choices:
   Document the marks: Observation or Historical Knowledge check reveals they match the pattern
    from the Shale Vault. GREY_MARKS = DOCUMENTED.
   Erase the marks: protects the local path but removes one optional clue. GREY_MARKS = ERASED.
   Ask Harl to keep watch: earns Harl's trust and an optional future warning. HARL_TRUST = WATCH.
Main quest remains available regardless of choice.

5. Quest GO-02 — A Bell Without a Rope
Quest giver: Edric Thorne.
Premise: the watchtower bell has sounded twice during calm weather. The bell rope is missing, the
clapper is fixed, and the tower has no active mechanism capable of ringing it.
Objectives:
1. Speak with Edric at the tower base.
2. Inspect the bell chamber.
3. Climb to and inspect the roof platform and the old signal notch. The roof platform is physically accessible before this quest is completed.
4. Compare the sound's timing with Ilyra's pattern notes.
5. Tell Edric what the evidence supports.
Choices:
   Tell Edric it is likely a resonance from the ridge: he accepts a cautious explanation; EDRIC_REPORT
    = RESONANCE.
   Tell him the tower is unsafe and should be closed: he complies but resents the lack of explanation;
    EDRIC_REPORT = CLOSED.
   Show the pattern copy (requires `WAYFINDER_HAS_PATTERN`): he recognizes a similar
    notch on an old route marker; EDRIC_REPORT = PATTERN.
Reward: a route note pointing toward the Old Pilgrim Road and a marked safe route onward. The reward does not unlock the roof platform, which is already required for the quest.

6. Encounter design
The woodland contains one optional small encounter and one environmental navigation challenge.
Avoid random respawning enemies. The tower may have a single encounter or hazard, depending on
the final combat design.
Potential threat types are intentionally generic until the creature ecology is approved: territorial
woodland animal, disturbed scavenger, or unstable magical growth. Do not introduce a named monster
species as canon in this document.

7. Environmental storytelling
   The trees have pale bark, but ordinary leaves and roots.
   A few paths show signs of recent passage even when Harl says no one uses them.
   The tower's upper bell chamber contains dust disturbed in a circular pattern.




                                         WORKING DESIGN DOCUMENT • 2
<PARSED TEXT FOR PAGE: 3 / 3>
                                                            THE VEYR MARCH | REGIONAL DESIGN PACKAGE


   One wall has old weather marks that align with the The Sorn Vault's geometry, but not with the Shale
    Vault pattern exactly.

8. Implementation boundaries
   One woodland map and one small watchtower interior map.
   Two named local characters.
   No full forest survival simulation.
   No day/night dependency for quest completion.
   The bell event is scripted and does not imply a general sound-puzzle system beyond the demo.




                                     WORKING DESIGN DOCUMENT • 3