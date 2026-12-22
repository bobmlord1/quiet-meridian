// ---- hand-painted look for buildings and props ----
// Textures are painted in code (soft blotches, brush strokes, a darker base) and tinted per object, so one texture serves many colors.
const PAINT={},PM={},SM={};
function paintTex(kind){
  if(PAINT[kind])return PAINT[kind];
  const c=document.createElement('canvas');c.width=c.height=512;const k=c.getContext('2d');
  let s={plaster:5,wood:9,shingle:13,stone:17,leaf:21,bark:29}[kind]*977+3;const r=()=>(s=s*16807%2147483647)/2147483647;
  const blot=(n,cols,rx,ry,a)=>{for(let i=0;i<n;i++){k.globalAlpha=a*(.4+r()*.6);k.fillStyle=cols[(r()*cols.length)|0];k.beginPath();k.ellipse(r()*512,r()*512,rx*(.4+r()),ry*(.4+r()),r()*3,0,7);k.fill()}};
  const stroke=(n,cols,len,w,a,ang)=>{for(let i=0;i<n;i++){k.globalAlpha=a*(.4+r()*.6);k.strokeStyle=cols[(r()*cols.length)|0];k.lineWidth=w*(.5+r());const x=r()*512,y=r()*512,t=ang+(r()-.5)*.5;k.beginPath();k.moveTo(x,y);k.lineTo(x+Math.cos(t)*len*(.5+r()),y+Math.sin(t)*len*(.5+r()));k.stroke()}};
  if(kind=='plaster'){
    k.fillStyle='#efe7d6';k.fillRect(0,0,512,512);blot(70,['#fff7e6','#e0d4bb','#e9dfc8'],60,34,.35);stroke(200,['#f8f0de','#d4c7ad'],50,5,.25,-.3);
    const g=k.createLinearGradient(0,0,0,512);g.addColorStop(0,'rgba(255,248,230,.18)');g.addColorStop(.7,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(70,52,34,.38)');
    k.globalAlpha=1;k.fillStyle=g;k.fillRect(0,0,512,512);stroke(14,['#a89880'],220,3,.18,Math.PI/2);
  }else if(kind=='wood'||kind=='bark'){
    const base=kind=='wood'?['#b08a60','#9f7a52','#bb9468','#94704a']:['#8c6e50','#7d6045','#98785a','#6f553c'],pw=kind=='wood'?64:128;
    for(let x=0;x<512;x+=pw){k.globalAlpha=1;k.fillStyle=base[(r()*4)|0];k.fillRect(x,0,pw,512);k.globalAlpha=.5;k.fillStyle='#3d2c1d';k.fillRect(x,0,3,512)}
    stroke(220,['#6b4f35','#cfa87a'],160,2,.35,Math.PI/2);
    for(let i=0;i<30;i++){k.globalAlpha=.25;k.strokeStyle='#4a3524';k.lineWidth=3;k.beginPath();k.ellipse(r()*512,r()*512,5+r()*6,9+r()*10,0,0,7);k.stroke()}
  }else if(kind=='shingle'){
    k.fillStyle='#d8d3ca';k.fillRect(0,0,512,512);const rh=48;
    for(let row=0;row*rh<560;row++){const off=(row%2)*28;for(let x=-56+off;x<540;x+=56){
      k.globalAlpha=1;k.fillStyle=['#e2ddd4','#cfc9bf','#d9d4ca','#c4beb4'][(r()*4)|0];
      k.beginPath();if(k.roundRect)k.roundRect(x+2,row*rh,52,rh+14,[0,0,18,18]);else k.rect(x+2,row*rh,52,rh+14);k.fill();
      k.globalAlpha=.45;k.strokeStyle='#6a6358';k.lineWidth=3;k.stroke()}}
    stroke(120,['#f3efe6','#b6af9f'],40,4,.2,-.4);
  }else if(kind=='stone'){
    k.fillStyle='#d6cfc2';k.fillRect(0,0,512,512);
    for(let y=0;y<512;y+=85){let x=-r()*80;while(x<512){const w=80+r()*90;k.globalAlpha=1;k.fillStyle=['#e0d9cc','#cbc3b4','#d6cebf','#bfb7a8'][(r()*4)|0];k.fillRect(x+2,y+2,w-4,81);k.globalAlpha=.5;k.strokeStyle='#8a8272';k.lineWidth=4;k.strokeRect(x+2,y+2,w-4,81);x+=w}}
    blot(40,['#f0eadf','#a89f8e'],40,24,.25);
  }else if(kind=='leaf'){
    k.fillStyle='#a9c283';k.fillRect(0,0,512,512);blot(90,['#c9dc9a','#8fae6c','#b8d08c','#78975a'],40,28,.55);stroke(120,['#e1efb8','#668a52'],26,6,.35,-1);
  }
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return PAINT[kind]=t;
}
// a painted material, tinted by color; ds = visible from both sides (for turned shapes like barrels and bowls)
function pm(kind,color=0xffffff,ds=false){
  const key=kind+'-'+color+(ds?'d':'');
  return PM[key]||(PM[key]=Object.assign(new T.MeshToonMaterial({map:paintTex(kind),color,gradientMap:ramp,side:ds?T.DoubleSide:T.FrontSide}),{onBeforeCompile:sketch}));
}
function stripeMat(col){
  if(SM[col])return SM[col];
  const c=document.createElement('canvas');c.width=c.height=128;const k=c.getContext('2d'),hex='#'+col.toString(16).padStart(6,'0');let s=col%9973+7;const r=()=>(s=s*16807%2147483647)/2147483647;
  for(let i=0;i<8;i++){k.fillStyle=i%2?'#efe5cf':hex;k.fillRect(i*16,0,16,128)}
  for(let i=0;i<70;i++){k.globalAlpha=.14;k.fillStyle=i%2?'#ffffff':'#000000';k.fillRect(r()*128,r()*128,2+r()*3,18+r()*30)}
  return SM[col]=Object.assign(new T.MeshToonMaterial({map:new T.CanvasTexture(c),gradientMap:ramp,side:T.DoubleSide}),{onBeforeCompile:sketch});
}
const pbox=(w,h,d,kind,color,x,y,z,parent=scene,o=true)=>tbox(w,h,d,pm(kind,color),x,y,z,o,parent);
function pmesh(geo,mat,x,y,z,parent=scene,o=true){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);if(o)m.add(new T.Mesh(hull(geo),inkMat));return m}
const lathe=pts=>new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),16);
function lump(r,seed){   // a lumpy, faceted ball for foliage and rocks
  const g=new T.IcosahedronGeometry(r,1),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const n=1+Math.sin(p.getX(i)*5+seed)*.08+Math.cos(p.getZ(i)*6+seed*2)*.07;p.setXYZ(i,p.getX(i)*n,p.getY(i)*n*.9,p.getZ(i)*n)}
  g.computeVertexNormals();return g;
}

