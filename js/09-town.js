// ---- Inverraigh: Market Ward (built far from the camp; the player is moved here) ----
const Z0=300,townFolk=[],citizens=[];let hush=0,lastT=performance.now(),nextHit=0,hits=0,nextBell=performance.now()+20000;
// exit and building labels fade out when they sit between the camera and the player, where they would block the view
const TAGS=[],ARCHES=[];
function tag(text,x,y,z){const s=plaque(text,true,.62);s.position.set(x,y,z);s.layers.set(1);scene.add(s);TAGS.push(s)}
(function fadeTags(){requestAnimationFrame(fadeTags);if(typeof hero=='undefined')return;
  for(const s of TAGS){s.material.opacity=Math.min(1,Math.max(0,1-(s.position.z-hero.g.position.z-1.5)/2.5));s.material.transparent=true}
  const h=hero.g.position;                                             // an exit arch in front of the player steps out of view
  for(const a of ARCHES){const front=a.z-h.z,hide=front>-.4&&front<6&&Math.abs(a.x-h.x)<4;for(const o of a.parts)o.visible=!hide}})();
{
  const c=document.createElement('canvas');c.width=704;c.height=544;const k=c.getContext('2d');let s=913;const r=()=>(s=s*16807%2147483647)/2147483647;
  k.fillStyle='#a39a8f';k.fillRect(0,0,704,544);
  for(let y=0;y<544;y+=17)for(let x=-(y/17%2)*11;x<704;x+=22){k.globalAlpha=.9;k.fillStyle=['#b4aa9c','#a29a90','#bcb3a4','#9a9288'][(r()*4)|0];k.fillRect(x+1+r()*2,y+1+r()*2,19,14)}
  k.globalAlpha=.16;for(let i=0;i<90;i++){k.fillStyle=['#6f8c59','#7d7a9a','#b0905f'][i%3];k.beginPath();k.ellipse(r()*704,r()*544,20+r()*50,10+r()*24,r()*3,0,7);k.fill()}
  for(let i=0;i<300;i++){k.globalAlpha=.16+r()*.14;k.fillStyle=['#7f9a68','#8aa070','#6f8a5c'][i%3];k.beginPath();k.ellipse(r()*704,r()*544,3+r()*14,2+r()*7,r()*3,0,7);k.fill()}   // moss between the stones
  for(let i=0;i<30;i++){k.globalAlpha=.1+r()*.1;k.fillStyle=i%2?'#a08a68':'#5d564c';k.beginPath();k.ellipse(r()*704,r()*544,24+r()*60,12+r()*30,r()*3,0,7);k.fill()}   // dirt and stains
  for(let i=0;i<90;i++){k.globalAlpha=.8;k.fillStyle=['#b5733a','#c99a3e','#8a9a4a','#a5552e'][i%4];k.beginPath();k.ellipse(r()*704,r()*544,3+r()*3,1.6+r()*1.6,r()*3,0,7);k.fill()}   // fallen leaves
  k.globalAlpha=1;
  const m=new T.Mesh(new T.PlaneGeometry(44,34),Object.assign(new T.MeshToonMaterial({map:new T.CanvasTexture(c),gradientMap:ramp}),{onBeforeCompile:sketch}));
  m.rotation.x=-Math.PI/2;m.position.set(0,.012,Z0);scene.add(m);
}
const wallT=stoneMat('wall',0xf1dcc0),wc=[0xcbbfa6,0xb7ab94,0xa89f8f,0xc2b08a,0xb19b82],rc=[0x7a5a48,0x6b6f76,0x7d6a50,0x8a6048],pick=a=>a[(rnd()*a.length)|0];
function house(x,z,w,d,h,col,rcol,alongZ,face,zz=Z0){
  const g=makeHouse({w,d,h,wall:col,roof:rcol,ridgeZ:alongZ,rh:h<2?.9:1.3+rnd()*.5,face,door:false,chimney:rnd()<.35});
  g.position.set(x,0,z+zz);scene.add(g);return g.userData.roof;
}
tbox(44,3.4,1,wallT,0,1.7,Z0-16);tbox(44,3.4,1,wallT,0,1.7,Z0+16);tbox(1,3.4,32,wallT,21,1.7,Z0);
tbox(1,3.4,13.6,wallT,-21,1.7,Z0-9.2);tbox(1,3.4,13.6,wallT,-21,1.7,Z0+9.2);
for(const s of [-1,1]){tbox(1.2,4.4,1.2,wallT,-21,2.2,Z0+s*2.2);for(const e of [-1,1])add(new T.CylinderGeometry(1.6,1.8,5.5,8),0xe3d0b4,e*21,2.75,Z0+s*16,true)}
tbox(1.2,.9,5.6,wallT,-21,4.5,Z0);tag('West Gate',-21,5.6,Z0);
// the three shops
house(-4,-8.5,9,5,3.6,0xc4a77c,0x7a4a3a,false,1);
tbox(1.1,2,.12,pm('wood',0xc9a074),-4,1,Z0-5.97,true);tbox(1.4,.16,.2,pm('wood',0x6e4a35),-4,2.1,Z0-5.95,true);box(1.4,.7,.1,0xe3c16f,-6.6,2.8,Z0-5.8,true);tag('Wayfarer’s Rest',-4,4.6,Z0-5.9);
house(17,-1,6,6,3.4,0x9d9283,0x5f646e,false,0);
box(.1,1.8,1.4,0xff9a3a,13.98,.9,Z0-1);box(.9,2,.9,0x8a8480,18.2,4.4,Z0-1,true);box(.6,.55,.4,0x4a4650,13,.28,Z0-1.4,true);
const forgeLight=new T.PointLight(0xff9440,.8,8);forgeLight.position.set(13,1.6,Z0-1);forgeLight.layers.enableAll();scene.add(forgeLight);tag('Rill Forge',13,4.4,Z0-1);
house(4.8,-8.5,7,5,3.2,0xaaa285,0x66704f,false,1);
tbox(1,1.9,.12,pm('wood',0xc9a074),4.8,.95,Z0-5.97,true);const aw=pmesh(new T.BoxGeometry(2.8,.12,1.3),stripeMat(0x5f7f6a),4.8,2.3,Z0-5.4);aw.rotation.x=.25;tag('Reed Remedies',4.8,4.4,Z0-5.9);
// fountain, stalls, arches
const fountainG=new T.Group();fountainG.position.set(0,0,Z0+2);scene.add(fountainG);
{const fm=pm('stone',0xe2dccd,true);                                               // built-in fountain; the model replaces it once loaded
  pmesh(lathe([[0,0],[2.05,0],[2.12,.5],[2.0,.74],[1.7,.74],[1.7,.5],[0,.5]]),fm,0,0,0,fountainG);
  add(new T.CylinderGeometry(1.55,1.55,.05,20),0x4a5058,0,.52,0,false,fountainG);
  pmesh(lathe([[0,0],[.45,0],[.3,1.1],[.55,1.3],[.95,1.55],[.2,1.4],[0,1.4]]),fm,0,.5,0,fountainG);
  shadow(0,.03,Z0+2,2.7,2.7)}
