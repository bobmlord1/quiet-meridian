// ---- side quests (docs/08). Every spoken line comes from data/quest-script.js; this file only stages it ----
Object.assign(AREAS,{barley:{name:'Barleyfold',z0:2100,half:[16,15],spawn:[0,9]},
  orchard:{name:'Grey Orchard',z0:2400,half:[16,15],spawn:[0,9]},meadows:{name:'Southern Meadows',z0:2700,half:[16,15],spawn:[0,9]}});
for(const id of ['barley','orchard','meadows']){SURFACE[id]='earth';if(!LAYOUTS[id])LAYOUTS[id]=[]}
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

// ---------- staging ----------
const Z=id=>AREAS[id].z0;
const thing=(x,y,z,color,w,h,d,parent=scene)=>box(w,h,d,color,x,y,z,true,parent);
const spot=(key,label,x,z,fn)=>[key,label,x,z,fn];
function who(name,id,x,z,coat,hair){const q=person(x,0,Z(id)+z,coat,hair,name);townFolk.push(q);block.push([x,Z(id)+z,.45]);return q}
let seed=77;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const rockMat=mat(0x9aa0a6);
function sideRock(x,z,s){const m=pmesh(new T.IcosahedronGeometry(s,0),rockMat,x,s*.5,z);m.scale.y=.75;m.rotation.y=rnd()*6;shadow(x,.03,z,s*1.3,s*1.2)}
function sideTree(id,x,z,h){const g=new T.Group();g.position.set(x,0,Z(id)+z);scene.add(g);
  const trunk=thing(0,h*.22,0,0x6b5040,.3,h*.45,.3,g),crown=new T.Mesh(new T.IcosahedronGeometry(h*.28,0),mat(0x6f8c59));crown.position.y=h*.65;g.add(crown);
  useModel(g,'tree',{fit:{h},yaw:rnd()*6,hideList:[trunk,crown]});}
function region(id,trees){
  floorOf(id,44,40,'earth');walk.push([-13,13,Z(id)-12,Z(id)+12]);
  for(let x=-15;x<=15;x+=3.4){sideRock(x+rnd(),Z(id)-13.4-rnd(),.9+rnd());if(Math.abs(x)>2)sideRock(x+rnd(),Z(id)+13.6+rnd()*.5,.5+rnd()*.5)}
  for(let z=-11;z<=11;z+=trees?3.2:4.4)for(const s of [-1,1])sideTree(id,s*(14.6+rnd()),z+rnd(),3.4+rnd()*1.6);
}
tag('To Inverraigh',0,3,Z('barley')+13);tag('To Inverraigh',0,3,Z('orchard')+13);tag('To Inverraigh',0,3,Z('meadows')+13);

// Barleyfold: the farm, the goat, and Muirneth beyond the Overlook
region('barley');
for(let i=0;i<150;i++){const x=-11+(i%15)*.5,z=Z('barley')-7+((i/15)|0)*.55,odd=x>-8&&x<-6&&z<Z('barley')-4;
  thing(x+rnd()*.15,odd?.55:.25,z,odd?0xe0b848:0x9aa860,.07,odd?1.1:.5,.07)}
thing(-6,.45,Z('barley')-1.6,0x8a7a62,.35,.9,.18);
const lysa=who('Lysa','barley',-4,1,0xb5753f,0x5a4030);
for(const x of [-12,-10.8,-9.6,-8.4])thing(x,.35,Z('barley')+5,0x7a5a42,.12,.7,.12);thing(-10.2,.5,Z('barley')+5,0x7a5a42,3.7,.1,.08);
const goatX=-9.4,gz=Z('barley')+6.2;thing(goatX,.5,gz,0xd8d0c0,.75,.4,.35);thing(goatX+.45,.82,gz,0xd8d0c0,.28,.3,.26);thing(goatX+.45,.58,gz,0xc99a3e,.1,.12,.1);
for(const dx of [-.28,.28])for(const dz of [-.12,.12])thing(goatX+dx,.15,gz+dz,0x6b5a4a,.08,.3,.08);
// the lane, house and family appear once seen from the Overlook
const lane=new T.Group();scene.add(lane);
for(let i=0;i<7;i++)thing(5+i*.55,.03,Z('barley')-5-i*.9,0xc8b48c,1.3,.04,.9,lane);
const house=new T.Group();house.position.set(10.5,0,Z('barley')-13);scene.add(house);
useModel(house,'cottage',{fit:{w:4.6},hideList:[thing(0,1.3,0,0xc9a878,4,2.6,3,house),thing(0,2.9,0,0x7a5a6a,4.4,.6,3.4,house)]});
thing(8.6,1.2,Z('barley')-11.3,0xffd27a,.6,.7,.1,lane);
const family=[who('Mira','barley',8,-8.4,0x8a5a6a,0x4a3428),who('Orin','barley',10,-8.2,0x5a6a5a,0x3a2a20),who('Dalen','barley',11.6,-7,0x6a5a78,0x6a4a30)];

