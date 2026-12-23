// ---- the opening: camp and Shale Vault dressing. Scenery only; no story logic lives here ----
{
// camp companions: the spare townsfolk models, tinted, until they get their own
for(const [q,model,tint,yaw] of [[vessa,'npc_female',0xc9b6f2,-.35],[sive,'npc_female',0xffb4b4,.6],[kael,'npc_generic',0xffd2a0,-.5]]){
  q.g.rotation.y=yaw;attachCharacter(q,q.name,model,{tint});
}
const group=(x,y,z,parent=scene)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g};
const par=m=>(m.geometry&&m.geometry.parameters)||{};

// the stair and gallery walls are overlapping blocks with faces on the same plane; nudge every other one so they don't flicker
for(const [w,d] of [[.6,1.7],[.8,2.9]])for(const side of [-1,1])
  scene.children.filter(m=>par(m).width===w&&par(m).depth===d&&Math.sign(m.position.x)===side).forEach((m,i)=>{if(i%2)m.position.x+=side*.02});

// the cone trees at the camp edges become the painted tree model
const cones=scene.children.filter(m=>par(m).radius===.8&&par(m).radialSegments===6&&Math.abs(m.position.x)>10&&m.position.z<14);
cones.forEach((m,i)=>{
  const trunk=scene.children.find(o=>par(o).width===.25&&o.position.x===m.position.x&&o.position.z===m.position.z);
  useModel(group(m.position.x,0,m.position.z),'tree',{fit:{h:3+(i%3)*.5},yaw:i*1.9,hideList:trunk?[m,trunk]:[m]});
});

// supplies around the tents
for(const [name,x,z,yaw,r] of [['crates',-8.2,9.8,.4,.7],['barrels',8.2,12.4,-.6,.8],['crates',8.4,8.2,2.1,.7]]){useModel(group(x,0,z),name,{yaw});block.push([x,z,r])}

// the camp notice board gets a sketched map: camp, stair, vault
function painted(w,h,pw,ph,draw){
  const c=document.createElement('canvas');c.width=pw;c.height=ph;draw(c.getContext('2d'));
  return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}));
}
const map=painted(1.3,.9,260,180,k=>{
  k.strokeStyle='#5a3f30';k.lineWidth=4;k.strokeRect(30,110,56,42);
  k.setLineDash([9,8]);k.beginPath();k.moveTo(86,128);k.lineTo(140,100);k.lineTo(166,70);k.stroke();k.setLineDash([]);
  k.strokeRect(166,28,66,46);k.beginPath();for(const x of [183,199,215]){k.moveTo(x+6,51);k.arc(x,51,6,0,7)}k.stroke();
  k.strokeStyle='#a8473a';k.lineWidth=6;k.beginPath();k.moveTo(48,122);k.lineTo(68,142);k.moveTo(68,122);k.lineTo(48,142);k.stroke();
});
map.position.set(3.5,1.4,2.07);scene.add(map);

// leaning stones mark the top of the broken stair
for(const s of [-1,1]){const p=pbox(.55,1.9,.5,'stone',0xb4aebb,s*2.55,.9,-.1);p.rotation.z=s*.07;pbox(.75,.22,.68,'stone',0xcfc8d0,s*2.62,1.93,-.1).rotation.z=s*.07}

// fallen shelving
scene.children.filter(g=>g.isGroup&&g.position.y===-4&&Math.abs(g.position.x)===3.4&&g.position.z<-10&&g.position.z>-24).forEach(g=>
  useModel(g,'shelves',{hide:true,yaw:g.position.x>0?-Math.PI/2:Math.PI/2,shadow:false,fit:{h:1.9}}));

// pillars line the gallery and chamber
function pillar(x,z,h){
  pbox(.9,.35,.9,'stone',0x8d86a0,x,-3.82,z);pbox(.62,h,.62,'stone',0xaaa3b8,x,-4+h/2,z);
  pbox(.92,.3,.92,'stone',0xc4bccb,x,-4+h+.1,z);shadow(x,-3.96,z,.8,.8);block.push([x,z,.45]);
}
for(const s of [-1,1]){pillar(s*3.75,-15.6,2.7);pillar(s*3.75,-24.3,2.7);pillar(s*6.2,-31,3.4);pillar(s*6.2,-37,3.4)}

