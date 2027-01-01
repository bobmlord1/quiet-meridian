// ---- the connected world: terrain, water, town and countryside, gates and ferry. Positions are data (data/world.js) ----
const W=(()=>{
const Z0=AREAS.world.z0,SX=WORLD.size.x,SZ=WORLD.size.z,P=WORLD.places;
const at=n=>[P[n][0],P[n][1],P[n][2]];
const edges=[];for(const [list,kind] of [[WORLD.roads,'road'],[WORLD.paths,'path']])for(const r of list){const n=r.split(' ');for(let i=1;i<n.length;i++)edges.push([n[i-1],n[i],kind])}
let seed=9001;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function segment(x,z,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));return [Math.hypot(x-ax-dx*t,z-az-dz*t),t]}
function nearLine(x,z,pts){let d=1e9,h=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],[e,t]=segment(x,z,a[0],a[1],b[0],b[1]);if(e<d){d=e;h=a.length>2?a[2]+(b[2]-a[2])*t:0}}return [d,h]}
const roadDist=(x,z)=>{let d=1e9;for(const [a,b] of edges)d=Math.min(d,segment(x,z,P[a][0],P[a][1],P[b][0],P[b][1])[0]);return d};

const inCityL=(x,z)=>{const c=WORLD.city;return z<c.z&&((x-c.x)/c.rx)**2+((z-c.z)/c.rz)**2<1};
const stairAt=(x,z,pad=0)=>WORLD.stairs.find(([x0,x1,z0,z1])=>x>=x0-pad&&x<=x1+pad&&z>=z0-pad&&z<=z1+pad);
function level(x,z){const st=stairAt(x,z);if(st){const [x0,x1,z0,z1,axis,h0,h1]=st,t=axis==='z'?(z-z0)/(z1-z0):(x-x0)/(x1-x0);return h0+(h1-h0)*t}
  return WORLD.terraces.find(([x0,x1,z0,z1])=>x>=x0&&x<x1&&z>=z0&&z<z1)[4]}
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
    if(inCityL(x,z))h=level(x,z);
    else{const c=WORLD.city,k=Math.hypot((x-c.x)/c.rx,(z-c.z)/c.rz),out=z<c.z?(k-1)*Math.hypot(x-c.x,z-c.z)/Math.max(k,.01):Math.max(z-c.z,(Math.abs(x-c.x)-c.rx));   // metres outside the wall
      if(out<12&&Math.abs(x-c.x)<c.rx+12){const bx=c.x+(x-c.x)/Math.max(k,1),bz=Math.min(c.z,c.z+(z-c.z)/Math.max(k,1)),t=Math.max(0,out)/12;h=level(bx,bz)*(1-t)+h*t}}
    const [d,lv]=nearLine(x,z,WORLD.river.points),half=WORLD.river.width/2;
    if(d<half+5){if(d>half+1)h=Math.max(h,lv+.55);const t=Math.max(0,Math.min(1,(d-half+2)/6)),e=t*t*(3-2*t);h=(lv-1.6)*(1-e)+Math.max(h,lv+.55)*e}
    else if(d<half+14)h=Math.max(h,lv+.55);
    const sd=nearLine(x,z,WORLD.stream.points)[0],sh=WORLD.stream.width/2;if(sd<sh+2.5)h-=1.3*(1-Math.max(0,(sd-sh*.4)/(sh+2.5-sh*.4)));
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
function walkY(x,z){if(stairAt(x,z)&&inCityL(x,z))return level(x,z)+.13;if(onDeck(x,z))return DECK.y;const st=onStage(x,z);if(st)return Math.max(ground(x,z),st.y);if(onFord(x,z))return Math.max(ground(x,z),nearLine(x,z,WORLD.river.points)[1]+.15);   /* stones just above the water */   return ground(x,z)}

// ---------- where you can walk: a 1 m map built from water, slope, walls and solid objects ----------
let cells;const CW=SX*2,CH=SZ*2,cell=(x,z)=>{const i=Math.floor(x+SX),j=Math.floor(z+SZ);return i<0||j<0||i>=CW||j>=CH?-1:j*CW+i};
const solids=[],walls=[];                                      // circles [x,z,r] and wall segments [ax,az,bx,bz]
function buildWalkMap(){
  cells=new Uint8Array(CW*CH);
  for(let j=0;j<CH;j++)for(let i=0;i<CW;i++){const x=-SX+i+.5,z=-SZ+j+.5;let ok=i>2&&j>2&&i<CW-3&&j<CH-3;
    const st=stairAt(x,z)&&inCityL(x,z),[rd,rl]=nearLine(x,z,WORLD.river.points),sd=nearLine(x,z,WORLD.stream.points)[0];
    const wet=rd<WORLD.river.width/2+5&&ground(x,z)<rl+.2||sd<WORLD.stream.width/2+.5;
    if(ok){const sl=Math.hypot(ground(x+1,z)-ground(x-1,z),ground(x,z+1)-ground(x,z-1))/2;ok=sl<.7&&!wet}
    if(!ok&&!wet&&!inCityL(x,z)&&roadDist(x,z)<1.7)ok=true;            // country roads are always passable on dry land
    if(st||onDeck(x,z)||onFord(x,z)||onStage(x,z))ok=true;
    cells[j*CW+i]=ok?1:0}
  const stamp=(x0,x1,z0,z1,hit)=>{for(let j=Math.max(0,Math.floor(z0+SZ));j<=Math.min(CH-1,z1+SZ);j++)for(let i=Math.max(0,Math.floor(x0+SX));i<=Math.min(CW-1,x1+SX);i++)if(hit(-SX+i+.5,-SZ+j+.5))cells[j*CW+i]=0};
  for(const w of walls)stamp(Math.min(w[0],w[2])-1,Math.max(w[0],w[2])+1,Math.min(w[1],w[3])-1,Math.max(w[1],w[3])+1,(x,z)=>segment(x,z,...w)[0]<.8);
  for(const [sx,sz,r] of solids)stamp(sx-r,sx+r,sz-r,sz+r,(x,z)=>Math.hypot(x-sx,z-sz)<r);
}
const shut=(x,z)=>!S.access&&WORLD.gates.some(([gx,gz,h])=>{const c=WORLD.city,south=gz>=c.z-1,nx=south?0:(gx-c.x)/(c.rx*c.rx),nz=south?1:(gz-c.z)/(c.rz*c.rz),n=Math.hypot(nx,nz),dx=x-gx,dz=z-Z0-gz;
  return Math.abs((dx*nx+dz*nz)/n)<1.8&&Math.abs((dx*nz-dz*nx)/n)<h});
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
  useModel(g,name,{fit:Object.keys(fit).length?fit:undefined,yaw,hideList:[b]});seated.push({g,name});if(name==='cottage'||name==='shop'){g.userData.solo=true;houses.push({g,x,z})}if(solid)solids.push([x,z,solid]);
}
// ---------- ground: tiling detail textures (grass, cobble, flagstone, dirt, rock) chosen by a painted mask ----------
const CITY=WORLD.city;
const inCity=(x,z,pad=0)=>z<CITY.z+pad&&((x-CITY.x)/(CITY.rx+pad))**2+((z-CITY.z)/(CITY.rz+pad))**2<1;
const onStreet=(x,z,extra=0)=>WORLD.streets.some(([ax,az,bx,bz,w])=>segment(x,z,ax,az,bx,bz)[0]<w/2+extra);
const PAVED=WORLD.paved.flatMap(r=>{const n=r.split(' ');return n.slice(1).map((b,i)=>[n[i],b])});
const isPaved=(a,b)=>PAVED.some(([p,q])=>p===a&&q===b||p===b&&q===a);
function tile(size,draw){const c=document.createElement('canvas');c.width=c.height=size;const k=c.getContext('2d');draw(k,size);
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
// draw a mark and its copies across the edges, so the tile has no seams
const wrap=(S,x,y,f)=>{for(const dx of [-S,0,S])for(const dy of [-S,0,S])f(x+dx,y+dy)};
function speckle(k,S,base,tones,n,w,h){k.fillStyle=base;k.fillRect(0,0,S,S);for(let i=0;i<n;i++){const x=rnd()*S,y=rnd()*S,a=rnd()*3.1,c=tones[(rnd()*tones.length)|0],sw=w*(.5+rnd()),sh=h*(.5+rnd());
  k.fillStyle=c;wrap(S,x,y,(px,py)=>{k.beginPath();k.ellipse(px,py,sw,sh,a,0,7);k.fill()})}}
function stones(k,S,joint,tones,nx,ny,jitter,gap){k.fillStyle=joint;k.fillRect(0,0,S,S);const w=S/nx,h=S/ny,P0=[];
  for(let j=0;j<ny;j++)for(let i=0;i<=nx;i++)P0.push([i,j]);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*w+(j%2)*w*.5,y=j*h,c=tones[(rnd()*tones.length)|0],q=[[x+gap,y+gap],[x+w*.5,y+gap*rnd()*2],[x+w-gap,y+gap],[x+w-gap,y+h-gap],[x+w*.5,y+h-gap*rnd()*2],[x+gap,y+h-gap]].map(p=>[p[0]+(rnd()-.5)*jitter,p[1]+(rnd()-.5)*jitter]);
    wrap(S,0,0,(dx,dy)=>{k.fillStyle=c;k.beginPath();q.forEach((p,n)=>k[n?'lineTo':'moveTo'](p[0]+dx,p[1]+dy));k.fill();k.strokeStyle='rgba(255,250,230,.35)';k.lineWidth=2;k.beginPath();k.moveTo(q[0][0]+dx,q[0][1]+dy+2);k.lineTo(q[2][0]+dx,q[2][1]+dy+2);k.stroke()})}}
