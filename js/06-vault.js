// ---- the vault: PRO-02, PRO-03 and optional scenes ----
const count=()=>[S.p0,S.p1,S.p2].filter(Boolean).length;
const hex=(x,y,z)=>add(new T.CylinderGeometry(.28,.28,.14,6),0xd5dde0,x,y,z,true);
const stones=[hex(1.3,-2.43,-6),hex(-2.7,-3.92,-14),hex(3.2,-3.92,-19.5)];
box(.15,1.4,1.2,0xe9e4cf,4.05,-3.2,-23,true);
const mite=new T.Group();mite.position.set(3.6,-3.9,-23);scene.add(mite);
box(.4,.12,.16,0xa7a3ad,0,0,0,true,mite);box(.14,.12,.14,0xa7a3ad,-.27,.02,0,true,mite);box(.3,.06,.06,0xa7a3ad,.34,0,0,false,mite);
const notches=[-1.2,0,1.2].map(x=>[0,1,2].map(i=>box(.08,.26,.06,0x231f2e,x-.16+i*.16,-1.3,-37.66)));
const scar=box(.9,.05,.02,0x4b475e,1.2,-2.45,-37.68);scar.rotation.z=.5;

function seq(lines,end=close){if(!lines.length)return end();const [n,t]=lines[0];say(n,t,[['Continue',()=>seq(lines.slice(1),end)]])}
function choose(name,line,list){say(name,line,list.map(([text,lines,set])=>[text,()=>{Object.assign(S,set);commit();seq(lines)}]))}

const meal=()=>seq([['Kael','Four portions. I gave myself the larger one because I carried the pot all the way up here.'],['Sive','That is not how sharing works.'],['Kael','It is how carrying a heavy pot works.'],['Vessa','We have not entered the ruin and already we are arguing over supplies. Excellent.'],['Ilyra','Should I record the extra portion as a field expense?']],()=>choose('Kael','Only if you record the smaller portions as a failure of leadership.',[
 ['[Playful] I can resolve this scientifically. Everyone trades bowls until they are satisfied.',[['Sive','That is not science. That is a committee with spoons.'],['Vessa','A promising idea. You may have a future in the Collegium. They love a committee.']],{meal:1}],
 ['[Practical] We should eat before the weather changes.',[['Kael','At last, someone who understands that food gets cold while we argue.']],{meal:1}],
 ['[Curious] What did the previous expedition eat?',[['Vessa','Hard bread, cold beans, and a cook who believed pepper could fix anything.']],{meal:1}]]));

const fetched=['','Once the creature is clear of the crack, Kael retrieves your chalk.'];
// failing the check still ends with Kael fetching the chalk; only the field note is missed
const chalkChoice=(id,text,lines,pass,fail)=>checkPassed(id)?[text,lines,pass]:[text,[fetched],fail];
const chalk=()=>seq([['Ilyra','Is that a little animal? It has just run off with my chalk.'],['Kael','It seems more interested in the pale seam than in us.'],['Sive','It may feed on the mineral residue. Do not scare it; I want to see where it goes.']],()=>choose('Kael','I can manage that. We are the ones trespassing in its home.',[
 ['[Gentle] Leave a little chalk near the crack. It can have that instead.',[['The creature','It drops the stolen chalk, takes the piece left for it, and slips back into the crack.'],['Ilyra','A fair trade. I am putting that in the report.']],{mite:1}],
 chalkChoice('CHK-PRO02-CHALKMITE-OBS','[Observation] It is following the pale mineral seam. It may be feeding on the residue.',[['Sive','That is plausible. Annoyingly plausible.'],fetched],{mite:1,miteNote:1},{mite:1}),
 ['[Playful] I think it has already claimed the site.',[['Kael','Then we should ask its permission before we leave.'],fetched],{mite:1}]]));

const marks=()=>seq([['Ilyra (journal)','The marks are spaced too evenly to be decoration, but they do not repeat like writing. Three gaps, then a pause. I can see the pattern. I still do not know what it means.']],()=>{S.marks=1;commit();say('Wall marks','You count one, two and three marks.',[['Ask Sive to verify the marks',()=>seq([['Sive','The spacing is consistent, but that does not make it writing. Do not call it a language yet. Someone will publish a translation before lunch if we give them the chance.']])],['Continue',close]])});

const take=i=>()=>{S['p'+i]=1;commit();if(i==1)seq([['Kael','Found the missing piece. It was holding that shelf up. Let us put it back before the shelf comes down to collect it.']])};

