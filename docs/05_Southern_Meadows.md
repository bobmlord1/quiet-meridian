> **Geography update (implemented):** The meadows lie south across the river, reached by the ferry from below the Low Quay or on foot by the permanently low Old Crossing from Barleyfold. Where older text below describes separate outdoor maps, this note takes precedence.

<PARSED TEXT FOR PAGE: 1 / 2>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE




Region Document — The Southern
Meadows
Document ID: VM-REG-05
Version: 0.2
Status: Proposed vertical-slice content

1. Area purpose
The Southern Meadows provides the region's river crossing, wetland edge, and a small change of pace
from the town, forest, and uplands. It should feel open, windy, and practical. The river is a daily
resource and a logistical boundary, not merely scenery.
This area supports a short optional quest and gives the player a reason to understand how geography
affects ordinary life.

2. Geography
The Southern Meadows lie downstream from Inverraigh. A river path leaves the Low Quay and reaches a
ferry landing. Across the river, narrow raised paths pass through wet grass and low willow stands.
Subareas:
1. Southbank Track: road from Inverraigh.
2. Ferry Landing: small platform, mooring post, and shelter.
3. Reed Flats: low ground with gatherable plants and shallow water.
4. Old Crossing: remains of a stone crossing visible when water is low.
5. Trade Rest: a temporary stop used by traveling merchants.

3. Named characters
   Jory Fen: ferryman. Practical, riverwise, and suspicious of anyone who thinks water obeys maps.
   Ansel Thatch: itinerant trader. Pleasant, observant, and constantly calculating the value of a favor.

4. Quest SM-01 — The Ferry That Returned
Quest giver: Jory Fen.
Premise: Jory's ferry crossed the river with no passengers and returned before he could pull the rope in.
He initially suspects a damaged current or a practical prank. His concern is that the river route is used
by farm workers and supplies.
Objectives:
1. Speak with Jory at the ferry landing.
2. Inspect the mooring rope and landing marks.
3. Cross with Jory or examine the far bank on foot.
4. Find a second set of footprints that begin at the water's edge and continue onto dry ground.
5. Decide what to tell Jory.


                                       WORKING DESIGN DOCUMENT • 1
<PARSED TEXT FOR PAGE: 2 / 2>
                                                               THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Choices:
   Give a practical explanation: propose a snagged line and altered current; Jory accepts a temporary
    fix. FERRY_REPORT = PRACTICAL.
   Share the anomaly: show the pattern notes or describe the impossible return; Jory accepts the truth
    but asks for a safety plan. FERRY_REPORT = ANOMALY.
   Ask Ansel for his account: Ansel reveals he saw a familiar ferry arrive with a different paint mark,
    then vanish when he blinked. FERRY_REPORT = WITNESS.
Reward: safe crossing access, a small trade supply, and a journal entry connecting water reflections to
the broader disturbance.

5. Gameplay functions
   Short environmental traversal through shallow water and raised paths.
   One optional resource cache.
   Ferry as a short crossing on the same map (about 2 s boarding, 2 s crossing, 2 s landing), both ways.
   One ambient wildlife encounter if needed for pacing.

6. Visual and audio direction
Use open skies, moving grasses, willow silhouettes, water glare, insects, and distant birds. The
anomalous ferry moment should be unnerving because it happens in an ordinary, well-observed
location. Avoid ghost-ship tropes or obvious spectral visuals.

7. Implementation boundaries
   One small outdoor map.
   Two named NPCs.
   Ferry is one button: first used in Jory’s quest, then free. No navigation minigame.
   Quest completion does not require a specific party member.
   If the player declines to investigate, the quest remains optional and does not block the main story.




                                       WORKING DESIGN DOCUMENT • 2