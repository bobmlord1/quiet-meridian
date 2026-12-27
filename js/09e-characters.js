// ---- animated character models: they replace the stand-in figures ----
// A model is painted with the storybook material, outlined, put on the "characters" layer and animated by distance walked
// (the walk clip, or the run clip when moving fast). Standing still, the legs and hips go to the rest pose.
const MODELS=[];
// the height of the skinned body as it will actually be drawn (bone scales included), in the model's own units
function posedHeight(model){
  model.updateMatrixWorld(true);const box=new T.Box3(),v=new T.Vector3();
  model.traverse(o=>{if(!o.isSkinnedMesh)return;o.skeleton.update();const pa=o.geometry.attributes.position;
    for(let i=0;i<pa.count;i+=4){v.fromBufferAttribute(pa,i);o.boneTransform(i,v);v.applyMatrix4(o.matrixWorld);box.expandByPoint(v)}});
  return box.max.y-box.min.y;
}
function attachCharacter(q,label,modelName,opts={}){
  MODEL_LOADING++;
  modelGltf(modelName).then(gltf=>{
    MODEL_LOADING--;
    if(!gltf)return;
    const cfg=MODEL_CONFIG[modelName]||{},meta=MODEL_META[modelName]||{},height=heightOf(modelName);
    if(!height){console.warn(modelName+' is missing from HEIGHT_CHART in data/model-config.js');return}
    const model=T.SkeletonUtils.clone(gltf.scene);
    let skel=null;model.traverse(o=>{if(o.isSkinnedMesh)skel=o.skeleton});
    const rest=new Map();if(skel)skel.bones.forEach(b=>rest.set(b,{q:b.quaternion.clone(),p:b.position.clone()}));
    const k=height/Math.max(.1,posedHeight(model));                                 // measure the posed body: some rigs carry a 0.01 armature scale
    dressMeshes(model,.02,opts.tint);
    model.scale.multiplyScalar(k);
    if(opts.look){
      model.traverse(o=>{if(o.isSkinnedMesh&&o.material!==inkMat&&o.material.map)o.material.map=repaint(o,o.material.map,opts.look,modelName+opts.look.coat+'-'+opts.look.hair)});
      const [w,h]=opts.look.build;model.scale.x*=w;model.scale.z*=w;model.scale.y*=h;
    }model.traverse(o=>o.layers.set(1));
    q.g.scale.setScalar(1);                                                        // the stand-in child figure is drawn small; the model has its own height
    q.g.children.forEach(c=>{if(c.material!==shadowMat&&!c.isSprite&&!c.userData.keep)c.visible=false});
    q.g.add(model);
    q.g.children.forEach(c=>{if(c.isSprite)c.position.y=height+.4});                  // name plaque sits just above the head
    const mixer=new T.AnimationMixer(model),find=n=>gltf.animations.find(a=>new RegExp(n,'i').test(a.name));
    const make=c=>{if(!c)return null;const a=mixer.clipAction(c);a.play();a.paused=true;a.enabled=false;return {a,dur:c.duration}};
    const walk=make(find('walk')||gltf.animations[0]),run=make(find('run'));
    if(walk)MODELS.push({q,obj:model,name:label,mixer,walk,run,skel,rest,idle:meta.idle||0,last:0,lastT:performance.now(),isHero:q===hero,base:null});
  });
}
for(const name in CHARACTER_MODELS){
  const targets=name==='Ilyra'?[hero]:[hero,kael,sive,vessa,...townFolk,...citizens].filter(q=>q.name===name);
  for(const q of targets)attachCharacter(q,name,CHARACTER_MODELS[name]);
}
// everyone without a model of their own shares the townsfolk models, in their own colours and build
PEOPLE.filter(q=>q!==hero&&!CHARACTER_MODELS[q.name]).forEach((q,i)=>{
  const model=q.child?'npc_child':(q.name?TOWNSWOMEN.includes(q.name):i%2)?'npc_female':'npc_generic';
  const build=[[1,1],[1.08,.97],[.93,1.03],[1.04,1.02],[.96,.96]][i%5];
  attachCharacter(q,q.name||'citizen',model,{look:{coat:q.coat,hair:q.hair,build}});
});
PENDING_MODELS.forEach(([g,name,opts])=>{useModel(g,name,opts||{});if(opts&&opts.blk)block.push(opts.blk)});PENDING_MODELS.length=0;

// every character in the chart, side by side next to the player, labelled with its height
let lineup=null;
function toggleLineup(){
  if(lineup){for(const q of lineup){scene.remove(q.g);for(let i=MODELS.length-1;i>=0;i--)if(MODELS[i].q===q)MODELS.splice(i,1)}lineup=null;return}
  const p=hero.g.position,names=Object.keys(HEIGHT_CHART);
  lineup=names.map((n,i)=>{const q=person(p.x+(i-(names.length-1)/2)*1.5,0,p.z+2,0x888888,0x444444,n.replace('npc_','')+' '+heightOf(n).toFixed(2));
    attachCharacter(q,'lineup',n);return q});
}
if(DEBUG)bar.append(Object.assign(document.createElement('button'),{textContent:'Debug: height lineup',onclick:toggleLineup}));

function charTick(){
  const tt=performance.now()/1000,now=performance.now();
  for(const m of MODELS){
    if(m.hidden){m.last=m.q.ph||0;m.lastT=now;continue}          // unseen: no animation work
    const ph=m.isHero?step:(m.q.ph||0),dt=Math.max(.001,(now-m.lastT)/1000);m.lastT=now;
    const moving=m.isHero?step>0:ph!==m.last,rate=Math.abs(ph-m.last)/dt;m.last=ph;
    const k=m.isHero?3.5:3.8,isRun=moving&&m.run&&rate>20,use=isRun?m.run:m.walk;
    for(const c of [m.walk,m.run])if(c)c.a.enabled=(c===use);
    use.a.time=moving?(ph/(k*(isRun?4.2:3))*use.dur)%use.dur:m.idle;               // one stride per ~3 m walked (4.2 m running)
    m.mixer.update(0);
    if(moving){m.base=null;continue}
    if(!m.skel)continue;
    // Standing. The mixer only rewrites a bone when the clip value changes, so the idle sway is set from a stored base pose
    // every frame, never added on top of the bone's current rotation (that made the head and torso spin).
    if(!m.base){m.base=new Map();for(const b of m.skel.bones)if(/(Spine1?|Head)$/.test(b.name))m.base.set(b,b.quaternion.clone())}
    for(const b of m.skel.bones){
      if(/(UpLeg|Leg|Foot|ToeBase|Hips)$/.test(b.name)){const r=m.rest.get(b);b.quaternion.copy(r.q);if(/Hips$/.test(b.name))b.position.copy(r.p)}
      const q=m.base.get(b);if(!q)continue;
      b.quaternion.copy(q);
      if(/Spine1?$/.test(b.name))b.rotateX(Math.sin(tt*1.7)*.01);
      else{b.rotateY(Math.sin(tt*.6)*.035);b.rotateX(Math.sin(tt*1.1)*.01)}
    }
  }
}