function detailTextures(){return {
  grass:tile(256,(k,S)=>{speckle(k,S,'#8ea562',['#7f9856','#9bb06c','#86a05c','#a3b673'],420,9,7);for(let i=0;i<900;i++){const x=rnd()*S,y=rnd()*S,d=(rnd()-.5)*4;k.strokeStyle=rnd()<.5?'#6d874a':'#b4c47e';k.lineWidth=1.6;wrap(S,x,y,(px,py)=>{k.beginPath();k.moveTo(px,py);k.lineTo(px+d,py-5-rnd()*4);k.stroke()})}}),
  cobble:tile(256,(k,S)=>stones(k,S,'#7d7468',['#b9ae9c','#a99f90','#c4b9a6','#b1a593','#9f988c'],10,11,7,2.2)),
  flag:tile(256,(k,S)=>stones(k,S,'#6f6a62',['#c2bcae','#b5afa3','#cbc4b4','#aaa59b'],4,5,13,2.4)),
  dirt:tile(256,(k,S)=>{speckle(k,S,'#b49c74',['#a68e68','#c0aa82','#ad9570','#c9b48d'],380,10,7);speckle2(k,S,['#8d8578','#d4c6a6'],130,2.6)}),
  rock:tile(256,(k,S)=>{speckle(k,S,'#9a98a0',['#86848e','#a9a7ad','#929099'],120,26,11);k.strokeStyle='#6c6a76';k.lineWidth=2;for(let i=0;i<22;i++){let x=rnd()*S,y=rnd()*S;k.beginPath();k.moveTo(x,y);for(let n=0;n<4;n++){x+=rnd()*26-8;y+=rnd()*14-7;k.lineTo(x,y)}k.stroke()}})}}
function speckle2(k,S,tones,n,r){for(let i=0;i<n;i++){k.fillStyle=tones[i%tones.length];const x=rnd()*S,y=rnd()*S,rr=r*(.5+rnd());wrap(S,x,y,(px,py)=>{k.beginPath();k.arc(px,py,rr,0,7);k.fill()})}}
// red = cobbles, blue = flagstones, green = dirt; unpainted = grass
function groundMask(){
  const S=2.56,c=document.createElement('canvas');c.width=1024;c.height=Math.ceil(SZ*2*S);const k=c.getContext('2d'),X=x=>(x+SX)*S,Y=z=>(z+SZ)*S;
  k.fillStyle='#000';k.fillRect(0,0,c.width,c.height);k.lineCap=k.lineJoin='round';
  const stroke=(color,w,ax,az,bx,bz)=>{k.strokeStyle=color;k.lineWidth=w*S;k.beginPath();k.moveTo(X(ax),Y(az));k.lineTo(X(bx),Y(bz));k.stroke()};
  for(const [a,b,kind] of edges)if(!isPaved(a,b))stroke('#0f0',kind==='road'?3:2,P[a][0],P[a][1],P[b][0],P[b][1]);
  for(const [x,z] of Object.values(WORLD.people)){k.fillStyle='rgba(0,255,0,.55)';k.beginPath();k.arc(X(x),Y(z),2.6*S,0,7);k.fill()}
  for(const [a,b] of PAVED)stroke('#00f',3.6,P[a][0],P[a][1],P[b][0],P[b][1]);
  // the city's groundwork: cobbles from wall to wall, with flagstone streets
  k.fillStyle='#f00';k.beginPath();k.ellipse(X(CITY.x),Y(CITY.z),(CITY.rx+1)*S,(CITY.rz+1)*S,0,Math.PI,2*Math.PI);k.fill();
  for(const [ax,az,bx,bz,w] of WORLD.streets)stroke('#00f',w,ax,az,bx,bz);
  const [fx,fz]=WORLD.spots.fountain;k.fillStyle='#00f';k.beginPath();k.arc(X(fx),Y(fz),8*S,0,7);k.fill();
  const t=new T.CanvasTexture(c);t.anisotropy=4;return t;
}
function terrainMaterial(){
  const d=detailTextures(),mask=groundMask(),m=new T.MeshToonMaterial({gradientMap:ramp});
  m.onBeforeCompile=s=>{sketch(s);Object.assign(s.uniforms,{uMask:{value:mask},uGrass:{value:d.grass},uCobble:{value:d.cobble},uFlag:{value:d.flag},uDirt:{value:d.dirt},uRock:{value:d.rock}});
    s.vertexShader='attribute float rock;varying float vRock;varying vec2 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vRock=rock;vW=position.xz;');
    s.fragmentShader='varying float vRock;varying vec2 vW;uniform sampler2D uMask,uGrass,uCobble,uFlag,uDirt,uRock;\n'+s.fragmentShader.replace('#include <map_fragment>',
`{vec3 k=texture2D(uMask,vec2((vW.x+${SX}.)/${(1024/2.56).toFixed(1)},1.-(vW.y+${SZ}.)/${(Math.ceil(SZ*2*2.56)/2.56).toFixed(2)})).rgb;
  float tone=texture2D(uGrass,vW/53.).g;
  float patch_=sin(vW.x*.045+sin(vW.y*.031)*2.)*sin(vW.y*.052+sin(vW.x*.027)*2.);     // broad drifts of colour
  float wear=sin(vW.x*.23+sin(vW.y*.17)*2.)*sin(vW.y*.29+sin(vW.x*.13)*2.);            // smaller variation for paving
  vec3 c=texture2D(uGrass,vW/6.).rgb*(.55+.75*tone);
  c*=mix(vec3(1.),vec3(1.09,1.,.86),smoothstep(.05,.7,patch_));
  c*=mix(vec3(1.),vec3(.88,.95,.94),smoothstep(.05,.7,-patch_));
  c=mix(c,texture2D(uRock,vW/9.).rgb,vRock);
  c=mix(c,texture2D(uDirt,vW/5.).rgb,smoothstep(.25,.75,k.g));
  c=mix(c,texture2D(uCobble,vW/3.2).rgb*(1.+.11*wear),smoothstep(.3,.7,k.r));
  c=mix(c,texture2D(uFlag,vW/3.6).rgb*mix(vec3(1.),vec3(1.06,.99,.9),wear),smoothstep(.35,.65,k.b));
  diffuseColor.rgb*=c;}`)};
  m.customProgramCacheKey=()=>'terrain';return m;
}
function buildTerrain(){
  const material=terrainMaterial();
  for(let cz=0;cz<SZ*2;cz+=40)for(let cx=0;cx<SX*2;cx+=40){
    const x0=-SX+cx,z0=-SZ+cz,wide=Math.min(40,SX*2-cx),deep=Math.min(40,SZ*2-cz),g=new T.PlaneGeometry(wide,deep,wide/2,deep/2);g.rotateX(-Math.PI/2);g.translate(x0+wide/2,0,z0+deep/2);
    const p=g.attributes.position,rock=new Float32Array(p.count);
    for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=ground(x,z);p.setY(i,h);
      rock[i]=inCity(x,z,2)?0:Math.max(0,Math.min(1,(h-19)/10+Math.max(0,Math.hypot(ground(x+2,z)-h,ground(x,z+2)-h)/2-.45)*2))}
    g.setAttribute('rock',new T.BufferAttribute(rock,1));g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,material);mesh.userData.terrain=true;chunk(x0+1,z0+1).add(mesh);
  }
}
// ---------- water: depth shading, drifting ripples and foam along the real shoreline ----------
const waterTime={value:0};
function smooth(points,n=5){const out=[],p=i=>points[Math.max(0,Math.min(points.length-1,i))];
  for(let i=0;i<points.length-1;i++)for(let s=0;s<n;s++){const t=s/n;out.push(p(i).map((_,k)=>.5*(2*p(i)[k]+(p(i+1)[k]-p(i-1)[k])*t+(2*p(i-1)[k]-5*p(i)[k]+4*p(i+1)[k]-p(i+2)[k])*t*t+(3*p(i)[k]-p(i-1)[k]-3*p(i+1)[k]+p(i+2)[k])*t*t*t)))}
  out.push(points[points.length-1]);return out}