// ---- a detailed house: stone plinth, plastered walls with timber frame, shingled roof with gables, windows, door ----
function makeHouse(o){
  const g=new T.Group(),w=o.w,d=o.d,h=o.h,rh=o.rh||1.4;
  const accent=[0x6b7a3e,0xa8522f,0x2f3f66][Math.abs(Math.round(w*7+d*3+h*5))%3];     // olive, rust and navy: the colors in Ilyra's outfit
  pbox(w+.3,.4,d+.3,'stone',0xcfc7b8,0,.2,0,g);
  pbox(w,h-.4,d,'plaster',o.wall,0,.4+(h-.4)/2,0,g);
  const tb=(bw,bh,bd,x,y,z)=>pbox(bw,bh,bd,'wood',0x8a6a48,x,y,z,g,false);
  for(const sx of [-1,1])for(const sz of [-1,1])tb(.16,h-.3,.16,sx*(w/2),.4+(h-.4)/2,sz*(d/2));
  for(const sz of [-1,1]){tb(w+.1,.14,.18,0,h-.12,sz*(d/2));tb(w+.1,.12,.18,0,.55,sz*(d/2));if(w>3.6)for(const x of [-w/4,w/4])tb(.12,h-.5,.18,x,.55+(h-.7)/2,sz*(d/2))}
  for(const sx of [-1,1])tb(.18,.14,d+.1,sx*(w/2),h-.12,0);
  // roof: two shingled slabs with an overhang, a ridge cap and plastered gable ends
  const rg=new T.Group();rg.position.y=h;g.add(rg);
  const len=o.ridgeZ?d:w,span=o.ridgeZ?w:d;if(o.ridgeZ)rg.rotation.y=Math.PI/2;
  const run=span/2+.35,tan=rh/(span/2),drop=.35*tan,L=Math.hypot(run,rh+drop),ang=Math.atan2(rh+drop,run);
  for(const s of [-1,1]){const m=pbox(len+.8,.16,L,'shingle',o.roof,0,(rh-drop)/2,s*run/2,rg);m.rotation.x=s*ang}
  pbox(len+.9,.16,.34,'shingle',0x5a4a3c,0,rh+.04,0,rg,false);
  const sh=new T.Shape();sh.moveTo(-span/2,0);sh.lineTo(span/2,0);sh.lineTo(0,rh);
  const eg=new T.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:false});
  for(const s of [-1,1]){const gm=new T.Mesh(eg,pm('plaster',o.wall,true));gm.rotation.y=Math.PI/2;gm.position.set(s*len/2-(s>0?.16:0),0,0);rg.add(gm)}
  if(o.chimney){const cx=o.ridgeZ?0:w/4,cz=o.ridgeZ?d/4:0;pbox(.6,1.6,.6,'stone',0xb8aea0,cx,h+rh*.55,cz,g)}
  // windows with shutters, and a door
  if(o.face){
    const f=o.face,zf=f*(d/2+.02),win=x=>{
      box(.5,.6,.06,0xf3d9a0,x,h*.6,zf,false,g);box(.72,.08,.1,0x6e4a35,x,h*.6+.34,zf,false,g);box(.72,.08,.1,0x6e4a35,x,h*.6-.34,zf,false,g);
      for(const s of [-1,1])box(.2,.64,.06,accent,x+s*.38,h*.6,zf+f*.02,false,g)};
    if(o.door){win(-w/4);pbox(.95,1.75,.12,'wood',0xc9a074,w/4,.4+.875,f*(d/2+.03),g);pbox(1.2,.14,.2,'wood',0x6e4a35,w/4,2.2,f*(d/2+.04),g,false);pbox(1.3,.2,.55,'stone',0xcfc7b8,w/4,.3,f*(d/2+.3),g,false)}
    else if(w>2.6){win(-w/4);win(w/4)}
  }
  shadow(0,.03,0,w*.7+.6,d*.7+.6,g);
  g.userData.roof=rg;return g;
}