function tones(){try{const a=new AudioContext();[110,130,98].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.7;o.frequency.value=f;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.65);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.7)})}catch(e){}}
const dial=()=>S.dial||(S.dial=[3,1,2]);
function puzzle(){
 const d=dial();
 say('The panel','Turn each stone. The recesses run left to right, and the walls counted one, two, three.',[...['Left','Middle','Right'].map((n,i)=>[n+' stone: '+d[i]+(d[i]>1?' notches':' notch'),()=>{d[i]=d[i]%3+1;save();if(d.join()=='1,2,3'){S.solved=1;commit();tones();panel()}else puzzle()}]),['Step back',close]]);
}
function reveal(){
 seq([['Ilyra','It is not a map of roads. The marks seem to show how several places connect, but I cannot tell what the lines measure.'],['Sive','So it shows places, but not how to get between them. That is a very unhelpful sort of map.'],['Kael','Take your time. We can argue about what it means once we are back outside.']],()=>say('The pattern','Fine lines link the shallow recesses.',[['Copy the pattern onto field paper',()=>{S.pattern=1;commit();close()}]]));
}
function panel(){
 if(S.panel)return reveal();
 const pick=(state,lines,note)=>()=>{S.panel=state;if(note)S.researchNote=1;commit();seq(lines,reveal)};
 say('The panel','Three low tones sound. Fine lines appear across its surface.',[
  ['[Careful] No one touches the panel yet. I want to copy the pattern before we do anything else.',pick('PRESERVED',[['Kael','Good. Copy it while the pieces are still in place. We can work out what it means once we are back outside.']])],
  ['[Direct] The third recess is still holding. I’ll release it.',pick('SCARRED',[['Kael','Slowly, please. I would like you to come back with the same number of fingers you went in with.']])],
  (([text,ok])=>[text,()=>{grow('GROW-PRO02-LEARNED-ARTS-RESONANCE');ok()}])(checkPassed('CHK-PRO02-PANEL-ARTS')?['[Learned Arts] The intervals are resonating against the wall, not the panel. I can dampen the response.',pick('PRESERVED',[['Sive','That might work. It might also damage the panel. But we will not learn by standing here. Try it.']],1)]:['[Learned Arts] The intervals are resonating against the wall, not the panel. I can dampen the response.',pick('SCARRED',[])])]);
}
function report(){
 const end=()=>say('Prologue complete','You set out for Inverraigh with the pattern copy and a sealed introduction to Provost Sera Vey.',[['Continue',()=>{close();enter()}]]);
 say('Vessa','There is a mark like this in the March archive. Sera Vey knows that collection better than anyone. Take her your copy; she may recognize the pattern, or at least tell us where to look next.',[
  ['You don’t want to come?','I would rather come with you. But someone has to stay and make sure nobody wanders into the vault while we are gone. You are the one who needs to take the pattern to Inverraigh.'],
  ['Do you think the Collegium knows what this is?','No. If she recognizes it, she may know where it came from. If she does not, she can help us rule out a few possibilities.'],
  ['And Sive?','Sive will probably claim they expected this. Do not let them convince you they did.']
 ].map(([q,a])=>[q,()=>{S.report=1;commit();seq([['Vessa',a]],end)}]));
}

function vaultTick(p){
 const inVault=S.done&&!S.pattern;
 [[kael,1,4,7.4,-2.2,-16],[sive,2,-3.5,4.8,2.4,-12.5]].forEach(([who,i,cx,cz,vx,vz])=>{const x=inVault?vx:cx,z=inVault?vz:cz;who.g.position.set(x,inVault?-4:0,z);block[i][0]=x;block[i][1]=z});
 stones.forEach((m,i)=>{m.visible=!S['p'+i]&&(i<2||!!S.plate);m.rotation.y+=.02});
 mite.visible=!!count()&&!S.mite;scar.visible=S.panel=='SCARRED';
 notches.forEach((set,i)=>set.forEach((m,j)=>m.visible=count()==3&&j<dial()[i]));
 if(inVault&&!S.plate&&Math.hypot(p.x-1,p.z+19.5)<.7){S.plate=1;save();toast('The floor clicks. A niche opens in the east wall.')}
 if(busy())return;
 const list=[];
 if(S.vessa&&!S.done&&!S.meal)list.push(['meal','Join the camp meal',-3,7,meal]);
 if(S.pattern&&!S.report)list.push(['report','Report to Vessa',1.8,3.5,report]);
 if(inVault){
  if(!S.marks)list.push(['marks','Inspect wall marks',-3.5,-18,marks]);
  [['Pick up stone piece',1.3,-6],['Inspect collapsed shelf',-2.3,-14],['Pick up stone piece',3.2,-19.5]].forEach(([l,x,z],i)=>{if(stones[i].visible)list.push(['s'+i,l,x,z,take(i)])});
  if(mite.visible)list.push(['mite','Inspect pale mineral seam',3.5,-23,chalk]);
  list.push(['panel','Examine the panel',0,-35.6,()=>count()<3||!S.marks?seq([['Ilyra',count()<3?'Three recesses, and I do not have all three pieces yet.':'I should study the wall marks first.']]):S.solved?panel():puzzle()]);
 }
 let best=1.7;for(const s of list){const d=Math.hypot(p.x-s[2],p.z-s[3]);if(d<best){best=d;target=s}}
}
function vaultLog(mark){
 let h=S.report?'<h3>Prologue complete</h3><div>✓ Field Measure<br>✓ The Door That Waited<br>✓ Three Notes in Stone</div>':S.pattern?'<h3>Three Notes in Stone</h3>'+mark(0,'Report the result to Vessa'):'<h3>The Door That Waited</h3>'+mark(S.marks,'Inspect wall marks')+mark(count()==3,'Recover three stone pieces ('+count()+'/3)')+mark(S.solved,'Align them in the Sealed Chamber')+mark(0,'Record the exposed pattern')+mark(0,'Return to camp');
 if(S.miteNote)h+='<h3>Field note</h3><div>The chalk-mite follows the pale mineral seam.</div>';
 if(S.researchNote)h+='<h3>Research note</h3><div>The intervals resonate against the wall, not the panel.</div>';
 return h+townLog(mark);
}

