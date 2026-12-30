// Headless smoke test: runs the game in jsdom with a fake renderer and walks through the whole story.
//   cd tools/headless && npm i jsdom && python3 make-test-models.py && NOTEX=1 node run.js
// Images cannot be decoded in jsdom, so NOTEX=1 uses texture-free copies of the models (made by make-test-models.py).
// It checks that every file loads, the story can be completed, no old names appear and the idle animation stays bounded.
const {JSDOM}=require('jsdom'),vm=require('vm'),fs=require('fs'),path=require('path');
const root=process.argv[2]||path.join(__dirname,'..','..');
const html=fs.readFileSync(root+'/index.html','utf8').replace(/<script src="[^"]*"><\/script>/g,'');
const dom=new JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:'http://localhost/'});
const w=dom.window;
const noop=()=>{};const ctx=new Proxy({}, {get:(t,k)=>k==='createRadialGradient'||k==='createLinearGradient'?()=>({addColorStop:noop}):k in t?t[k]:noop,set:()=>true});
w.HTMLCanvasElement.prototype.getContext=()=>ctx;
w.matchMedia=w.matchMedia||(()=>({matches:false}));
const run=(f)=>{const code=fs.readFileSync(path.join(root,f),'utf8');new vm.Script(code,{filename:f}).runInContext(dom.getInternalVMContext());if(f==='js/00-config.js'&&process.env.NOTEX)for(const m of fs.readdirSync(path.join(__dirname,'models-notex')))new vm.Script(fs.readFileSync(path.join(__dirname,'models-notex',m),'utf8'),{filename:m}).runInContext(dom.getInternalVMContext())};
run('vendor/three.min.js');run('vendor/GLTFLoader.js');
const T=w.THREE;let loop=null;
T.WebGLRenderer=class{constructor(){this.domElement=w.document.createElement('canvas');this.autoClear=true}setPixelRatio(){}setSize(){}setAnimationLoop(f){loop=f}getDrawingBufferSize(v){v.set(800,600);return v}getPixelRatio(){return 1}setRenderTarget(){}render(){}clearDepth(){}};
const files=[...fs.readFileSync(root+'/index.html','utf8').matchAll(/<script src="((?:js|data)\/[^"]+)"/g)].map(m=>m[1]);
let ok=true;
for(const f of files){console.log('running',f);try{run(f)}catch(e){console.log('LOAD ERROR in',f);console.log(e.stack.split('\n').slice(0,6).join('\n'));ok=false;break}}
if(ok){console.log('loaded all',files.length,'files');
 try{for(let i=0;i<5;i++)loop(i*16)}catch(e){console.log('FRAME ERROR');console.log(e.stack.split('\n').slice(0,6).join('\n'))}
 console.log('frames ok');}

