// ---- the connected world: terrain, water, town and countryside, gates and ferry. Positions are data (data/world.js) ----
const W=(()=>{
const Z0=AREAS.world.z0,SX=WORLD.size.x,SZ=WORLD.size.z,P=WORLD.places;
const at=n=>[P[n][0],P[n][1],P[n][2]];
const edges=[];for(const [list,kind] of [[WORLD.roads,'road'],[WORLD.paths,'path']])for(const r of list){const n=r.split(' ');for(let i=1;i<n.length;i++)edges.push([n[i-1],n[i],kind])}
let seed=9001;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function segment(x,z,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));return [Math.hypot(x-ax-dx*t,z-az-dz*t),t]}
function nearLine(x,z,pts){let d=1e9,h=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],[e,t]=segment(x,z,a[0],a[1],b[0],b[1]);if(e<d){d=e;h=a.length>2?a[2]+(b[2]-a[2])*t:0}}return [d,h]}
const roadDist=(x,z)=>{let d=1e9;for(const [a,b] of edges)d=Math.min(d,segment(x,z,P[a][0],P[a][1],P[b][0],P[b][1])[0]);return d};

// ---------- terrain: a smooth surface through the road points and hill points, with the water cut into it ----------
let grid,NX=SX+1,NZ=SZ+1;                                    // one height every 2 m
function solveHeights(){
  const pts=new Map(),add=(x,z,h)=>pts.set(Math.round(x/3)+','+Math.round(z/3),[x,z,h]);
  for(const h of WORLD.hills)add(...h);
  for(const [a,b] of edges)for(let k=0;k<=5;k++){const t=k/5;add(P[a][0]+(P[b][0]-P[a][0])*t,P[a][1]+(P[b][1]-P[a][1])*t,P[a][2]+(P[b][2]-P[a][2])*t)}
  const L=[...pts.values()],n=L.length+1,A=[];
  for(let i=0;i<n;i++){A.push(new Float64Array(n+1));for(let j=0;j<n;j++)A[i][j]=i<L.length&&j<L.length?Math.hypot(L[i][0]-L[j][0],L[i][1]-L[j][1])-(i==j?1:0):(i<L.length||j<L.length?1:0);A[i][n]=i<L.length?L[i][2]:0}
  for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];
    for(let r=c+1;r<n;r++){const f=A[r][c]/A[c][c];if(f)for(let k=c;k<=n;k++)A[r][k]-=f*A[c][k]}}
  const w=new Float64Array(n);for(let r=n-1;r>=0;r--){let v=A[r][n];for(let k=r+1;k<n;k++)v-=A[r][k]*w[k];w[r]=v/A[r][r]}
  grid=new Float32Array(NX*NZ);
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=-SX+i*2,z=-SZ+j*2;let h=w[n-1];for(let k=0;k<L.length;k++)h+=w[k]*Math.hypot(x-L[k][0],z-L[k][1]);
    for(const water of [WORLD.river,WORLD.stream]){const [d,level]=nearLine(x,z,water.points),half=water.width/2;
      if(water===WORLD.river&&d<half+6){const t=Math.max(0,(d-half)/6);h=(level-1.4)*(1-t)+h*t;
        if(d>half&&roadDist(x,z)<3)h=Math.max(h,level+.5)}                    // roads stay level down to the water's edge
      if(water===WORLD.stream&&d<half+2)h-=.8*(1-Math.max(0,(d-half)/2))}
    grid[j*NX+i]=h}
}
function ground(x,z){                                          // z is local here
  const fx=Math.max(0,Math.min(NX-1.001,(x+SX)/2)),fz=Math.max(0,Math.min(NZ-1.001,(z+SZ)/2)),i=fx|0,j=fz|0,u=fx-i,v=fz-j,g=(a,b)=>grid[b*NX+a];
  return u+v<1?g(i,j)+(g(i+1,j)-g(i,j))*u+(g(i,j+1)-g(i,j))*v:g(i+1,j+1)+(g(i,j+1)-g(i+1,j+1))*(1-u)+(g(i+1,j)-g(i+1,j+1))*(1-v);
}
// special crossings: the stone bridge's deck and the stepping stones of the Old Crossing
const DECK={a:[P.Bridge[0]-4.5,P.Bridge[1]],b:[P.Bridge[0]+4.5,P.Bridge[1]],y:P.Bridge[2]},FORD={a:P.CrossW,b:P.CrossE};
const STAGES=['Landing','FarStage'].map(n=>({x:P[n][0],z:P[n][1],y:0}));
const onStage=(x,z)=>STAGES.find(s=>Math.abs(x-s.x)<1.7&&Math.abs(z-s.z)<1.9);
const onDeck=(x,z)=>segment(x,z,...DECK.a,...DECK.b)[0]<1.6,onFord=(x,z)=>segment(x,z,FORD.a[0],FORD.a[1],FORD.b[0],FORD.b[1])[0]<1.5;
function walkY(x,z){if(onDeck(x,z))return DECK.y;const st=onStage(x,z);if(st)return Math.max(ground(x,z),st.y);if(onFord(x,z))return Math.max(ground(x,z),nearLine(x,z,WORLD.river.points)[1]+.15);   /* stones just above the water */   return ground(x,z)}

