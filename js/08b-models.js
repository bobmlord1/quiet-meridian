// ---- models: loading, painting and placing the glb files from data/models ----
const MODEL_CACHE={},TEMPLATES={};
let MODEL_LOADING=0;                                   // models asked for and not yet placed
// Read textures as ordinary images. The default loader fetch()es them from blob: addresses, which sandboxed preview pages block.
function gltfLoader(){
  return new T.GLTFLoader().register(parser=>{parser.textureLoader=new T.TextureLoader(parser.options.manager);return {name:'image-textures'}});
}
function modelGltf(name){
  if(MODEL_CACHE[name])return MODEL_CACHE[name];
  return MODEL_CACHE[name]=new Promise(res=>{
    const go=()=>{
      if(!MODEL_DATA[name]){console.warn('no model data for',name);return res(null)}
      const bytes=Uint8Array.from(atob(MODEL_DATA[name]),c=>c.charCodeAt(0));
      gltfLoader().parse(bytes.buffer,'',res,e=>{console.warn('model failed to load',name,e);res(null)});
    };
    if(MODEL_DATA[name])return go();
    const sc=document.createElement('script');sc.src='data/models/'+name+'.js';sc.onload=go;sc.onerror=()=>{console.warn('missing data/models/'+name+'.js');res(null)};document.head.append(sc);
  });
}
// give every mesh in a model the storybook material and an outline shell
function dressMeshes(root,outline,tint){
  const meshes=[];root.traverse(o=>{if(o.isMesh||o.isSkinnedMesh)meshes.push(o)});     // collect first: adding shells while walking the tree would never end
  for(const o of meshes){
    const map=o.material&&o.material.map;if(map)map.encoding=T.LinearEncoding;          // keep the painted colours exactly as authored
    o.material=Object.assign(new T.MeshToonMaterial({map,gradientMap:ramp,color:tint||0xffffff}),{onBeforeCompile:sketch});
    o.frustumCulled=!o.isSkinnedMesh;if(!o.isSkinnedMesh)o.userData.staticModel=true;   // only skinned bounds are unreliable
    if(o.isSkinnedMesh){const h=new T.SkinnedMesh(hull(o.geometry,outline),inkMat);h.bind(o.skeleton,o.bindMatrix);h.frustumCulled=false;o.add(h)}
    else o.add(new T.Mesh(hull(o.geometry,outline),inkMat));
  }
}
const fitScale=(f,size)=>f.w?f.w/size.x:f.h?f.h/size.y:f.max?f.max/Math.max(size.x,size.z):1;
// a static model is painted once; every placement is a cheap clone that shares its geometry and materials
function template(name,gltf){
  if(TEMPLATES[name])return TEMPLATES[name];
  const root=gltf.scene,box=new T.Box3().setFromObject(root),size=box.getSize(new T.Vector3()),c=box.getCenter(new T.Vector3());
  const s0=fitScale((MODEL_CONFIG[name]||{}).fit||{},size);
  dressMeshes(root,.022/s0);
  return TEMPLATES[name]={root,box,size,c};
}
// fill group g with the model once it has loaded; opts: fit, yaw, hide (hide g's built-in shapes), hideList, shadow, onReady
function useModel(g,name,opts={}){
  const cfg=MODEL_CONFIG[name]||{};
  MODEL_LOADING++;
  modelGltf(name).then(gltf=>{
    MODEL_LOADING--;
    if(!gltf)return;
    const t=template(name,gltf),s=fitScale(opts.fit||cfg.fit||{},t.size);
    if(opts.hide)g.children.slice().forEach(c=>{if(c.material!==shadowMat)c.visible=false});
    (opts.hideList||[]).forEach(o=>o.visible=false);
    const wrap=new T.Group(),inst=t.root.clone(true);
    inst.position.set(-t.c.x,-t.box.min.y,-t.c.z);wrap.add(inst);
    wrap.scale.setScalar(s);wrap.rotation.y=(cfg.yaw||0)+(opts.yaw||0);g.add(wrap);
    if(opts.shadow!==false)shadow(0,.03,0,t.size.x*s*.55,t.size.z*s*.55,g);
    if(opts.onReady)opts.onReady(t,s);
  });
}
