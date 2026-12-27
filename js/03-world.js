// seeded, so the world is identical on every visit
let seed=1907; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
// soft grounding shadow; its blend leaves the depth stored in alpha alone
var shadowMat;
function shadow(x,y,z,rx,rz,parent=scene){
  if(!shadowMat){
    const c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d'),g=k.createRadialGradient(32,32,6,32,32,31);
    g.addColorStop(0,'rgba(45,32,48,.55)');g.addColorStop(.6,'rgba(45,32,48,.35)');g.addColorStop(1,'rgba(45,32,48,0)');k.fillStyle=g;k.fillRect(0,0,64,64);
    shadowMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
  }
  const m=new T.Mesh(new T.PlaneGeometry(rx*2,rz*2),shadowMat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);parent.add(m);
}
const rock=(x,y,z,r,c)=>{const m=add(new T.IcosahedronGeometry(r,0),c,x,y,z,r>.35);m.rotation.set(rnd()*3,rnd()*3,rnd()*3);if(r>.22)shadow(x,(y>-1?0:-4)+.03,z+r*.15,r*1.35,r*1.2)};
function scatter(n,x1,x2,z1,z2,y,c,r){for(let i=0;i<n;i++)rock(x1+rnd()*(x2-x1),y,z1+rnd()*(z2-z1),r*(.5+rnd()),c)}

// camp (ground level)
box(22,4,16,0x7fae5c,0,-2,8);

for(let i=0;i<260;i++){const x=rnd()*18-9,z=rnd()*13+.5;if(Math.abs(x)>2.2)add(new T.ConeGeometry(.08,.2+rnd()*.25,3),rnd()<.5?0x94c466:0x6b9c4e,x,.12,z)}
for(let i=0;i<46;i++){const s=i%2?1:-1;rock(s*(9.6+rnd()),.3,rnd()*14,.6+rnd()*.7,0x8d8794)}
for(let x=-9;x<=9;x+=1.4)rock(x,.1,14.7,.55+rnd()*.3,0x8d8794);
for(const s of [-1,1])for(let x=3;x<10;x+=1.5)rock(s*x,.4,-.2,.7+rnd()*.5,0x7d7786);
function tent(x,z,c){const g=new T.Group();g.position.set(x,0,z);scene.add(g);const t=add(new T.ConeGeometry(1.7,2,4),c,0,1,0,true,g);t.rotation.y=Math.PI/4;PENDING_MODELS.push([g,'tent',{hide:true,yaw:x<0?.5:-.5,blk:[x,z,1.5]}])}
tent(-6.5,8,0xd9785a); tent(-6,11.8,0xe3c16f); tent(6.5,10.5,0x5f8fb0);
const deskN=scene.children.length;box(2.2,.15,1,0x9b6b43,5,.85,6,true); box(.15,.8,.8,0x6e4a35,4.1,.4,6); box(.15,.8,.8,0x6e4a35,5.9,.4,6);
box(.7,.4,.5,0xb54f45,4.6,1.15,6,true); box(.7,.05,.5,0xf1e4c3,5.5,.96,6,true); box(.45,.08,.14,0x8a6246,5.1,.97,6.32,true); box(.22,.35,.22,0xffc865,5.1,1.1,5.68,true);
{const dg=new T.Group();dg.position.set(5,0,6);scene.add(dg);PENDING_MODELS.push([dg,'desk',{hideList:scene.children.slice(deskN,-1),shadow:false}])}
box(1.4,1,.12,0xd8c28f,3.5,1.4,2,true); box(.14,1,.14,0x6e4a35,3.5,.5,2);
{const n0=scene.children.length;for(let i=0;i<7;i++)rock(-3+Math.cos(i*.9)*.7,.1,7+Math.sin(i*.9)*.7,.2,0x6f6a75);const fg=new T.Group();fg.position.set(-3,0,7);scene.add(fg);PENDING_MODELS.push([fg,'campfire',{hideList:scene.children.slice(n0,-1)}])}
{const sg=new T.Group();sg.position.set(8.3,0,2.5);scene.add(sg);PENDING_MODELS.push([sg,'shelves',{yaw:-Math.PI/2,blk:[8.2,2.5,1.1]}])}
const flame=new T.Mesh(new T.ConeGeometry(.35,.8,5),new T.MeshBasicMaterial({color:0xffa23a}));flame.position.set(-3,.45,7);scene.add(flame);
const fire=new T.PointLight(0xff9440,1,9);fire.position.set(-3,1.2,7);scene.add(fire);

// broken stair, 16 steps down 4 m
for(let i=0;i<16;i++){const top=-(i+1)*.25;tbox(4,1,.64,i>8&&i<12?crackMat:stepMat,0,top-.5,-i*.625-.31,i%2==0)}
for(const s of [-1,1])for(let i=0;i<6;i++)tbox(.6,2,1.7,wallMat,s*2.35,-i*.72,-i*1.67-.8,true);
for(let i=0;i<9;i++){const x=-1.8+rnd()*3.6,z=-7.5+rnd()*2,r=.13*(.5+rnd());rock(x,-(Math.floor(-z/.625)+1)*.25+r*.4,z,r,0x77707f)}