PENDING_MODELS.push([fountainG,'fountain',{hide:true,shadow:false}]);
// ---- editable props (houses, stalls, barrels, ...) come from data/ward-layout.js, or are generated ----
const BLK={stall:1.5,barrel:.8,crate:.6,tree:.7,lamp:.25,rock:.6};
// Layouts of every area: local edits (from the map editor) win over data/layouts.js, which wins over the generator.
let LAY=null,laySource='data file';
try{const e=localStorage.getItem('qm-edits-v2');if(e){LAY=JSON.parse(e);laySource='local edits'}}catch(e){}
if(!LAY)LAY=(typeof LAYOUTS!=='undefined')?JSON.parse(JSON.stringify(LAYOUTS)):{};
if(!LAY.ward){LAY.ward=generateWardLayout(makeRnd(2026));laySource='generated'}
const PROPS={};
const zOf=p=>AREAS[p.a].z0;
function buildProp(p,area){
  if(area)p.a=area;
  const g=new T.Group();g.userData.prop=p;scene.add(g);
  switch(p.type){
    case 'house':g.add(makeHouse({w:p.w,d:p.d,h:p.h,wall:p.wall,roof:p.roof,rh:p.rh,ridgeZ:p.ridgeZ,face:p.face,door:!!p.face,chimney:Math.abs(Math.round(p.x*3+p.z))%3==0}));break;
    case 'stall':{
      pbox(2.6,1,1.1,'wood',0xd8b88a,0,.5,0,g);pbox(2.7,.1,1.2,'wood',0xb08a60,0,1.02,0,g,false);
      for(const dx of [-1.2,1.2])pbox(.14,2.4,.14,'wood',0x9a7a5a,dx,1.2,-.4,g,false);
      const canopy=pmesh(new T.BoxGeometry(3.2,.1,1.8),stripeMat(p.col||0x9a5446),0,2.5,-.3,g);canopy.rotation.x=.18;
      for(let i=0;i<8;i++)box(.4,.18,.05,i%2?0xefe5cf:(p.col||0x9a5446),-1.4+i*.4,2.34,.6,false,g);
      for(const dx of [-.7,0,.7]){pmesh(new T.CylinderGeometry(.2,.15,.17,8),pm('wood',0xc9a074),dx,1.17,0,g,false);for(let i=0;i<3;i++)add(new T.SphereGeometry(.14,6,5),[0xd96a4a,0xe3c16f,0x8fb36a][((i+Math.round(dx*3))%3+3)%3],dx-.08+i*.08,1.32,(i%2)*.05,false,g)}
      for(const dx of [-1.55,1.55]){const sk=pmesh(new T.SphereGeometry(.3,8,6),pm('plaster',0xc2a070),dx,.22,.3,g);sk.scale.set(1,.85,.85);pmesh(new T.CylinderGeometry(.07,.1,.12,6),pm('wood',0x8a6a48),dx,.46,.3,g,false)}
      shadow(0,.03,0,1.9,1.1,g);break}
    case 'barrel':{
      pmesh(lathe([[0,0],[.3,0],[.38,.14],[.42,.4],[.38,.66],[.3,.8],[0,.8]]),pm('wood',0xffffff,true),0,0,0,g);
      for(const y of [.2,.6])pmesh(new T.CylinderGeometry(.43-Math.abs(y-.4)*.12,.43-Math.abs(y-.4)*.12,.06,14),mat(0x4a4650),0,y,0,g,false);
      shadow(0,.03,0,.6,.6,g);break}
    case 'crate':{
      pbox(.8,.8,.8,'wood',0xe0c090,0,.4,0,g);
      for(const sx of [-1,1])for(const sz of [-1,1])pbox(.09,.84,.09,'wood',0x8a6a48,sx*.4,.42,sz*.4,g,false);
      pbox(.84,.09,.84,'wood',0x8a6a48,0,.8,0,g,false);shadow(0,.03,0,.8,.8,g);break}
    case 'tree':{
      pmesh(new T.CylinderGeometry(.16,.3,1.8,7),pm('bark',0xb89a78),0,.9,0,g);
      [[0,2.7,0,1.2,0xc5dc9a],[.75,2.2,.25,.85,0xb4d08a],[-.7,2.3,-.3,.9,0xd0e5a6]].forEach(([x,y,z,r,c],i)=>pmesh(lump(r,i*3),pm('leaf',c,true),x,y,z,g));
      shadow(0,.03,0,1.5,1.5,g);break}
    case 'lamp':{
      pmesh(new T.CylinderGeometry(.05,.08,2.6,8),mat(0x4a4650),0,1.3,0,g);box(.5,.06,.06,0x4a4650,.2,2.55,0,false,g);
      box(.32,.4,.32,0xf3d9a0,.4,2.3,0,false,g);for(const sx of [-1,1])for(const sz of [-1,1])box(.04,.44,.04,0x3a3438,.4+sx*.17,2.3,sz*.17,false,g);
      add(new T.ConeGeometry(.28,.2,4),0x3a3438,.4,2.62,0,true,g).rotation.y=Math.PI/4;shadow(0,.03,0,.5,.5,g);break}
    case 'rock':{
      const r=pmesh(lump(.62,p.x),pm('stone',0xb9b1a5,true),0,.3,0,g);r.scale.set(1,.8,.9);
      const m=pmesh(lump(.32,p.z),pm('leaf',0x9dba78,true),0,.68,0,g,false);m.scale.set(1.1,.45,1);shadow(0,.03,0,.9,.8,g);break}
  }
  // models replace the built-in shapes once they have loaded (the shapes stay as a fallback)
  const pmod=PROP_MODELS[p.type];
  if(pmod)useModel(g,pmod.m,{hide:true,fit:pmod.fit});
  else if(p.type=='house'&&p.h>=2.4){const cot=Math.abs(Math.round(p.x*2+p.z))%2==0,cl=(v,a,b)=>Math.max(a,Math.min(b,v));useModel(g,cot?'cottage':'shop',{hide:true,fit:cot?{w:cl(p.w*1.25,4.2,5.6)}:{h:cl(p.h*2,5.2,6.4)},yaw:p.face<0?Math.PI:0})}
  else if(p.type=='model'&&p.model)useModel(g,p.model,{});
  p.obj=g;
  if(BLK[p.type]||(p.type=='model'&&MODEL_BLOCK[p.model])){p.blk=[0,0,0];block.push(p.blk)}
  placeProp(p);return g;
}
function placeProp(p){
  p.obj.position.set(p.x,0,zOf(p)+p.z);p.obj.rotation.y=p.rot||0;p.obj.scale.setScalar(p.s||1);
  if(p.blk){p.blk[0]=p.x;p.blk[1]=zOf(p)+p.z;p.blk[2]=(BLK[p.type]||MODEL_BLOCK[p.model]||.5)*(p.s||1)}
}
function dropObj(p){scene.remove(p.obj);if(p.blk){const i=block.indexOf(p.blk);if(i>=0)block.splice(i,1);delete p.blk}}
function removeProp(p){dropObj(p);const L=PROPS[p.a],j=L.indexOf(p);if(j>=0)L.splice(j,1)}
function rebuildProp(p){dropObj(p);buildProp(p)}
function buildAll(area){PROPS[area]=LAY[area]||(LAY[area]=[]);PROPS[area].forEach(p=>buildProp(p,area))}
buildAll('ward');
function arch(x,z,label,dz,zz=Z0){
  z+=zz;const sm=pm('stone',0xe0d4bc),first=scene.children.length;
  for(const dx of [-1.3,1.3])tbox(.7,2.7,.7,sm,x+dx,1.35,z,true);
  tbox(3.5,.65,.9,sm,x,2.95,z,true);tbox(.7,.5,1,sm,x,3.45,z,true);
  box(2,2.4,.2,0x3a3438,x,1.2,z+dz*.5);tag(label,x,4.2,z);
  ARCHES.push({x,z,parts:scene.children.slice(first).filter(o=>!o.isSprite)});
}
arch(-11.5,-6.4,'Lantern Close',-1);arch(10.5,-6.4,'Upper Ward',-1);arch(11.5,10.8,'Low Quay',1);
// people
const mk=(x,z,coat,hair,name,vis=true)=>{const q=person(x,0,Z0+z,coat,hair,name);q.g.visible=vis;townFolk.push(q);const b=[x,Z0+z,.45];block.push(b);q.blk=b;return q};
mk(-4,-4.9,0xc08a4e,0x6b5a4a,'Bram');mk(12.2,-1.4,0x9a4a3c,0x2d2430,'Hesta');mk(5.5,-4.9,0x4f8a6b,0xb86f4a,'Pellia');
const tamQ=mk(-2.6,3.6,0x5b7aa8,0x7a2f2f,'Tamsin',false),corQ=mk(2.6,3.6,0x7a4a6e,0xd9b866,'Corren',false);
const guards=[-1.7,1.7].map(z=>{const q=mk(-18.5,z,0x6a6f78,0x3a3028,'',false);box(.08,2.2,.08,0x6e4a35,.5,1,0,true,q.g);return q});
for(const [x,z,a,b] of [[-3.5,4.5,0xb98a5a,0x3b2a22],[3.5,4.8,0x7a9a7a,0xa8522f],[.5,7,0x9a7aa0,0xcfcbd6],[3.4,3.2,0xc9a14a,0x5a3a2a],[4.1,4,0xa05a5a,0x2b2230]]){const q=person(x,0,Z0+z,a,b);q.g.rotation.y=Math.atan2(-x,2-z);if(x==3.4){q.g.scale.setScalar(.72);q.child=true};citizens.push(q);q.still=1}
for(const [a,b] of [[0xb98a5a,0x3b2a22],[0x6f8fb0,0x231f2e],[0xc9a14a,0x5a3a2a],[0x7b8a6a,0x8a6a3a],[0xa05a5a,0x2b2230],[0x9a7aa0,0xa8522f],[0x7a9a7a,0xcfcbd6]]){const q=person(...(()=>{let x,z;do{x=-12+rnd()*24;z=Z0-4+rnd()*13}while(inBlock(x,z,.9)||Math.hypot(x,z-Z0-2)<3.4||citizens.some(o=>Math.hypot(x-o.g.position.x,z-o.g.position.z)<1.2));return [x,0,z]})(),a,b);q.t=[q.g.position.x,q.g.position.z];citizens.push(q)}
block.push([0,Z0+2,2.4]);
walk.push([-14,14,Z0-5.7,Z0+10.5],[-23,-13,Z0-2,Z0+2]);
// walkers pick destinations they can reach in a straight line, and pick again if they stall
function inBlock(x,z,m=.4){return block.some(b=>b[1]>100&&Math.hypot(x-b[0],z-b[1])<b[2]+m)}
function pathClear(a,b,c,d){return block.every(o=>{if(o[1]<100)return true;const vx=c-a,vz=d-b,l=vx*vx+vz*vz||1,t=Math.max(0,Math.min(1,((o[0]-a)*vx+(o[1]-b)*vz)/l));return Math.hypot(a+vx*t-o[0],b+vz*t-o[1])>o[2]+.6})}
function newTarget(q){const g=q.g.position;let x,z,n=0;do{x=-12+Math.random()*24;z=Z0-4+Math.random()*13.5;n++}while(n<30&&(Math.hypot(x,z-Z0-2)<3.4||inBlock(x,z,.8)||!pathClear(g.x,g.z,x,z)));q.t=[x,z];q.sx=g.x;q.sz=g.z;q.sT=0}
function wander(dt){
  const hp=hero.g.position;
  for(const q of citizens){
    const g=q.g.position;let moved=0;
    if(q.still&&!q.home)q.home=[g.x,g.z];
    const goal=q.still?q.home:q.t,dx=goal[0]-g.x,dz=goal[1]-g.z,d=Math.hypot(dx,dz);
    if(!q.still&&d<.4)newTarget(q)
    else if(d>.05){const v=Math.min((q.still?.8:1.1)*dt,d);g.x+=dx/d*v;g.z+=dz/d*v;moved=1;if(!q.still)q.g.rotation.y=Math.atan2(dx,dz)}
    if(!q.still){
      q.sT=(q.sT||0)+dt;if(q.sx===undefined){q.sx=g.x;q.sz=g.z}
      if(q.sT>1.5){if(Math.hypot(g.x-q.sx,g.z-q.sz)<.6)newTarget(q);else{q.sx=g.x;q.sz=g.z;q.sT=0}}
      for(const o of citizens){if(o===q)continue;const ox=g.x-o.g.position.x,oz=g.z-o.g.position.z,od=Math.hypot(ox,oz);
        if(od<.6&&od>.001){g.x+=ox/od*(.6-od)*.5;g.z+=oz/od*(.6-od)*.5}else if(od<=.001)g.x+=.05}
    }
    // step aside for the player
    const hx=g.x-hp.x,hz=g.z-hp.z,hd=Math.hypot(hx,hz);
    if(hd<1.4&&hd>.01){const k=(1.4-hd)*Math.min(1,dt*6);g.x+=hx/hd*k;g.z+=hz/hd*k;moved=1}
    // keep out of the fountain, stalls and people who stand still
    for(const b of block){const bx=g.x-b[0],bz=g.z-b[1],bd=Math.hypot(bx,bz),r=b[2]+.3;if(bd<r&&bd>.001){g.x+=bx/bd*(r-bd);g.z+=bz/bd*(r-bd)}}
    g.x=Math.max(-13.4,Math.min(13.4,g.x));g.z=Math.max(Z0-5.3,Math.min(Z0+10,g.z));
    q.ph=(q.ph||0)+(moved?dt*3.8:0);q.legs.forEach((l,i)=>l.rotation.x=moved?Math.sin(q.ph+i*Math.PI)*.6:l.rotation.x*.8);
  }
}

