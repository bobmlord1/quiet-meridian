// ---- story state and saving ----
const KEY='qm-save-v1', $=id=>document.getElementById(id);
let S={};
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
// positions saved before the connected world sat in the old separate maps: start those at the town gate instead
if(S.x!=null&&S.world!==1&&S.z>100&&S.z<1100){S.x=AREAS.world.spawn[0];S.z=AREAS.world.z0+AREAS.world.spawn[1]}
if(S.x!=null)hero.g.position.set(S.x,floorY(S.z),S.z);
let toastT, target=null;
function toast(t){const el=$('toast');el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,3000)}
function save(){S.x=hero.g.position.x;S.z=hero.g.position.z;S.world=1;try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}}
function commit(){toast(save()?'Progress saved':'This browser blocked saving')}
function ready(){return !!(S.done||S.vessa&&(S.kael||S.supplies)&&S.sive)}
const busy=()=>!$('talk').hidden||!$('journal').hidden||editing||trans||!$('title').hidden;
addEventListener('pagehide',save);setInterval(()=>save(),3000);

// ---- dialogue, text from VM-QUEST-08 ----
const FOLLOW='Take the surface kit: the soft brush, the hand-lamp, and the field paper. Clear loose dust with the brush, then use the lamp to bring out any marks. Do not scrape the panel or press anything against it until we know how delicate the surface is. Sketch the marks on the field paper instead.';
const TALK={
 vessa:{name:'Vessa',line:'Before we go in, what do you think we will find? Not what you hope we will find. Hope is fine. It just will not keep a ceiling from falling on us.',after:FOLLOW,key:'PROLOGUE_TONE',c:[
  ['[Curious] A structure older than the local records, with a feature no one has properly described.','Good. You have separated what we know from what we are guessing. Keep doing that.','CURIOUS'],
  ['[Cautious] Loose stone, stale air, and a dozen reasons to keep the expedition short.','Fair enough. If the stone looks unsafe, we leave and come back with better equipment. The ruin can wait. We may not get a second chance.','CAUTIOUS'],
  ['[Competitive] A chance to prove the Collegium has been ignoring the wrong site.','Then bring back something they cannot dismiss. They have heard plenty of arguments already.','COMPETITIVE'],
  ['[Joke] I expect a comfortable chair and a very cooperative inscription.','Then we have brought the wrong expedition.','CURIOUS']]},
 kael:{name:'Kael',line:'Rope, lamp oil, food. All packed. I checked Sive’s bag too. Three books for a one-day trip. Either they expect to be bored or they plan to read us all to sleep.',c:[
  ['You expect trouble?','I expect old stairs, loose stones, and at least one person who says, ‘I can reach that.’ That is usually when my day gets difficult.'],
  ['What should I watch for?','Watch your footing, mind the air, and do not take shortcuts. A shortcut in a ruin is usually just a quicker way to get stuck.'],
  ['You don’t sound impressed by scholarship.','I like scholars. I just wish more of them remembered that a brilliant theory is no use in the dark. Bring a spare lamp.']]},
 sive:{name:'Sive',line:'Vessa will probably ask you to inspect the panel first. She trusts a careful hand. I would rather trust a good eye and a conclusion we can test.',key:'SIVE_RAPPORT',c:[
  ['A decisive mind can still be wrong.','True. But if we wait until we are certain, someone else will have made the discovery for us.','NEUTRAL'],
  ['You can have the first inspection.','How generous. I will try not to mistake it for confidence.','NEUTRAL'],
  ['I intend to inspect the evidence myself.','Good. I was worried this expedition might be dull.','RIVALRY'],
  ['[Historical Knowledge] Your last paper uses the same three-part interval as the local boundary marks.','You read my paper? Most people do not get past the title. All right. At least I know I will have someone to argue with.','RESPECT']]}
};
function say(name,line,choices){
  const el=$('talk');el.innerHTML='';el.hidden=false;stick={x:0,y:0};drag=null;
  const body=document.createElement('div');
  body.append(Object.assign(document.createElement('b'),{textContent:name}),Object.assign(document.createElement('div'),{textContent:line}));
  choices.forEach(([text,fn])=>body.append(Object.assign(document.createElement('button'),{textContent:text.replace(/^\[[^\]]*\]\s*/,''),onclick:fn})));
  const idx=typeof PORTRAIT_INDEX!=='undefined'?PORTRAIT_INDEX[String(name).split(' ')[0]]:undefined;
  el.classList.toggle('has-portrait',idx!==undefined);
  if(idx!==undefined)el.append(Object.assign(document.createElement('div'),{className:'portrait',style:'background-image:url('+PORTRAITS_IMG+');background-size:'+PORTRAIT_COUNT*100+'% 100%;background-position:'+(PORTRAIT_COUNT>1?idx*100/(PORTRAIT_COUNT-1):0)+'% 0'}));
  el.append(body);
  el.querySelector('button').focus();
}
const close=()=>{$('talk').hidden=true};
function talk(id){
 if(id=='supplies'){if(S.vessa)grow('GROW-PRO01-FIELDCRAFT-PREPARATION');S.supplies=1;commit();return say('Supply case','You pack the field supplies.',[['Continue',close]])}
 const t=TALK[id];
 if(S[id])return say(t.name,t.after,[['Continue',close]]);
 const offer=list=>say(t.name,t.line,list.map(([text,reply,val])=>[text,()=>{
  // a failed comparison earns no recognition; the ordinary replies stay open
  if(val==='RESPECT'&&!checkPassed('CHK-PRO01-SIVE-HIST'))return offer(list.filter(c=>c[2]!=='RESPECT'));
  S[id]=1;if(t.key)S[t.key]=val;commit();
  say(t.name,reply,[['Continue',t.after?()=>say(t.name,t.after,[['Continue',close]]):close]]);
 }]));
 offer(t.c);
}
const spots=[['vessa','Talk to Vessa',1.8,3.5],['kael','Talk to Kael',4,7.4],['sive','Talk to Sive',-3.5,4.8],['supplies','Inspect supply case',4.6,6]];
const act=()=>{if(target&&!busy())target[4]?target[4]():talk(target[0])};
$('prompt').onclick=act;

