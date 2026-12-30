// ---- Slate Uplands story lines. The landscape is built by 14-world.js ----
const narrate=(who,t)=>()=>seq([[who,t]]);
const rise=narrate('Three-Stone Rise','Shallow grooves run across all three stones. They are older than the road, and they do not match any script you know.');
const quarry=narrate('Quarry Spur','Tool marks score the slate. A fall of stone has blocked the cut.');
const shelter=narrate('Pilgrim Shelter','A small roofed shelter for travelers. A niche in the back wall holds a few small offerings.');
const ridgeView=()=>seq([['Sorn Ridge','The ridge rises above the plateau. A narrow cleft cuts into the stone, and the wind coming out of it carries a faint, low note.']].concat(S.access?[]:[['Sorn Ridge','The approach is closed off with a barricade.']]));
WORLD_SPOTS.push(()=>{
  const L=[spot('rise','Inspect the three stones',rise),spot('quarry','Inspect the blocked cut',quarry),spot('shelter','Look in the Pilgrim Shelter',shelter),spot('ridge','Look toward Sorn Ridge',ridgeView)];
  if(S.access)L.push(spot('in','Enter the Sorn Vault',()=>go('sorn')));
  return L;
});
WORLD_TICKS.push(p=>{const [x,z]=scenePos(WORLD.spots.in);if(!S.atRidge&&Math.hypot(p.x-x,p.z-z)<24){S.atRidge=1;save()}});
