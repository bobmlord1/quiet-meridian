// ---- cheap variety for the shared townsfolk models: repaint clothes and hair per person ----
// Each texture pixel is assigned to hair, top or legs by the bone that drives that part of the mesh. Skin is left alone and
// the painted light and shade are kept. One repaint per (model, coat, hair) combination, done once at load.
const REPAINTS=new Map();
const at=(a,i,j)=>j===0?a.getX(i):j===1?a.getY(i):j===2?a.getZ(i):a.getW(i);
function repaint(mesh,map,look,key){
  if(REPAINTS.has(key))return REPAINTS.get(key);
  const img=map&&map.image,geo=mesh.geometry,uv=geo.attributes.uv,joints=geo.attributes.skinIndex,weights=geo.attributes.skinWeight;
  if(!img||!img.width||!uv||!joints)return map;
  const W=img.width,H=img.height,canvas=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
  const out=canvas(),k=out.getContext('2d'),mask=canvas(),m=mask.getContext('2d');k.drawImage(img,0,0);
  const part=i=>{let best=0;for(let j=1;j<4;j++)if(at(weights,i,j)>at(weights,i,best))best=j;
    const n=mesh.skeleton.bones[at(joints,i,best)].name;
    return /head|neck/i.test(n)?0:/spine|chest|shoulder|arm/i.test(n)?1:/hips|leg/i.test(n)&&!/foot|toe/i.test(n)?2:3};
  const idx=geo.index?geo.index.array:[...Array(uv.count).keys()],ids=['#f00','#0f0','#00f','#000'];
  for(let t=0;t<idx.length;t+=3){const v=[idx[t],idx[t+1],idx[t+2]],p=v.map(part),id=p[1]===p[2]?p[1]:p[0];
    m.beginPath();v.forEach((i,n)=>m[n?'lineTo':'moveTo'](uv.getX(i)*W,uv.getY(i)*H));m.closePath();
    m.fillStyle=m.strokeStyle=ids[id];m.lineWidth=2;m.fill();m.stroke()}
  const data=k.getImageData(0,0,W,H),d=data.data,md=m.getImageData(0,0,W,H).data;
  const rgb=c=>[c>>16&255,c>>8&255,c&255],target=[rgb(look.hair),rgb(look.coat),rgb(look.coat).map(v=>v*.55+28)],mean=[150,150,110];
  for(let i=0;i<d.length;i+=4){
    const id=md[i]>200?0:md[i+1]>200?1:md[i+2]>200?2:-1;if(id<0)continue;
    const r=d[i],g=d[i+1],b=d[i+2],max=Math.max(r,g,b),min=Math.min(r,g,b),sat=max?(max-min)/max:0;
    if(r>g&&g>=b&&max>140&&sat>.22&&sat<.72&&(g-b)<(r-b)*.75)continue;                  // skin
    const lum=.3*r+.59*g+.11*b,shade=Math.min(1.35,Math.max(.35,lum/mean[id]));
    const mix=(id===1&&sat<.18&&lum>165)?.3:.9;                                          // shirts and aprons stay pale
    for(let c=0;c<3;c++)d[i+c]=d[i+c]*(1-mix)+Math.min(255,target[id][c]*shade)*mix;
  }
  k.putImageData(data,0,0);
  const tex=new T.CanvasTexture(out);tex.flipY=map.flipY;tex.wrapS=map.wrapS;tex.wrapT=map.wrapT;tex.encoding=T.LinearEncoding;
  REPAINTS.set(key,tex);return tex;
}
