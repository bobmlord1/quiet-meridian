// ---- map editor: press F2 in the city ----
// Click to select, drag to move. Keys: WASD pan, Q/E rotate, R/F size, C copy, Delete remove.
let editing=false,sel=null,edHelper=null,edDrag=null;
// editor view: a zoomed-out, nearly top-down camera, smoothed in and out of the normal game camera
let edDist=40,edTop=true,cd=null,ca=null;
const edPitch=()=>edTop?86:55;
const edZoom=k=>{edDist=Math.max(10,Math.min(70,edDist*k))};
function camBlend(d,a,dt){
  let td=editing?edDist:d,ta=editing?edPitch():a;
  const h=hero.g.position;
  if(!editing&&areaAtZ(h.z)=='upper'){                    // step back near the Castellan's Hall so more of it fits on screen
    const t=Math.min(1,Math.max(0,(3-(h.z-AREAS.upper.z0))/8))*Math.min(1,Math.max(0,(11-Math.abs(h.x))/4));
    td+=8*t;ta-=16*t;
  }
  if(cd===null){cd=td;ca=ta}
  const k=1-Math.exp(-6*dt);cd+=(td-cd)*k;ca+=(ta-ca)*k;return [cd,ca];
}
const edCam=new T.Vector3(),edRay=new T.Raycaster(),edPt=new T.Vector2(),edPlane=new T.Plane(new T.Vector3(0,1,0),0);
const EXPORT_KEYS=['type','x','z','rot','s','w','d','h','wall','roof','rh','ridgeZ','face','col','model'],HEX_KEYS=['wall','roof','col'];
const WALLS=[0xcbbfa6,0xb7ab94,0xa89f8f,0xc2b08a,0xb19b82,0xd6c9ae,0x9d9283],ROOFS=[0x7a5a48,0x6b6f76,0x7d6a50,0x8a6048,0x5f646e,0x66704f,0x7a4a3a];
const NEW_PROP={house:{w:4.5,d:4.5,h:2.6,wall:0xcbbfa6,roof:0x7a5a48,rh:1.4,ridgeZ:false,face:0},stall:{col:0x9a5446},barrel:{},crate:{},tree:{},lamp:{},rock:{}};
const clean=p=>{const o={};for(const k of EXPORT_KEYS)if(p[k]!==undefined)o[k]=p[k];return o};
const curA=()=>areaAtZ(hero.g.position.z),zz=()=>AREAS[curA()].z0,hb=()=>AREAS[curA()].half,props=()=>PROPS[curA()]||(PROPS[curA()]=LAY[curA()]=[]);
function layoutText(){
  const f=p=>'{'+EXPORT_KEYS.filter(k=>p[k]!==undefined).map(k=>k+':'+(HEX_KEYS.includes(k)?'0x'+p[k].toString(16).padStart(6,'0'):typeof p[k]=='number'?+p[k].toFixed(3):JSON.stringify(p[k]))).join(',')+'}';
  return '// Saved by the map editor. x and z are metres from the area centre, rot is in radians, colors are hex.\n// Replace data/layouts.js with the editor\u2019s Save layout output to keep your edits.\nconst LAYOUTS={\n'+Object.keys(PROPS).map(a=>' '+a+':[\n'+PROPS[a].map(p=>'  '+f(p)).join(',\n')+'\n ]').join(',\n')+'\n};\n';
}
const autosave=()=>{try{localStorage.setItem('qm-edits-v2',JSON.stringify(Object.fromEntries(Object.keys(PROPS).map(a=>[a,PROPS[a].map(clean)]))))}catch(e){}};

