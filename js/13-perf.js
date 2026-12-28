// ---- performance: visibility, Market Ward batching, readout and benchmark (Stage 1a) ----
const PERF={chars:true,props:true,batch:true,areas:true,depth:true,fogFar:0,draws:0,tris:0};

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

// ---------- 2. Market Ward batching: merge static meshes that look alike, in 16 m cells ----------
const BATCH={meshes:[],originals:[]};
function batchable(){
  const people=new Set(PEOPLE.map(q=>q.g)),moving=new Set(ARCHES.flatMap(a=>a.parts)),z0=AREAS.ward.z0,out=[],p=new T.Vector3();
  (function walkTree(o){
    if(!o.visible||people.has(o)||moving.has(o))return;                                               // people and exit arches stay separate
    if(o.isMesh&&!o.isSkinnedMesh&&!o.userData.batch&&o.layers.mask===1&&!Array.isArray(o.material)&&!o.material.vertexColors){
      p.setFromMatrixPosition(o.matrixWorld);
      if(!o.material.transparent&&Math.abs(p.z-z0)<60&&!out.includes(o))out.push(o);
    }
    o.children.forEach(walkTree);
  })(scene);
  return out;
}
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
function batchWard(){
  if(BATCH.meshes.length)return;
  scene.updateMatrixWorld(true);const groups=new Map(),p=new T.Vector3();
  for(const o of batchable()){
    const m=o.material;p.setFromMatrixPosition(o.matrixWorld);
    const key=[m===inkMat?'ink':m.type,m.map?m.map.uuid:'',m.color.getHex(),m.side,m.onBeforeCompile===sketch,m.vertexColors,o.renderOrder,Math.floor(p.x/16),Math.floor(p.z/16)].join();
    (groups.get(key)||groups.set(key,[]).get(key)).push(o);
  }
  for(const list of groups.values()){
    if(list.length<2)continue;
    const mesh=new T.Mesh(mergeMeshes(list),batchMaterial(list[0].material));mesh.userData.batch=true;mesh.renderOrder=list[0].renderOrder;
    scene.add(mesh);BATCH.meshes.push(mesh);
    for(const o of list){BATCH.originals.push([o,o.layers.mask]);o.layers.set(31)}                    // nothing renders layer 31; children still draw
  }
}
function unbatchWard(){
  for(const [o,mask] of BATCH.originals)o.layers.mask=mask;
  for(const m of BATCH.meshes){scene.remove(m);m.geometry.dispose()}
  BATCH.originals.length=BATCH.meshes.length=0;
}

// ---------- 3. readout ----------
let perfT0=0,perfLast=0,perfShown=0,quiet=0;const perfLog={dt:[],cpu:[]};
const perfBox=Object.assign(document.createElement('div'),{hidden:true});
perfBox.style.cssText='position:fixed;right:8px;bottom:8px;z-index:9;background:#000c;color:#fff;font:12px/1.4 monospace;padding:6px 8px;border-radius:6px;white-space:pre;pointer-events:none';
document.body.append(perfBox);
if(renderer.info)renderer.info.autoReset=false;
function perfStart(){perfT0=performance.now();if(renderer.info&&renderer.info.reset)renderer.info.reset()}
function perfFrame(){
  const now=performance.now(),dt=now-perfLast;perfLast=now;
  if(renderer.info&&renderer.info.render){PERF.draws=renderer.info.render.calls;PERF.tris=renderer.info.render.triangles}
  perfLog.dt.push(dt);perfLog.cpu.push(now-perfT0);if(perfLog.dt.length>600){perfLog.dt.shift();perfLog.cpu.shift()}
  // batch once every model has arrived; the map editor needs the separate pieces back
  quiet=MODEL_LOADING?0:quiet+1;
  if(editing||!PERF.batch){if(BATCH.meshes.length)unbatchWard()}else if(quiet>30&&!BATCH.meshes.length)batchWard();
  if(!perfBox.hidden&&now-perfShown>500){perfShown=now;const d=perfLog.dt.slice(-30),c=perfLog.cpu.slice(-30),avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
    perfBox.textContent=`${(1000/avg(d)).toFixed(0)} fps   ${avg(c).toFixed(1)} ms script\n${PERF.draws} draws   ${(PERF.tris/1000).toFixed(0)}k triangles`}
}
addEventListener('keydown',e=>{if(e.code==='F3'){e.preventDefault();perfBox.hidden=!perfBox.hidden}});