// ---------- where you can walk: a 1 m map built from water, slope, walls and solid objects ----------
let cells;const CW=SX*2,CH=SZ*2,cell=(x,z)=>{const i=Math.floor(x+SX),j=Math.floor(z+SZ);return i<0||j<0||i>=CW||j>=CH?-1:j*CW+i};
const solids=[],walls=[];                                      // circles [x,z,r] and wall segments [ax,az,bx,bz]
function buildWalkMap(){
  cells=new Uint8Array(CW*CH);
  for(let j=0;j<CH;j++)for(let i=0;i<CW;i++){const x=-SX+i+.5,z=-SZ+j+.5;let ok=i>2&&j>2&&i<CW-3&&j<CH-3;
    if(ok){const sl=Math.hypot(ground(x+1,z)-ground(x-1,z),ground(x,z+1)-ground(x,z-1))/2;ok=sl<.7}
    if(ok&&nearLine(x,z,WORLD.river.points)[0]<WORLD.river.width/2)ok=false;
    if(ok&&nearLine(x,z,WORLD.stream.points)[0]<WORLD.stream.width/2)ok=false;
    if(!ok&&(roadDist(x,z)<1.7&&nearLine(x,z,WORLD.river.points)[0]>WORLD.river.width/2&&nearLine(x,z,WORLD.stream.points)[0]>WORLD.stream.width/2))ok=true;   // roads are always passable on dry land
    if(onDeck(x,z)||onFord(x,z)||onStage(x,z))ok=true;
    cells[j*CW+i]=ok?1:0}
  const stamp=(x0,x1,z0,z1,hit)=>{for(let j=Math.max(0,Math.floor(z0+SZ));j<=Math.min(CH-1,z1+SZ);j++)for(let i=Math.max(0,Math.floor(x0+SX));i<=Math.min(CW-1,x1+SX);i++)if(hit(-SX+i+.5,-SZ+j+.5))cells[j*CW+i]=0};
  for(const w of walls)stamp(Math.min(w[0],w[2])-1,Math.max(w[0],w[2])+1,Math.min(w[1],w[3])-1,Math.max(w[1],w[3])+1,(x,z)=>segment(x,z,...w)[0]<.8);
  for(const [sx,sz,r] of solids)stamp(sx-r,sx+r,sz-r,sz+r,(x,z)=>Math.hypot(x-sx,z-sz)<r);
}
const shut=(x,z)=>!S.access&&WORLD.gates.some(([gx,gz,h])=>Math.abs(x-gx)<h&&Math.abs(z-Z0-gz)<1.6||Math.abs(z-Z0-gz)<h&&Math.abs(x-gx)<1.6&&Math.abs(gx)>44);
const open=(x,z)=>{const c=cell(x,z-Z0);return c>=0&&cells[c]===1&&!shut(x,z)&&!block.some(b=>b[1]>5000&&Math.abs(b[0]-x)<4&&Math.hypot(x-b[0],z-b[1])<b[2]+.32)};

// ---------- scenery ----------
const root=new T.Group(),chunks=new Map();root.position.set(0,0,Z0);
function chunk(x,z){const i=Math.floor((x+SX)/40),j=Math.floor((z+SZ)/40),k=i+','+j;let c=chunks.get(k);
  if(!c){c=new T.Group();c.userData.centre=[-SX+i*40+20,-SZ+j*40+20+Z0];chunks.set(k,c);root.add(c)}return c}
const flatMat=color=>mat(color);
// lowest and highest ground under a footprint
function under(x0,x1,z0,z1){let lo=1e9,hi=-1e9;for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){const h=ground(x0+(x1-x0)*i/4,z0+(z1-z0)*j/4);lo=Math.min(lo,h);hi=Math.max(hi,h)}return [lo,hi]}
const seated=[],muirneth=new T.Group();
function block3(w,h,d,color,x,z,y,yaw=0){const g=chunk(x,z),m=new T.Mesh(new T.BoxGeometry(w,h,d),typeof color==='number'?flatMat(color):color);
  m.position.set(x,(y===undefined?under(x-w/2,x+w/2,z-d/2,z+d/2)[0]-.05:y)+h/2,z);   /* on a slope, rest on the low side */   m.rotation.y=yaw;g.add(m);return m}