// ---- journal ----
function journal(){
 const el=$('journal');if(!$('talk').hidden)return;
 if(!el.hidden){el.hidden=true;return}
 const mark=(ok,t)=>'<div>'+(ok?'✓ ':'○ ')+t+'</div>';
 let h='<h2>Journal</h2>';
 if(S.done)h+=vaultLog(mark);
 else h+='<h3>Field Measure</h3>'+(S.vessa?mark(1,'Speak with Vessa')+mark(S.kael||S.supplies,'Speak with Kael or inspect supplies')+mark(S.sive,'Acknowledge Sive’s challenge')+mark(0,'Enter the Broken Stair'):mark(0,'Speak with Vessa'));
 h+='<h3>Inventory</h3><div>'+([S.vessa&&'Surface kit',(S.supplies||S.done)&&'Field supplies',!S.solved&&count()&&'Stone pieces: '+count(),S.pattern&&'Pattern copy',S.report&&'Sealed introduction'].filter(Boolean).join(', ')||'Nothing yet')+'</div><p><button id="jclose">Close</button> <button id="reset">New game</button></p>';
 el.innerHTML=h;el.hidden=false;
 $('jclose').onclick=journal;$('jclose').focus();
 $('reset').onclick=e=>{
  if(e.target.textContent=='New game'){e.target.textContent='Erase save and restart?';return}
  removeEventListener('pagehide',save);save=()=>false;
  try{localStorage.removeItem(KEY)}catch(x){}
  location.reload();
 };
}
$('jbtn').onclick=journal;
addEventListener('keydown',e=>{
 if(e.repeat){if(busy())e.preventDefault();return}
 if(e.code=='KeyJ')journal();
 else if(e.code=='Escape')$('journal').hidden=true;
 else if(!busy()&&target&&['KeyE','Space','Enter'].includes(e.code)){e.preventDefault();act()}
 else if(!$('talk').hidden&&e.key>='1'&&e.key<='4'){const b=$('talk').querySelectorAll('button')[e.key-1];if(b)b.click()}
});

function tick(p){
 target=null;let best=1.7;
 if(!S.done&&!busy())for(const s of spots){
  if(s[0]!='vessa'&&(!S.vessa||S[s[0]]))continue;
  const d=Math.hypot(p.x-s[2],p.z-s[3]);if(d<best){best=d;target=s}
 }
 vaultTick(p);townTick(p);$('prompt').hidden=!target;if(target)$('prompt').textContent=target[1];
 $('hint').hidden=busy();
 if(!ready()&&p.z<.9&&Math.abs(p.x)<2&&$('toast').hidden)toast('Finish preparing at camp first. Check the journal.');
 if(!S.done&&ready()&&p.z<-.8){S.done=1;save();toast('Field Measure complete')}
}