// ---------- 4. benchmark: the same scenes every time, with each optimisation added in turn ----------
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function standIn(){                       // the ward repeated around itself, plus a 400 x 360 m terrain-sized mesh
  const built={orig:[],batch:[],extra:[]};
  unbatchWard();scene.updateMatrixWorld(true);const originals=batchable();batchWard();
  const spare=originals.filter(o=>o.layers.mask===1),copy=(o,dx,dz,list)=>{const c=new T.Mesh(o.geometry,o.material);c.applyMatrix4(o.matrixWorld);c.position.x+=dx;c.position.z+=dz;c.frustumCulled=true;c.renderOrder=o.renderOrder;scene.add(c);list.push(c)};
  for(const i of [-1,0,1])for(const j of [-2,-1,0]){if(!i&&!j)continue;const dx=i*42,dz=j*34;
    originals.forEach(o=>copy(o,dx,dz,built.orig));BATCH.meshes.forEach(o=>copy(o,dx,dz,built.batch));spare.forEach(o=>copy(o,dx,dz,built.batch));
    for(let k=0;k<4;k++){const q=person(dx+(k-1.5)*3,0,AREAS.ward.z0+dz+(k%2)*3,0x8a6a5a,0x3a2a20);attachCharacter(q,'standin','npc_generic',{look:{coat:0x6a7a8a,hair:0x3a2a20,build:[1,1]}});built.extra.push(q)}
  }
  const ground=mat(0x7f9466);
  for(let i=0;i<10;i++)for(let j=0;j<9;j++){const g=new T.PlaneGeometry(40,40,20,20);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,ground);m.position.set(-180+i*40,-.6,AREAS.ward.z0-240+j*40);scene.add(m);built.extra.push({g:m})}
  return built;
}
async function measure(seconds){
  await sleep(1500);perfLog.dt.length=perfLog.cpu.length=0;const t=performance.now();
  while(performance.now()-t<seconds*1000||perfLog.dt.length<4)await sleep(100);
  const dt=perfLog.dt.slice().sort((a,b)=>a-b),cpu=perfLog.cpu.slice().sort((a,b)=>a-b),avg=dt.reduce((s,x)=>s+x,0)/dt.length;
  // a full frame including the graphics card, not capped by the screen's refresh rate
  const gl=renderer.getContext(),px=new Uint8Array(4),n=8;const t1=performance.now();
  for(let i=0;i<n;i++){draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)}
  return {fps:1000/avg,slow:dt[Math.floor(dt.length*.95)],cpu:cpu[cpu.length>>1],frame:(performance.now()-t1)/n,draws:PERF.draws,tris:PERF.tris};
}
async function benchmark(seconds=4){
  save=()=>{};                             // nothing the benchmark does is kept; closing it reloads the page
  const panel=Object.assign(document.createElement('div'),{});panel.style.cssText='position:fixed;inset:auto 8px 8px 8px;z-index:20;background:#111e;color:#fff;font:12px monospace;padding:8px;border-radius:8px';
  panel.textContent='Benchmark running. Leave this tab in front…';document.body.append(panel);
  $('title').hidden=true;S.done=1;
  const gl=renderer.getContext(),dbg=gl.getExtension('WEBGL_debug_renderer_info'),size=renderer.getDrawingBufferSize(new T.Vector2());
  const rows=[`GPU: ${dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):'not reported'}`,`Screen: ${innerWidth}x${innerHeight}, drawing ${size.x}x${size.y}`,`Browser: ${navigator.userAgent}`,'',
    'scene | setup | fps | slow frame ms | script ms | full frame ms | draws | triangles'];window.BENCH_ROWS=rows;
  const set=o=>{PERF.areas=!!o.areas;PERF.depth=!!o.depth;PERF.chars=!!o.chars;setPropCulling(!!o.props);PERF.batch=!!o.batch;if(!o.batch)unbatchWard();else batchWard()};
  const run=async(sceneName,setup,opts)=>{set(opts);panel.textContent=`Benchmark: ${sceneName}, ${setup}…`;$('talk').hidden=true;
    const r=await measure(seconds);rows.push(`${sceneName} | ${setup} | ${r.fps.toFixed(0)} | ${r.slow.toFixed(0)} | ${r.cpu.toFixed(1)} | ${r.frame.toFixed(1)} | ${r.draws} | ${r.tris}`)};
  const at=async(id,x,z)=>{go(id,x,z);await sleep(2500);$('talk').hidden=true};
  const steps=[['original',{}],['+ hide unseen characters',{chars:1}],['+ skip off-screen props',{chars:1,props:1}],['+ batched ward',{chars:1,props:1,batch:1}],
    ['+ other areas skipped',{chars:1,props:1,batch:1,areas:1}],['+ single depth pass',{chars:1,props:1,batch:1,areas:1,depth:1}]];
  set(steps.at(-1)[1]);
  await at('ward',0,6);while(quiet<60)await sleep(200);
  for(const [n,o] of steps)await run('Market Ward',n,o);
  await at('barley',0,2);for(const [n,o] of [steps[0],steps[1],steps[2],steps[4],steps[5]])await run('Barleyfold',n,o);
  await at('ward',0,6);panel.textContent='Building the stand-in…';
  const b=standIn();while(MODEL_LOADING)await sleep(200);await sleep(1500);
  const show=batched=>{b.orig.forEach(m=>m.visible=!batched);b.batch.forEach(m=>m.visible=batched)};
  const slider=(id,v)=>{const e=$(id);e.min=0;e.value=v};
  for(const [view,dist,pitch,fog] of [['normal view',9,30,0],['landmark view',12,4,260]]){
    slider('dist',dist);slider('pitch',pitch);PERF.fogFar=fog;
    show(false);await run('Stand-in, '+view,'original',steps[0][1]);
    show(true);await run('Stand-in, '+view,'first optimisations',steps[3][1]);await run('Stand-in, '+view,'all optimisations',steps[5][1]);
  }
  const report=rows.join('\n');window.BENCH_REPORT=report;
  panel.textContent='Done. Copy everything below and send it back.';
  const area=Object.assign(document.createElement('textarea'),{value:report,readOnly:true});area.style.cssText='display:block;width:100%;height:40vh;margin:6px 0;font:11px monospace';
  const btn=(label,fn)=>Object.assign(document.createElement('button'),{textContent:label,onclick:fn});
  panel.append(area,btn('Copy results',()=>{area.select();if(navigator.clipboard)navigator.clipboard.writeText(report).catch(()=>document.execCommand('copy'));else document.execCommand('copy')}),btn('Close and reload',()=>location.reload()));
}
if(DEBUG){const menu=[...bar.children].find(e=>e.tagName==='DIV')||bar;
  menu.style.maxHeight='calc(100vh - 130px)';menu.style.overflowY='auto';                          // short landscape phones
  menu.prepend(Object.assign(document.createElement('button'),{textContent:'Debug: performance readout',onclick:()=>perfBox.hidden=!perfBox.hidden}),
    Object.assign(document.createElement('button'),{textContent:'Debug: run benchmark',onclick:()=>benchmark()}));}

