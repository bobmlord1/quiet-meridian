// ---- Sorn Vault dressing. Scenery only; no story logic lives here ----
{
const par=m=>(m.geometry&&m.geometry.parameters)||{};
const group=(x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);scene.add(g);return g};
const canvasTex=(W,H,draw)=>{const c=document.createElement('canvas');c.width=W;c.height=H;draw(c.getContext('2d'),W,H);return new T.CanvasTexture(c)};
let s=4099;const r=()=>(s=s*16807%2147483647)/2147483647;
const blob=(k,x,y,rx,ry,col,a)=>{k.globalAlpha=a;k.fillStyle=col;k.beginPath();k.ellipse(x,y,rx,ry,r()*3,0,7);k.fill()};
const floorMesh=(w,d)=>scene.children.find(m=>par(m).width===w&&par(m).height===d&&m.geometry.type==='PlaneGeometry');
const setMap=(m,tex)=>{tex.anisotropy=4;m.material.map=tex;m.material.needsUpdate=true};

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