// Grey Orchard: Harl's shelter, the marked trees, the Fallen Circle and Edric's watchtower
region('orchard',true);
function greyTree(x,z,marked){const g=new T.Group();g.position.set(x,0,Z('orchard')+z);scene.add(g);
  thing(0,1.2,0,0x8d8a86,.34,2.4,.34,g);for(const [dx,y,r] of [[-.45,2,.8],[.45,2.4,-.8],[0,2.8,.2]])thing(dx,y,0,0x8d8a86,.14,1.1,.14,g).rotation.z=r;
  if(marked){thing(0,1.25,.19,0x4aa8a0,.24,.06,.03,g).rotation.z=.4;thing(0,1.05,.19,0x4aa8a0,.24,.06,.03,g).rotation.z=.4}
  block.push([x,Z('orchard')+z,.35]);shadow(x,.03,Z('orchard')+z,.8,.7)}
const MARKED=[[-3,2],[-6,-2],[-8.5,-6]];MARKED.forEach(([x,z])=>greyTree(x,z,true));
for(const [x,z] of [[-11,3],[-1,-5],[-11,-9],[2,-9],[-4,-10],[3,1],[-9,8]])greyTree(x,z,false);
const oz=Z('orchard');
for(const x of [-7,-4.6]){thing(x,.9,oz+6,0x6b5040,.18,1.8,.18);block.push([x,oz+6,.2])}thing(-5.8,1.9,oz+5.8,0x7d6a52,3,.18,1.7);
const harl=who('Harl','orchard',-5.8,7.2,0x6a7048,0x6a5a4a);
for(let i=0;i<6;i++){const a=i*1.047;const m=thing(-8+Math.cos(a)*1.7,.25,oz-9+Math.sin(a)*1.5,0xaaa6a0,.9,.4,.4);m.rotation.y=a+1.57}
pmesh(new T.CylinderGeometry(1.5,1.8,5,8),pm('stone',0xbcb6ac),8,2.5,oz-7);block.push([8,oz-7,1.9]);
pmesh(new T.ConeGeometry(2,1.4,8),pm('wood',0x6e4a35),8,6.4,oz-7);thing(8,4.2,oz-5.35,0x2c2a30,.9,1,.2);thing(8,4.2,oz-5.22,0xc99a3e,.45,.5,.1);
const edric=who('Edric','orchard',8,-3.6,0x596a80,0xb8b4ac);

// Southern Meadows: the landing, the rope across the river and the far bank
region('meadows');
const mz=Z('meadows');
thing(0,.03,mz-8.2,0x6fa6b4,44,.04,5.2);walk[walk.length-1]=[-13,13,mz-5.4,mz+12];
for(let i=0;i<6;i++)thing(0,.08,mz-3.6-i*.62,0x8a6a4a,2.4,.1,.5);
for(const z of [-5.4,-11.4])thing(1.7,.6,mz+z,0x6b5040,.18,1.2,.18);thing(1.7,1.05,mz-8.4,0xc8b080,.05,.05,6);
thing(-.3,.25,mz-7.6,0x7a5238,1.5,.35,2.4);
for(let i=0;i<7;i++)thing((i%2?.3:-.1),.04,mz-11.4-i*.35,0x3a3a40,.16,.03,.26);
const jory=who('Jory','meadows',-2.6,-2.2,0x4f7088,0x8a8078),ansel=who('Ansel','meadows',4.2,-1.4,0x8a6a9a,0x6a4a30);

// Nessa keeps the Old Shrine in the Uplands
const uz=Z('slate');
tbox(1.1,.5,.8,pm('stone',0xcfc7b8),8.8,.25,uz-12.4,true);tbox(.6,.9,.4,pm('stone',0xbdb6c4),8.8,.95,uz-12.5,true);
block.push([8.8,uz-12.4,.75]);tag('Old Shrine',8.8,2.4,uz-12.4);
const nessa=who('Nessa','slate',7.2,-11,0x7a8a5a,0xcfcbd6);