// gallery, doorway and chamber (floor at -4)
box(9,1,17,0x77728a,0,-4.5,-18.5);
box(3.4,1,3.4,0x77728a,0,-4.52,-26.5);
box(18,1,14,0x696882,0,-4.5,-34.5);
const wall=(w,h,d,x,z)=>tbox(w,h,d,wallMat,x,-4+h/2,z,true);
for(const s of [-1,1]){
  for(let i=0;i<5;i++)wall(.8,2.6+rnd()*.8,2.9,s*4.5,-11.4-i*2.8);
  wall(6.8,.9,.8,s*5.2,-27); wall(.8,4,13,s*8.5,-34);
  wall(1.2,3.4,.8,s*2.2,-25);
}
wall(18,4.5,.8,0,-40.8);
// shelves, wall marks (one, two, three) and debris
for(const [x,z,tilt] of [[-3.4,-14,0],[3.4,-17,.35],[-3.4,-21,-.2]]){
  const g=new T.Group();g.position.set(x,-4,z);g.rotation.x=tilt;scene.add(g);
  for(const h of [.4,1,1.6])box(.9,.1,2,0x8a6246,0,h,0,true,g);
  for(const d of [-.95,.95])box(.9,1.8,.1,0x6e4a35,0,.9,d,true,g);
}
[[1,-4.05,-18],[2,4.05,-13],[3,4.05,-21.5]].forEach(([n,x,z])=>{for(let i=0;i<n;i++)box(.06,.8,.12,0xf1e4c3,x,-2.5,z+i*.35)});
box(1,.06,1,0xa39a88,1,-3.97,-19.5,true);
scatter(30,-3.8,3.8,-23.5,-11,-3.92,0x8d8794,.12); scatter(40,-8,8,-40,-28,-3.94,0x57546c,.1);

// sealed panel with three recesses
box(6,.4,3,0x4b475e,0,-3.8,-37.5,true);
box(4.4,3.4,.6,0xb9c3c9,0,-1.9,-38,true);
const glowMat=new T.MeshBasicMaterial({color:0x6fe0d0});
const recesses=[-1.2,0,1.2].map(x=>{const r=new T.Mesh(new T.CircleGeometry(.38,6),glowMat);r.position.set(x,-1.9,-37.68);scene.add(r);return r});
const glow=new T.PointLight(0x6fe0d0,.8,11);glow.position.set(0,-1.5,-36);scene.add(glow);
for(const s of [-1,1]){box(.2,1.2,.2,0x6e4a35,s*3.6,-3.4,-30,true);add(new T.OctahedronGeometry(.25),0xffc865,s*3.6,-2.6,-30);const l=new T.PointLight(0xffb060,.7,10);l.position.set(s*3.6,-2.4,-30);scene.add(l)}

// a painted name plaque as a sprite; characters' plaques ignore depth so walls and awnings never hide them
function plaque(text,depth,size=.42){
  const c=document.createElement('canvas'),tex=new T.CanvasTexture(c),spr=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:!!depth,depthWrite:false}));
  const draw=()=>{
    const k=c.getContext('2d'),font='bold 34px Alegreya Sans, sans-serif';k.font=font;
    const m=k.measureText&&k.measureText(text),tw=(m&&m.width)||text.length*18,W=Math.ceil(tw+46),H=64;
    c.width=W;c.height=H;k.font=font;k.textAlign='center';k.textBaseline='middle';
    k.fillStyle='#efe2c4';k.strokeStyle='#4a3a30';k.lineWidth=5;k.beginPath();if(k.roundRect)k.roundRect(3,3,W-6,H-6,14);else k.rect(3,3,W-6,H-6);k.fill();k.stroke();
    k.fillStyle='#3b2c26';k.fillText(text,W/2,H/2+2);tex.needsUpdate=true;spr.scale.set(size*W/H,size,1);
  };
  draw();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);
  spr.renderOrder=depth?1:20;return spr;
}
const PEOPLE=[];
function person(x,y,z,coat,hair,name){
  const g=new T.Group();g.position.set(x,y,z);scene.add(g);shadow(0,.03,0,.55,.45,g);
  const limb=(w,h,c,dx,y)=>{const q=new T.BoxGeometry(w,h,.22);q.translate(0,-h/2,0);return add(q,c,dx,y,0,true,g)};
  const legs=[-.16,.16].map(dx=>limb(.2,.6,0x3d3a52,dx,.6));
  const arms=[-.4,.4].map(dx=>limb(.14,.6,coat,dx,1.28));
  const body=add(new T.CylinderGeometry(.24,.42,.8,7),coat,0,.95,0,true,g);
  add(new T.IcosahedronGeometry(.3,1),0xe8b48c,0,1.6,0,true,g);
  const top=new T.IcosahedronGeometry(.32,1);top.scale(1,.8,1);add(top,hair,0,1.72,-.06,true,g);
  for(const dx of [-.1,.1])box(.06,.08,.04,0x231f2e,dx,1.6,.29,false,g);
  if(name){const s=plaque(name,false);s.position.y=2.3;s.layers.set(1);g.add(s);camera.layers.enable(1)}
  const q={g,legs,arms,body,name,coat,hair};PEOPLE.push(q);return q;
}
const vessa=person(1.8,0,3.5,0x7a5c9e,0xcfcbd6,'Vessa');
const kael=person(4,0,7.4,0x9a6b3f,0x3b2a22,'Kael');
const sive=person(-3.5,0,4.8,0xb4455a,0x231f2e,'Sive');
const hero=person(0,0,9,0x2f8f83,0xa8522f);
box(.45,.5,.25,0x9b6b43,0,.95,-.4,true,hero.g);