const streamLevel=(x,z)=>{const L=WORLD.stream.points;let d=1e9,at=null;for(let i=1;i<L.length;i++){const [e,t]=segment(x,z,...L[i-1],...L[i]);if(e<d){d=e;at=[L[i-1][0]+(L[i][0]-L[i-1][0])*t,L[i-1][1]+(L[i][1]-L[i-1][1])*t]}}return [d,Math.max(ground(...at)+.45,nearLine(...at,WORLD.river.points)[0]<WORLD.river.width?nearLine(...at,WORLD.river.points)[1]:-99)]};
const dedupe=p=>p.filter((q,i)=>!i||q[0]!==p[i-1][0]||q[1]!==p[i-1][1]);   // a repeated point folds the smoothed curve over itself
function buildWater(){
  const m=new T.MeshToonMaterial({gradientMap:ramp});
  m.onBeforeCompile=s=>{sketch(s);s.uniforms.uTime=waterTime;
    s.vertexShader='attribute float depth,clip;attribute vec2 flow;varying float vDepth,vClip;varying vec2 vW,vF;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vDepth=depth;vClip=clip;vF=flow;vW=position.xz;');
    s.fragmentShader='uniform float uTime;varying float vDepth,vClip;varying vec2 vW,vF;\n'+s.fragmentShader.replace('#include <color_fragment>',
`{if(vClip<0.)discard;                                   // the stream stops where the river takes over
  vec2 q=vec2(.930*vF.y-.367*vF.x,-.367*vF.y-.930*vF.x);   // turns the ripple pattern's drift to point downstream
  float deep=smoothstep(.15,1.5,vDepth);
  vec3 c=mix(vec3(.50,.71,.68),vec3(.18,.38,.50),deep);
  float a=sin(q.x*.55+q.y*.21+uTime*.9+sin(q.y*.33)*2.),b=sin(q.x*-.23+q.y*.71+uTime*1.3+sin(q.x*.29)*2.);
  c+=vec3(.20,.24,.24)*smoothstep(.93,1.,a*.5+b*.5+.04);
  c=mix(c,vec3(.93,.96,.90),(1.-smoothstep(.06,.32,vDepth+.06*sin(vW.x*1.7+vW.y*1.3+uTime*2.))));
  diffuseColor.rgb*=c;}`)};
  m.customProgramCacheKey=()=>'water';
  for(const w of [WORLD.river,WORLD.stream]){const river=w===WORLD.river,L=smooth(dedupe(w.points)),half=w.width/2+(river?3:1.6),cols=10;
    let run=0;const course=river?null:smooth(dedupe(WORLD.river.points));
    const rows=L.map((q,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz)||1;
      if(i)run+=Math.hypot(q[0]-L[i-1][0],q[1]-L[i-1][1]);
      let level=river?nearLine(q[0],q[1],w.points)[1]:streamLevel(q[0],q[1])[1];
      if(!river){const [d,lv]=nearLine(q[0],q[1],WORLD.river.points),t=Math.max(0,Math.min(1,(d-10)/8));level=lv+(level-lv)*t}
      return Array.from({length:cols+1},(_,c)=>{const o=(c/cols*2-1)*half,x=q[0]-dz/n*o,z=q[1]+dx/n*o;return [x,level,z,level-ground(x,z),run,o,river?1:nearLine(x,z,course)[0]-(WORLD.river.width/2+3)]})});
    for(let i=0;i<rows.length-1;i++){const pos=[],dep=[],flw=[],clp=[];
      for(let c=0;c<cols;c++)for(const v of [rows[i][c],rows[i][c+1],rows[i+1][c],rows[i][c+1],rows[i+1][c+1],rows[i+1][c]]){pos.push(v[0],v[1],v[2]);dep.push(v[3]);flw.push(v[4],v[5]);clp.push(v[6])}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('depth',new T.Float32BufferAttribute(dep,1));
      g.setAttribute('flow',new T.Float32BufferAttribute(flw,2));g.setAttribute('clip',new T.Float32BufferAttribute(clp,1));
      const nor=new Float32Array(pos.length);for(let k=1;k<nor.length;k+=3)nor[k]=1;g.setAttribute('normal',new T.BufferAttribute(nor,3));g.computeBoundingSphere();
      const mesh=new T.Mesh(g,m);mesh.userData.terrain=true;m.side=T.DoubleSide;chunk(L[i][0],L[i][1]).add(mesh)}
  }
}
// ---------- the walled city ----------
const flat=(geo,color,x,y,z,parent)=>{const m=new T.Mesh(geo,typeof color==='number'?flatMat(color):color);m.position.set(x,y,z);(parent||chunk(x,z)).add(m);return m};
const BOX=new T.BoxGeometry(1,1,1),CYL=new T.CylinderGeometry(.5,.56,1,7),CONE=new T.ConeGeometry(.5,1,7),BALL=new T.IcosahedronGeometry(.5,0);
const part=(geo,color,x,y,z,sx,sy,sz,ry=0,rz=0)=>{const m=flat(geo,color,x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(0,ry,rz);return m};
// walls are instanced so any piece standing between the camera and the player can drop to a low stub
const WALL=[],wallMeshes=[];
const piece=(mesh,x,z,y,h,sx,sz,ry,cut)=>WALL.push({mesh,x,z,y,h,sx,sz,ry,cut,low:null});
function instanced(geo,material,list){const m=new T.InstancedMesh(geo,material,list.length);m.frustumCulled=false;root.add(m);return m}
function placeWall(w,gone){const o=placeWall.o||(placeWall.o=new T.Object3D());
  o.position.set(w.x,w.y+w.h/2,w.z);o.rotation.set(0,w.ry,0);o.scale.set(gone?0:w.sx,gone?0:w.h,gone?0:w.sz);o.updateMatrix();w.mesh.setMatrixAt(w.index,o.matrix);w.mesh.instanceMatrix.needsUpdate=true}
function buildWalls(){
  const {x:cx,z:cz,rx,rz}=CITY,stone=pm('stone',0xc4baa8),dark=pm('stone',0xa79d8e),roof=flatMat(0x5f6f86);
  const pts=[];for(let i=0;i<=96;i++){const a=Math.PI+Math.PI*i/96;pts.push([cx+Math.cos(a)*rx,cz+Math.sin(a)*rz])}
  const line=[...pts];for(let i=1;i<=34;i++)line.push([cx+rx-2*rx*i/34,cz]);
  const lists={body:[],merlon:[],tower:[],cap:[],arch:[]},gate=(x,z,pad=0)=>WORLD.gates.some(([gx,gz,h])=>Math.hypot(x-gx,z-gz)<h+pad);
  let run=0,last=line[0];const towers=[];
  for(const q of line.slice(1)){const len=Math.hypot(q[0]-last[0],q[1]-last[1]),n=Math.max(1,Math.ceil(len/2.6));
    for(let i=0;i<n;i++){const ax=last[0]+(q[0]-last[0])*i/n,az=last[1]+(q[1]-last[1])*i/n,bx=last[0]+(q[0]-last[0])*(i+1)/n,bz=last[1]+(q[1]-last[1])*(i+1)/n,x=(ax+bx)/2,z=(az+bz)/2,l=len/n,ry=Math.atan2(-(bz-az),bx-ax);
      run+=l;if(gate(x,z,.6))continue;
      const y=Math.min(ground(x,z),ground(ax,az),ground(bx,bz))-.8,top=ground(x,z+(z<cz-1?1.6:-1.6))+4.6,h=top-y;
      lists.body.push([x,z,y,h,l+.15,1.7,ry]);walls.push([ax,az,bx,bz]);
      for(const s of [-.27,.27])lists.merlon.push([x+Math.cos(ry)*l*s,z-Math.sin(ry)*l*s,y+h,.8,l*.3,1.9,ry]);
      if(run>17&&!gate(x,z,6)){run=0;towers.push([x,z,y,h+2.2,4])}
    }last=q}
  towers.push([cx-rx,cz,ground(cx-rx,cz)-1,8,5],[cx+rx,cz,ground(cx+rx,cz)-1,8,5]);
  for(const [x,z,y,h,w] of towers){lists.tower.push([x,z,y,h,w,w,0]);lists.cap.push([x,z,y+h,2.6,w*1.25,w*1.25,0]);solids.push([x,z,w*.55])}
  // gatehouses: two square towers and a bridging arch, with a barricade until the investigation is authorised
  for(const [gx,gz,h] of WORLD.gates){const nx=gz>=cz-1?0:(gx-cx)/(rx*rx),nz=gz>=cz-1?1:(gz-cz)/(rz*rz),n=Math.hypot(nx,nz),tx=-nz/n,tz=nx/n,ry=Math.atan2(-tz,tx),y=ground(gx,gz);
    for(const s of [-1,1]){const x=gx+tx*s*(h-.3),z=gz+tz*s*(h-.3);lists.body.push([x,z,y-1,8,2.8,3,ry]);lists.cap.push([x,z,y+7,2.4,3.6,3.6,0]);solids.push([x,z,1.6])}
    lists.arch.push([gx,gz,y+4.4,1.6,2*h-2.8,1.6,ry,[gx,gz]]);for(const s of [-.3,0,.3])lists.arch.push([gx+tx*s*h,gz+tz*s*h,y+6,.7,1,1.8,ry,[gx,gz]]);
    for(const dy of [.6,1.3]){const m=new T.Mesh(BOX,pm('wood',0x8a6a48));m.position.set(gx,y+dy,gz);m.rotation.y=ry;m.scale.set(2*h-2.8,.22,.22);barricades.add(m)}}
  root.add(barricades);
  const spec={body:[BOX,stone,'low'],merlon:[BOX,dark,'hide'],tower:[CYL,dark,'low'],cap:[CONE,roof,'hide'],arch:[BOX,stone,'hide']};
  for(const k in lists){const mesh=instanced(spec[k][0],spec[k][1],lists[k]);lists[k].forEach(([x,z,y,h,sx,sz,ry,gateAt],i)=>{piece(mesh,x,z,y,h,sx,sz,ry,spec[k][2]);const w=WALL[WALL.length-1];w.index=i;w.gateAt=gateAt;placeWall(w,false)})}
}
const houses=[];                                              // buildings that turn see-through when they would hide the player
const SEE=.28;
function ghost(m){const g=m.clone();g.onBeforeCompile=m.onBeforeCompile;g.transparent=true;return g}
function fadeHouse(h,a){const solid=a>.995;
  h.g.traverse(o=>{if(!o.isMesh||o.material===shadowMat)return;const u=o.userData;
    if(o.material===inkMat){o.visible=solid;u.shell=true;return}if(u.shell){o.visible=solid;return}
    if(solid){if(u.full)o.material=u.full;return}
    if(!u.ghost){u.full=o.material;u.ghost=Array.isArray(u.full)?u.full.map(ghost):ghost(u.full)}
    o.material=u.ghost;for(const m of [].concat(u.ghost))m.opacity=a})}
function fadeWall(w,a){const solid=a>.995;
  if(!solid&&!w.see){const m=w.see=new T.Mesh(w.mesh.geometry,ghost(w.mesh.material));m.position.set(w.x,w.y+w.h/2,w.z);m.rotation.y=w.ry;m.scale.set(w.sx,w.h,w.sz);root.add(m)}
  if(w.see){w.see.visible=!solid;w.see.material.opacity=a}
  if(solid!==!w.gone){w.gone=!solid;placeWall(w,w.gone)}}
function cutaway(p,dt){const z=p.z-Z0,k=1-Math.exp(-8*dt);
  const ease=(o,hide,apply)=>{o.hide=hide;const a=o.a===undefined?1:o.a,goal=hide?SEE:1;if(a===goal)return;o.a=Math.abs(goal-a)<.01?goal:a+(goal-a)*k;apply(o,o.a)};
  // once faded, a piece needs to be a little further clear before it returns, so edges do not flicker
  for(const w of WALL){const e=w.hide?1.2:0;ease(w,w.gateAt&&Math.hypot(w.gateAt[0]-p.x,w.gateAt[1]-z)<11+e||w.z>z+.6-e&&w.z<z+19+e&&Math.abs(w.x-p.x)<9+e,fadeWall)}
  for(const h of houses){const e=h.hide?1.2:0;ease(h,h.z>z+1.5-e&&h.z<z+17+e&&Math.abs(h.x-p.x)<7.5+e,fadeHouse)}
}
// stones and reeds along the river, and goods beside the townspeople
function buildDetail(){
  const R=smooth(dedupe(WORLD.river.points),8),half=WORLD.river.width/2;
  for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i],dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz);if(!n)continue;
    for(const s of [-1,1]){if(rnd()<.35)continue;
      for(let o=half-2;o<half+4;o+=.4){const x=a[0]-dz/n*o*s,z=a[1]+dx/n*o*s,lv=nearLine(x,z,WORLD.river.points)[1];
        if(Math.abs(x)>SX-2||Math.abs(z)>SZ-2||ground(x,z)<lv-.15)continue;
        if(inCity(x,z,3)||onDeck(x,z)||onFord(x,z)||roadDist(x,z)<3||STAGES.some(t=>Math.hypot(x-t.x,z-t.z)<5)||nearLine(x,z,WORLD.stream.points)[0]<4)break;
        if(rnd()<.5)for(let k=0;k<3;k++){const px=x+rnd()*1.4-.7,pz=z+rnd()*1.4-.7,r=.25+rnd()*.45;part(BALL,k?0x9c9a90:0x85857c,px,ground(px,pz)+r*.15,pz,r*1.3,r*.8,r,rnd()*6)}
        else for(let k=0;k<6;k++){const px=x+rnd()*1.2-.6,pz=z+rnd()*1.2-.6,h=.6+rnd()*.6;part(CONE,k%2?0x6f8f4a:0x8a9a52,px,ground(px,pz)+h/2-.05,pz,.14,h,.14)}
        break}}}
  GATHERINGS.forEach(([x,z],i)=>{const back=i%2?-1:1,px=x+1.9,pz=z+back*.3,y=walkY(px,pz);
    if(Object.values(WORLD.spots).some(([a,b])=>Math.hypot(a-px,b-pz)<2.5))return;
    part(BOX,0x9a7450,px,y+.35,pz,.7,.7,.7,.4);part(CYL,0xb08a5a,px+.75,y+.25,pz+.2,.55,.5,.55);if(i%3===0)part(BOX,0x8a6a48,px+.1,y+.85,pz,.45,.3,.45,.9);solids.push([px+.3,pz,.6])});
}
// terraces: retaining walls along every step in level, and stairways through them
function buildTerraces(){
  const stone=pm('stone',0xb3a995),step=pm('stone',0xd0c7b2),seen=new Set();
  for(let z=-SZ+1;z<SZ-1;z+=2)for(let x=-SX+1;x<SX-1;x+=2){if(!inCity(x,z,0))continue;
    for(const [dx,dz] of [[2,0],[0,2]]){const a=level(x,z),b=level(x+dx,z+dz);if(a===b||!inCity(x+dx,z+dz,0))continue;
      const mx=x+dx/2,mz=z+dz/2,lo=Math.min(a,b),hi=Math.max(a,b),along=dz?mx:mz,across=dz?mz:mx;
      let spans=[[along-1.05,along+1.05,false,false]];          // [from, to, cut at from, cut at to]
      for(const [x0,x1,z0,z1] of WORLD.stairs){const [c0,c1,s0,s1]=dz?[z0,z1,x0,x1]:[x0,x1,z0,z1];if(across<c0-.5||across>c1+.5)continue;
        spans=spans.flatMap(([u,v,p,q])=>v<=s0||u>=s1?[[u,v,p,q]]:[[u,s0,p,true],[s1,v,true,q]].filter(r=>r[1]-r[0]>.05))}
      for(const [u,v,p,q] of spans){const c=(u+v)/2,len=v-u;flat(BOX,stone,dz?c:mx,(lo+hi)/2+.1,dz?mz:c).scale.set(dz?len:.7,hi-lo+.5,dz?.7:len);
        // collision stops short of a stair edge, so the stairway keeps its full width
        const from=p?u+.8:Math.max(u,along-1),to=q?v-.8:Math.min(v,along+1);if(to>=from)walls.push(dz?[from,mz,to,mz]:[mx,from,mx,to])}}}
  for(const [x0,x1,z0,z1,axis,h0,h1] of WORLD.stairs){const n=Math.max(3,Math.round(Math.abs(h1-h0)/.28)),len=axis==='z'?z1-z0:x1-x0;
    for(let i=0;i<n;i++){const t=(i+.5)/n,h=h0+(h1-h0)*t,x=axis==='z'?(x0+x1)/2:x0+len*t,z=axis==='z'?z0+len*t:(z0+z1)/2;
      const lo=Math.min(h0,h1)-.2,top=h+Math.abs(h1-h0)/n/2+.04,   // above the ground's ramp
        w=axis==='z'?x1-x0:len/n+.06,d=axis==='z'?len/n+.06:z1-z0;
      flat(BOX,step,x,(lo+top)/2,z).scale.set(w,top-lo,d);                         // solid to the ground: nothing shows underneath
      for(const e of [-1,1])flat(BOX,stone,axis==='z'?x+e*(x1-x0)/2:x,(lo+h+.5)/2,axis==='z'?z:z+e*(z1-z0)/2).scale.set(axis==='z'?.45:w,h+.5-lo,axis==='z'?d:.45)}
  }
}
// an authored building: seated on the high side of its plot, with a stone footing down to the low side
function building(x,z,w,d,h,col,rcol,{ridgeZ=false,door=true,lean=0}={}){
  const [lo,hi]=under(x-w/2,x+w/2,z-d/2,z+d/2),g=makeHouse({w,d,h,wall:col,roof:rcol,ridgeZ,rh:h<3.5?1.2:1.6,face:1,door:false,chimney:true});
  g.position.set(x,hi,z);chunk(x,z).add(g);g.userData.solo=true;houses.push({g,x,z});if(lean)g.userData.roof.rotation.z=lean;
  if(hi-lo>.08)block3(w+.2,hi-lo+.4,d+.2,pm('stone',0xa89e90),x,z,lo-.4);
  if(door)block3(1.2,2.1,.14,pm('wood',0xc9a074),x,z+d/2+.05,hi);
  solids.push([x,z,Math.min(w,d)/2]);walls.push([x-w/2,z+d/2-.4,x+w/2,z+d/2-.4],[x-w/2,z-d/2+.4,x+w/2,z-d/2+.4],[x-w/2+.4,z-d/2,x-w/2+.4,z+d/2],[x+w/2-.4,z-d/2,x+w/2-.4,z+d/2]);
}
const label=(text,x,z,h)=>tag(text,x,ground(x,z)+h,Z0+z);
const barricades=new T.Group();
const lamp=(x,z)=>{model('lamp',x,z,{},0,[.3,3,.3],.35)};
function buildTown(){
  buildWalls();buildTerraces();
  label('West Gate',...WORLD.gates[0].slice(0,2),9.6);label('North Gate',...WORLD.gates[1].slice(0,2),9.6);label('Old Pilgrim Road',...WORLD.gates[2].slice(0,2),9.6);label('Water Gate',...WORLD.gates[3].slice(0,2),9.6);
  // Market Ward: the three shops around the dry fountain
  building(-28,3.5,9,5,3.6,0xc4a77c,0x7a4a3a);block3(1.4,.7,.1,0xe3c16f,-30.6,6.15,ground(-28,6)+2.4);label('Wayfarer’s Rest',-28,6,4.8);
  building(-19.2,3.5,7,5,3.2,0xaaa285,0x66704f);{const aw=block3(2.8,.12,1.3,stripeMat(0x5f7f6a),-19.2,6.6,ground(-19,6)+2.2);aw.rotation.x=.25}label('Reed Remedies',-19.2,6,4.6);
  building(-7.5,9,5,5,3.4,0x9d9283,0x5f646e,{ridgeZ:true,door:false});block3(.12,1.8,1.4,0xff9a3a,-10.05,9);block3(.9,2,.9,0x8a8480,-6.5,9,ground(-7.5,9)+3.4);block3(.6,.55,.4,0x4a4650,-11,9.6);label('Rill Forge',-7.5,9,5.6);
  const forge=new T.PointLight(0xff9440,.8,8);forge.position.set(-11,ground(-11,11)+1.6,Z0+9);forge.layers.enableAll();scene.add(forge);
  const [fx,fz]=WORLD.spots.fountain;model('fountain',fx,fz,{},0,[4,1.4,4],0);
  // Lantern Close: Sera's rooms under the crooked roof, the archive and the survey instrument
  building(27,3.5,9,5,3.8,0xd8cbb0,0x6b6f76,{lean:.07});label('Collegium Rooms',27,6,5);
  building(38,3.5,8,5,3.4,0xcbbfa6,0x5f646e);label('Public Archive',38,6,4.8);
  block3(1.1,.8,1.1,0xcfc4b2,26,17);for(const a of [0,1.2]){const t=new T.Mesh(new T.TorusGeometry(.9,.06,6,20),flatMat(0xc9a14a));t.position.set(26,ground(26,17)+1.7,17);t.rotation.y=a;chunk(26,17).add(t)}solids.push([26,17,1.2]);
  // Upper Ward: the Hall between the Marchwardens and the Crown, above its own flight of steps
  {const g=new T.Group(),base=ground(-13,-28);g.position.set(-13,base,-28.2);chunk(-13,-28.2).add(g);const b=new T.Mesh(new T.BoxGeometry(14,9,8),flatMat(0xbfb5a4));b.position.y=4.5;g.add(b);useModel(g,'guildhall',{hideList:[b]});
    for(let i=0;i<3;i++)block3(5-i*.6,.2,.55,0xcfc4b2,-13,-22.8-i*.5,base+i*.2)}
  solids.push([-13,-28.2,4.6]);walls.push([-20,-23.6,-6,-23.6],[-20,-33,-6,-33],[-20,-33,-20,-23.6],[-6,-33,-6,-23.6]);
  for(const x of [-17.6,-8.4])block3(.8,2.2,.08,0x7a3a3a,x,-23.3,ground(x,-23)+1.8);label('Castellan’s Hall',-13,-23,7);
  building(-28,-25,7,5,3.4,0xa8a59a,0x5f646e);label('Marchwarden House',-28,-22.4,4.8);
  building(13,-27,7,5,3.4,0xb5aa94,0x4f6070);label('Crown’s Accord Office',13,-24.4,4.8);
  label('Market Ward',-24,14,4.6);label('Lantern Close',27,14,4.4);
  for(const [x,z,kind,turn] of WORLD.houses)model(kind,x,z,kind==='cottage'?{w:5}:{h:6},turn,[4.5,3.4,3.5],2.6);
  for(const [x,z] of [[-46,17.6],[-33,10.8],[-13,17.6],[10,17.6],[23,10.6],[40,17.6],[3.6,-2],[-3.6,-19],[3.6,-34],[3.6,8],[-3.6,24],[3.6,30],[-3.6,46],[-24,29],[18,29],[-20,41],[20,36],[-24,-18],[20,-18],[35,30]])lamp(x,z);
  // the waterfront: mooring posts and stacked goods inside the water gate
  for(let x=-44;x<=44;x+=8)if(Math.abs(x)>7)part(CYL,0x6b5040,x,ground(x,50)+.45,50,.35,.9,.35);
  for(const [x,z] of [[-9,48],[11,48.5],[-46,40]])model('crates',x,z,{},.6,[1.2,1,1],.8);for(const [x,z] of [[9,45],[-42,47],[30,48]])model('barrels',x,z,{},0,[1.4,1,1],.9);
}
// ---------- countryside: low-poly pieces in the same faceted style as the trees ----------
function lumpy(seed0,j=.35){const g=new T.IcosahedronGeometry(1,0),p=g.attributes.position,h=(x,y,z)=>{const v=Math.sin(x*12.9+y*78.2+z*37.7+seed0)*43758.5;return 1+(v-Math.floor(v)-.5)*j*2};
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=h(Math.round(x*9),Math.round(y*9),Math.round(z*9));p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g}
const LUMPS=[1,2,3,4].map(n=>lumpy(n*7.3));
const boulder=(x,z,sx,sy,sz,color=0x9a98a0,solid=true,lift=0)=>{part(LUMPS[((rnd()*4)|0)],color,x,ground(x,z)+sy*.45+lift,z,sx,sy,sz,rnd()*6);if(solid)solids.push([x,z,Math.max(sx,sz)*.8])};
const rail=(x,z,x2,z2)=>{const n=Math.max(1,Math.round(Math.hypot(x2-x,z2-z)/2));for(let i=0;i<=n;i++){const px=x+(x2-x)*i/n,pz=z+(z2-z)*i/n;part(CYL,0x7a5a42,px,ground(px,pz)+.5,pz,.22,1,.22)}
  for(let i=0;i<n;i++){const ax=x+(x2-x)*i/n,az=z+(z2-z)*i/n,bx=x+(x2-x)*(i+1)/n,bz=z+(z2-z)*(i+1)/n;for(const h of [.45,.8]){const m=part(BOX,0x8a6a4a,(ax+bx)/2,ground((ax+bx)/2,(az+bz)/2)+h,(az+bz)/2,Math.hypot(bx-ax,bz-az),.09,.09,Math.atan2(-(bz-az),bx-ax))}}
  walls.push([x,z,x2,z2])};
