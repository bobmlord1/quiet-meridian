// How each model is used. Characters: height in metres. Props: fit sets one size and the rest follows
//   fit {w: width, h: height, max: largest footprint side}   yaw: turn in radians (if a model faces the wrong way)
// Meshy exports every prop at roughly the same size, so these numbers decide how big each one is in the game.
// ---- THE HEIGHT CHART: the only place character sizes are set ----
// PERSON_HEIGHT is Ilyra, in metres, feet to top of hair. Everyone else is a multiple of her, so changing it resizes the
// whole cast together. Check with the "Debug: height lineup" button.
const PERSON_HEIGHT=2.1;
const HEIGHT_CHART={ilyra:1,corren:1.08,tamsin:1,npc_generic:.99,npc_female:.95,npc_child:.7};
const heightOf=name=>PERSON_HEIGHT*HEIGHT_CHART[name];
const MODEL_CONFIG={
  ilyra:{kind:'character'},corren:{kind:'character'},tamsin:{kind:'character'},
  npc_generic:{kind:'character'},npc_female:{kind:'character'},npc_child:{kind:'character'},
  tent:{kind:'prop',fit:{max:3.4}},campfire:{kind:'prop',fit:{max:1.8}},desk:{kind:'prop',fit:{w:2.2}},shelves:{kind:'prop',fit:{w:2.4}},
  fountain:{kind:'prop',fit:{max:4.4}},tree:{kind:'prop',fit:{h:5}},lamp:{kind:'prop',fit:{h:3.2}},crates:{kind:'prop',fit:{h:1.1}},
  barrels:{kind:'prop',fit:{max:1.6}},stall:{kind:'prop',fit:{w:3.2}},cottage:{kind:'prop',fit:{w:5.2}},shop:{kind:'prop',fit:{h:6}},guildhall:{kind:'prop',fit:{h:9.5}}
};
// how far from its centre a model blocks the player (props not listed do not block)
const MODEL_BLOCK={tent:1.5,campfire:.9,desk:1.1,shelves:1.1,fountain:2.4};
// which model draws each built-in prop type, and how big
const PROP_MODELS={barrel:{m:'barrels',fit:{max:1.5}},crate:{m:'crates',fit:{h:1.1}},stall:{m:'stall',fit:{w:3.2}},tree:{m:'tree',fit:{h:5}},lamp:{m:'lamp',fit:{h:3.2}}};
// crowd figures cycle through these
const CROWD_MODELS=['npc_generic','npc_female'],CROWD_TINTS=[0xffffff,0xf1e3d3,0xd9e6f1,0xe5f1d9,0xf1d9e5,0xf1ecd0];