function model(name,x,z,fit,yaw,fallback,solid){
  const g=new T.Group();g.position.set(x,ground(x,z)-.05,z);chunk(x,z).add(g);
  const b=new T.Mesh(new T.BoxGeometry(fallback[0],fallback[1],fallback[2]),flatMat(0xc9b697));b.position.y=fallback[1]/2;g.add(b);
  useModel(g,name,{fit:Object.keys(fit).length?fit:undefined,yaw,hideList:[b]});seated.push({g,name});if(solid)solids.push([x,z,solid]);
}
function paintGroundMap(){
  const S=2.4,c=document.createElement('canvas');c.width=SX*2*S;c.height=SZ*2*S;const k=c.getContext('2d'),X=x=>(x+SX)*S,Y=z=>(z+SZ)*S;
  for(let z=-SZ;z<SZ;z+=4)for(let x=-SX;x<SX;x+=4){const h=ground(x+2,z+2),tone=h<.3?[143,176,120]:h<9?[150,168,108]:h<17?[138,154,104]:h<30?[158,148,120]:[140,136,138],j=rnd()*14-7;
    k.fillStyle=`rgb(${tone[0]+j},${tone[1]+j},${tone[2]+j})`;k.fillRect(X(x),Y(z),4*S+1,4*S+1)}
  for(let i=0;i<9000;i++){k.fillStyle=rnd()<.5?'rgba(255,245,200,.16)':'rgba(40,60,30,.14)';k.fillRect(rnd()*c.width,rnd()*c.height,2+rnd()*5,2+rnd()*3)}
  k.lineCap=k.lineJoin='round';
  for(const [a,b,kind] of edges){k.strokeStyle=kind==='road'?'#b09a74':'#a9a078';k.lineWidth=(kind==='road'?3.2:1.8)*S;k.beginPath();k.moveTo(X(P[a][0]),Y(P[a][1]));k.lineTo(X(P[b][0]),Y(P[b][1]));k.stroke()}
  k.fillStyle='#b8ab90';const m=P.Market;k.beginPath();k.arc(X(m[0]),Y(m[1]),13*S,0,7);k.fill();
  const t=new T.CanvasTexture(c);t.anisotropy=4;return t;
}
function buildTerrain(){
  const material=Object.assign(new T.MeshToonMaterial({map:paintGroundMap(),gradientMap:ramp}),{onBeforeCompile:sketch});
  for(let cz=0;cz<SZ*2;cz+=40)for(let cx=0;cx<SX*2;cx+=40){
    const x0=-SX+cx,z0=-SZ+cz,wide=Math.min(40,SX*2-cx),deep=Math.min(40,SZ*2-cz),g=new T.PlaneGeometry(wide,deep,wide/2,deep/2);g.rotateX(-Math.PI/2);g.translate(x0+wide/2,0,z0+deep/2);
    const p=g.attributes.position,uv=g.attributes.uv;
    for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,ground(x,z));uv.setXY(i,(x+SX)/(SX*2),1-(z+SZ)/(SZ*2))}
    g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,material);mesh.userData.terrain=true;chunk(x0+1,z0+1).add(mesh);
  }
}
function buildWater(){
  const water=new T.MeshBasicMaterial({color:0x6fa6b4});
  for(const w of [WORLD.river,WORLD.stream])for(let i=1;i<w.points.length;i++){
    const a=w.points[i-1],b=w.points[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)||1,half=w.width/2+.8,nx=-dz/len*half,nz=dx/len*half,ex=dx/len*1.5,ez=dz/len*1.5;
    const level=(q,fallback)=>w===WORLD.river?q[2]:ground(q[0],q[1])+.25;
    const v=[[a[0]-ex+nx,level(a),a[1]-ez+nz],[a[0]-ex-nx,level(a),a[1]-ez-nz],[b[0]+ex+nx,level(b),b[1]+ez+nz],[b[0]+ex-nx,level(b),b[1]+ez-nz]];
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,2,1,1,2,3].flatMap(k=>v[k]),3));g.computeVertexNormals();
    chunk((a[0]+b[0])/2,(a[1]+b[1])/2).add(new T.Mesh(g,water));
  }
}
// an authored building: seated on the high side of its plot, with a stone footing down to the low side
function building(x,z,w,d,h,col,rcol,{ridgeZ=false,door=true,lean=0}={}){
  const [lo,hi]=under(x-w/2,x+w/2,z-d/2,z+d/2),g=makeHouse({w,d,h,wall:col,roof:rcol,ridgeZ,rh:h<3.5?1.2:1.6,face:1,door:false,chimney:true});
  g.position.set(x,hi,z);chunk(x,z).add(g);if(lean)g.userData.roof.rotation.z=lean;
  if(hi-lo>.08)block3(w+.2,hi-lo+.4,d+.2,pm('stone',0xa89e90),x,z,lo-.4);
  if(door)block3(1.2,2.1,.14,pm('wood',0xc9a074),x,z+d/2+.05,hi);
  solids.push([x,z,Math.min(w,d)/2]);walls.push([x-w/2,z+d/2-.4,x+w/2,z+d/2-.4],[x-w/2,z-d/2+.4,x+w/2,z-d/2+.4],[x-w/2+.4,z-d/2,x-w/2+.4,z+d/2],[x+w/2-.4,z-d/2,x+w/2-.4,z+d/2]);
}
const label=(text,x,z,h)=>tag(text,x,ground(x,z)+h,Z0+z);
const barricades=new T.Group();
function buildTown(){
  const x0=-46,x1=46,z0=-35.2,z1=50.8,stone=pm('stone',0xbcb2a4),gap=(x,z)=>WORLD.gates.some(([gx,gz,h])=>Math.hypot(x-gx,z-gz)<h+.4)||roadDist(x,z)<2.6;
  for(const [ax,az,bx,bz] of [[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]]){const len=Math.hypot(bx-ax,bz-az),n=Math.round(len/4);
    for(let i=0;i<n;i++){const t=(i+.5)/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t,l=len/n;if(gap(x,z))continue;
      block3(l+.1,az===z1&&bz===z1?1.5:3.4,1,stone,x,z,ground(x,z)-.6,Math.atan2(-(bz-az),bx-ax));walls.push([x-(bx-ax)/len*l/2,z-(bz-az)/len*l/2,x+(bx-ax)/len*l/2,z+(bz-az)/len*l/2])}}
  // gates: posts always; a barricade across the way until the investigation is authorised
  WORLD.gates.forEach(([gx,gz,h])=>{const side=Math.abs(gx)>44,y=ground(gx,gz);
    for(const s of [-1,1])block3(1.1,gz>40?1.9:4.6,1.1,stone,gx+(side?0:s*h),gz+(side?s*h:0));
    for(const dy of [.6,1.25]){const m=new T.Mesh(new T.BoxGeometry(side?.2:h*2,.22,side?h*2:.2),pm('wood',0x8a6a48));m.position.set(gx,y+dy,gz);barricades.add(m)}});
  root.add(barricades);
  label('West Gate',-46,14,5.6);label('North Gate',0,-35.2,5.6);label('Old Pilgrim Road',46,-20.8,5.6);label('Low Quay',.3,48,4.2);
  // Market Ward: the three shops around the dry fountain
  building(-28,3.5,9,5,3.6,0xc4a77c,0x7a4a3a);block3(1.4,.7,.1,0xe3c16f,-30.6,6.15,ground(-28,6)+2.4);label('Wayfarer’s Rest',-28,6,4.8);
  building(-19.2,3.5,7,5,3.2,0xaaa285,0x66704f);{const aw=block3(2.8,.12,1.3,stripeMat(0x5f7f6a),-19.2,6.6,ground(-19,6)+2.2);aw.rotation.x=.25}label('Reed Remedies',-19.2,6,4.6);
  building(-7,11,6,6,3.4,0x9d9283,0x5f646e,{ridgeZ:true,door:false});block3(.12,1.8,1.4,0xff9a3a,-10.05,11);block3(.9,2,.9,0x8a8480,-6,11,ground(-7,11)+3.4);block3(.6,.55,.4,0x4a4650,-11,9.6);label('Rill Forge',-7,11,5.6);
  const forge=new T.PointLight(0xff9440,.8,8);forge.position.set(-11,ground(-11,11)+1.6,Z0+11);forge.layers.enableAll();scene.add(forge);
  const [fx,fz]=WORLD.spots.fountain;model('fountain',fx,fz,{},0,[4,1.4,4],0);
  // Lantern Close: Sera's rooms under the crooked roof, the archive and the survey instrument
  building(27,3.5,9,5,3.8,0xd8cbb0,0x6b6f76,{lean:.07});label('Collegium Rooms',27,6,5);
  building(38,3.5,8,5,3.4,0xcbbfa6,0x5f646e);label('Public Archive',38,6,4.8);
  block3(1.1,.8,1.1,0xcfc4b2,32,17);for(const a of [0,1.2]){const t=new T.Mesh(new T.TorusGeometry(.9,.06,6,20),flatMat(0xc9a14a));t.position.set(32,ground(32,17)+1.7,17);t.rotation.y=a;chunk(32,17).add(t)}solids.push([32,17,1.2]);
  // Upper Ward: the Hall, with a flight of steps, between the Marchwardens and the Crown
  const [lo,hi]=under(-20,-6,-33,-23),base=hi;
  {const g=new T.Group();g.position.set(-13,base,-28.2);chunk(-13,-28.2).add(g);const b=new T.Mesh(new T.BoxGeometry(14,9,8),flatMat(0xbfb5a4));b.position.y=4.5;g.add(b);useModel(g,'guildhall',{hideList:[b]})}
  block3(14.6,base-lo+.4,9.6,pm('stone',0xa89e90),-13,-28.2,lo-.4);for(let i=0;i<3;i++)block3(5-i*.5,.2,.5,0xcfc4b2,-13,-22.6-i*.45,ground(-13,-22)+.02+i*.2-.1);
  solids.push([-13,-28.2,4.6]);walls.push([-20,-23.6,-6,-23.6],[-20,-33,-6,-33],[-20,-33,-20,-23.6],[-6,-33,-6,-23.6]);
  for(const x of [-17.6,-8.4])block3(.8,2.2,.08,0x7a3a3a,x,-23.3,base+1.8);label('Castellan’s Hall',-13,-23,7);
  building(-28,-25,7,5,3.4,0xa8a59a,0x5f646e);label('Marchwarden House',-28,-22.4,4.8);
  building(13,-27,7,5,3.4,0xb5aa94,0x4f6070);label('Crown’s Accord Office',13,-24.4,4.8);
  label('Market Ward',-24,14,4.6);label('Lantern Close',27,14,4.4);
  for(const [x,z,kind,turn] of WORLD.houses)model(kind,x,z,kind==='cottage'?{w:5}:{h:6},turn,[4.5,3.4,3.5],2.6);
}
function buildCountry(){
  const wood=0x7d5a40,stone=0xa9a6a0,gy=ground;
  // Barleyfold: farmhouse, fields, the bridge and Muirneth beyond the Overlook
  const [mx,mz]=P.Marr;model('cottage',mx-7,mz-5,{w:5.5},0,[5,3.4,4],3);
  for(const [fx,fz] of [[mx+10,mz-13],[mx-16,mz+8],[mx+14,mz+12]])for(let i=0;i<9;i++)for(let j=0;j<7;j++){const x=fx+i*1.5-6,z=fz+j*1.5-4.5;if(roadDist(x,z)>2.4)block3(.9,.55,.35,0xc9b25a,x,z)}
  const [bx,bz]=P.Bridge;for(const dx of [-3.6,0,3.6])block3(.9,3,3,pm('stone',0xa89e90),bx+dx,bz,DECK.y-3.3);block3(9,.35,3.4,pm('stone',0xcfc7b8),bx,bz,DECK.y-.35);for(const s of [-1,1])block3(9,.7,.35,pm('stone',0xbcb2a4),bx,bz+s*1.55,DECK.y);
  // Muirneth: the house and its neighbours, only there once it has been seen from the Overlook
  for(const [dx,dz,w] of [[-170,41,5],[-179,51,4.6],[-160,44,4.2]]){const g=new T.Group();g.position.set(dx,ground(dx,dz)-.1,dz);muirneth.add(g);
    const b=new T.Mesh(new T.BoxGeometry(4,3,3.5),flatMat(0xc9a878));b.position.y=1.5;g.add(b);useModel(g,'cottage',{fit:{w},yaw:.4,hideList:[b]});seated.push({g,name:'cottage',parent:muirneth})}
  {const m=new T.Mesh(new T.BoxGeometry(.6,.7,.1),new T.MeshBasicMaterial({color:0xffd27a}));m.position.set(-170,ground(-170,44)+1.5,43.4);muirneth.add(m)}
  for(let i=0;i<9;i++){const x=-156-i*1.5,z=75-i*3.2,m=new T.Mesh(new T.BoxGeometry(1.3,.08,.9),flatMat(0xd8c49a));m.position.set(x,ground(x,z)+.04,z);muirneth.add(m)}
  root.add(muirneth);
  {const [x,z]=WORLD.spots.marker;block3(.4,1,.2,0x8a7a62,x,z-1.1)}
  {const [x,z]=WORLD.spots.goat,y=ground(x,z-1.3);block3(.75,.4,.35,0xd8d0c0,x,z-1.3,y+.3);block3(.28,.3,.26,0xd8d0c0,x+.45,z-1.3,y+.62);for(const dx of [-.28,.28])block3(.1,.32,.3,0x6b5a4a,x+dx,z-1.3,y)}
  for(const k of ['tree0','tree1','tree2']){const [x,z]=WORLD.spots[k];block3(.34,2.6,.34,0x8d8a86,x,z-1.1);for(const dy of [1.05,1.3])block3(.26,.07,.03,0x4aa8a0,x,z-.92,ground(x,z-1.1)+dy);
    for(const d of [-.5,.5]){const b=block3(.14,1.2,.14,0x8d8a86,x+d,z-1.1,ground(x,z-1.1)+1.9);b.rotation.z=-d*1.6}solids.push([x,z-1.1,.35])}
  {const [x,z]=P.FarStage;for(let i=0;i<7;i++)block3(.16,.03,.26,0x3a3a40,x+(i%2?.3:-.1),z+2.4+i*.35)}
  // Grey Orchard: the woodcutter's shelter, the Fallen Circle and the watchtower
  const [hx,hz]=P.Harl;for(const s of [-1.4,1.4])block3(.2,2,.2,wood,hx+4+s,hz);block3(3.6,.2,2,0x8a7458,hx+4,hz,gy(hx+4,hz)+2);
  const [cx,cz]=P.Circle;for(let i=0;i<7;i++){const a=i*.9,x=cx+Math.cos(a)*5,z=cz-6+Math.sin(a)*4;block3(1.8,.7,.8,stone,x,z,undefined,a+1.57);solids.push([x,z,.9])}
  const [tx,tz]=P.Tower,base=under(tx-3,tx+3,tz-8,tz-2)[0]-.2,tower=new T.Mesh(new T.CylinderGeometry(2.4,3,12,9),pm('stone',0xbcb6ac)),roof=new T.Mesh(new T.ConeGeometry(3.3,2.6,9),pm('wood',0x6e4a35));
  tower.position.set(tx,base+6,tz-5);roof.position.set(tx,base+13.3,tz-5);chunk(tx,tz-5).add(tower,roof);solids.push([tx,tz-5,3.2]);
  // Southern Meadows: ferry stages, boat, Old Crossing stones and the Trade Rest
  for(const s of STAGES){const level=nearLine(s.x,s.z,WORLD.river.points)[1];s.y=Math.max(level+.7,ground(s.x,s.z)+.08);
    block3(3.4,.22,3.8,wood,s.x,s.z,s.y-.22);for(const dx of [-1.55,1.55])for(const dz of [-1.7,1.7])block3(.28,4,.28,0x5e4632,s.x+dx,s.z+dz,s.y-3.6)}
  block3(2,.5,3.4,0x6e4a35,P.Landing[0]+3,(P.Landing[1]+P.FarStage[1])/2,nearLine(P.Landing[0]+3,(P.Landing[1]+P.FarStage[1])/2,WORLD.river.points)[1]-.15,.3);
  for(let t=0;t<=1.001;t+=.1){const x=FORD.a[0]+(FORD.b[0]-FORD.a[0])*t,z=FORD.a[1]+(FORD.b[1]-FORD.a[1])*t,[d,level]=nearLine(x,z,WORLD.river.points);if(d<WORLD.river.width/2+1)block3(1.1,.5,1.1,stone,x+rnd()*.3,z+rnd()*.3,level-.35,rnd())}
  for(const s of [-1,1])block3(1.4,1.8,1.4,stone,FORD.a[0]+s*3,FORD.a[1]-s*1.5);                         // broken piers that give the crossing away
  const [rx,rz]=P.Trade;model('tent',rx+4,rz+3,{},0,[3,2,3],2);model('campfire',rx,rz+4,{},0,[1,.5,1],.8);model('crates',rx-4,rz+3,{},0,[1.2,1,1],.9);
  // Slate Uplands: standing stones, shelter, quarry and the Sorn entrance
  const [qx,qz]=P.Three;[-3,0,3].forEach((d,i)=>{block3(.9,3.2+i%2*.8,.6,0x9aa0a8,qx+d+2,qz-3);solids.push([qx+d+2,qz-3,.6])});
  const [px,pz]=P.PShelter;model('tent',px-5,pz-2,{},0,[3,2,3],2);
  const [ox,oz]=P.Quarry;for(let i=0;i<8;i++){const x=ox+6+rnd()*9,z=oz-6+rnd()*9,s=1+rnd()*2;block3(s,s*.8,s,0x8d8f96,x,z,undefined,rnd()*3);solids.push([x,z,s*.6])}
  const [ex,ez]=P.Sorn;
  {const dark=flatMat(0x4c5068),y=ground(ex,ez-7);
    for(const [dx,dz,h,r,lean] of [[-6,-8,26,5,.16],[5.5,-9,33,5.5,-.12],[-12,-6,14,4,.3],[13,-6,17,4.5,-.28],[0,-12,19,5,0]]){
      const m=new T.Mesh(new T.ConeGeometry(r,h,5),dark);m.position.set(ex+dx,y+h/2-2,ez+dz);m.rotation.set(0,dx,lean);chunk(ex,ez-7).add(m);solids.push([ex+dx,ez+dz,r*.6])}
    const seam=new T.Mesh(new T.BoxGeometry(.5,17,.3),new T.MeshBasicMaterial({color:0x6fe6d6}));seam.position.set(ex-.3,y+15,ez-7.5);chunk(ex,ez-7).add(seam)}
for(const s of [-2.6,2.6])block3(1.6,7,2,pm('stone',0x6f7894),ex+s,ez-3);block3(7,1.6,2.2,pm('stone',0x6f7894),ex,ez-3,gy(ex,ez-3)+7);block3(3.6,5.4,.5,0x1c1e2a,ex,ez-3.6);solids.push([ex-2.6,ez-3,1.3],[ex+2.6,ez-3,1.3],[ex,ez-3.6,1.8]);
}
// many copies of one small shape, one draw call per chunk
function scatter(count,geo,colour,pick,solid=0){
  const byChunk=new Map(),m=new T.Object3D();
  for(let n=0,tries=0;n<count&&tries<count*12;tries++){const p=pick();if(!p)continue;const [x,z,s]=p;
    if(roadDist(x,z)<3||nearLine(x,z,WORLD.river.points)[0]<WORLD.river.width/2+.5||nearLine(x,z,WORLD.stream.points)[0]<WORLD.stream.width/2+.5)continue;
    n++;const g=chunk(x,z);(byChunk.get(g)||byChunk.set(g,[]).get(g)).push([x,z,s]);if(solid)solids.push([x,z,solid*s])}
  const material=mat(colour);
  for(const [g,list] of byChunk){
    const cx=g.userData.centre[0],cz=g.userData.centre[1]-Z0,shape=geo.clone();shape.boundingSphere=new T.Sphere(new T.Vector3(0,20,0),48);   // bounds cover the whole chunk
    const mesh=new T.InstancedMesh(shape,material,list.length);mesh.position.set(cx,0,cz);
    list.forEach(([x,z,s],i)=>{m.position.set(x-cx,ground(x,z),z-cz);m.scale.setScalar(s);m.rotation.y=rnd()*6;m.updateMatrix();mesh.setMatrixAt(i,m.matrix)});g.add(mesh);
  }
}
function buildGrowth(){
  const [fx,fz]=WORLD.forest.centre,[frx,frz]=WORLD.forest.radius,anywhere=()=>[rnd()*SX*2-SX,rnd()*SZ*2-SZ,.7+rnd()*.7];
  const wooded=()=>{const p=anywhere();return ((p[0]-fx)/frx)**2+((p[1]-fz)/frz)**2<1?p:null};
  const lone=()=>{const p=anywhere();return (p[0]>-52&&p[0]<52&&p[1]>-42&&p[1]<56)||ground(p[0],p[1])>32||inShot(p)||Object.values(P).some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<9)?null:p};
  const trunk=new T.CylinderGeometry(.18,.28,2.4,5);trunk.translate(0,1.2,0);const crown=new T.IcosahedronGeometry(1.5,0);crown.translate(0,3.3,0);
  const inShot=p=>WORLD.views.some(n=>Math.abs(p[0]-P[n][0])<5&&p[1]-P[n][1]>-2&&p[1]-P[n][1]<20)||Object.values(WORLD.spots).some(([x,z])=>Math.abs(p[0]-x)<5&&p[1]-z>-4&&p[1]-z<17);   /* nothing between a viewpoint and its camera */
  const forestPick=()=>{const p=wooded();return p&&!inShot(p)&&!Object.values(P).some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<7)?p:null};
  const spots=[];let tries=0;while(spots.length<520&&tries++<9000){const p=forestPick();if(p)spots.push(p)}
  while(spots.length<700&&tries++<20000){const p=lone();if(p)spots.push(p)}
  let i=0;const next=()=>spots[i++]||null;scatter(spots.length,trunk,0x6b5040,next,.35);i=0;const keep=seed;scatter(spots.length,crown,0x6f8c59,next);seed=keep;
  const rock=new T.IcosahedronGeometry(1,0);rock.scale(1,.7,1);rock.translate(0,.3,0);
  scatter(230,rock,0x9aa0a6,()=>{const p=anywhere();return ground(p[0],p[1])>18?[p[0],p[1],.5+rnd()*1.3]:null},.8);
  const tuft=new T.ConeGeometry(.14,.6,3);tuft.translate(0,.25,0);
  scatter(1600,tuft,0x8fae6a,anywhere);scatter(500,tuft,0xb6b070,()=>{const p=anywhere();return p[1]>70?p:null});
}
// once models have arrived and their true size is known: buildings get a level stone footing, small things rest on the ground
function seatModels(){
  scene.updateMatrixWorld(true);const box=new T.Box3(),footing=pm('stone',0xa89e90);
  for(const s of seated){box.setFromObject(s.g);if(box.isEmpty())continue;
    const x0=box.min.x,x1=box.max.x,z0=box.min.z-Z0,z1=box.max.z-Z0,[lo,hi]=under(x0,x1,z0,z1),big=['cottage','shop','guildhall'].includes(s.name),base=big?hi-.05:lo-.05;
    s.g.position.y+=base-box.min.y;s.base=base;s.low=lo;
    if(big&&hi-lo>.1){const m=block3((x1-x0)*.96,base-lo+.4,(z1-z0)*.96,footing,(x0+x1)/2,(z0+z1)/2,lo-.3);s.footing=m;if(s.parent)s.parent.add(m)}
  }
  scene.updateMatrixWorld(true);
}
// merge the built scenery by chunk, once every model has arrived
function batchWorld(){
  seatModels();
  for(const c of chunks.values()){const groups=new Map();
    c.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.terrain||o.userData.batch||!o.visible||Array.isArray(o.material))return;
      let p=o;while(p){if(!p.visible)return;p=p.parent}
      const m=o.material,key=[m===inkMat?'ink':m.type,m.map?m.map.uuid:'',m.color.getHex(),m.side,m.onBeforeCompile===sketch].join();(groups.get(key)||groups.set(key,[]).get(key)).push(o)});
    for(const list of groups.values()){if(list.length<2)continue;const mesh=new T.Mesh(mergeMeshes(list),batchMaterial(list[0].material));mesh.userData.batch=true;
      mesh.position.z=-Z0;c.add(mesh);for(const o of list)o.layers.set(31)}
  }
}

