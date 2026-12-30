> **Geography update (implemented):** West, North and East gates and the Low Quay gate open when the investigation is authorized. The North gate leads to the Grey Orchard. Where older text below describes separate outdoor maps, this note takes precedence.

<PARSED TEXT FOR PAGE: 1 / 4>
                                                                 THE VEYR MARCH | REGIONAL DESIGN PACKAGE




Region Document — Inverraigh
Document ID: VM-REG-02
Version: 0.2
Status: Proposed vertical-slice content

1. Area purpose
Inverraigh is the vertical slice's central hub, safe haven, social environment, and primary source of
regional context. It should feel functional without requiring a simulation of every resident. The 23-
character roster is shared across the entire slice; only the specific named characters assigned here
receive bespoke content in town.
The town is a fortified river settlement of moderate prosperity. Its stone walls and elevated
administrative ward reflect its former strategic importance, while the Low Quay and Market Ward show
its continuing commercial life.

2. District layout
2.1 Upper Ward
The administrative and military district, set on higher ground.
Landmarks:
   Castellan's Hall — civic authority and regional briefings.
   Marchwarden House — Tamsin's professional base.
   Crown's Accord Office — Corren's diplomatic base.
   Gate court — arrivals, notices, and guards.
Named characters:
   Castellan Maelin Voss.
   Marshal Edrin Holt.
   Oren Pell.
   Tamsin Keldran.
   Corren Aird.
Gameplay functions:
   Main quest briefings.
   Authority and faction dialogue.
   Security-related optional checks.
   Party convergence and companion recruitment.

2.2 Market Ward
The town's most active civilian district.
Landmarks:
   Wayfarer's Rest — inn and information hub.
   Rill Forge — blacksmith and equipment maintenance.
   Reed Remedies — apothecary and basic supplies.


                                        WORKING DESIGN DOCUMENT • 1
<PARSED TEXT FOR PAGE: 2 / 4>
                                                              THE VEYR MARCH | REGIONAL DESIGN PACKAGE


   Market square — ambient population and local notices.
Named characters:
   Bram Hedd.
   Hesta Rill.
   Pellia Reed.
Gameplay functions:
   Rest and party staging.
   Equipment services.
   Consumables.
   Small talk and regional rumors.
   Side-quest turn-ins.

2.3 Lantern Close
A compact scholarly quarter, not a large campus.
Landmarks:
   Collegium rooms — research and magical practice.
   Public archive — records open to approved visitors.
   Survey courtyard — a place for demonstrations and instruments.
Named characters:
   Provost Sera Vey.
   Edda Quill.
   Ilyra Dairn.
Gameplay functions:
   Research dialogue.
   Historical Knowledge and Learned Arts checks.
   Prologue pattern analysis.
   Quest records and journal updates.

2.4 Old Shrine
A small but important community shrine maintained by the Hearthbound.
Named character:
   Nessa Orl.
Gameplay functions:
   Local customs and religious context.
   Optional lore.
   Preparation for the Old Pilgrim Road.
   A non-combat place to discuss the limits of divine intervention.

2.5 Low Quay
The riverside working district.
Named character appearances are limited to Bram's information network and generic dock workers.
Jory Fen is introduced in the Southern Meadows, not here, to preserve the named-character distribution.


                                      WORKING DESIGN DOCUMENT • 2
<PARSED TEXT FOR PAGE: 3 / 4>
                                                                  THE VEYR MARCH | REGIONAL DESIGN PACKAGE


Gameplay functions:
      Exit route to Southern Meadows.
      Trade and transport atmosphere.
      Environmental storytelling about water levels and strange reflections.

3. Town traversal
The districts share one walled town in the connected world, joined by streets: Market Ward in the centre, Lantern Close east, Upper Ward north and highest, Low Quay south, the Old Shrine south-east.
navigation legible. The Upper Ward should be visually distinct and slightly more guarded; the Market
Ward should be dense and warm; Lantern Close should be quiet and orderly; the Old Shrine should feel
older than surrounding construction.
Suggested first-slice route:
1. Enter through the west gate into Market Ward.
2. Visit Wayfarer's Rest.
3. Receive an invitation to the Upper Ward.
4. Meet Maelin, Tamsin, and Corren.
5. Visit Lantern Close to consult Sera and Edda.
6. Return to the Market Ward or use the town as a launch point for countryside quests.

4. Core town event: The Unheard Tremor
During the first convergence sequence, the town experiences a short, localized disturbance. No building
collapses. Instead, a dry stone fountain briefly produces the sound of flowing water while remaining
empty. Several nearby people remember the fountain as having been filled, despite its never having
worked in living memory.
The event is deliberately small. It is enough to bring the Warden, Envoy, and Wayfinder into the same
investigation without turning the opening into a disaster spectacle.

5. Named characters and functions
      Maelin Voss: decides what the town can safely authorize; civic pressure and consequences.
      Edrin Holt: evaluates immediate security risk; practical military voice.
      Oren Pell: represents wider political interests; formal and procedural.
      Sera Vey: evaluates Ilyra's pattern and guards scholarly credibility.
      Nessa Orl: provides local religious and customary context.
      Bram Hedd: offers lodging, rumors, and ordinary civilian perspective.
      Hesta Rill: equipment repair and practical commentary.
      Pellia Reed: medical supplies and observation of unusual symptoms.
      Edda Quill: records, archive access, and careful distinction between fact and rumor.
      Ilyra, Tamsin, Corren: protagonists, party members, and recurring dialogue sources.

6. Town services
    Service                    Provider                  Function                   Slice constraint


                                                         Rest, party setup, rumor
    Lodging/rest               Bram Hedd                                            No elaborate inn simulation
                                                         conversation




                                           WORKING DESIGN DOCUMENT • 3
<PARSED TEXT FOR PAGE: 4 / 4>
                                                                  THE VEYR MARCH | REGIONAL DESIGN PACKAGE



    Service                  Provider                    Function                     Slice constraint


                                                                                      Limited stock; no full
    Blacksmith               Hesta Rill                  Repair and basic equipment
                                                                                      crafting tree


    Apothecary               Pellia Reed                 Healing and field supplies   Small inventory


                                                         Interpret pattern, Learned
    Research                 Sera Vey                                                 Gated by story access
                                                         Arts


    Archives                 Edda Quill                  Historical records           Selected records only


    Shrine                   Nessa Orl                   Customs and divine context   No guaranteed miracle




7. Regional state changes
The town has three broad story states:
     TOWN_STATE = ARRIVAL: ordinary routines; protagonist convergence begins.
     TOWN_STATE = ALERT: after the Unheard Tremor; more guards and concerned dialogue appear.
     TOWN_STATE = INVESTIGATING: after the first authorization; town offers access to the surrounding
      region and The Sorn Vault approach.
The vertical slice does not implement a full evacuation or siege.

8. Audio and art direction
Use restrained medieval town ambience: hammering, cart wheels, river movement, conversation,
market calls, birds, and occasional bells. The strange event should briefly interrupt the soundscape
rather than add a loud supernatural explosion.
Inverraigh must be memorable through silhouette and navigation: river, bridge, elevated castle, and the
Collegium's pale stone roofline.

9. Implementation acceptance criteria
     One continuous town; no travel transitions between districts.
     All town service interactions are functional or clearly marked as decorative.
     The named roster does not expand beyond the master register.
     Main quest access cannot be blocked by refusing an optional service.
     Ambient citizens are hidden when out of view and have no persistent schedules.




                                           WORKING DESIGN DOCUMENT • 4