// braziers replace the old stick torches
for(const m of scene.children)if((par(m).width===.2&&par(m).height===1.2&&Math.abs(m.position.x)===3.6)||(par(m).radius===.25&&m.position.z===-30))m.visible=false;
const flames=[],fireMat=new T.MeshBasicMaterial({color:0xffa23a}),coreMat=new T.MeshBasicMaterial({color:0xffe08a});
function brazier(x,z,light){
  const g=group(x,-4,z);
  for(let i=0;i<3;i++){const a=i*2.094,leg=add(new T.CylinderGeometry(.04,.06,1,5),0x3a3446,Math.cos(a)*.18,.45,Math.sin(a)*.18,true,g);leg.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25)}
  add(new T.CylinderGeometry(.42,.24,.3,8),0x4a4258,0,1,0,true,g);
  const f=new T.Mesh(new T.ConeGeometry(.28,.65,6),fireMat),core=new T.Mesh(new T.ConeGeometry(.16,.42,6),coreMat);
  f.position.y=1.42;core.position.set(0,1.34,.1);g.add(f,core);flames.push(f,core);
  shadow(0,.04,0,.55,.55,g);block.push([x,z,.35]);
  if(light){const l=new T.PointLight(0xff9a45,light,9);l.position.set(x,-2.3,z);scene.add(l)}
}
brazier(-3.6,-30,.9);brazier(3.6,-30,.9);brazier(-3.2,-11.4,.8);brazier(3.2,-11.4,.8);brazier(-2.4,-26.6,0);brazier(2.4,-26.6,0);

// the sealed door: a stone frame and arch round the panel, with carving that leads into the three recesses
for(const s of [-1,1]){
  pbox(.8,3.6,.9,'stone',0x9d96ac,s*2.65,-2.2,-37.95);pbox(1.05,.4,1.1,'stone',0x827b94,s*2.65,-3.8,-37.9);pbox(1.05,.3,1.1,'stone',0xc4bccb,s*2.65,-.3,-37.9);
}
for(let i=0;i<9;i++){const a=Math.PI*(i+.5)/9,b=pbox(.86,.55,.8,'stone',i==4?0xd6ced8:0xaaa3b8,Math.cos(a)*2.65,-.15+Math.sin(a)*1.45,-38);b.rotation.z=Math.atan2(Math.cos(a)*-2.65,Math.sin(a)*1.45)}
const carving=painted(4.3,3.3,516,396,k=>{
  const X=x=>258+x*120,Y=y=>198-(y+1.9)*120;
  k.strokeStyle='#6d7787';k.lineWidth=5;k.strokeRect(14,14,488,368);k.lineWidth=2;k.strokeRect(28,28,460,340);
  for(const x of [-1.2,0,1.2]){
    k.lineWidth=5;for(const r of [62,76]){k.beginPath();for(let i=0;i<=6;i++){const a=i*Math.PI/3;k.lineTo(X(x)+Math.cos(a)*r,Y(-1.9)+Math.sin(a)*r)}k.stroke()}
    k.lineWidth=3;k.beginPath();k.moveTo(X(x),Y(-1.9)+76);k.lineTo(X(x),340);k.lineTo(258,362);k.stroke();
  }
  for(let i=0;i<17;i++){k.lineWidth=4;k.beginPath();k.moveTo(50+i*26,44);k.lineTo(50+i*26+(i%3-1)*8,62);k.stroke()}
});
carving.position.set(0,-1.9,-37.695);scene.add(carving);

// underground is dimmer, so the braziers and the teal glow carry the light
const hemi=scene.children.find(o=>o.isHemisphereLight),dayHemi=hemi.intensity,daySun=sun.intensity;
(function mood(){
  requestAnimationFrame(mood);
  const z=hero.g.position.z,under=areaAtZ(z)=='camp'?Math.min(1,Math.max(0,(-z-2)/9)):0,t=performance.now()/1000;
  hemi.intensity=dayHemi*(1-.06*under);sun.intensity=daySun*(1-.22*under);
  flames.forEach((f,i)=>f.scale.set(1,1+Math.sin(t*11+i*2.1)*.16,1));
})();
}
