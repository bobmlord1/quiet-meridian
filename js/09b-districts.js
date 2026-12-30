// ---- Lantern Close and Upper Ward story, the Castellan's Hall interior, area changes and companions ----
const districtTick={},AREA_LIGHTS=[],followers=[],trail=[];
function lightsFor(id){for(const l of AREA_LIGHTS)l.visible=areaAtZ(l.position.z)===id}
function go(id,x,z,after){
  if(trans)return;trans=true;const f=document.getElementById('fade');f.style.opacity=1;
  setTimeout(()=>{
    const A=AREAS[id],sp=x===undefined?A.spawn:[x,z];
    const y=floorY(A.z0+sp[1],sp[0]);hero.g.position.set(sp[0],y,A.z0+sp[1]);look.set(sp[0],y+1.2,A.z0+sp[1]);lightsFor(id);
    trail.length=0;followers.forEach((q,i)=>q.g.position.set(sp[0]+(i?1:-1)*1.2,y,A.z0+sp[1]+1.4));
    save();
    setTimeout(()=>{f.style.opacity=0;trans=false;toast(A.name);if(after)after()},60);
  },380);
}

// ground, walls and people shared by the districts
function paintGround(kind,w,d){
  const c=document.createElement('canvas');c.width=704;c.height=Math.round(704*d/w);const k=c.getContext('2d');
  let s=kind.length*97+11;const r=()=>(s=s*16807%2147483647)/2147483647;
  const pal={flag:['#b9b5ae','#aaa6a2','#c4beb2','#a29e9c'],earth:['#a8987c','#9a8b72','#b3a386','#8f8268'],sorn:['#8a93a1','#7f8896','#939caa','#79828f'],wood:['#8a6a4a','#7d5f42','#94744f','#6f543b']}[kind];
  k.fillStyle=pal[0];k.fillRect(0,0,c.width,c.height);
  if(kind=='wood'){for(let y=0;y<c.height;y+=26){k.globalAlpha=1;k.fillStyle=pal[(y/26|0)%4];k.fillRect(0,y,c.width,24);for(let x=-r()*200;x<c.width;x+=180+r()*140){k.globalAlpha=.6;k.fillStyle='#4a3626';k.fillRect(x,y,3,24)}}}
  else if(kind=='flag'){for(let y=0;y<c.height;y+=58)for(let x=-(y/58%2)*40;x<c.width;x+=84){k.globalAlpha=1;k.fillStyle=pal[(r()*4)|0];k.fillRect(x+2,y+2,80,54)}}
  else if(kind=='sorn'){
    for(let y=0;y<c.height;y+=96)for(let x=0;x<c.width;x+=96){k.globalAlpha=1;k.fillStyle=pal[(r()*4)|0];k.fillRect(x+2,y+2,92,92)}
    for(let i=0;i<500;i++){k.globalAlpha=.25;k.fillStyle=r()<.5?'#5d6674':'#b4bcc8';k.fillRect(r()*c.width,r()*c.height,2+r()*5,2)}
  }
  else{for(let i=0;i<2200;i++){k.globalAlpha=.5;k.fillStyle=pal[(r()*4)|0];k.fillRect(r()*c.width,r()*c.height,2+r()*5,2+r()*4)}
    for(let i=0;i<70;i++){k.globalAlpha=.25;k.fillStyle='#6f8c59';k.beginPath();k.ellipse(r()*c.width,r()*c.height,18+r()*40,8+r()*16,r()*3,0,7);k.fill()}}
  if(kind!='wood'){   // weathering: moss, stains, dirt and fallen leaves
    for(let i=0;i<260;i++){k.globalAlpha=.16+r()*.14;k.fillStyle=['#7f9a68','#8aa070','#6f8a5c'][i%3];k.beginPath();k.ellipse(r()*c.width,r()*c.height,3+r()*14,2+r()*7,r()*3,0,7);k.fill()}
    for(let i=0;i<24;i++){k.globalAlpha=.1+r()*.1;k.fillStyle=i%2?'#a08a68':'#5d564c';k.beginPath();k.ellipse(r()*c.width,r()*c.height,24+r()*60,12+r()*30,r()*3,0,7);k.fill()}
    for(let i=0;i<70;i++){k.globalAlpha=.8;k.fillStyle=['#b5733a','#c99a3e','#8a9a4a','#a5552e'][i%4];k.beginPath();k.ellipse(r()*c.width,r()*c.height,3+r()*3,1.6+r()*1.6,r()*3,0,7);k.fill()}
  }
  return new T.CanvasTexture(c);
}
function floorOf(id,w,d,kind,zc=0){
  const m=new T.Mesh(new T.PlaneGeometry(w,d),Object.assign(new T.MeshToonMaterial({map:paintGround(kind,w,d),gradientMap:ramp}),{onBeforeCompile:sketch}));
  m.rotation.x=-Math.PI/2;m.position.set(0,.012,AREAS[id].z0+zc);scene.add(m);
}
const wallT=stoneMat('wall',0xf1dcc0);
function perimeter(id,hw,hd,h,gap=3.6,hs=2,mat=wallT,eg=0){
  const z0=AREAS[id].z0,seg=hw-gap/2;
  tbox(hw*2+1,h,1,mat,0,h/2,z0-hd);
  for(const s of [-1,1])tbox(seg,hs,1,mat,s*(gap/2+seg/2),hs/2,z0+hd);
  tbox(1,h,hd*2,mat,-hw,h/2,z0);
  if(eg){const l=hd-eg/2;for(const s of [-1,1])tbox(1,h,l,mat,hw,h/2,z0+s*(eg/2+l/2))}else tbox(1,h,hd*2,mat,hw,h/2,z0);
}
const npc=(id,x,z,coat,hair,name,vis=true)=>{const q=person(x,0,AREAS[id].z0+z,coat,hair,name);q.g.visible=vis;townFolk.push(q);const b=[x,AREAS[id].z0+z,.45];block.push(b);q.blk=b;return q};
function pickSpot(p,id,L){let best=1.7;for(const s of L){const d=Math.hypot(p.x-s[2],p.z-AREAS[id].z0-s[3]);if(d<best){best=d;target=s}}}
function pick2(name,line,list,next){say(name,line,list.map(([t,lines,set])=>[t,()=>{Object.assign(S,set);commit();seq(lines,next)}]))}

