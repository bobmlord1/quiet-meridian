// Numbers behind the non-combat checks. Proficiencies and targets come from docs/15 and docs/08.
const PROGRESSION={
  // PROVISIONAL, NOT APPROVED CANON: no document sets starting level or attributes for play. These attribute values are the
  // "illustrative tuning profile" from docs/11, at level 1. Change them here and every check follows.
  level:1,
  attributes:{intelligence:58,perception:68},                                   // Ilyra, the only character who makes checks
  // approved starting profiles (docs/15)
  start:{observation:18,fieldcraft:16,learned:8,history:10,diplomacy:8},
  ceiling:30,                                                                   // levels 1-4
  targets:{standard:40,demanding:55},
  checks:{                                   // id: [proficiency, attribute, difficulty]
    'CHK-PRO01-SIVE-HIST':['history','intelligence','standard'],
    'CHK-PRO02-PANEL-ARTS':['learned','intelligence','demanding'],
    'CHK-PRO02-CHALKMITE-OBS':['observation','perception','standard'],
    'CHK-CV02-FOUNTAIN-OBS':['observation','perception','standard'],
    'CHK-CV02-CORREN-DIP':['diplomacy','intelligence','standard'],
    'CHK-CV03-INTERIM-DIP':['diplomacy','intelligence','demanding'],
    'CHK-BF02-MIRA-HIST':['history','intelligence','standard'],
    'CHK-BF02-ORIN-DIP':['diplomacy','perception','standard'],
    'CHK-GO01-MARKS-OBS':['observation','perception','standard'],
    'CHK-CV04-REGISTER-HIST':['history','intelligence','demanding'],
    'CHK-HC01-RECESS-OBS':['observation','intelligence','demanding']},
  growth:{                                   // id: [proficiency, amount]; each awards once per save (docs/08 10.1)
    'GROW-PRO01-FIELDCRAFT-PREPARATION':['fieldcraft',1],'GROW-PRO02-LEARNED-ARTS-RESONANCE':['learned',1],
    'GROW-BF01-OBSERVATION-SOIL':['observation',1],'GROW-BF01-FIELDCRAFT-ASSESSMENT':['fieldcraft',1],
    'GROW-BF02-OBSERVATION-TESTIMONY':['observation',1],'GROW-BF02-DIPLOMACY-WITNESSES':['diplomacy',1],
    'GROW-GO01-OBSERVATION-MARKS':['observation',1],'GROW-GO01-FIELDCRAFT-ROUTE':['fieldcraft',1],
    'GROW-GO02-OBSERVATION-STRUCTURE':['observation',1],'GROW-GO02-FIELDCRAFT-INSPECTION':['fieldcraft',1],
    'GROW-SM01-FIELDCRAFT-CROSSING':['fieldcraft',2],'GROW-SM01-OBSERVATION-CURRENT':['observation',1],
    'GROW-SU01-HISTORICAL-CUSTOM':['history',1],'GROW-SU01-DIPLOMACY-CUSTOM':['diplomacy',1],
    'GROW-CV04-HISTORICAL-REGISTER':['history',2],'GROW-CV04-OBSERVATION-CONTRADICTION':['observation',1],
    'GROW-HC01-OBSERVATION-RECESS':['observation',2]}
};
