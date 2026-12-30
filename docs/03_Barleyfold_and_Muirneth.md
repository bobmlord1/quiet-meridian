> **Geography update (implemented):** Barleyfold is reached on foot by the West Road and the stone bridge over the tributary, by Old Orchard Lane from the Grey Orchard, and by the Old Crossing from the Meadows. Muirneth is seen to the north-west from the Overlook. The camera always faces north, so read any view back toward the town as the town heard of and reached by road, not framed on screen. Where older text below describes separate outdoor maps, this note takes precedence.

<PARSED TEXT FOR PAGE: 1 / 3>
                                                                THE VEYR MARCH | REGIONAL DESIGN PACKAGE




Region Document — The Barleyfold and
Muirneth Approach
Document ID: VM-REG-03
Version: 0.2
Status: Proposed vertical-slice content

1. Area purpose
The Barleyfold is the player's first pastoral countryside area. It should contrast with the town's
stonework and institutions. It is productive, familiar, and maintained by people who have practical
problems unrelated to the ancient structure.
This area introduces the first quiet signs that the region's history is behaving incorrectly. It also
establishes Muirneth as a place with people attached to it, not simply a mysterious map marker.

2. Geographical layout
The Barleyfold lies west and southwest of Inverraigh. A paved road leaves the Market Ward, crosses a
low stone bridge, and divides into farm lanes.
Subareas:
1. West Road: main entrance from Inverraigh; cart ruts, roadside shrine, and a view back toward the
   town.
2. Marr Farm: a working farm with grain store, fence line, animal pen, and a field that becomes the
    focus of the local quest.
3. Old Orchard Lane: short optional path with gathering nodes and a collapsed boundary wall.
4. Muirneth Track: a narrow route toward the low hills. It is initially blocked by a modest rockfall and
    a strange line of old boundary stones.
5. Overlook: a vantage point from which the player can see a faint outline of structures that should not
    be present.

3. Named character
Lysa Marr — farmer. Practical, direct, protective of her family's work and suspicious of people who
treat the countryside as a research exhibit. She is not a folklore expert. She knows the field, the seasons,
and the people who work it.
Lysa's connection to Muirneth is initially indirect: her family has kept an old boundary marker and a
harvest custom whose original meaning has been forgotten.

4. Muirneth's first appearance
During the first-slice sequence, a portion of Muirneth appears beyond the blocked track. It is
incomplete and should not become a fully explorable settlement. From the overlook, the player first sees
a chimney smoking and one lit window, although the location is absent from the current map.




                                       WORKING DESIGN DOCUMENT • 1
<PARSED TEXT FOR PAGE: 2 / 3>
                                                              THE VEYR MARCH | REGIONAL DESIGN PACKAGE


A short, controlled path opens during optional quest BF-02. The player can approach one house and
meet Mira, Orin, and Dalen. They are ordinary people with coherent memories and immediate concerns.
They do not know they are manifestations, and they do not deliver cryptic lore speeches.
The encounter ends with the visible settlement partially receding. The three residents are not killed or
harmed on screen; the player simply cannot follow them further. This introduces the ethical and
emotional problem without revealing the final sacrifice.

5. Quest: BF-01 — A Field Out of Season
Quest giver: Lysa Marr.
Purpose: show a localized inconsistency through ordinary labor.
Premise: a strip of Lysa's field has grown ripe grain despite having been planted only days earlier. The
grain heads are mature, but the stalks are rooted in soil that has not been disturbed. A child's wooden
marker is found beside the furrow, bearing a family name Lysa believes belongs to an extinct branch of
her family.
Objectives:
1. Speak with Lysa at Marr Farm.
2. Inspect the affected field.
3. Examine the marker and field boundary.
4. Compare the marker with the old boundary stone.
5. Report findings to Lysa.
6. Optional: consult Edda Quill in Inverraigh or Nessa Orl at the shrine.
Choices and outcomes:
   Practical response: help Lysa harvest only the unaffected crop; grants supplies and LYSA_TRUST =
    PRACTICAL.
   Research response: preserve a sample and record the field pattern; grants a Collegium research
    note and LYSA_TRUST = CAUTIOUS.
   Customary response: ask Lysa to restore the old boundary marker; grants a Hearthbound rumor
    and LYSA_TRUST = RESPECTFUL.