const edBox=document.createElement('div');
edBox.style.cssText='position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));width:270px;max-height:62%;overflow:auto;background:rgba(35,39,54,.96);border-radius:10px;padding:10px;z-index:3;font-size:14px';
edBox.hidden=true;document.body.append(edBox);
const mk2=(label,fn,parent)=>{const b=Object.assign(document.createElement('button'),{textContent:label,onclick:e=>{fn();e.target.blur()}});b.style.cssText='padding:4px 8px;margin:2px;font-size:13px';parent.append(b);return b};
const row=t=>{const d=document.createElement('div');d.style.margin='6px 0';if(t)d.innerHTML=t;edBox.append(d);return d};
row('<b style="color:var(--amber)">Map editor</b> <small id="edsrc"></small>');
const rAdd=row('Add at the view centre:');Object.keys(NEW_PROP).forEach(t=>mk2(t,()=>edAdd(t),rAdd));
const rMod=row('Models:');Object.keys(MODEL_CONFIG).filter(n=>MODEL_CONFIG[n].kind=='prop').forEach(n=>mk2(n,()=>edAddModel(n),rMod));
const edInfo=row('Click an object to select it.');
const rAct=row();
[['Turn \u21b6 (Q)',()=>edDo(p=>p.rot=(p.rot||0)-Math.PI/12)],['Turn \u21b7 (E)',()=>edDo(p=>p.rot=(p.rot||0)+Math.PI/12)],['Bigger (R)',()=>edDo(p=>p.s=Math.min(3,(p.s||1)*1.1))],['Smaller (F)',()=>edDo(p=>p.s=Math.max(.4,(p.s||1)/1.1))],['Copy (C)',()=>edCopy()],['Delete (X)',()=>edDelete()],['Hero here',()=>{if(sel){hero.g.position.set(sel.x,0,zz()+sel.z+2)}}]].forEach(([l,f])=>mk2(l,f,rAct));
const rHouse=row();
[['Wider',p=>p.w+=.5],['Narrower',p=>p.w=Math.max(2,p.w-.5)],['Deeper',p=>p.d+=.5],['Shallower',p=>p.d=Math.max(2,p.d-.5)],['Taller',p=>p.h+=.3],['Shorter',p=>p.h=Math.max(1,p.h-.3)],['Wall color',p=>p.wall=WALLS[(WALLS.indexOf(p.wall)+1)%WALLS.length]],['Roof color',p=>p.roof=ROOFS[(ROOFS.indexOf(p.roof)+1)%ROOFS.length]],['Flip ridge',p=>p.ridgeZ=!p.ridgeZ],['Windows',p=>p.face=p.face==1?-1:p.face==-1?0:1]].forEach(([l,f])=>mk2(l,()=>edDo(f,true),rHouse));
const rView=row('View:');
mk2('Zoom in (+)',()=>edZoom(.8),rView);mk2('Zoom out (\u2212)',()=>edZoom(1.25),rView);
mk2('Top-down / angled (T)',()=>{edTop=!edTop},rView);mk2('Whole town',()=>{edDist=40;edCam.set(0,1.2,zz())},rView);
const rSave=row();
const edOut=document.createElement('textarea');edOut.rows=7;edOut.style.cssText='width:100%;box-sizing:border-box;font:11px monospace';edOut.hidden=true;
mk2('Save layout',()=>{edOut.value=layoutText();edOut.hidden=false;rOut.hidden=false;autosave()},rSave);
mk2('Close (F2)',()=>toggleEditor(),rSave);
const rOut=row();rOut.hidden=true;rOut.append(edOut);
mk2('Copy',()=>{copyText(edOut.value);toast('Layout copied')},rOut);
mk2('Download',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([edOut.value]));a.download='layouts.js';a.click()},rOut);
let resetArmed=false;
mk2('Discard my edits',function(){const b=rOut.lastChild;if(!resetArmed){resetArmed=true;toast('Press again to discard edits and reload');return}try{localStorage.removeItem('qm-ward-edits')}catch(e){}location.reload()},rSave);
row('<small>WASD pan, wheel or +/\u2212 zoom, T tilts the view, drag to move (Alt = no snapping). Edits autosave in this browser. Save layout, then replace data/layouts.js to keep them in the project.</small>');

function edSelect(p){
  sel=p;if(edHelper){scene.remove(edHelper);edHelper=null}
  if(p){edHelper=new T.BoxHelper(p.obj,0xffd166);edHelper.layers.set(1);scene.add(edHelper)}
  edRefresh();
}
function edRefresh(){
  $('edsrc')&&($('edsrc').textContent='('+laySource+') '+AREAS[curA()].name);
  edInfo.textContent=sel?sel.type+'  x '+sel.x.toFixed(2)+'  z '+sel.z.toFixed(2)+'  turn '+Math.round((sel.rot||0)*180/Math.PI)+'\u00b0  size '+(sel.s||1).toFixed(2):'Click an object to select it.';
  rHouse.hidden=!(sel&&sel.type=='house');
}
function edDo(fn,rebuild){if(!sel)return;fn(sel);if(rebuild){rebuildProp(sel);edSelect(sel)}else placeProp(sel);autosave();edRefresh()}
function edAdd(t){
  const p=Object.assign({type:t,x:Math.round(edCam.x*4)/4,z:Math.round((edCam.z-zz())*4)/4,rot:0,s:1},NEW_PROP[t]);
  props().push(p);buildProp(p,curA());edSelect(p);autosave();
}
function edAddModel(n){const p={type:'model',model:n,x:Math.round(edCam.x*4)/4,z:Math.round((edCam.z-zz())*4)/4,rot:0,s:1};props().push(p);buildProp(p,curA());edSelect(p);autosave()}
function edCopy(){if(!sel)return;const p=Object.assign({},clean(sel),{x:sel.x+1,z:sel.z+1});props().push(p);buildProp(p,curA());edSelect(p);autosave()}
function edDelete(){if(!sel)return;removeProp(sel);edSelect(null);autosave()}