// ---- sound for the town ----
function ping(f,vol,len){if(!au||muted||vol<.004)return;const o=au.createOscillator(),g=au.createGain(),t=au.currentTime;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.7,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(g).connect(au.destination);o.start();o.stop(t+len+.05)}
function waterSound(){
  if(!au||muted)return;const n=au.sampleRate*5,b=au.createBuffer(1,n,au.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const s=au.createBufferSource(),f=au.createBiquadFilter(),g=au.createGain(),t=au.currentTime;s.buffer=b;f.type='bandpass';f.frequency.value=1400;f.Q.value=.8;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.6);g.gain.setValueAtTime(.16,t+3.4);g.gain.linearRampToValueAtTime(0,t+4.6);s.connect(f).connect(g).connect(au.destination);s.start();
}
function sounds(p,now){
  const v=Math.max(0,1-Math.hypot(p.x-14,p.z-Z0+1)/28);
  if(now>nextHit){hits=(hits+1)%3;nextHit=now+(hits==2?2400:420);if(!hush)ping(1250,.05*v,.09)}
  if(now>nextBell){nextBell=now+45000;if(!hush){ping(523,.04,2.8);ping(1046,.02,1.8)}}
}

// ---- quests and conversation in the Market Ward ----
function bramTalk(){
  S.brSpoke=1;if(S.cv1&&!S.stew)return stew();
  const intro='You look like you have been underground since breakfast. Get a room, eat something hot, and sleep. You can ask your questions after supper. Before supper, I charge by the question.';
  const menu=()=>{const o=[];
    if(!S.brDir)o.push(['I have a letter for Provost Sera Vey.','Lantern Close. Take the east stairs. Look for the building with the crooked roof. You cannot miss it; the architect certainly tried to make sure of that.',{brDir:1}]);
    o.push(['What’s happening in town?','Depends who you ask. The Marchwardens say it is under control. The traders say something is wrong with the roads. I trust the traders on that sort of thing. They notice when a journey takes longer than it should.'],['Do you always charge for questions?','Only the difficult ones. Directions are free. Questions about the state of the world cost extra.']);
    if(!S.brRoom)o.push(['I’ll take the room.','Sensible. Clean bed, warm blanket, hot supper. None of them will ask what happened out in the hills.',{brRoom:1}]);
    say('Bram',intro,[...o.map(([t,a,set])=>[t,()=>{if(set){Object.assign(S,set);commit()}seq([['Bram',a]],()=>{if(set&&set.brRoom){toast('Rest point unlocked');close()}else menu()})}]),['That’s all for now',close]])};
  menu();
}
function stew(){
  seq([['Bram','House special tonight: root vegetables, river barley, and a little pepper. There is one more ingredient, but I only tell you what it is if you guess wrong.'],['Ilyra','Is that part of the recipe, or part of the entertainment?']],()=>choose('Bram','It is now. The last version was too easy to guess.',[
    ['[Curious] What is the hidden ingredient?',[['Bram','Patience. It has to simmer all afternoon.'],['Ilyra','Patience is not an ingredient.'],['Bram','Not if you are determined to be difficult.']],{stew:1}],
    ['[Playful] I would like to file a formal challenge against the stew.',[['Bram','Very good. The stew has been expecting you.']],{stew:1}],
    ['[Sincere] It smells wonderful. Thank you.',[['Bram','There. Someone who knows how to accept a meal. Eat while it is hot.']],{stew:1}]]));
}
function hub(name,line,list){say(name,line,[...list.map(([t,a])=>[t,()=>seq([[name,a]],()=>hub(name,line,list))]),['That’s all for now',close]])}
const hesta=()=>hub('Hesta','Put it on the counter. If it is bent, I can fix it. If it is enchanted, I can probably fix it. If it is both, I charge extra. I have to work out which part is going to bite me.',[
  ['Do you work with Collegium pieces?','I work on anything that can be held together. The Collegium sometimes brings me things that come apart if you look at them too closely.'],
  ['What have you heard about the ridge?','People go up there with clean boots and come back muddy, quiet, and short on answers. I stopped asking what they found.'],
  ['Can you improve my weapon?','Not until I see how you use it. A fine weapon is no good if it does not suit the person holding it.'],
  ['Just browsing.','Then browse carefully. The expensive things are expensive for a reason. Usually a boring one.']]);
