> **Geography update (implemented):** Sorn Ridge is a split group of dark peaks with a lit seam above the vault entrance. Where older text below describes separate outdoor maps, this note takes precedence.

<PARSED TEXT FOR PAGE: 1 / 2>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE




Region Document — Slate Uplands and
Old Pilgrim Road
Document ID: VM-REG-06
Version: 0.3
Status: Proposed vertical-slice content

1. Area purpose
The Slate Uplands are a transition zone between the inhabited March and the Sorn Ridge. The Old
Pilgrim Road is an older route that predates the current town walls and remains associated with local
religious customs.
This area should prepare the player for the The Sorn Vault without revealing too much. It is a place of
wind, exposed stone, old markers, and long views.

2. Geography
A road branches east from the upper edge of Inverraigh, climbing through low slate outcrops. The path
passes several old pilgrim stones before reaching a sheltered plateau and the approach to Sorn Ridge.
Subareas:
1. Lower Pilgrim Road: a worn road with occasional cairns and roadside niches.
2. Three-Stone Rise: three standing stones with shallow grooves and a view up to Sorn Ridge.
3. Abandoned Quarry Spur: optional short side path; contains tool marks and a blocked cut.
4. Pilgrim Shelter: small roofed shelter used by travelers; contains a Hearthbound offering niche.
5. Sorn Ridge Approach: visible entrance route to the The Sorn Vault, secured until the main quest
    grants access.

3. Named characters appearing here
   Nessa Orl begins at the Old Shrine in Inverraigh. During SU-01 she may meet Ilyra at Three-Stone Rise, then return to the Old Shrine; she does not need to be staged at the Pilgrim Shelter for this quest.
   Ansel Thatch may appear at the lower road as a passing trader if the player has met him in the
    Southern Meadows. During SM-01, if previously met, he is physically present at the Ferry Landing for the witness conversation.
No new named NPC is introduced in this area.

4. Quest SU-01 — The Pilgrim's Measure
Quest giver: Nessa Orl at the Old Shrine in Inverraigh.
Premise: Nessa asks the player to restore a small offering at the Three-Stone Rise. She explains that the
custom is not meant to appease a god; it marks a promise made by travelers to return safely and
remember those who did not.
Objectives:
1. Speak with Nessa in Inverraigh.
2. Travel to the Three-Stone Rise.



                                       WORKING DESIGN DOCUMENT • 1
<PARSED TEXT FOR PAGE: 2 / 2>
                                                              THE VEYR MARCH | REGIONAL DESIGN PACKAGE


3. Inspect the three grooves.
4. Restore the offering using a simple item found nearby or a carried supply.
5. Decide whether to leave the old marker untouched or record its unusual alignment.
Choices:
   Respect the custom: restore the offering and leave the stones alone. PILGRIM_MARK = RESPECTED.
   Document the alignment: use Observation or Historical Knowledge to record a geometric relation
    that matches the Shale Vault pattern. PILGRIM_MARK = DOCUMENTED.
   Question the custom: ask Nessa why the practice continues. Use the exact SU-01 dialogue and
    response authored in docs/08; this area overview is not a separate dialogue source. PILGRIM_MARK =
    QUESTIONED.
All paths reward a local history entry and a small trust improvement with Nessa. No divine intervention
occurs.

5. Environmental storytelling
The pilgrim stones are visibly older than the road. Their grooves are not runes in a known script. They
may have been used to align sightlines, but the purpose is uncertain.
A short view from the ridge should establish the The Sorn Vault's location without showing its full
interior.

6. Gameplay functions
   Light climbing and navigation.
   One optional lore quest.
   A controlled approach to the main dungeon.
   No major combat encounter required.

7. Implementation boundaries
   The uplands are part of the connected world, climbing from the East gate to Sorn Ridge.
   No new named character.
   The The Sorn Vault entrance remains unavailable until the main quest flag CHOIR_ACCESS_GRANTED is
    true.
   SU-01 becomes available after CV-03, like the other optional regional quests. It may then be completed before or after other optional content; it is never required for HC-01.




                                      WORKING DESIGN DOCUMENT • 2