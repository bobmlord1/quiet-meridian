// ---- Slate Uplands and Sorn Vault dressing. Scenery only; no story logic lives here ----
{
const par=m=>(m.geometry&&m.geometry.parameters)||{};
const group=(x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);scene.add(g);return g};
const canvasTex=(W,H,draw)=>{const c=document.createElement('canvas');c.width=W;c.height=H;draw(c.getContext('2d'),W,H);return new T.CanvasTexture(c)};
let s=4099;const r=()=>(s=s*16807%2147483647)/2147483647;
const blob=(k,x,y,rx,ry,col,a)=>{k.globalAlpha=a;k.fillStyle=col;k.beginPath();k.ellipse(x,y,rx,ry,r()*3,0,7);k.fill()};
const floorMesh=(w,d)=>scene.children.find(m=>par(m).width===w&&par(m).height===d&&m.geometry.type==='PlaneGeometry');
const setMap=(m,tex)=>{tex.anisotropy=4;m.material.map=tex;m.material.needsUpdate=true};

// ================= Slate Uplands =================
const u=AREAS.slate.z0;
// ground: moor grass, bare slate shelves and the worn pilgrim road
setMap(floorMesh(40,32),canvasTex(1000,800,(k,W,H)=>{
  const P=(x,z)=>[(x+20)*25,(z+16)*25];
  k.fillStyle='#8d9878';k.fillRect(0,0,W,H);
  for(let i=0;i<900;i++)blob(k,r()*W,r()*H,8+r()*38,6+r()*22,['#77866a','#9aa57f','#a7a07c','#857a8e','#7f8f74'][(r()*5)|0],.3);
  for(let i=0;i<26;i++){const x=r()*W,y=r()*H;for(let j=0;j<6;j++){const px=x+r()*80-40,py=y+r()*50-25,w=20+r()*40;k.globalAlpha=.75;k.fillStyle=['#8a93a2','#9aa2ae','#7c8494'][(r()*3)|0];k.beginPath();k.moveTo(px,py);k.lineTo(px+w,py+r()*8-4);k.lineTo(px+w*.8,py+10+r()*14);k.lineTo(px-6,py+8+r()*10);k.fill()}}
  const road=pts=>{for(let n=0;n<pts.length-1;n++){const [a,b]=[P(...pts[n]),P(...pts[n+1])],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    for(let d=0;d<len;d+=4){const x=a[0]+(b[0]-a[0])*d/len,y=a[1]+(b[1]-a[1])*d/len;blob(k,x+r()*26-13,y+r()*26-13,12+r()*14,9+r()*10,['#b5a689','#a8997f','#c1b397'][(r()*3)|0],.45);
      if(r()<.12)blob(k,x+r()*44-22,y+r()*30-15,6+r()*7,4+r()*5,'#8f8a86',.8)}}};
  road([[0,16],[0,9],[1,4],[0,-4],[0,-15]]);road([[1,5],[11,6]]);road([[1,5],[-13,5.5]]);road([[0,-5],[-6,-9.5]]);
  for(let i=0;i<3500;i++)blob(k,r()*W,r()*H,1+r()*2.5,1+r()*2,r()<.5?'#62705a':'#c2c3a4',.5);
}));

// ragged slate crags take the place of the brick boundary
for(const m of scene.children){const p=par(m),x=m.position.x,z=m.position.z-u;
  if(m.geometry&&m.geometry.type==='BoxGeometry'&&((p.width===1&&Math.abs(x)===20&&Math.abs(z)<17)||(p.depth===1&&Math.abs(z)===16)))m.visible=false}
const rockTex=paintTex('stone'),rockMats=[0xb4bbbd,0xa0a7ab,0xc6c4b8,0x979a9e].map(c=>Object.assign(new T.MeshToonMaterial({map:rockTex,color:c,gradientMap:ramp}),{onBeforeCompile:sketch}));
function crag(x,z,h,w){
  const geo=new T.CylinderGeometry(w*(.25+r()*.3),w*.75,h,5,1),m=pmesh(geo,rockMats[(r()*4)|0],x,h/2-.2,z);
  m.rotation.set((r()-.5)*.22,r()*6.3,(r()-.5)*.22);shadow(x,.03,z,w,w*.9);
}
for(let x=-20;x<=20;x+=1.9){if(Math.abs(x)>4.6)crag(x,u-16.2-r()*.8,3+r()*3,2+r());if(Math.abs(x)>3)crag(x+r(),u+16.3+r()*.5,.7+r()*.8,1.4+r())}
for(const side of [-1,1])for(let z=-15;z<=15;z+=1.9)crag(side*(20.2+r()*.8),u+z,2.4+r()*3,2+r());
for(const side of [-1,1])for(let i=0;i<7;i++)crag(side*(5+i*2.1),u-16.6,6+r()*4,2.4+r());