const haystack=(x,z)=>{const y=ground(x,z);part(CYL,0xd2ae52,x,y+.55,z,2,1.1,2);part(CONE,0xdfbd60,x,y+1.65,z,2.3,1.2,2.3,rnd());solids.push([x,z,1.1])};
function goatAt(x,z){const y=ground(x,z),W1=0xe4dccb,D=0x6b5a4a;part(BALL,W1,x,y+.62,z,1.05,.66,.6);part(BALL,W1,x+.55,y+.98,z,.42,.4,.34);part(BOX,0xcfc4ae,x+.78,y+.9,z,.22,.18,.2);
  for(const s of [-.09,.09])part(CONE,D,x+.5,y+1.27,z+s,.1,.32,.1,0,.35);for(const a of [-.28,.28])for(const b of [-.15,.15])part(CYL,D,x+a,y+.18,z+b,.11,.42,.11);part(BALL,0xc99a3e,x+.62,y+.7,z,.16,.18,.16);solids.push([x,z,.55])}
function deadTree(x,z){const y=ground(x,z),C=0x9a968f;part(CYL,C,x,y+1.3,z,.42,2.6,.42);for(const [dx,h,r,l] of [[-.5,2,.9,1.4],[.55,2.5,-.8,1.3],[.1,3,.15,1]])part(CYL,C,x+dx,y+h,z,.18,l,.18,0,r);
  for(const h of [1.05,1.32])part(BOX,0x4ac0b4,x,y+h,z+.24,.26,.07,.04,0,.35);solids.push([x,z,.35])}