// ---------- building, entering and the per-frame work ----------
let lifted=0;const aim2=new T.Vector3();
let built=false,batched=false,quietW=0,blend=0,fogNow=0;
function build(){
  if(built)return;built=true;solveHeights();scene.add(root);
  buildTerrain();buildWater();buildTown();buildCountry();buildGrowth();buildWalkMap();
}
const has=(x,z)=>built&&Math.abs(x)<SX&&Math.abs(z-Z0)<SZ;
const viewWeight=(x,z)=>{let w=0;const V=WORLD.viewpoint;for(const n of WORLD.views){const d=Math.hypot(x-P[n][0],z-Z0-P[n][1]);w=Math.max(w,Math.min(1,(V.radius-d)/(V.radius*.55)))}return Math.max(0,w)};
const baseBlend=camBlend;
camBlend=(d0,a0,dt)=>{const [d,a]=baseBlend(d0,a0,dt),p=hero.g.position;
  if(editing||!has(p.x,p.z)){blend=0;return [d,a]}
  blend+=(viewWeight(p.x,p.z)-blend)*(1-Math.exp(-1.8*dt));                           // eases in and out over a second or two
  const V=WORLD.viewpoint,C=WORLD.camera,s=blend*blend*(3-2*blend),narrow=1+Math.max(0,1-camera.aspect)*.8;
  const nd=(C.dist+d-9)*narrow,na=C.pitch+a-30;                                         // the sliders still nudge both
  return [nd+(Math.max(V.dist,nd*.95)-nd)*s,na+(V.pitch-na)*s];
};
function frame(p,dt=.016){
  const inside=has(p.x,p.z);
  const far=inside?400:200;if(camera.far!==far){camera.far=far;camera.updateProjectionMatrix()}
  const here=areaAtZ(p.z)==='world';if(built){root.visible=here;barricades.visible=!S.access;muirneth.visible=!!S.alder}
  if(!inside)return;
  // everyone and everything that is not the player keeps their feet on the ground
  for(const q of PEOPLE){const g=q.g.position;if(q!==hero&&has(g.x,g.z)){g.y=walkY(g.x,g.z-Z0);if(q.plate===undefined)q.plate=q.g.children.find(c=>c.isSprite)||null;if(q.plate)q.plate.visible=g.z<p.z+1.5}}
  const s=blend*blend*(3-2*blend);scene.fog.far=fogNow=scene.fog.far+(WORLD.viewpoint.fog-scene.fog.far)*s+25*(1-s);scene.fog.near+=30*s;
  camera.position.y=Math.max(camera.position.y,ground(camera.position.x,camera.position.z-Z0)+1.6);                    // never inside a hillside
  let lift=0;for(const n in WORLD.lift){const d=Math.hypot(p.x-P[n][0],p.z-Z0-P[n][1]);lift=Math.max(lift,WORLD.lift[n]*Math.min(1,Math.max(0,(WORLD.viewpoint.radius-d)/6)))}
  lifted+=(lift-lifted)*(1-Math.exp(-1.8*dt));aim2.set(look.x,look.y+lifted*blend,look.z);camera.lookAt(aim2);
  for(const c of chunks.values()){const [x,z]=c.userData.centre;c.visible=Math.hypot(x-camera.position.x,z-camera.position.z)-29<scene.fog.far}
  quietW=MODEL_LOADING?0:quietW+1;if(!batched&&quietW>20){batched=true;batchWorld()}
  let best='',bd=26;for(const n in P){const d=Math.hypot(p.x-P[n][0],p.z-Z0-P[n][1]);if(d<bd){bd=d;best=n}}
  AREAS.world.name=best?NAMES[best]||best:'Inverraigh';
}
const NAMES={Market:'Market Ward',Cross:'Market Ward',Lantern:'Lantern Close',Upper:'Upper Ward',Quay:'Low Quay',Shrine:'Old Shrine',Marr:'Marr Farm',OGate:'Orchard Gate',Harl:'Woodcutter’s Shelter',Circle:'Fallen Circle',Tower:'Watchtower Rise',Lane:'Old Orchard Lane',Landing:'Ferry Landing',FarStage:'South stage',CrossW:'Old Crossing',CrossE:'Old Crossing',Trade:'Trade Rest',Three:'Three-Stone Rise',PShelter:'Pilgrim Shelter',Quarry:'Quarry Spur',Sorn:'Sorn Ridge',Cairns:'Pilgrim Road',Overlook:'Overlook',Bridge:'Stone Bridge',EGate:'East gate',WestGate:'West gate',NGate:'North gate'};
return {build,shut,barricades,muirneth,seated,STAGES,under,has,height:(x,z)=>walkY(x,z-Z0),ground,open,frame,root,chunks,P,Z0,NAMES,edges,get cells(){return cells},CW,CH,SX,SZ,get built(){return built},get batched(){return batched}};
})();
terrain=W;