// ---------- 5. diagnosis: change one thing at a time in the Market Ward, to find what the frame is spending time on ----------
async function diagnose(seconds=4){
  save=()=>{};
  const panel=document.createElement('div');panel.style.cssText='position:fixed;inset:auto 8px 8px 8px;z-index:20;background:#111e;color:#fff;font:12px monospace;padding:8px;border-radius:8px';
  document.body.append(panel);$('title').hidden=true;S.done=1;go('ward',0,6);await sleep(3000);
  const realDraw=draw,ratio=renderer.getPixelRatio(),samples=rt.samples,storyWas=story;let drawMs=[];
  const timed=()=>{const t=performance.now();realDraw();drawMs.push(performance.now()-t)};
  const res=r=>{renderer.setPixelRatio(r);dispatchEvent(new Event('resize'))},aa=n=>{rt.samples=n;rt.dispose()};
  const rows=[`Window ${innerWidth}x${innerHeight}, pixel ratio ${ratio}`,'test | fps | script ms | of which drawing ms | full frame ms'];
  const tests=[['as it is',()=>{}],['resolution: 1x',()=>res(1)],['resolution: 0.6x',()=>res(.6)],['no anti-aliasing',()=>aa(0)],
    ['no storybook filter',()=>{story=false}],['game logic only, nothing drawn',()=>{}]];
  for(const [name,apply] of tests){
    res(ratio);aa(samples);story=storyWas;draw=timed;apply();if(name.startsWith('game logic'))draw=()=>{};
    panel.textContent=`Diagnosing: ${name}…`;$('talk').hidden=true;drawMs=[];
    const r=await measure(seconds),d=drawMs.slice().sort((a,b)=>a-b);
    rows.push(`${name} | ${r.fps.toFixed(0)} | ${r.cpu.toFixed(1)} | ${d.length?d[d.length>>1].toFixed(1):'0'} | ${r.frame.toFixed(1)}`);
  }
  draw=realDraw;res(ratio);aa(samples);story=storyWas;
  const report=rows.join('\n');window.DIAG_REPORT=report;panel.textContent='Done. Copy everything below and send it back.';
  const area=Object.assign(document.createElement('textarea'),{value:report,readOnly:true});area.style.cssText='display:block;width:100%;height:30vh;margin:6px 0;font:11px monospace';
  panel.append(area,Object.assign(document.createElement('button'),{textContent:'Close and reload',onclick:()=>location.reload()}));
}
if(DEBUG){const menu=[...bar.children].find(e=>e.tagName==='DIV')||bar;
  menu.prepend(Object.assign(document.createElement('button'),{textContent:'Debug: diagnose frame rate',onclick:()=>diagnose()}));}