function edPoint(e){const r=cv.getBoundingClientRect();edPt.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);edRay.setFromCamera(edPt,camera)}
function edGround(e){edPoint(e);const v=new T.Vector3();return edRay.ray.intersectPlane(edPlane,v)?v:null}
function edPick(e){
  edPoint(e);const hits=edRay.intersectObjects(props().map(p=>p.obj),true).filter(h=>h.object.material!==shadowMat);
  if(!hits.length)return null;let o=hits[0].object;while(o&&!o.userData.prop)o=o.parent;return o?o.userData.prop:null;
}
cv.addEventListener('pointerdown',e=>{
  if(!editing)return;e.stopImmediatePropagation();
  const p=edPick(e);edSelect(p);
  if(p){const g=edGround(e);if(g)edDrag={dx:g.x-p.x,dz:g.z-(zz()+p.z)};cv.setPointerCapture(e.pointerId)}
},true);
cv.addEventListener('pointermove',e=>{
  if(!editing||!edDrag||!sel)return;const g=edGround(e);if(!g)return;
  let x=g.x-edDrag.dx,z=g.z-edDrag.dz-zz();if(!e.altKey){x=Math.round(x*4)/4;z=Math.round(z*4)/4}
  sel.x=Math.max(-hb()[0]-4,Math.min(hb()[0]+4,x));sel.z=Math.max(-hb()[1]-4,Math.min(hb()[1]+4,z));placeProp(sel);edRefresh();
},true);
cv.addEventListener('pointerup',()=>{if(edDrag){edDrag=null;autosave()}},true);
cv.addEventListener('wheel',e=>{if(!editing)return;e.preventDefault();edZoom(Math.exp(e.deltaY*.0015))},{passive:false});

function toggleEditor(){
  if(!editing){
    if(curA()=='camp'){toast('The editor works in the city areas. Use Debug: city first.');return}
    edCam.set(hero.g.position.x,1.2,hero.g.position.z);edDist=40;edTop=true;editing=true;edBox.hidden=false;edRefresh();
  }else{editing=false;edBox.hidden=true;edSelect(null)}
}
addEventListener('keydown',e=>{
  if(e.code=='F2'){e.preventDefault();toggleEditor();return}
  if(!editing||e.target.tagName=='TEXTAREA'||e.target.tagName=='INPUT')return;
  if(e.repeat&&e.code!='KeyQ'&&e.code!='KeyE')return;
  if(e.code=='KeyQ')edDo(p=>p.rot=(p.rot||0)-Math.PI/12);
  else if(e.code=='KeyE')edDo(p=>p.rot=(p.rot||0)+Math.PI/12);
  else if(e.code=='KeyR')edDo(p=>p.s=Math.min(3,(p.s||1)*1.1));
  else if(e.code=='KeyF')edDo(p=>p.s=Math.max(.4,(p.s||1)/1.1));
  else if(e.code=='KeyC')edCopy();
  else if(e.code=='Delete'||e.code=='Backspace'||e.code=='KeyX')edDelete();
  else if(e.code=='Escape')edSelect(null);
  else if(e.code=='Equal'||e.code=='NumpadAdd')edZoom(.8);
  else if(e.code=='Minus'||e.code=='NumpadSubtract')edZoom(1.25);
  else if(e.code=='KeyT')edTop=!edTop;
});
function editorTick(dt){
  if(!editing)return;
  const sp=(keys.ShiftLeft?24:10)*dt*edDist/22;
  edCam.x=Math.max(-hb()[0]-4,Math.min(hb()[0]+4,edCam.x+((keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0))*sp));
  edCam.z=Math.max(zz()-hb()[1]-6,Math.min(zz()+hb()[1]+6,edCam.z+((keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0))*sp));
  if(edHelper&&sel)edHelper.update();
}
if(DEBUG)mk2('Map editor (F2)',toggleEditor,bar);