// ---------- the ferry: the first trip belongs to Jory's quest, after which it is an ordinary service, both ways ----------
WORLD_SPOTS.push(()=>{if(!S.access)return [];
  return [['Landing','FarStage'],['FarStage','Landing']].map(([from,to])=>spot(from,'Take the ferry',()=>S.joryMet?ride(to):toast('Ask Jory about the crossing first.')))});
function ride(to){                                             // about 2 s boarding, 2 s crossing, 2 s landing
  if(trans)return;trans=true;const f=$('fade');f.style.opacity=1;
  setTimeout(()=>{toast('Crossing the river…')},900);
  setTimeout(()=>{placeHero(...W.P[to]);f.style.opacity=0;trans=false;save()},4200);
}
function placeHero(x,z){const at=W.Z0+z,y=W.height(x,at);hero.g.position.set(x,y,at);look.set(x,y+1.2,at);trail.length=0;followers.forEach((q,i)=>q.g.position.set(x+(i?1:-1),y,at))}

// ---------- build now, then stand the props on the ground ----------
const buildStart=performance.now();W.build();window.BUILD_MS=Math.round(performance.now()-buildStart);PROPS.world.forEach(placeProp);lightsFor(areaAtZ(hero.g.position.z));
{const g=hero.g.position;if(areaAtZ(g.z)==='world'&&!(W.has(g.x,g.z)&&W.cells[Math.floor(g.z-W.Z0+W.SZ)*W.CW+Math.floor(g.x+W.SX)]))placeHero(...WORLD.spots.arrive)}   // never start inside something

