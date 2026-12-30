// ---- performance: visibility, merging, readout ----
const PERF={chars:true,props:true,areas:true,depth:true,fogFar:0,draws:0,tris:0};

// ---------- 1. characters that cannot be seen are neither drawn nor animated ----------
const frustum=new T.Frustum(),projView=new T.Matrix4(),ball=new T.Sphere(new T.Vector3(),3.5);      // generous radius: no edge popping
function cullCharacters(){
  camera.updateMatrixWorld();
  if(PERF.fogFar)scene.fog.far=PERF.fogFar;                                                          // benchmark only
  frustum.setFromProjectionMatrix(projView.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  for(const m of MODELS){
    const p=m.q.g.position;ball.center.set(p.x,p.y+1.2,p.z);
    const seen=!PERF.chars||m.isHero||(frustum.intersectsSphere(ball)&&camera.position.distanceTo(ball.center)-ball.radius<scene.fog.far);  // past fog.far nothing shows
    m.obj.visible=seen;m.hidden=!seen;
  }
}
// static models can be skipped by the renderer when off screen (skinned ones are handled above)
function setPropCulling(on){PERF.props=on;scene.traverse(o=>{if(o.userData.staticModel)o.frustumCulled=on})}

// ---------- 1b. other areas are left out of the frame entirely: not drawn, and their positions not recalculated ----------
// The areas are 300 m apart, so anything whose extent is nowhere near the camera cannot appear. Lights are handled by lightsFor().
const EXTENT=new WeakMap(),box3=new T.Box3();
function nearby(list){
  if(MODEL_LOADING)return list;
  const z=camera.position.z,reach=Math.max(110,scene.fog.far+40),movers=new Set(PEOPLE.map(q=>q.g));
  return list.filter(o=>{
    if(o.isLight||o.isPoints||o.isLine||o===hero.g)return true;
    if(Math.abs(o.position.z-z)<reach)return true;
    if(movers.has(o))return false;                                        // people are judged by where they are now
    let e=EXTENT.get(o);
    if(!e){o.updateMatrixWorld(true);box3.setFromObject(o);e=box3.isEmpty()?[o.position.z,o.position.z]:[box3.min.z,box3.max.z];EXTENT.set(o,e)}
    return e[0]<z+reach&&e[1]>z-reach;
  });
}
const drawEverything=draw;
draw=function(){
  if(!PERF.areas||editing)return drawEverything();
  const all=scene.children;scene.children=nearby(all);
  try{drawEverything()}finally{scene.children=all}
};

// ---------- 2. merging static scenery (used by the world builder) ----------
function batchMaterial(m){
  if(m===inkMat||!m.isMeshToonMaterial)return m;
  const c=m.clone();c.color=m.color;                                                                  // shared, so palette changes still apply
  c.onBeforeCompile=s=>{sketch(s);s.vertexShader='attribute vec3 hatchPos;\n'+s.vertexShader.replace('vP=position;','vP=hatchPos;')};
  c.customProgramCacheKey=()=>'batched';                                                              // hatching keeps each part's own coordinates
  return c;
}
function mergeMeshes(list){
  const pos=[],nor=[],uv=[],own=[],v=new T.Vector3(),nm=new T.Matrix3();
  for(const o of list){
    const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,flip=o.matrixWorld.determinant()<0;
    nm.getNormalMatrix(o.matrixWorld);
    for(let t=0;t<P.count;t+=3)for(const i of flip?[t,t+2,t+1]:[t,t+1,t+2]){
      own.push(P.getX(i),P.getY(i),P.getZ(i));
      v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);pos.push(v.x,v.y,v.z);
      if(N){v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor.push(v.x,v.y,v.z)}else nor.push(0,1,0);
      if(U)uv.push(U.getX(i),U.getY(i));else uv.push(0,0);
    }
  }
  const g=new T.BufferGeometry(),attr=(n,a,k)=>g.setAttribute(n,new T.Float32BufferAttribute(a,k));
  attr('position',pos,3);attr('normal',nor,3);attr('uv',uv,2);attr('hatchPos',own,3);g.computeBoundingSphere();return g;
}
// ---------- 3. readout ----------
let perfT0=0,perfLast=0,perfShown=0;const perfLog={dt:[],cpu:[]};
const perfBox=Object.assign(document.createElement('div'),{hidden:true});
perfBox.style.cssText='position:fixed;right:8px;bottom:8px;z-index:9;background:#000c;color:#fff;font:12px/1.4 monospace;padding:6px 8px;border-radius:6px;white-space:pre;pointer-events:none';
document.body.append(perfBox);
if(renderer.info)renderer.info.autoReset=false;
function perfStart(){perfT0=performance.now();if(renderer.info&&renderer.info.reset)renderer.info.reset()}
function perfFrame(){
  const now=performance.now(),dt=now-perfLast;perfLast=now;
  if(renderer.info&&renderer.info.render){PERF.draws=renderer.info.render.calls;PERF.tris=renderer.info.render.triangles}
  perfLog.dt.push(dt);perfLog.cpu.push(now-perfT0);if(perfLog.dt.length>600){perfLog.dt.shift();perfLog.cpu.shift()}
  if(!perfBox.hidden&&now-perfShown>500){perfShown=now;const d=perfLog.dt.slice(-30),c=perfLog.cpu.slice(-30),avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
    perfBox.textContent=`${(1000/avg(d)).toFixed(0)} fps   ${avg(c).toFixed(1)} ms script\n${PERF.draws} draws   ${(PERF.tris/1000).toFixed(0)}k triangles`}
}
addEventListener('keydown',e=>{if(e.code==='F3'){e.preventDefault();perfBox.hidden=!perfBox.hidden}});

// ---------- 4. measuring, for the benchmark ----------
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function measure(seconds){
  await sleep(1500);perfLog.dt.length=perfLog.cpu.length=0;const t=performance.now();
  while(performance.now()-t<seconds*1000||perfLog.dt.length<4)await sleep(100);
  const dt=perfLog.dt.slice().sort((a,b)=>a-b),cpu=perfLog.cpu.slice().sort((a,b)=>a-b),avg=dt.reduce((s,x)=>s+x,0)/dt.length;
  // a full frame including the graphics card, not capped by the screen's refresh rate
  const gl=renderer.getContext(),px=new Uint8Array(4),n=8;const t1=performance.now();
  for(let i=0;i<n;i++){draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)}
  return {fps:1000/avg,slow:dt[Math.floor(dt.length*.95)],cpu:cpu[cpu.length>>1],frame:(performance.now()-t1)/n,draws:PERF.draws,tris:PERF.tris};
}
if(DEBUG)([...bar.children].find(e=>e.tagName==='DIV')||bar).prepend(Object.assign(document.createElement('button'),{textContent:'Debug: performance readout',onclick:()=>perfBox.hidden=!perfBox.hidden}));