const pellia=()=>hub('Pellia','If you are bleeding, sit down. If you are worried, tell me what happened. If it is both, we will deal with the bleeding first.',[
  ['Have people been getting sick after the disturbances?','A few people have complained of pressure in their ears. Others say they have lost a moment or two and cannot remember what happened. No fever so far, and no pattern I can trust. I am keeping notes.'],
  ['Can you treat the ringing?','I can ease the headache. But if the sound is coming from somewhere other than your ears, I cannot promise the ringing will stop.'],
  ['What supplies do you recommend for the ridge?','Bring bandages, clean water, and something for a sprain. People prepare for monsters and forget they can break an ankle on an ordinary rock.'],
  ['Do you believe the local stories?','I believe people tell stories because they notice things they cannot explain. Sometimes, years later, someone finds a better explanation.']]);
function fountainEvent(){
  S.fnt=1;S.tamR=0;S.corR=0;commit();hush=6;waterSound();
  seq([['Market Ward','The fountain begins to sound like flowing water. The basin is dry.'],['Market Ward','A shadow crosses the lower rim just as the sound starts. Nearby citizens say the fountain worked when they were children.']]);
}
const tamsin=()=>choose('Tamsin','Everyone, step back from the fountain. Give us room to look. If the stone shifts or someone falls in, this crowd will make things worse.',[
  ['It made the sound of water.',[['Tamsin','I heard it. Did you see anything move? Did anyone touch the fountain? Has anyone been hurt? Start with what you know.']],{tam:1}],
  ['You always begin with orders?',[['Tamsin','When a crowd is leaning over a fountain that is making water sounds without any water, yes.']],{tam:1}],
  ['I have seen something similar beneath the Shale Vault.',[['Tamsin','Then tell me what happened at the vault. Start with what you saw. We can work out what it means later.']],{tam:1}],
  checked('CHK-CV02-FOUNTAIN-OBS','[Observation] The sound began after the shadow crossed the lower rim, not when the crowd moved.',[['Tamsin','Good. That gives us something to check. Show me where you saw the shadow cross the stone.']],{tam:1,fountainNote:1},{tam:1})]);