All paths lead to the same discovery: the field's strange growth aligns with a boundary pattern that
appears on Ilyra's Shale Vault pattern copy.

6. Returning-settlement contacts
The first vertical slice may introduce these three named characters during a brief edge-of-manifestation
scene, but must not open the full settlement.
   Mira Venn: calm but confused; believes she has been waiting for a mill delivery that is late.
   Orin Venn: protective and suspicious; assumes the protagonists are officials trying to remove them.
   Dalen Venn: miller; focuses on practical matters such as grain, water, and the missing mill road.
Their first appearance must not confirm the ultimate sacrifice or explain the mechanism. It establishes
that the returning settlement contains people, not illusions.

7. Quest: BF-02 — The House Beyond the Furrows
Quest giver: unlocked at the Muirneth Overlook after BF-01 or after the first main-quest investigation.


                                      WORKING DESIGN DOCUMENT • 2
<PARSED TEXT FOR PAGE: 3 / 3>
                                                              THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Purpose: make the returning place emotionally legible by meeting three inhabitants as people.
Objectives:
1. Reach the Muirneth Overlook after the distant settlement appears.
2. Follow the newly visible lane to the edge of the manifestation.
3. Speak with Mira Venn at the doorway.
4. Respond to Orin Venn's challenge.
5. Speak with Dalen Venn about the mill road and the three tones.
6. Return to Inverraigh and decide whom to inform.
The settlement does not become fully explorable. When the three tones fade, the lane becomes indistinct
and the player is returned to the Overlook. The residents remain visible for a final moment, then the
location recedes.
Outcomes:
   Speaking with Mira sets ALDERMERE_MIRA_MET = TRUE.
   Speaking with Orin sets ALDERMERE_ORIN_MET = TRUE; the Diplomacy check also sets ORIN_GUARD =
    LOWERED.
   Speaking with Dalen sets ALDERMERE_DALEN_MET = TRUE and records the three-note detail.
   After all three have been heard, the player returns to the Overlook and chooses which account to emphasize in a report to
    Maelin, Sera, or Corren. This report occurs after leaving the manifestation scene; Corren is not speaking from inside Muirneth. Set ALDERMERE_REPORT = MAELIN, SERA, or CORREN.
   Completing the scene sets ALDERMERE_SEEN = TRUE.

8. Environmental encounters and resources
   Low-threat wildlife encounter suitable for demonstrating basic field combat.
   One optional field hazard: unstable irrigation trench.
   Gatherable grain, medicinal herb, and timber nodes.
   No repeatable enemy-spawn loop for proficiency grinding.

9. Visual direction
The Barleyfold should feel warm and inhabited: timber fencing, weathered barns, cultivated rows,
orchard edges, wind moving through grain, and a broad view of the town's walls. The anomalous field
should be noticeable through an unnatural regularity in its rows rather than glowing effects.
The Muirneth silhouette should appear beautiful and ordinary at a distance. Its wrongness comes from
its existence, not an overt horror aesthetic.

10. Implementation boundaries
   One countryside map with clear lanes and a small overlook subarea.
   Lysa is the only local named quest giver in this region.
   Mira, Orin, and Dalen appear in the controlled manifestation scene in BF-02. Ilyra enters the yard; recruited companions remain at the lane entrance and do not speak from offscreen; no full settlement map
    in the vertical slice.
   No crop-simulation system.
   No seasonal calendar system required for the demo.




                                       WORKING DESIGN DOCUMENT • 3