// heather and grass tufts, kept off the paths
const tuft=[0x8b6f9e,0x9c7fae,0x8fa46a,0xa8b07a].map(c=>mat(c)),cone=new T.ConeGeometry(.09,.34,3);
for(let i=0;i<90;i++){const x=r()*36-18,z=r()*28-14;if(Math.abs(x)<3||(z>2.5&&z<8.5&&Math.abs(x)<14))continue;
  const kind=(r()*4)|0;for(let j=0;j<6;j++){const b=new T.Mesh(cone,tuft[kind]);b.position.set(x+r()*.7-.35,.13,u+z+r()*.6-.3);b.scale.setScalar(.6+r()*.8);b.rotation.z=(r()-.5)*.6;scene.add(b)}}

// the cleft behind the arch: a rock floor running into shadow, so no sky shows under the ridge
tbox(4.6,.1,5.4,rockMats[3],0,-.04,u-18.6,false);tbox(4.6,6.4,.3,mat(0x23222c),0,3.2,u-21.6,false);

// the distant mountains reached into the cleft; push them back
for(const m of scene.children){const p=par(m);if(p.radialSegments===5&&p.radius>=12&&Math.abs(m.position.z-u)<40)m.position.z-=14}

// Three-Stone Rise: weathered monoliths in place of the flat slabs
for(const m of scene.children){const p=par(m),z=m.position.z-u;if(m.position.x>8&&m.position.x<14.2&&z>4&&z<5.2&&(p.height===3.4||p.height===.05))m.visible=false}
[[8.5,4.6,.08,3.3],[11,4.2,0,3.9],[13.5,4.6,-.1,3.1]].forEach(([x,z,tilt,h],i)=>{
  const st=pmesh(new T.CylinderGeometry(.36,.66,h,6),rockMats[(i+1)%3],x,h/2,u+z);st.scale.z=.65;st.rotation.z=tilt;
  for(let j=0;j<3;j++)box(.62-j*.08,.06,.05,0x4aa8a0,-tilt*(j*.7-.7),j*.7-.7,.6,false,st);
  const moss=new T.Mesh(new T.IcosahedronGeometry(.3,0),mat(0x7f9a60));moss.scale.set(1.5,.35,1);moss.position.set(0,h/2,0);st.add(moss);
});

// cairns mark the road
for(const [x,z] of [[-2.8,11],[2.9,1],[-2.7,-7],[2.8,-12.5]]){let y=0;for(let i=0;i<4;i++){const w=.42-i*.08,st=pmesh(new T.IcosahedronGeometry(w,0),rockMats[(i+x>0?1:0)%4],x,y+w*.5,u+z);st.scale.y=.55;st.rotation.y=r()*6;y+=w*.8}shadow(x,.03,u+z,.6,.55);block.push([x,u+z,.35])}

// ================= Sorn Vault =================
const v=AREAS.sorn.z0;
// floor: dressed flagstones inside the rooms, darkness everywhere else
setMap(floorMesh(40,110),canvasTex(960,2640,(k,W,H)=>{
  k.fillStyle='#1c1e2a';k.fillRect(0,0,W,H);
  const P=(x,z)=>[(x+20)*24,(z+23+55)*24];                    // the floor is centred on local z = -23
  k.save();k.beginPath();
  for(const [a,b,c,d] of HC_RECTS.concat([HC_GATE])){const [x1,y1]=P(a,c),[x2,y2]=P(b,d);k.rect(x1,y1,x2-x1,y2-y1)}
  const [nx,ny]=P(0,-63);k.moveTo(nx+9.4*24,ny);k.arc(nx,ny,9.4*24,0,7);k.clip();
  k.fillStyle='#4d5668';k.fillRect(0,0,W,H);
  for(let y=0,row=0;y<H;y+=60,row++)for(let x=-(row%2)*30;x<W;x+=60){k.globalAlpha=1;k.fillStyle=['#77839a','#6f7b92','#808ba0','#68758c'][(r()*4)|0];k.fillRect(x+2,y+2,56,56);
    for(let j=0;j<3;j++)blob(k,x+r()*56,y+r()*56,5+r()*14,4+r()*9,r()<.5?'#9aa5b8':'#535d72',.22);
    if(r()<.07){k.globalAlpha=.6;k.strokeStyle='#343a4a';k.lineWidth=2;k.beginPath();k.moveTo(x+r()*56,y);k.lineTo(x+r()*56,y+25+r()*30);k.stroke()}}
  // a teal seam runs the length of the vault, from the entrance to the Nave
  k.globalAlpha=.45;k.strokeStyle='#4ac0b4';k.lineWidth=4;
  for(const off of [-.9,.9]){k.beginPath();k.moveTo(...P(off,25));for(const [x,z] of [[off,7],[off,-9],[off,-13],[off,-33],[off,-53],[off*2,-62]])k.lineTo(...P(x,z));k.stroke()}
  k.restore();
}));