// ---- Lantern Close ----
const seraQ=mk('Sera',0x8a7aa8,0xcfcbd6),eddaQ=mk('Edda',0x7a8a6a,0x5a3a2a);
const seraTalk=()=>pick2('Sera','Vessa\u2019s handwriting. Either she has found something interesting or she has found a problem for me. Usually both.',[
  ['The panel responded to three intervals.',[['Sera','Let me see the copy. Better yet, bring it inside. We can look at it properly there, without half the market trying to read over your shoulder.']],{sera:1}],
  ['The fountain did the same thing.',[['Sera','Then we have heard the same sound in two different places. The vault may not be causing it. It may be one part of something larger.']],{sera:1}],
  ['Can you explain it?',[['Sera','I can tell you what the Collegium has recorded. I cannot explain it yet. I would rather admit that than give you a confident answer that turns out to be wrong.']],{sera:1}]],
  ()=>seq([['Lantern Close','Sera studies the pattern copy and confirms that it resembles a fragment associated with the Sorn Vault.']]));
WORLD_SPOTS.push(()=>{
  const L=S.access?[]:[spot('edda','Talk to Edda',()=>toast('Edda is busy at the archive. Come back later.'))];
  if(S.tam&&S.cor&&!S.sera)L.push(spot('sera','Talk to Sera',seraTalk));
  return L;
});

// ---- Upper Ward ----
for(const dx of [-2.6,2.6]){const q=mk('',0x6a6f78,0x3a3028,true,[WORLD.spots.hall[0]+dx,WORLD.spots.hall[1]+2.4]);box(.08,2.2,.08,0x6e4a35,.5,1,0,true,q.g).userData.keep=true}
WORLD_SPOTS.push(()=>[spot('hall','Enter the Castellan\u2019s Hall',()=>go('hall',0,6,()=>{if(S.sera&&!S.meet)startMeeting()})),
  spot('d1','Marchwarden House',()=>toast('The door is closed.')),spot('d2','Crown\u2019s Accord Office',()=>toast('The door is closed.'))]);