function buildCountry(){
  const wood=0x7d5a40,plank=0x8a6a48,stone=0xaaa6a0,gy=ground;
  // Barleyfold: farmhouse, byre, fenced fields, haystacks, well, the bridge and Muirneth
  const [mx,mz]=P.Marr;model('cottage',mx-7,mz-5,{w:5.5},0,[5,3.4,4],3);model('shop',mx-15,mz-4,{h:5},1.57,[4,3,3.5],2.6);
  for(const [fx,fz] of [[mx+11,mz-14],[mx-17,mz+9],[mx+15,mz+12]]){rail(fx-7,fz-5.6,fx+7,fz-5.6);rail(fx-7,fz-5.6,fx-7,fz+5);rail(fx+7,fz-5.6,fx+7,fz+5);fields.push([fx-6.3,fz-5,fx+6.3,fz+4.6])}
  for(const [x,z] of [[mx-3,mz-12],[mx-6,mz-13],[mx-12,mz-11]])haystack(x,z);
  {const x=mx-2,z=mz-6,y=gy(x,z);part(CYL,stone,x,y+.45,z,1.6,.9,1.6);for(const s of [-.65,.65])part(BOX,wood,x+s,y+1.4,z,.14,1.4,.14);part(CONE,0x8a4a38,x,y+2.35,z,2.1,.7,2.1);solids.push([x,z,.9])}
  const [bx,bz]=P.Bridge;{const s=pm('stone',0xcfc7b8),p=pm('stone',0xaaa08f);for(const dx of [-3.6,0,3.6])block3(1,3,3.4,p,bx+dx,bz,DECK.y-3.3);block3(10,.35,3.8,s,bx,bz,DECK.y-.35);
    for(const d of [-1.75,1.75]){block3(10,.55,.4,s,bx,bz+d,DECK.y);for(const dx of [-4.8,0,4.8])block3(.55,.95,.55,p,bx+dx,bz+d,DECK.y)}}
  for(const [dx,dz,w] of [[-170,41,5],[-179,51,4.6],[-160,44,4.2]]){const g=new T.Group();g.position.set(dx,ground(dx,dz)-.1,dz);muirneth.add(g);
    const b=new T.Mesh(new T.BoxGeometry(4,3,3.5),flatMat(0xc9a878));b.position.y=1.5;g.add(b);useModel(g,'cottage',{fit:{w},yaw:.4,hideList:[b]});seated.push({g,name:'cottage',parent:muirneth})}
  flat(BOX,new T.MeshBasicMaterial({color:0xffd27a}),-170,ground(-170,44)+1.5,43.4,muirneth).scale.set(.6,.7,.1);
  for(let i=0;i<9;i++){const x=-156-i*1.5,z=75-i*3.2;flat(BOX,0xd8c49a,x,ground(x,z)+.04,z,muirneth).scale.set(1.3,.08,.9)}
  root.add(muirneth);
  {const [x,z]=WORLD.spots.marker,y=gy(x,z-1.1);part(CYL,0x9a958c,x,y+.55,z-1.1,.6,1.1,.3);part(BALL,0x9a958c,x,y+1.1,z-1.1,.6,.35,.3);part(BOX,0x6a665e,x,y+.75,z-.94,.3,.06,.04)}
  {const [x,z]=WORLD.spots.goat;goatAt(x,z-1.4);rail(x-3,z-3,x+3,z-3)}
  // Grey Orchard: marked trees, the Fallen Circle, the woodcutter's lean-to and the watchtower
  for(const k of ['tree0','tree1','tree2']){const [x,z]=WORLD.spots[k];deadTree(x,z-1.1)}
  const [cx,cz]=P.Circle;for(let i=0;i<8;i++){const a=i*.79,x=cx+Math.cos(a)*5,z=cz-6+Math.sin(a)*4;if(i%3===2)boulder(x,z,.9,.45,.6,stone);else{part(LUMPS[i%4],stone,x,gy(x,z)+.9,z,.55,1.3+rnd()*.4,.45,rnd(),(rnd()-.5)*.25);solids.push([x,z,.7])}}
  const [hx,hz]=P.Harl;{const x=hx+4.5,y=gy(x,hz);for(const s of [-1.5,1.5])part(CYL,wood,x+s,y+1.1,hz,.24,2.2,.24);flat(BOX,0x7a6248,x,y+2.3,hz-.4).scale.set(4,.18,2.6);chunk(x,hz).children.at(-1).rotation.x=-.25;
    for(let i=0;i<6;i++)part(CYL,0x9a7450,x-1+(i%3)*.55,y+.25+(i/3|0)*.45,hz-1,.45,1.6,.45,0,1.57);part(CYL,0xb08a5a,x+1.2,y+.3,hz+.9,.7,.6,.7);solids.push([x,hz-.8,1.6])}
  const [tx,tz]=P.Tower;{const x=tx,z=tz-5,y=under(tx-3,tx+3,tz-8,tz-2)[0]-.3,s=pm('stone',0xc2bcb0),d=pm('stone',0xa59c90);
    part(CYL,d,x,y+1,z,6.4,2,6.4);part(CYL,s,x,y+7,z,5.4,11,5.4);part(CYL,d,x,y+12.8,z,6.6,.9,6.6);for(let i=0;i<10;i++){const a=i*.628;part(BOX,d,x+Math.cos(a)*3,y+13.7,z+Math.sin(a)*3,.9,.9,.6,-a+1.57)}
    part(CONE,0x6e4a35,x,y+15.4,z,5.4,2.8,5.4);part(BOX,0x3a2c28,x,y+1.2,z+3.15,1.3,2.3,.3);for(const h of [5,9])part(BOX,0x2c2a30,x,y+h,z+2.75,.6,1,.2);solids.push([x,z,3.3])}
  // Southern Meadows: decks on piles, a real hull, stepping stones and the Trade Rest
  for(const s of STAGES){const level=nearLine(s.x,s.z,WORLD.river.points)[1];s.y=Math.max(level+.7,ground(s.x,s.z)+.08);
    for(let i=0;i<8;i++)block3(3.4,.2,.42,i%2?plank:0x967552,s.x,s.z-1.65+i*.47,s.y-.2);for(const dx of [-1.55,1.55])for(const dz of [-1.7,1.7])part(CYL,0x5e4632,s.x+dx,s.y-1.6,s.z+dz,.34,4,.34)}
  {const x=P.Landing[0]+3.4,z=(P.Landing[1]+P.FarStage[1])/2,y=nearLine(x,z,WORLD.river.points)[1];part(BOX,0x6e4a35,x,y+.15,z,1.5,.4,3,.3);for(const s of [-1,1])part(CONE,0x6e4a35,x+Math.sin(.3)*1.9*s,y+.15,z+Math.cos(.3)*1.9*s,1.5,.9,.4,.3,0).rotation.x=1.57*s;for(const s of [-.62,.62])part(BOX,plank,x+s,y+.45,z,.16,.3,3,.3)}
  {const dx=FORD.b[0]-FORD.a[0],dz=FORD.b[1]-FORD.a[1],len=Math.hypot(dx,dz);      // a gravel shallow under the stones
    for(let d=0;d<=len;d+=1.6){const x=FORD.a[0]+dx*d/len,z=FORD.a[1]+dz*d/len,level=nearLine(x,z,WORLD.river.points)[1];if(ground(x,z)<level)block3(3,.1,2,0xbfae88,x,z,level-.07,Math.atan2(-dz,dx))}}
  for(let t=0;t<=1.001;t+=.042){const x=FORD.a[0]+(FORD.b[0]-FORD.a[0])*t,z=FORD.a[1]+(FORD.b[1]-FORD.a[1])*t,[d,level]=nearLine(x,z,WORLD.river.points);if(d<WORLD.river.width/2+2)part(LUMPS[((rnd()*4)|0)],stone,x+rnd()*.3,level-.12,z+rnd()*.3,.95,.3,.95,rnd()*6)}
  for(const s of [-1,1]){const x=FORD.a[0]+s*3,z=FORD.a[1]-s*1.5,y=gy(x,z);part(CYL,stone,x,y+.8,z,1.4,1.8,1.4);boulder(x+.9,z+.6,.6,.4,.5,stone,false);solids.push([x,z,.8])}
  const [rx,rz]=P.Trade;model('tent',rx+4,rz+3,{},0,[3,2,3],2);model('campfire',rx,rz+4,{},0,[1,.5,1],.8);model('crates',rx-4,rz+3,{},0,[1.2,1,1],.9);rail(rx-7,rz+7,rx+7,rz+7);haystack(rx+9,rz-2);
  // Slate Uplands: standing stones, shelter, quarry, cairns and the Sorn entrance
  const [qx,qz]=P.Three;[-3,0,3].forEach((d,i)=>{const x=qx+d+2,z=qz-3,h=3.4+(i%2)*.9,y=gy(x,z);part(CYL,0x9ea4ae,x,y+h/2,z,1,h,.65,0,(i-1)*.06);part(BALL,0x9ea4ae,x+(1-i)*.1,y+h,z,.75,.4,.5);for(const k of [1.1,1.7,2.3])part(BOX,0x4aa8a0,x,y+k,z+.36,.5-k*.08,.06,.04);solids.push([x,z,.6])});
  const [px,pz]=P.PShelter;{const x=px-5,z=pz-2,y=gy(x,z),s=pm('stone',0xa9a294);block3(4,2.2,.5,s,x,z-1.4,y);for(const d of [-1.75,1.75])block3(.5,2,3,s,x+d,z,y);flat(BOX,0x5f646e,x,y+2.4,z-.1).scale.set(4.6,.22,3.6);chunk(x,z).children.at(-1).rotation.x=.14;part(BOX,0x8a6a48,x,y+.35,z-.8,2.4,.3,.7);solids.push([x,z-1.3,2])}
  const [ox,oz]=P.Quarry;for(let i=0;i<9;i++){const x=ox+6+rnd()*9,z=oz-6+rnd()*9,s=1+rnd()*1.6,y=gy(x,z);part(BOX,i%2?0x8d8f96:0x9c9ea4,x,y+s*.3,z,s*1.3,s*.8,s,rnd()*.5);solids.push([x,z,s*.7])}
  {const x=ox+4,z=oz-4,y=gy(x,z);part(CYL,wood,x,y+2,z,.3,4,.3);part(BOX,wood,x+1.3,y+3.9,z,3,.2,.2);part(CYL,0x3a3440,x+2.6,y+3,z,.06,1.8,.06);part(BOX,0x8d8f96,x+2.6,y+2,z,.8,.6,.8)}
  for(const n of ['Cairns','u2','u3','u4','u5']){const x=P[n][0]+3,z=P[n][1]+1,y=gy(x,z);for(let i=0,h=0;i<4;i++){const s=.55-i*.1;part(LUMPS[i],0xa7a9b0,x,y+h+s*.45,z,s,s*.6,s,rnd()*6);h+=s*.85}solids.push([x,z,.5])}
  const [ex,ez]=P.Sorn;{const s=pm('stone',0x6f7894),y=gy(ex,ez-3);for(const d of [-2.6,2.6]){block3(2,1,2.4,s,ex+d,ez-3,y-.3);part(CYL,s,ex+d,y+4,ez-3,1.7,7,1.7);part(BALL,0x8b93ac,ex+d,y+7.8,ez-3,1.9,1.1,1.9)}block3(7,1.3,2,s,ex,ez-3,y+6.2);block3(3.6,6,.5,0x1c1e2a,ex,ez-3.6,y);
    for(const d of [-1.9,1.9])part(BOX,0x6fe6d6,ex+d,y+3,ez-1.9,.12,4,.1);solids.push([ex-2.6,ez-3,1.3],[ex+2.6,ez-3,1.3],[ex,ez-3.6,1.8])}
  {const dark=flatMat(0x4c5068),y=ground(ex,ez-7);
    for(const [dx,dz,h,r,lean] of [[-6,-8,26,5,.16],[5.5,-9,33,5.5,-.12],[-12,-6,14,4,.3],[13,-6,17,4.5,-.28],[0,-12,19,5,0]]){
      const m=new T.Mesh(new T.ConeGeometry(r,h,5),dark);m.position.set(ex+dx,y+h/2-2,ez+dz);m.rotation.set(0,dx,lean);chunk(ex,ez-7).add(m);solids.push([ex+dx,ez+dz,r*.6])}
    const seam=new T.Mesh(new T.BoxGeometry(.5,17,.3),new T.MeshBasicMaterial({color:0x6fe6d6}));seam.position.set(ex-.3,y+15,ez-7.5);chunk(ex,ez-7).add(seam)}
}
const fields=[];
// many copies of one small shape, one draw call per chunk
const plants=new Map();                                       // chunk -> [x,z,size,colour]
function sow(count,colour,pick,size=1){for(let n=0,tries=0;n<count&&tries<count*12;tries++){const p=pick();if(!p)continue;const [x,z,s]=p;
  if(Math.abs(x)>SX-1||Math.abs(z)>SZ-1||roadDist(x,z)<1.9||ground(x,z)<nearLine(x,z,WORLD.river.points)[1]+.1||nearLine(x,z,WORLD.stream.points)[0]<WORLD.stream.width/2+.3)continue;
  n++;const g=chunk(x,z);(plants.get(g)||plants.set(g,[]).get(g)).push([x,z,s*size,colour])}}