// walls, pillars and slabs: dressed stone with a pale cap
const wallTex=stoneTex('wall'),stone=c=>Object.assign(new T.MeshToonMaterial({map:wallTex,color:c,gradientMap:ramp}),{onBeforeCompile:sketch});
const low=stone(0x9fadc4),high=stone(0x8593ad),cap=stone(0xd3dbe6);
function skin(m,material){
  const {width:w,height:h,depth:d}=par(m),uv=m.geometry.attributes.uv,dm=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let i=0;i<24;i++){const [a,b]=dm[i>>2];uv.setXY(i,uv.getX(i)*a/2.5,uv.getY(i)*b/2.5)}
  uv.needsUpdate=true;m.material=material;
}
const walls=scene.children.filter(m=>{const p=par(m),z=m.position.z-v;return m.geometry&&m.geometry.type==='BoxGeometry'&&z>-75&&z<30&&(p.height===4.4||p.height===1.5)&&(p.width===.5||p.depth===.5||p.width===.8||p.depth===.6)});
walls.forEach((m,i)=>{const p=par(m);skin(m,p.height<2?low:high);
  const c=tbox(p.width+.14,.2,p.depth+.14,cap,m.position.x,p.height+(i%7)*.006,m.position.z,false);c.rotation.y=m.rotation.y});
skin(sornDoor,stone(0xb6c2d6));
const flat=(w,h,tex)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}));
const seal=flat(3.6,2.7,canvasTex(384,288,k=>{k.strokeStyle='#4aa8a0';k.lineWidth=6;k.strokeRect(14,14,356,260);for(const q of [96,64,32]){k.beginPath();k.arc(192,144,q,0,7);k.stroke()}
  for(let i=0;i<3;i++){const a=-Math.PI/2+i*2.094;k.beginPath();k.moveTo(192,144);k.lineTo(192+Math.cos(a)*120,144+Math.sin(a)*120);k.stroke()}}));
seal.position.z=.23;sornDoor.add(seal);

// the pale ribs of the misaligned room get the same stone
for(const q of ribs)skin(q,cap);

// the Nave pool: still dark water with faint rings instead of a flat black disc
const pool=scene.children.find(m=>par(m).radiusTop===3.2);
if(pool)pool.material=new T.MeshBasicMaterial({map:canvasTex(256,256,k=>{const g=k.createRadialGradient(128,128,8,128,128,128);g.addColorStop(0,'#10202c');g.addColorStop(.85,'#1d4650');g.addColorStop(1,'#5fb8b0');k.fillStyle=g;k.fillRect(0,0,256,256);
  k.strokeStyle='#7fd8d0';for(const q of [40,66,98]){k.globalAlpha=.28;k.lineWidth=2;k.beginPath();k.arc(128,128,q,0,7);k.stroke()}})});

// crystal lamps: Sorn's own light, cool where Shale Vault's braziers are warm
const crystal=new T.MeshBasicMaterial({color:0x8ff2e4}),shards=[];
const halo=new T.MeshBasicMaterial({map:canvasTex(64,64,k=>{const g=k.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(120,240,225,.5)');g.addColorStop(1,'rgba(120,240,225,0)');k.fillStyle=g;k.fillRect(0,0,64,64)}),transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
for(const [x,z] of [[7.3,11],[7.3,23],[4.3,4.8],[4.3,-9],[8.2,-32.8],[5.2,-39],[5.2,-49],[6.4,-58.5],[6.4,-67.5]])for(const side of [-1,1]){
  const g=group(side*x,0,v+z);
  tbox(.6,.25,.6,cap,0,.12,0,true,g);tbox(.3,.8,.3,high,0,.65,0,true,g);tbox(.55,.14,.55,cap,0,1.1,0,true,g);
  const c=new T.Mesh(new T.OctahedronGeometry(.22),crystal);c.scale.y=1.6;c.position.y=1.55;g.add(c);shards.push(c);
  const glowDisc=new T.Mesh(new T.PlaneGeometry(3,3),halo);glowDisc.rotation.x=-Math.PI/2;glowDisc.position.y=.04;g.add(glowDisc);
  block.push([side*x,v+z,.4]);
}
(function turn(){requestAnimationFrame(turn);const t=performance.now()/1000;shards.forEach((c,i)=>{c.rotation.y=t*.6+i;c.position.y=1.55+Math.sin(t*1.6+i)*.05})})();
}
