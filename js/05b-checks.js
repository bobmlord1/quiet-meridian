// ---- the one check service (docs/15). Scenes ask it; they never do their own maths ----
// rating = floor((attribute scaled by level + proficiency) / 2) + modifier; success when rating >= target.
function proficiency(name){
  const P=PROGRESSION;let v=P.start[name];
  for(const [id,[p,n]] of Object.entries(P.growth))if(p===name&&S.grown&&S.grown[id])v+=n;
  return Math.min(v,P.ceiling);
}
function checkPassed(id){
  const P=PROGRESSION,[prof,attr,diff]=P.checks[id];
  const effective=P.attributes[attr]*(1+.01*(P.level-1));
  const modifier=id==='CHK-CV03-INTERIM-DIP'&&S.jointPrepared?5:0;          // the only authored modifier
  return Math.floor((effective+proficiency(prof))/2)+modifier>=P.targets[diff];
}
function grow(id){S.grown=S.grown||{};if(!PROGRESSION.growth[id])throw new Error('unknown growth event '+id);if(!S.grown[id]){S.grown[id]=1;save()}}
// a [text, lines, flags] choice whose response and flags depend on a check
const checked=(id,text,lines,pass={},fail={})=>checkPassed(id)?[text,lines,pass]:[text,[],fail];