// signpost out of Inverraigh
const wz=Z('ward');thing(-11.5,.9,wz+9.6,0x6e4a35,.16,1.8,.16);thing(-11.5,1.6,wz+9.6,0xc9a074,1.2,.34,.1);block.push([-11.5,wz+9.6,.3]);tag('Roads Out',-11.5,2.6,wz+9.6);
const travel=()=>say('Roads out of Inverraigh','Where to?',[['Barleyfold',()=>{close();go('barley',0,9)}],['Grey Orchard',()=>{close();go('orchard',0,9)}],['Southern Meadows',()=>{close();go('meadows',0,9)}],['Stay in town',close]]);
const home=()=>spot('home','To Inverraigh',0,11.6,()=>go('ward',-11.5,7.8));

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
const chain=(id,fn)=>{const prev=districtTick[id];districtTick[id]=(p,dt)=>{if(prev)prev(p,dt);if(!busy()&&S.access)fn(p)}};
chain('lantern',p=>{if(target&&target[0]==='edda')target[4]=eddaTalk;if(!target&&S.eddaMet&&!S.compared)pickSpot(p,'lantern',[spot('cmp','Compare the two records',8,-4.2,compare)])});
chain('slate',p=>{
  if(S.nessaTalked&&!S.riseSeen&&Math.hypot(p.x-11,p.z-uz-6)<2){S.riseSeen=1;commit()}
  if(!target)pickSpot(p,'slate',[spot('nessa','Talk to Nessa',7.2,-11,nessaTalk)]);
});
chain('barley',p=>{const L=[home(),spot('lysa','Talk to Lysa',-4,1,talkLysa),spot('marker','Examine the boundary marker',-6,-1.6,marker),spot('goat','Look at the goat',-9.4,6.2,goat),
    spot('over','Look out from the Overlook',6,-4,S.alder?()=>toast('The lane leads to the lit house'):overlook)];
  if(S.alder&&!S.alderSeen){L.push(spot('mira','Talk to Mira',8,-8.4,mira));if(S.miraMet)L.push(spot('orin','Talk to Orin',10,-8.2,orin));if(S.orinMet)L.push(spot('dalen','Talk to Dalen',11.6,-7,S.dalenMet?conclude:dalen))}
  pickSpot(p,'barley',L)});
chain('orchard',p=>pickSpot(p,'orchard',[home(),spot('harl','Talk to Harl',-5.8,7.2,harlTalk),
  ...(S.harlMet?MARKED.map(([x,z],i)=>spot('tree'+i,'Inspect the marked tree',x,z+.8,markedTree(i))):[]),
  ...(S.tree0&&S.tree1&&S.tree2?[spot('circle','Look over the Fallen Circle',-8,-9,circle)]:[]),
  spot('edric','Talk to Edric',8,-3.6,edricTalk),
  ...(S.edricMet?[spot('bell','Inspect the bell chamber',6,-5,part('You inspect the bell chamber','bell')),spot('socket','Inspect the rope socket',10.2,-5.4,part('You inspect the rope socket','socket')),spot('notch','Inspect the roof notch',11,-7.6,part('You inspect the roof notch','notch'))]:[])]));
chain('meadows',p=>pickSpot(p,'meadows',[home(),spot('jory','Talk to Jory',-2.6,-2.2,joryTalk),
  ...(S.joryMet?[spot('moor','Inspect the mooring',1.7,-4.8,crossing('You inspect the mooring, rope and current','mooring')),spot('far','Inspect the far bank',-.6,-5.2,crossing('You find footprints on the far bank','prints'))]:[])]));
// the ward runs its own tick, so the signpost hooks in after it
const wardTick=townTick;
townTick=p=>{wardTick(p);if(S.access&&!busy()&&!target&&areaAtZ(p.z)==='ward'&&p.z>100)pickSpot(p,'ward',[spot('roads','Choose a road',-11.5,9.6,travel)])};

// the family and the lane stay hidden until the Overlook reveal
(function stage(){requestAnimationFrame(stage);const shown=!!S.alder&&!S.alderSeen;lane.visible=house.visible=!!S.alder;
  for(const q of family){q.g.visible=shown}nessa.g.visible=!!S.access})();

// ---------- journal ----------
const baseLog=townLog;
townLog=mark=>{let h=baseLog(mark);if(!S.access)return h;
  const q=(title,steps)=>{if(steps[0][0])h+='<h3>'+title+'</h3>'+steps.map(([done,text])=>mark(done,text)).join('')};
  h+='<p>Side roads: Barleyfold, Grey Orchard and Southern Meadows (signpost in the Market Ward).</p>';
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