const corren=()=>choose('Corren','I was told there was trouble at the fountain. No one mentioned that half the market would come to watch.',[
  ['The fountain sounds like it works. It doesn’t.',[['Corren','That matters. I will ask the Castellan to keep people back until we know whether the fountain is safe.']],{cor:1}],
  ['Are you here to negotiate with the fountain?',[['Corren','If it has a representative, I would be delighted to hear their explanation.']],{cor:1}],
  ['I have a pattern from an ancient structure.',[['Corren','Then let us agree who keeps the original and who gets a copy. I would rather not spend our first meeting arguing over paperwork.']],{cor:1}],
  checked('CHK-CV02-CORREN-DIP',"The town needs a joint investigation, not three competing offices.",[["Corren","That makes sense. I can put forward a joint proposal. It may be easier for the offices to agree if no one has to surrender authority."]],{cor:1,jointPrepared:1},{cor:1})]);
const rumor=()=>seq([['Market Ward','Three citizens offer three explanations for the dry fountain: a blessing, a hidden water pipe, and a decorative basin that people have somehow misremembered.'],['Market Ward','A child places a copper button on the rim. “For the water, when it remembers.” An adult gently guides the child away from the crowd.']],()=>{S.rumor=1;commit();close()});
function enter(){close();S.area='ward';S.entered=1;go('ward')}
function townTick(p){
  const now=performance.now(),dt=Math.min((now-lastT)/1000,.1);lastT=now;
  if(p.z<100){if(S.report&&!busy()&&!target&&Math.hypot(p.x,p.z-12.5)<1.7)target=['depart','Set out for Inverraigh',0,0,enter];return}
  const A=areaAtZ(p.z);if(A!='ward'){const f=districtTick[A];if(f)f(p,dt);return}
  wander(dt);hush=Math.max(0,hush-dt);
  if(!S.joined)tamQ.g.visible=corQ.g.visible=!!S.fnt;guards.forEach(q=>q.g.visible=!!S.alert);sounds(p,now);
  if(S.tam&&S.cor&&!S.alert){S.alert=1;save();toast('The town is on alert')}
  if(S.brRoom&&S.brDir&&!S.cv1){S.cv1=1;save()}
  if(busy()||target)return;
  if(S.cv1&&!S.fnt&&Math.hypot(p.x,p.z-Z0-2)<7)return fountainEvent();
  const no=n=>()=>toast(n+' isn’t built yet.');
  const L=[['bram',S.cv1&&!S.stew?'Share the house special':'Talk to Bram',-4,-4.2,bramTalk],['hesta','Talk to Hesta',11.5,-1.4,hesta],['pellia','Talk to Pellia',5.5,-4.2,pellia],
    ['x1','To Lantern Close',-11.5,-5,()=>go('lantern',0,11)],['x2','To the Upper Ward',10.5,-5,()=>go('upper',0,11)],['x3','To the Low Quay',11.5,9.6,()=>toast('This way is not open yet.')]];
  if(S.fnt&&!S.tam)L.push(['tam','Talk to Tamsin',-2.6,2.8,tamsin]);
  if(S.fnt&&!S.cor)L.push(['cor','Talk to Corren',2.6,2.8,corren]);
  if(S.fnt&&!S.rumor)L.push(['rumor','Listen to the crowd',0,5.9,rumor]);
  let best=1.7;for(const s of L){const d=Math.hypot(p.x-s[2],p.z-Z0-s[3]);if(d<best){best=d;target=s}}
}
function townLog(mark){
  if(!S.entered)return '';
  let h='';
  if(!(S.brRoom&&S.brDir))return '<h3>A Room at the Wayfarer\u2019s Rest</h3>'+mark(S.brSpoke,'Speak with Bram')+mark(S.brRoom,'Secure lodging')+mark(S.brDir,'Accept Bram\u2019s directions to the Collegium');
  const done=['A Room at the Wayfarer\u2019s Rest'];
  if(!S.sera)h+='<h3>The Unheard Tremor</h3>'+mark(S.fnt,'Investigate the empty fountain')+mark(S.tam&&S.cor,'Speak with the nearby authorities')+mark(S.tam,'Meet Tamsin')+mark(S.cor,'Meet Corren')+mark(0,'Report the Shale Vault pattern to Sera in Lantern Close');
  else{
    done.push('The Unheard Tremor');
    if(!S.meet||!S.access)h+='<h3>Three Claims, One Door</h3>'+mark(S.meet,'Attend a meeting in Castellan\u2019s Hall')+mark(S.meet,'Hear each institution\u2019s position')+mark(S.plan,'Choose an interim investigative arrangement')+mark(S.access,'Obtain access to the Old Pilgrim Road');
    else{
      done.push('Three Claims, One Door');
      if(!S.nave)h+='<h3>The First Note</h3>'+mark(S.atRidge,'Reach the Sorn Ridge entrance')+mark(S.hcStart,'Enter the Threshold Hall')+mark(S.gal,'Solve the three-recess sequence')+mark(S.passed,'Choose a route through the Split Passage')+mark(S.reachNave,'Reach the First Nave');
      else if(!S.demo){done.push('The First Note');h+='<h3>A Room Remembered</h3>'+mark(S.nave,'Inspect the central depression')+mark(S.nave,'Record the three-note resonance')+mark(S.nave,'Compare the reflection with Ilyra\u2019s pattern')+mark(S.out,'Return to the surface')+mark(S.demo,'Report to Maelin and Sera')}
      else{done.push('The First Note','A Room Remembered');h+='<h3>The first expedition is complete.</h3>'}
    }
  }
  return h+'<h3>Completed</h3>'+done.map(d=>'<div>\u2713 '+d+'</div>').join('');
}

// ---- debug shortcuts ----
for(const [label,fn] of [
  ['Debug: city',()=>{Object.assign(S,{vessa:1,kael:1,sive:1,done:1,pattern:1,report:1});enter()}],
  ['Debug: camp',()=>go('camp')],
  ['Debug: reset city quests',()=>{for(const k of ['brSpoke','brRoom','brDir','cv1','stew','fnt','tam','cor','alert','rumor','tamR','corR','sera','meet','plan','joined','access','invest','banter','atRidge','hcStart','echo','gal','split','frag','passed','reachNave','nave','out','demo','clue'])delete S[k];save();location.reload()}]
])if(DEBUG)bar.append(Object.assign(document.createElement('button'),{textContent:label,onclick:e=>{fn();e.target.blur()}}));