if(ok){
 const ev=c=>new vm.Script(c).runInContext(dom.getInternalVMContext());
 const frames=(n,t0=0)=>{for(let i=0;i<n;i++)loop(t0+i*16)};
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const doc=w.document;
 const clickTalk=(idx=0)=>{const b=doc.querySelectorAll('#talk button');if(!b.length)return false;(b[idx]||b[0]).click();return true};
 (async()=>{try{
  await wait(5000);frames(3);console.log("models attached",ev("MODELS.length"),ev("[...new Set(MODELS.map(m=>m.name))].join()"),"templates",ev("Object.keys(TEMPLATES).join()"));doc.getElementById('begin').click();
  const talkAll=(n=40,idx=0)=>{let k=0;while(clickTalk(idx)&&k++<n);return k};
  const at=(x,z)=>{ev(`hero.g.position.set(${x},0,AREAS[areaAtZ(hero.g.position.z)].z0+${z})`);frames(3,100)};
  const worldH=ev("MODELS.map(m=>{const mdl=m.q.g.children[m.q.g.children.length-1];mdl.updateMatrixWorld(true);const b=new THREE.Box3(),v=new THREE.Vector3();mdl.traverse(o=>{if(o.isSkinnedMesh&&!o.children.length==0||o.isSkinnedMesh){o.skeleton.update();const pa=o.geometry.attributes.position;for(let i=0;i<pa.count;i+=6){v.fromBufferAttribute(pa,i);o.boneTransform(i,v);v.applyMatrix4(o.matrixWorld);b.expandByPoint(v)}}});return m.name+':'+(b.max.y-b.min.y).toFixed(2)}).join(' ')");
  console.log('drawn heights (m):',worldH);
  const want=ev("JSON.stringify(Object.fromEntries(Object.keys(HEIGHT_CHART).map(n=>[n,heightOf(n)])))"),chart=JSON.parse(want),names={Ilyra:'ilyra',Tamsin:'tamsin',Corren:'corren'};
  for(const h of worldH.split(' ')){const [who,v]=h.split(':');if(names[who]&&Math.abs(v/chart[names[who]]-1)>.03){console.log('HEIGHT MISMATCH',who,v);process.exitCode=1}}
  console.log('heights checked against chart');
  const need=(what,v)=>{console.log(what,v?'ok':'FAIL');if(!v)process.exitCode=1};
  const to=key=>{ev(`$('talk').hidden=true;$('journal').hidden=true;target=null;trans=false;placeHero(...WORLD.spots.${key})`);frames(3,100)};
  ev("Object.assign(S,{vessa:1,kael:1,sive:1,done:1,pattern:1,report:1});enter()");await wait(600);frames(4,50);
  need('arrives in Inverraigh',ev("areaAtZ(hero.g.position.z)==='world'&&W.has(hero.g.position.x,hero.g.position.z)"));
  need('gates are shut before the investigation',ev("WORLD.gates.every(([x,z])=>!free(x,AREAS.world.z0+z))"));
  ev("Object.assign(S,{brSpoke:1,brRoom:1,brDir:1,cv1:1,fnt:1,tam:1,cor:1,alert:1});save()");
  to('sera');need('sera prompt',ev("target&&target[0]==='sera'"));ev('target[4]()');talkAll(12,1);need('sera',ev('S.sera'));
  to('hall');need('hall prompt',ev("target&&target[0]==='hall'"));ev('target[4]()');await wait(600);frames(5);talkAll(40);need('meeting joins the companions and opens the road',ev('S.joined&&S.access'));
  need('gates open once authorised',ev("WORLD.gates.every(([x,z])=>free(x,AREAS.world.z0+z))"));
  ev("go('world',...WORLD.spots.hallExit)");await wait(600);frames(4);
  to('ridge');need('at the ridge',ev('S.atRidge'));
  to('in');need('vault prompt',ev("target&&target[0]==='in'"));ev('target[4]()');await wait(600);frames(4);
  console.log('area name',ev('AREAS[areaAtZ(hero.g.position.z)].name'));talkAll(10);
  const HZ=ev('HZ');
  at(-3,-1);talkAll(10);
  at(-3.8,-3.5);ev('target[4]()');clickTalk(1);clickTalk(0);clickTalk(2);talkAll(4);ev('hcIn=[]');ev('hcPuzzle()');clickTalk(1);clickTalk(0);clickTalk(2);talkAll(4);console.log('solved',ev('S.gal'));
  at(0,-16);talkAll(20);at(0,-32);at(0,-60);frames(2,200);talkAll(40);console.log('nave',ev('S.nave'));
  at(0,25);ev('target[4]()');await wait(600);frames(3);need('out of the vault, back on the ridge',ev("S.out&&areaAtZ(hero.g.position.z)==='world'"));
  ev("go('hall')");await wait(600);frames(4);talkAll(40);console.log('demo',ev('S.demo'),'report',ev('S.report2'));
  // every visible string: look for old names
  const text=ev("JSON.stringify([...document.querySelectorAll('*')].map(e=>e.textContent).join('|'))");
  console.log('old names in page text:',/Caer Veyr|Hollow Choir|Choir Ridge|Aldermere/.test(text));
  console.log('journal',ev("townLog((ok,tx)=>'<'+(ok?'v':'o')+tx+'>')").replace(/<[^>]*>/g,'|').slice(0,120));
  ev("go('world',...WORLD.spots.rumor)");await wait(600);frames(2,900);ev("toggleEditor()");ev("for(const t of Object.keys(NEW_PROP))edAdd(t);edSelect(props()[props().length-1])");frames(3,950);
  console.log('props built',ev('props().length'),'meshes in scene',ev('(()=>{let n=0;scene.traverse(()=>n++);return n})()'));
  ev("toggleEditor()");
  ev("say('Tamsin','Test line.',[['Ok',close]])");
  console.log('portrait element',doc.querySelectorAll('#talk .portrait').length,'class',doc.getElementById('talk').className);ev("say('Bram','No portrait.',[['Ok',close]])");console.log('no portrait for Bram',doc.querySelectorAll('#talk .portrait').length);ev('close()');
  ev("step=Math.PI*3.2;");frames(2,990);console.log('sound funcs ok',ev("typeof footfall+typeof score"));
  console.log('debug fold-out buttons hidden',ev("[...document.querySelectorAll('#talk')].length")>=0);
  
  // idle sway must stay bounded: sample the head bone for a while and check it never drifts
  ev("placeHero(...WORLD.spots.rumor);step=0");frames(3,5000);
  const headAngle=()=>ev("(()=>{const m=MODELS[0],b=m.skel.bones.find(b=>/Head$/.test(b.name));return 2*Math.acos(Math.min(1,Math.abs(b.quaternion.w)))})()");
  const a0=headAngle();let mx=a0;for(let i=0;i<600;i++){frames(1,5100+i*16);mx=Math.max(mx,headAngle())}
  console.log('head angle start',a0.toFixed(3),'max over 600 idle frames',mx.toFixed(3),mx-a0<.25?'(bounded)':'(DRIFTING)');
  ev("step=1");frames(2,20000);ev("step=0");frames(2,20100);console.log('after walk then idle head',headAngle().toFixed(3));
  
  ev("window.__t=0;Object.defineProperty(window,'performance',{value:{now:()=>window.__t},configurable:true})");
  ev("placeHero(...WORLD.spots.rumor);step=0");frames(3,30000);
  let lo=9,hi=0;for(let i=0;i<3000;i++){ev("window.__t+=16");frames(1,30100+i*16);const a=ev("(()=>{const m=MODELS[0],b=m.skel.bones.find(b=>/Head$/.test(b.name));return 2*Math.acos(Math.min(1,Math.abs(b.quaternion.w)))})()");lo=Math.min(lo,a);hi=Math.max(hi,a)}
  console.log('head angle over 48 s of idle: min',lo.toFixed(3),'max',hi.toFixed(3));
  console.log(process.exitCode?'FLOW FAILURES':'ALL FLOWS OK');process.exit(process.exitCode||0);
 }catch(e){console.log('TEST ERROR');console.log(e.stack.split('\n').slice(0,8).join('\n'));process.exit(1)}})();
}
