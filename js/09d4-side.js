// ---- side quests (docs/08). Every spoken line comes from data/quest-script.js; positions are in data/world.js ----
{
const script=k=>QS[k];
const CHECK_AT={57:'CHK-BF02-MIRA-HIST',60:'CHK-BF02-ORIN-DIP',66:'CHK-GO01-MARKS-OBS',78:'CHK-CV04-REGISTER-HIST'};
// numbered choices from one script block, with the flags each one sets
const items=(key,set)=>script(key).opts.filter(o=>o.lines.length).filter(o=>o.n>0).map(o=>{
  const f=set(o.n)||{};return CHECK_AT[o.n]?checked(CHECK_AT[o.n],o.text,o.lines,f.pass||f,f.fail||f):[o.text,o.lines,f]});
function converse(key,set,next=close){
  const l=script(key).lines,[who,line]=l[l.length-1];
  seq(l.slice(0,-1),()=>pick2(who,line,items(key,set),next));
}
// the unnumbered resolution choices at the end of a quest, in script order
const resolve=(key,who,flags,done,keep=()=>true,label=(o,i)=>o.text)=>pick2(who,'',
  script(key).opts.filter(o=>o.n===0&&o.lines.length).map((o,i)=>[label(o,i),o.lines,flags[i],i]).filter(a=>keep(a[3])),done);
const playAll=(key,next=close)=>seq(script(key).lines,next);
const finish=(...ids)=>()=>{ids.forEach(grow);commit();close()};

// ---------- who is where ----------
const lysa=mk('Lysa',0xb5753f,0x5a4030);
const family=[mk('Mira',0x8a5a6a,0x4a3428),mk('Orin',0x5a6a5a,0x3a2a20),mk('Dalen',0x6a5a78,0x6a4a30)];
mk('Harl',0x6a7048,0x6a5a4a);mk('Edric',0x596a80,0xb8b4ac);mk('Jory',0x4f7088,0x8a8078);mk('Ansel',0x8a6a9a,0x6a4a30);mk('Nessa',0x7a8a5a,0xcfcbd6);

// ---------- quest logic ----------
const examine=(label,flag,then)=>()=>{S[flag]=1;commit();toast(label);if(then)then()};

// BF-01
const lysaItems=script('BF-01/Lysa').opts;                  // 49-51 are conversation; 52-54 are done at the field
function talkLysa(){const [name,line]=script('BF-01/Lysa').lines[0];
  if(S.lysaMet)return say(name,line,[['Leave',close]]);
  pick2(name,line,lysaItems.filter(o=>o.n<52).map(o=>[o.text,o.lines,{lysaMet:1}]),close)}
function marker(){
  if(S.bf01)return toast('The boundary marker.');
  grow('GROW-BF01-OBSERVATION-SOIL');grow('GROW-BF01-FIELDCRAFT-ASSESSMENT');
  const flags=[{lysaTrust:'PRACTICAL',food:1},{lysaTrust:'CAUTIOUS',researchNote:1},{lysaTrust:'RESPECTFUL',hearthNote:1}];
  pick2('Boundary marker','A family name from the old boundary record.',
    [...lysaItems.filter(o=>o.n>=52).map((o,i)=>[o.text,o.lines,{...flags[i],bf01:1}]),['Leave it for now',[],{}]],close);
}
const goat=()=>seq(script('13.6').lines,()=>pick2(...script('13.6').lines.at(-1),script('13.6').opts.map(o=>[o.text,o.lines,o.n===100?{latch:1,food:1}:{}]),()=>{S.goat=1;commit();close()}));

// BF-02
const overlook=()=>{S.alder=1;commit();toast('A lane leads toward a lit house')};
function mira(){
  const l=script('BF-02/Mira').lines[0];
  const ask=()=>pick2(l[0],l[1],items('BF-02/Mira',()=>({miraMet:1})),close);
  if(S.domestic)return ask();
  say(l[0],l[1],[['Continue',()=>{S.domestic=1;S.orinGuard='GUARDED';commit();const d=script('13.7');
    seq(d.lines.slice(0,-1),()=>pick2(...d.lines.at(-1),d.opts.map(o=>[o.text,o.lines,{orinGuard:o.n===102?'GUARDED':'LOWERED'}]),ask))}]]);
}
const orin=()=>converse('BF-02/Orin',n=>n===60?{pass:{orinMet:1,orinGuard:'LOWERED'},fail:{orinMet:1}}:{orinMet:1});
const dalen=()=>converse('BF-02/Dalen',n=>({dalenMet:1,dalenNote:n===61?1:S.dalenNote}),conclude);
function conclude(){
  grow('GROW-BF02-OBSERVATION-TESTIMONY');grow('GROW-BF02-DIPLOMACY-WITNESSES');
  seq(script('BF-02/Scene').lines.filter(([n])=>n==='Ilyra'||S.joined),report02);
}
function report02(){
  const to=['Maelin','Sera','Corren'];
  resolve('BF-02/Scene','Ilyra',to.map(n=>({alderReport:n.toUpperCase(),alderSeen:1})),close,i=>i<2||S.joined,(o,i)=>'Tell '+to[i]+' first: '+o.text);
}

// GO-01
function harlTalk(){
  if(!S.harlMet)return converse('GO-01/Harl',n=>n===66?{pass:{harlMet:1,ridgeNote:1},fail:{harlMet:1}}:{harlMet:1},()=>playAll('13.8'));
  if(S.circle&&!S.greyMarks)return resolve('GO-01/Harl','Harl',[{greyMarks:'DOCUMENTED'},{greyMarks:'ERASED'},{greyMarks:'WATCH',harlTrust:'WATCH'}],close);
  say('Harl',script('GO-01/Harl').lines.at(-1)[1],[['Leave',close]]);
}
const markedTree=i=>examine('You inspect the marked tree','tree'+i,()=>{if(S.tree0&&S.tree1&&S.tree2)grow('GROW-GO01-OBSERVATION-MARKS')});
const circle=()=>{S.circle=1;grow('GROW-GO01-FIELDCRAFT-ROUTE');commit();toast('The marks end at the Fallen Circle')};

// GO-02
function edricTalk(){
  if(!S.edricMet)return converse('GO-02/Edric',()=>({edricMet:1}));
  const all=S.bell&&S.socket&&S.notch;
  if(S.bell&&!S.ritual)return playAll('13.9',()=>{S.ritual=1;commit();close()});
  if(all&&!S.edricReport)return resolve('GO-02/Edric','Edric',[{edricReport:'RESONANCE'},{edricReport:'CLOSED'},{edricReport:'PATTERN'}],close);
  say('Edric',script('GO-02/Edric').lines.at(-1)[1],[['Leave',close]]);
}
const part=(label,flag)=>examine(label,flag,()=>{if(S.bell&&S.socket&&S.notch){grow('GROW-GO02-OBSERVATION-STRUCTURE');grow('GROW-GO02-FIELDCRAFT-INSPECTION')}});

// SM-01
function joryTalk(){
  if(!S.joryMet)return converse('SM-01/Jory',()=>({joryMet:1}),()=>seq(script('13.10').lines,()=>{S.anselMet=1;commit();close()}));
  if(S.mooring&&S.prints&&!S.ferry)return resolve('SM-01/Jory','Jory',[{ferry:'PRACTICAL'},{ferry:'ANOMALY'},{ferry:'WITNESS'}],close,i=>i<2||S.anselMet);
  say('Jory',script('SM-01/Jory').lines.at(-1)[1],[['Leave',close]]);
}
const crossing=(label,flag)=>examine(label,flag,()=>{if(S.mooring&&S.prints){grow('GROW-SM01-FIELDCRAFT-CROSSING');grow('GROW-SM01-OBSERVATION-CURRENT')}});

// SU-01
function nessaTalk(){
  if(!S.nessaTalked)return converse('SU-01/Nessa',()=>({nessaTalked:1}),()=>{const d=script('13.11');
    seq(d.lines.slice(0,-1),()=>pick2(...d.lines.at(-1),d.opts.map(o=>[o.text,o.lines,{nessaMet:1}]),finish('GROW-SU01-HISTORICAL-CUSTOM')))});
  if(S.riseSeen&&!S.pilgrim)return resolve('SU-01/Nessa','Nessa',[{pilgrim:'RESPECTED'},{pilgrim:'DOCUMENTED'},{pilgrim:'QUESTIONED'}],finish('GROW-SU01-DIPLOMACY-CUSTOM'));
  say('Nessa',script('SU-01/Nessa').lines.at(-1)[1],[['Leave',close]]);
}

// CV-04
function eddaTalk(){
  if(!S.eddaMet)return converse('CV-04/Edda',n=>n===78?{pass:{eddaMet:1,oldCount:1},fail:{eddaMet:1}}:{eddaMet:1});
  if(S.compared&&!S.register)return resolve('CV-04/Edda','Edda',[{register:'COPIED'},{register:'RESTRICTED'},{register:'SHARED'}],close,i=>i<2||S.nessaMet);
  say('Edda',script('CV-04/Edda').lines.at(-1)[1],[['Leave',close]]);
}
const compare=examine('You compare the two records','compared',()=>{grow('GROW-CV04-HISTORICAL-REGISTER');grow('GROW-CV04-OBSERVATION-CONTRADICTION')});

// ---------- where the prompts appear (side quests open once the investigation begins) ----------
const MARKED=['tree0','tree1','tree2'];
WORLD_TICKS.push(p=>{
  for(const q of family)q.g.visible=!!S.alder&&!S.alderSeen;                         // the family appears once seen from the Overlook
  const [x,z]=scenePos(WORLD.spots.rise);if(S.nessaTalked&&!S.riseSeen&&Math.hypot(p.x-x,p.z-z)<3){S.riseSeen=1;commit()}
});
WORLD_SPOTS.push(()=>{
  if(!S.access)return [];
  const L=[spot('nessa','Talk to Nessa',nessaTalk),spot('lysa','Talk to Lysa',talkLysa),spot('marker','Examine the boundary marker',marker),spot('goat','Look at the goat',goat),
    spot('over','Look out from the Overlook',S.alder?()=>toast('The lane leads to the lit house'):overlook),
    spot('harl','Talk to Harl',harlTalk),spot('edric','Talk to Edric',edricTalk),spot('jory','Talk to Jory',joryTalk)];
  if(S.alder&&!S.alderSeen){L.push(spot('mira','Talk to Mira',mira));if(S.miraMet)L.push(spot('orin','Talk to Orin',orin));if(S.orinMet)L.push(spot('dalen','Talk to Dalen',S.dalenMet?conclude:dalen))}
  if(S.harlMet)MARKED.forEach((k,i)=>L.push(spot(k,'Inspect the marked tree',markedTree(i))));
  if(S.tree0&&S.tree1&&S.tree2)L.push(spot('circle','Look over the Fallen Circle',circle));
  if(S.edricMet)L.push(spot('bell','Inspect the bell chamber',part('You inspect the bell chamber','bell')),spot('socket','Inspect the rope socket',part('You inspect the rope socket','socket')),spot('notch','Inspect the roof notch',part('You inspect the roof notch','notch')));
  if(S.joryMet)L.push(spot('moor','Inspect the mooring',crossing('You inspect the mooring, rope and current','mooring')),spot('far','Inspect the far bank',crossing('You find footprints on the far bank','prints')));
  if(S.eddaMet&&!S.compared)L.push(spot('cmp','Compare the two records',compare));
  return L;
});
// once the investigation begins, Edda's prompt opens her quest instead of the placeholder
WORLD_SPOTS.push(()=>S.access?[spot('edda','Talk to Edda',eddaTalk)]:[]);

// ---------- journal ----------
const baseLog=townLog;
townLog=mark=>{let h=baseLog(mark);if(!S.access)return h;
  const q=(title,steps)=>{if(steps[0][0])h+='<h3>'+title+'</h3>'+steps.map(([done,text])=>mark(done,text)).join('')};
  h+='<p>Side roads lead to Barleyfold, the Grey Orchard and the Southern Meadows.</p>';
  q('A Field Out of Season',[[S.lysaMet||S.bf01,'Speak with Lysa'],[S.bf01,'Examine the field marker']]);
  q('The House Beyond the Furrows',[[S.alder,'Follow the newly visible lane'],[S.dalenMet,'Speak with the family'],[S.alderSeen,'Decide whom to tell']]);
  q('Marks in the Grey',[[S.harlMet,'Speak with Harl'],[S.circle,'Follow the marks to the Fallen Circle'],[S.greyMarks,'Decide what to do with the marks']]);
  q('A Bell Without a Rope',[[S.edricMet,'Speak with Edric'],[S.bell&&S.socket&&S.notch,'Inspect bell chamber, rope socket and roof notch'],[S.edricReport,'Report to Edric']]);
  q('The Ferry That Returned',[[S.joryMet,'Speak with Jory'],[S.mooring&&S.prints,'Inspect the mooring and far bank'],[S.ferry,'Report to Jory']]);
  q('The Pilgrim’s Measure',[[S.nessaTalked,'Speak with Nessa'],[S.riseSeen,'Visit Three-Stone Rise'],[S.pilgrim,'Return to Nessa']]);
  q('The Missing Register',[[S.eddaMet,'Speak with Edda'],[S.compared,'Compare the two records'],[S.register,'Decide what happens to the page']]);
  return h;
};
}