const vegetation=[];
function growPlants(geo){
  const material=mat(0xffffff),m=new T.Object3D(),col=new T.Color();material.side=T.DoubleSide;
  for(const [g,list] of plants){const cx=g.userData.centre[0],cz=g.userData.centre[1]-Z0,shape=geo.clone();shape.boundingSphere=new T.Sphere(new T.Vector3(0,20,0),48);
    const mesh=new T.InstancedMesh(shape,material,list.length);mesh.position.set(cx,0,cz);
    list.forEach(([x,z,s,c],i)=>{m.position.set(x-cx,ground(x,z),z-cz);m.scale.setScalar(s);m.rotation.y=rnd()*6;m.updateMatrix();mesh.setMatrixAt(i,m.matrix);mesh.setColorAt(i,col.set(c))});
    g.add(mesh);vegetation.push({mesh,x:g.userData.centre[0],z:g.userData.centre[1]})}
}
function scatter(count,geo,colour,pick,solid=0,thin=false){
  const byChunk=new Map(),m=new T.Object3D();
  for(let n=0,tries=0;n<count&&tries<count*12;tries++){const p=pick();if(!p)continue;const [x,z,s]=p;
    if(roadDist(x,z)<(thin?1.9:3)||!thin&&nearLine(x,z,WORLD.river.points)[0]<WORLD.river.width/2+.5||thin&&ground(x,z)<nearLine(x,z,WORLD.river.points)[1]+.1||nearLine(x,z,WORLD.stream.points)[0]<WORLD.stream.width/2+.5)continue;
    n++;const g=chunk(x,z);(byChunk.get(g)||byChunk.set(g,[]).get(g)).push([x,z,s]);if(solid)solids.push([x,z,solid*s])}
  const material=mat(colour);if(thin)material.side=T.DoubleSide;
  for(const [g,list] of byChunk){
    const cx=g.userData.centre[0],cz=g.userData.centre[1]-Z0,shape=geo.clone();shape.boundingSphere=new T.Sphere(new T.Vector3(0,20,0),48);   // bounds cover the whole chunk
    const mesh=new T.InstancedMesh(shape,material,list.length);mesh.position.set(cx,0,cz);
    list.forEach(([x,z,s],i)=>{m.position.set(x-cx,ground(x,z),z-cz);m.scale.setScalar(s);m.rotation.y=rnd()*6;m.updateMatrix();mesh.setMatrixAt(i,m.matrix)});g.add(mesh);
  }
}
function buildGrowth(){
  const [fx,fz]=WORLD.forest.centre,[frx,frz]=WORLD.forest.radius,anywhere=()=>[rnd()*SX*2-SX,rnd()*SZ*2-SZ,.7+rnd()*.7];
  const inShot=p=>WORLD.views.some(n=>Math.abs(p[0]-P[n][0])<5&&p[1]-P[n][1]>-2&&p[1]-P[n][1]<20)||Object.values(WORLD.spots).some(([x,z])=>Math.abs(p[0]-x)<5&&p[1]-z>-4&&p[1]-z<17);
  const clear=(p,r)=>!inCity(p[0],p[1],6)&&!inShot(p)&&!fields.some(([a,b,c,d])=>p[0]>a-2&&p[0]<c+2&&p[1]>b-2&&p[1]<d+2)&&!Object.values(P).some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<r);
  const trunk=new T.CylinderGeometry(.18,.28,2.4,5);trunk.translate(0,1.2,0);const crown=new T.IcosahedronGeometry(1.5,0);crown.translate(0,3.3,0);
  const spots=[];for(let tries=0;spots.length<520&&tries<9000;tries++){const p=anywhere();if(((p[0]-fx)/frx)**2+((p[1]-fz)/frz)**2<1&&clear(p,7))spots.push(p)}
  for(let tries=0;spots.length<720&&tries<12000;tries++){const p=anywhere();if(ground(p[0],p[1])<32&&clear(p,9))spots.push(p)}
  let i=0;const next=()=>spots[i++]||null;scatter(spots.length,trunk,0x6b5040,next,.35);i=0;const keep=seed;scatter(spots.length,crown,0x6f8c59,next);seed=keep;
  const rock=LUMPS[0].clone();rock.scale(1,.7,1);rock.translate(0,.3,0);
  scatter(260,rock,0x9a98a0,()=>{const p=anywhere();return ground(p[0],p[1])>18?[p[0],p[1],.5+rnd()*1.3]:null},.8);
  const bush=LUMPS[1].clone();bush.scale(.7,.55,.7);bush.translate(0,.3,0);scatter(420,bush,0x74944f,()=>{const p=anywhere();return ground(p[0],p[1])<20&&clear(p,6)?p:null});
  // grass: a tuft is three flat blades (3 triangles), thousands drawn in one call per chunk
  const blade=[];for(let a=0;a<3;a++){const ang=a*2.1,c=Math.cos(ang),s=Math.sin(ang),w=.07,lean=.16;blade.push(-w*c+s*.1,0,-w*s-c*.1, w*c+s*.1,0,w*s-c*.1, s*(.1+lean),.45+a*.07,-c*(.1+lean))}
  const tuft=new T.BufferGeometry();tuft.setAttribute('position',new T.Float32BufferAttribute(blade,3));tuft.setAttribute('normal',new T.Float32BufferAttribute(blade.map((v,i)=>i%3===1?1:0),3));
  const meadow=()=>{const p=anywhere();return !inCity(p[0],p[1],2)&&ground(p[0],p[1])<22&&roadDist(p[0],p[1])>2.4?p:null};
  // tufts grow in clumps so they read as patches rather than a sprinkle
  const clumps=(make,spread)=>{let c=null,n=0;return ()=>{if(!n){c=make();if(!c)return null;n=5+(rnd()*5|0)}n--;return [c[0]+(rnd()-.5)*spread,c[1]+(rnd()-.5)*spread,.8+rnd()*.7]}};
  for(const [count,color] of [[4200,0x93ab62],[3000,0xb0bd6c],[1600,0x78934e]])sow(count,color,clumps(meadow,2.4));
  for(const [color,n] of [[0xf0e8c0,500],[0xb08ac0,450]])sow(n,color,clumps(meadow,1.8),.55);
  // barley in the fenced fields, and reeds along the water
  let fi=0;sow(2100,0xd9b94e,()=>{const f=fields[(fi++/700|0)%fields.length];return [f[0]+rnd()*(f[2]-f[0]),f[1]+rnd()*(f[3]-f[1]),1.5+rnd()*.5]});
  const reeds=()=>{const R=WORLD.river.points,k=(rnd()*(R.length-1))|0,t=rnd(),dx=R[k+1][0]-R[k][0],dz=R[k+1][1]-R[k][1],n=Math.hypot(dx,dz),o=(rnd()<.5?-1:1)*(WORLD.river.width/2+.6+rnd()*1.8);
    const p=[R[k][0]+dx*t-dz/n*o,R[k][1]+dz*t+dx/n*o,1.5+rnd()];return Math.abs(p[0])<SX-2&&Math.abs(p[1])<SZ-2&&!STAGES.some(s=>Math.hypot(p[0]-s.x,p[1]-s.z)<5)&&roadDist(p[0],p[1])>3?p:null};
  sow(1100,0x8a9a52,clumps(reeds,1.4));growPlants(tuft);
  for(let n=0;n<70;n++){const p=reeds();if(p)part(LUMPS[n%4],0x9c968c,p[0],ground(p[0],p[1])+.12,p[1],.3+rnd()*.4,.25+rnd()*.2,.3+rnd()*.4,rnd()*6)}
}
// once models have arrived and their true size is known: buildings get a level stone footing, small things rest on the ground
function seatModels(){
  scene.updateMatrixWorld(true);const box=new T.Box3(),footing=pm('stone',0xa89e90);
  for(const s of seated){box.setFromObject(s.g);if(box.isEmpty())continue;
    const x0=box.min.x,x1=box.max.x,z0=box.min.z-Z0,z1=box.max.z-Z0,[lo,hi]=under(x0,x1,z0,z1),big=['cottage','shop','guildhall'].includes(s.name),base=big?hi-.05:lo-.05;
    s.g.position.y+=base-box.min.y;s.base=base;s.low=lo;
    if(big&&hi-lo>.02){const m=block3((x1-x0)*.96,base-lo+.4,(z1-z0)*.96,footing,(x0+x1)/2,(z0+z1)/2,lo-.3);s.footing=m;if(s.parent)s.parent.add(m)}
  }
  scene.updateMatrixWorld(true);
}
// merge the built scenery by chunk, once every model has arrived
function batchHouses(){
  scene.updateMatrixWorld(true);
  for(const h of houses){const list=[];h.g.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)&&o.visible)list.push(o)});if(list.length<8)continue;
    const groups=new Map();for(const o of list){const m=o.material,key=[m===inkMat?'ink':m.type,m.map?m.map.uuid:'',m.color.getHex(),m.side,m.onBeforeCompile===sketch].join();(groups.get(key)||groups.set(key,[]).get(key)).push(o)}
    const back=h.g.matrixWorld.clone().invert();
    for(const l of groups.values()){if(l.length<2)continue;const mesh=new T.Mesh(mergeMeshes(l),batchMaterial(l[0].material));mesh.userData.batch=true;mesh.applyMatrix4(back);h.g.add(mesh);for(const o of l)o.layers.set(31)}}
}
function batchWorld(){
  seatModels();batchHouses();
  for(const c of chunks.values()){const groups=new Map();
    c.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.terrain||o.userData.batch||!o.visible||Array.isArray(o.material))return;
      let p=o;while(p){if(!p.visible||p.userData.solo)return;p=p.parent}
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
  buildTerrain();buildWater();buildTown();buildCountry();buildGrowth();buildDetail();buildWalkMap();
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
  cutaway(p,dt);waterTime.value=performance.now()/1000;
  camera.position.y=Math.max(camera.position.y,ground(camera.position.x,camera.position.z-Z0)+1.6);                    // never inside a hillside
  let lift=0;for(const n in WORLD.lift){const d=Math.hypot(p.x-P[n][0],p.z-Z0-P[n][1]);lift=Math.max(lift,WORLD.lift[n]*Math.min(1,Math.max(0,(WORLD.viewpoint.radius-d)/6)))}
  lifted+=(lift-lifted)*(1-Math.exp(-1.8*dt));aim2.set(look.x,look.y+lifted*blend,look.z);camera.lookAt(aim2);
  for(const v of vegetation)v.mesh.visible=Math.hypot(v.x-camera.position.x,v.z-camera.position.z)<85;          // tufts are invisible from further off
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
  menu.append(btn('Debug: jump to city',()=>{S.done=1;S.access=1;placeHero(...WORLD.spots.rumor)}),btn('Debug: run benchmark',()=>benchmark()),scale,btn('Debug: start fresh save',()=>{if(!armed){armed=true;toast('Press again to erase your saved progress');setTimeout(()=>armed=false,3000);return}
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