// ---------- debug menu ----------
let renderScale=1;const fullRatio=renderer.getPixelRatio();
if(DEBUG){const menu=[...bar.children].find(e=>e.tagName==='DIV')||bar,btn=(t,fn)=>Object.assign(document.createElement('button'),{textContent:t,onclick:e=>{fn();e.target.blur()}});
  const scale=btn('Debug: resolution 100%',()=>{const steps=[1,.75,.6],i=(steps.indexOf(renderScale)+1)%steps.length;renderScale=steps[i];renderer.setPixelRatio(fullRatio*renderScale);dispatchEvent(new Event('resize'));scale.textContent='Debug: resolution '+renderScale*100+'%'});
  let armed=false;
  menu.append(btn('Debug: run benchmark',()=>benchmark()),scale,btn('Debug: start fresh save',()=>{if(!armed){armed=true;toast('Press again to erase your saved progress');setTimeout(()=>armed=false,3000);return}
    removeEventListener('pagehide',save);save=()=>false;localStorage.removeItem('qm-save-v1');location.reload()}));}

// ---------- benchmark of the world as played ----------
async function benchmark(seconds=4){
  save=()=>false;const panel=document.createElement('div');panel.style.cssText='position:fixed;inset:auto 8px 8px 8px;z-index:20;background:#111e;color:#fff;font:12px monospace;padding:8px;border-radius:8px';
  document.body.append(panel);$('title').hidden=true;$('talk').hidden=true;S.done=1;S.access=1;
  const gl=renderer.getContext(),dbg=gl.getExtension('WEBGL_debug_renderer_info'),size=renderer.getDrawingBufferSize(new T.Vector2());
  const rows=[`GPU: ${dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):'not reported'}`,`Screen: ${innerWidth}x${innerHeight}, drawing ${size.x}x${size.y}`,`Browser: ${navigator.userAgent}`,'',
    'place | fps | slow frame ms | script ms | full frame ms | draws | triangles'];window.BENCH_ROWS=rows;
  for(const [name,x,z] of [['Market Ward',...WORLD.spots.rumor],['Upper Ward',...WORLD.places.HallFront],['Low Quay',...WORLD.places.Quay],['Marr Farm',...WORLD.places.Marr],['Orchard Gate',...WORLD.places.OGate],['Three-Stone Rise',...WORLD.places.Three],['Southern Meadows',...WORLD.places.Trade]]){
    go('world',x,z);await sleep(2500);panel.textContent=`Benchmark: ${name}…`;$('talk').hidden=true;const r=await measure(seconds);
    rows.push(`${name} | ${r.fps.toFixed(0)} | ${r.slow.toFixed(0)} | ${r.cpu.toFixed(1)} | ${r.frame.toFixed(1)} | ${r.draws} | ${r.tris}`)}
  const report=rows.join('\n');window.BENCH_REPORT=report;panel.textContent='Done. Copy everything below and send it back.';
  const area=Object.assign(document.createElement('textarea'),{value:report,readOnly:true});area.style.cssText='display:block;width:100%;height:40vh;margin:6px 0;font:11px monospace';
  const b=(t,fn)=>Object.assign(document.createElement('button'),{textContent:t,onclick:fn});
  panel.append(area,b('Copy results',()=>{area.select();if(navigator.clipboard)navigator.clipboard.writeText(report).catch(()=>document.execCommand('copy'));else document.execCommand('copy')}),b('Close and reload',()=>location.reload()));
}
