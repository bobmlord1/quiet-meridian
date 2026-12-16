// ---- real character models (glb): they replace the stand-in figures of the same name ----
// A model is converted to the storybook material, outlined, put on the "characters" layer and animated by distance walked.
const MODELS=[];
function loadCharacter(b64,onReady){
  if(!T.GLTFLoader){console.warn('GLTFLoader missing; keeping the stand-in characters');return}
  const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
  new T.GLTFLoader().parse(bytes.buffer,'',onReady,e=>console.warn('character failed to load',e));
}
function dressModel(model,height,outline){
  const meshes=[];model.traverse(o=>{if(o.isMesh||o.isSkinnedMesh)meshes.push(o)});   // collect first: adding outline shells while walking the tree would never end
  meshes.forEach(o=>{
    const map=o.material&&o.material.map;if(map)map.encoding=T.LinearEncoding;       // keep the painted colors exactly as authored
    o.material=Object.assign(new T.MeshToonMaterial({map,gradientMap:ramp,color:0xffffff}),{onBeforeCompile:sketch});
    o.frustumCulled=false;
    if(o.isSkinnedMesh){const h=new T.SkinnedMesh(hull(o.geometry,outline),inkMat);h.bind(o.skeleton,o.bindMatrix);h.frustumCulled=false;o.add(h)}
  });
  const box=new T.Box3().setFromObject(model),k=height/Math.max(.1,box.max.y-box.min.y);
  model.scale.multiplyScalar(k);
  model.traverse(o=>o.layers.set(1));
}
function attachModel(q,name,opt){
  loadCharacter(opt.glb,gltf=>{
    const model=gltf.scene,height=opt.height||1.9;
    let skel=null;model.traverse(o=>{if(o.isSkinnedMesh)skel=o.skeleton});
    const rest=new Map();if(skel)skel.bones.forEach(b=>rest.set(b,{q:b.quaternion.clone(),p:b.position.clone()}));
    dressModel(model,height,opt.outline||.02);
    q.g.children.forEach(c=>{if(c.material!==shadowMat&&!c.isSprite)c.visible=false});   // hide the stand-in; keep the shadow and name tag
    q.g.add(model);
    const clip=gltf.animations[0];
    if(clip){const mixer=new T.AnimationMixer(model),action=mixer.clipAction(clip);action.play();action.paused=true;
      MODELS.push({q,name,mixer,action,dur:clip.duration,skel,rest,idle:opt.idle||0,last:0,isHero:q===hero})}
  });
}
for(const name in CHARACTER_MODELS){
  const targets=name==='Ilyra'?[hero]:[hero,kael,sive,vessa,...townFolk,...citizens].filter(q=>q.name===name);
  for(const q of targets)attachModel(q,name,CHARACTER_MODELS[name]);
}
function charTick(){
  for(const m of MODELS){
    const ph=m.isHero?step:(m.q.ph||0),moving=ph!==m.last;m.last=ph;
    m.action.time=moving?(ph/((m.isHero?3.5:3.8)*3)*m.dur)%m.dur:m.idle;      // one stride cycle per ~3 m walked
    m.mixer.update(0);
    if(!moving&&m.skel)for(const b of m.skel.bones){                          // standing: legs and hips go back to the rest pose
      if(/(UpLeg|Leg|Foot|ToeBase|Hips)$/.test(b.name)){const r=m.rest.get(b);b.quaternion.copy(r.q);if(/Hips$/.test(b.name))b.position.copy(r.p)}
    }
  }
}