WORLD_TICKS.push(p=>{if(S.access&&!S.banter&&Math.hypot(p.x-FX,p.z-FZ)<12)banter()});

// ---- Castellan's Hall ----
let hallTam,hallCor;
{
  const z0=AREAS.hall.z0;
  floorOf('hall',22,18,'wood');perimeter('hall',11,9,4.6,3.6,1.1);
  walk.push([-8.5,8.5,z0-6,z0+6.8],[-1.8,1.8,z0+6.8,z0+9.5]);
  buildAll('hall');
  box(7,.9,1.8,0x6e4a35,0,.45,z0+.3,true);
  for(const x of [-2.6,0,2.6])for(const dz of [-1.5,2.1])box(.6,.5,.6,0x8a6246,x,.25,z0+dz,true);
  [0x8a3a3a,0x3a5a8a,0x8a7a3a].forEach((c,i)=>box(1,2.6,.08,c,(i-1)*3.4,2.9,z0-8.55,true));
  const lamp=new T.PointLight(0xffc880,.9,16);lamp.position.set(0,3.4,z0);scene.add(lamp);
  shadow(0,.03,z0+.3,4.2,1.6);block.push([0,z0+.3,3.6]);
  tag('Upper Ward',0,4,z0+8.4);
  npc('hall',0,-3.6,0x7a3a5a,0x8a8a8a,'Maelin');npc('hall',-4.2,-1.8,0x4a5a6a,0x3a2a22,'Edrin');npc('hall',4.2,-1.8,0x3a4a7a,0x5a4a3a,'Oren');
  npc('hall',-4.2,2.8,0x8a7aa8,0xcfcbd6,'Sera');
  hallTam=npc('hall',4.2,3.6,0x5b7aa8,0x7a2f2f,'Tamsin');hallCor=npc('hall',-1.4,4.4,0x7a4a6e,0xd9b866,'Corren');
}
districtTick.hall=p=>{
  if(busy()||target)return;
  if(S.joined){hallTam.g.visible=hallCor.g.visible=false}
  if(S.sera&&!S.joined&&!trans){startMeeting();return}        // S.joined is set when the meeting ends, so a reload mid-meeting replays it
  pickSpot(p,'hall',[['out','Leave the hall',0,7.2,()=>go('world',...WORLD.spots.hallExit)]]);
};
function startMeeting(){
  S.meet=1;save();
  const tail=()=>seq([['Castellan\u2019s Hall','Regardless of your answer, Maelin authorizes one supervised expedition.']],
    ()=>pick2('Tamsin','I am coming with you. I want to see the site myself, not read about it after someone else has decided what happened.',[
      ['I would have asked you anyway.',[['Tamsin','Good. Then we agree on that much.']],{}],
      ['You don\u2019t trust the Collegium to keep people safe?',[['Tamsin','I trust the Collegium to do its work. I do not trust a plan that leaves the town unprotected while they do it.']],{}]],
    ()=>pick2('Corren','I will come as the Crown\u2019s witness. It is harder to dispute what happened when someone outside the expedition records it.',[
      ['Try not to negotiate with the walls.',[['Corren','If they do, I hope they have a better grasp of procedure than the last three offices I met with.']],{}],
      ['A witness would be useful.',[['Corren','Then I will keep a careful record. I will try to leave out anything you say about the walls.']],{}]],
    ()=>{S.joined=1;S.invest=1;S.access=1;joinParty();commit();toast('Tamsin and Corren join you');close()})));
  seq([['Maelin','Three offices have asked to lead this investigation. I have one town to protect. I will not send three parties up the ridge.'],
    ['Edrin','Then close the road. No one goes near it until we know what we are dealing with.'],
    ['Sera','If we seal the entrance without understanding the disturbance, we may only move the problem somewhere else.'],
    ['Oren','The Crown is responsible for what happens in its territory. That is not the same as claiming the site.'],
    ['Maelin','It may look the same to anyone who sees a Crown guard at the gate.'],
    ['Oren','Then we should be precise about what the guard is there to do.'],
    ['Edrin','Keep people out of danger. That is the part I can answer for.'],
    ['Sera','And someone still has to examine the pattern. We cannot secure our way to an explanation.']],
  ()=>pick2('Maelin','Then what do you propose?',[
    ['[Warden-aligned] Secure the approach first. No more visitors until we know the danger.',[['Tamsin','Good. Put a guard on the road and keep people away from the ridge. That gives us one less danger to worry about.'],['Corren','A sensible first step. We will still need an agreement about what happens after that.']],{plan:'SECURE'}],
    ['[Envoy-aligned] The town needs one accountable agreement between the offices.',[['Corren','Clear duties, agreed in writing. That is a plan people can be held to.'],['Tamsin','A signed agreement will not stop anyone walking into danger. Someone still has to guard the road.']],{plan:'CHARTER'}],
    ['[Wayfinder-aligned] We need a controlled expedition and a record of what we find.',[['Sera','I can lend you the instruments you need and arrange for your findings to be recorded.'],['Edrin','And I can send an escort. I would prefer to see you come back with the instruments.']],{plan:'EXPEDITION'}],
    checked('CHK-CV03-INTERIM-DIP',"All three are necessary. One party investigates, one secures, and one records the result.",[["Maelin","Good. Each office has a clear job, and I know who to answer to if something goes wrong. We will proceed on those terms."]],{plan:'JOINT'})],
    tail));
}
function banter(){
  S.banter=1;commit();
  seq([['Corren','You volunteered before the Castellan had finished her sentence.'],['Tamsin','You waited until she had finished.'],['Corren','I was listening.'],['Tamsin','You were preparing your reply.'],['Corren','Both can be true.'],['Ilyra','I thought that went better than expected.'],['Tamsin','It did. We all left with the same assignment.'],['Corren','And we left with only three disagreements. I would call that progress.']]);
}

