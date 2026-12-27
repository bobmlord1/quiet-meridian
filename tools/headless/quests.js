// Checks and side quests, end to end: stand on each prompt, use it, click through, verify flags.
//   NOTEX=1 node quests.js      (same setup as run.js, which must have its models made first)
const src=require('fs').readFileSync(__dirname+'/run.js','utf8');
const setup=src.slice(0,src.indexOf('(async()=>{try{'));
const body=`(async()=>{try{
  let bad=0;const expect=(what,v)=>{if(!v){bad++;console.log('FAIL',what)}};
  const labels=new Set();
  const clickAll=(pick=0)=>{let n=0;while(!ev("$('talk').hidden")&&n++<80){const b=[...doc.querySelectorAll('#talk button')];b.forEach(x=>labels.add(x.textContent));
    (b[typeof pick==='function'?pick(b,n):Math.min(pick,b.length-1)]).click()}expect('conversation ended',n<80)};
  const use=async(area,x,z,key,pick)=>{ev("trans=false;$('talk').hidden=true;target=null;hero.g.position.set("+x+",0,AREAS."+area+".z0+("+z+"));townTick(hero.g.position)");
    const got=ev("target&&target[0]");if(key){expect('prompt '+key+' (got '+got+')',got===key);if(got!==key)return;ev("target[4]()")}clickAll(pick)};
  ev("$('title').hidden=true");
  // ---- the check service against the registry ----
  const ids=ev("Object.keys(PROGRESSION.checks)");ev("S.grown={}");
  console.log('checks at starting values:',ids.map(i=>i.replace('CHK-','')+'='+(ev("checkPassed('"+i+"')")?'pass':'fail')).join(' '));
  ev("grow('GROW-GO01-OBSERVATION-MARKS');grow('GROW-GO01-OBSERVATION-MARKS')");expect('growth awards once',ev("proficiency('observation')")===19);
  ev("S.grown={}");expect('unknown growth throws',(()=>{try{ev("grow('NOPE')");return false}catch(e){return true}})());
  // ---- side quests ----
  ev("Object.assign(S,{done:1,entered:1,access:1,joined:1,invest:1,cv1:1,fnt:1,tam:1,cor:1,sera:1,meet:1,grown:{}})");
  await use('ward',-11.5,9.6,'roads',3);
  await use('barley',-4,1,'lysa');expect('lysa met',ev('S.lysaMet'));
  await use('barley',-6,-1.6,'marker',2);expect('BF-01 done',ev("S.bf01&&S.lysaTrust==='RESPECTFUL'"));
  await use('barley',-9.4,6.2,'goat',b=>b.length-1);expect('goat latch',ev('S.latch'));
  await use('barley',6,-4,'over');expect('overlook',ev('S.alder'));
  await use('barley',8,-8.4,'mira');expect('mira',ev('S.miraMet&&S.domestic'));
  await use('barley',10,-8.2,'orin');expect('orin',ev('S.orinMet'));
  await use('barley',11.6,-7,'dalen');expect('BF-02 report',ev('S.alderSeen&&S.alderReport'));
  await use('orchard',-5.8,7.2,'harl');expect('harl',ev('S.harlMet'));
  for(const [i,x,z] of [[0,-3,2.8],[1,-6,-1.2],[2,-8.5,-5.2]])await use('orchard',x,z,'tree'+i);
  await use('orchard',-8,-9,'circle');await use('orchard',-5.8,7.2,'harl');expect('GO-01 done',ev('S.greyMarks'));
  await use('orchard',8,-3.6,'edric');await use('orchard',6,-5,'bell');await use('orchard',10.2,-5.4,'socket');await use('orchard',11,-7.6,'notch');
  await use('orchard',8,-3.6,'edric');await use('orchard',8,-3.6,'edric',2);expect('GO-02 done',ev("S.ritual&&S.edricReport==='PATTERN'"));
  await use('meadows',-2.6,-2.2,'jory');expect('jory',ev('S.joryMet&&S.anselMet'));
  await use('meadows',1.7,-4.8,'moor');await use('meadows',-.6,-5.2,'far');await use('meadows',-2.6,-2.2,'jory',2);expect('SM-01 done',ev("S.ferry==='WITNESS'"));
  await use('lantern',6,-5.2,'edda',b=>b.length-1);expect('edda',ev('S.eddaMet'));
  await use('slate',7.2,-11,'nessa');expect('nessa',ev('S.nessaMet'));
  await use('slate',11,6,null);await use('slate',7.2,-11,'nessa');expect('SU-01 done',ev("S.riseSeen&&S.pilgrim"));
  await use('lantern',8,-4.2,'cmp');await use('lantern',6,-5.2,'edda',2);expect('CV-04 done, sharing open after meeting Nessa',ev("S.register==='SHARED'"));
  // ---- growth totals: every side quest event, once ----
  const totals=ev("['observation','fieldcraft','history','diplomacy'].map(p=>p+' '+proficiency(p)).join(', ')");console.log('proficiency after side quests:',totals);
  expect('all 14 side quest growth events, once each',ev('Object.keys(S.grown).length')===14);
  expect('journal lists quests',ev("townLog(()=>'').includes('Missing Register')"));
  expect('no authoring labels on buttons',![...labels].some(t=>/^\\s*\\[/.test(t)));
  expect('save round trip',ev("save();JSON.parse(localStorage.getItem('qm-save-v1')).grown['GROW-SU01-HISTORICAL-CUSTOM']===1"));
  // ---- failed checks in the main scenes ----
  const press=re=>{const b=[...doc.querySelectorAll('#talk button')].find(x=>re.test(x.textContent));if(!b){expect('button '+re,false);return}b.click()};
  ev("delete S.sive;delete S.SIVE_RAPPORT;$('talk').hidden=true;talk('sive')");press(/last paper/);
  expect('failed Sive comparison sets nothing and keeps the other replies',ev("!S.sive&&!S.SIVE_RAPPORT&&!$('talk').hidden&&document.querySelectorAll('#talk button').length===3"));clickAll();
  ev("S.grown={};delete S.panel;panel()");clickAll(b=>{const i=b.findIndex(x=>/I can dampen/.test(x.textContent));return i<0?0:i});
  expect('failed Learned Arts scars the panel but still teaches',ev("S.panel==='SCARRED'&&S.grown['GROW-PRO02-LEARNED-ARTS-RESONANCE']===1"));
  ev("delete S.jointPrepared;$('talk').hidden=true;corren()");press(/joint investigation/);expect('failed Corren proposal is not prepared',ev("S.cor&&!S.jointPrepared"));clickAll();
  console.log(bad?bad+' QUEST FAILURES':'ALL QUESTS OK');process.exit(bad?1:0);
 }catch(e){console.log('TEST ERROR');console.log(e.stack.split('\\n').slice(0,6).join('\\n'));process.exit(1)}})();
}`;
eval(setup+body);