// ---- companions walk behind the player ----
function joinParty(){
  for(const q of [tamQ,corQ]){
    if(followers.includes(q))continue;
    q.follow=true;q.g.visible=true;
    if(q.blk){const i=block.indexOf(q.blk);if(i>=0)block.splice(i,1);q.blk=null}
    q.g.position.set(hero.g.position.x+(followers.length?1:-1)*1.2,0,hero.g.position.z+1.4);
    followers.push(q);
  }
  for(const q of [hallTam,hallCor]){q.g.visible=false;if(q.blk){const i=block.indexOf(q.blk);if(i>=0)block.splice(i,1);q.blk=null}}
}
function followerTick(dt){
  if(!followers.length)return;
  const hp=hero.g.position,l=trail[trail.length-1];
  if(!l||Math.hypot(hp.x-l[0],hp.z-l[1])>.2){trail.push([hp.x,hp.z]);if(trail.length>600)trail.shift()}
  followers.forEach((q,i)=>{
    const want=(i+1)*1.5;let acc=0,px=hp.x,pz=hp.z,tx=hp.x+(i?1:-1)*1.2,tz=hp.z+1.4;
    for(let k=trail.length-1;k>=0;k--){const x=trail[k][0],z=trail[k][1],d=Math.hypot(px-x,pz-z);if(d>0&&acc+d>=want){const t=(want-acc)/d;tx=px+(x-px)*t;tz=pz+(z-pz)*t;break}acc+=d;px=x;pz=z}
    const g=q.g.position,dx=tx-g.x,dz=tz-g.z,dd=Math.hypot(dx,dz);
    if(dd>8){g.set(tx,floorY(tz,tx),tz);return}
    if(dd>.15){const v=Math.min(dd,Math.min(dd*5,7)*dt);g.x+=dx/dd*v;g.z+=dz/dd*v;g.y=floorY(g.z,g.x);q.g.rotation.y=Math.atan2(dx,dz);q.ph=(q.ph||0)+v*3.8;q.legs.forEach((lg,j)=>lg.rotation.x=Math.sin(q.ph+j*Math.PI)*.6)}
    else q.legs.forEach(lg=>lg.rotation.x*=.8);
  });
}
if(S.joined)joinParty();

