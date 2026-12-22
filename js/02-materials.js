// painted stone for the underground: canvas textures made in code from a fixed seed
function stoneTex(kind){
  const c=document.createElement('canvas');c.width=c.height=512;const k=c.getContext('2d');
  let s={wall:31,floor:57,step:83}[kind];const r=()=>(s=s*16807%2147483647)/2147483647;
  const pal=kind=='floor'?['#78738c','#82809a','#706b86','#8a85a0']:['#8e8998','#9a94a6','#847f92','#a39cae'];
  k.fillStyle=pal[0];k.fillRect(0,0,512,512);
  const rows={wall:6,floor:4,step:1}[kind],rh=512/rows;
  k.strokeStyle='#4f4860';k.lineWidth=4;
  for(let y=0;y<rows;y++){let x=-r()*90;while(x<512){
    const w=kind=='step'?512:(kind=='floor'?110:90)+r()*(kind=='floor'?90:80);
    k.globalAlpha=1;k.fillStyle=pal[(r()*4)|0];k.fillRect(x+2,y*rh+2,w-4,rh-4);
    for(let j=0;j<10;j++){k.globalAlpha=.18;k.fillStyle=pal[(r()*4)|0];k.beginPath();k.ellipse(x+r()*w,y*rh+r()*rh,8+r()*26,6+r()*14,r()*3,0,7);k.fill()}
    k.globalAlpha=.8;k.strokeRect(x+2,y*rh+2,w-4,rh-4);x+=w}}
  for(let i=0;i<70;i++){k.globalAlpha=.35;k.fillStyle=r()<.5?'#5a5470':'#b8b2c4';k.beginPath();k.arc(r()*512,r()*512,1+r()*3,0,7);k.fill()}
  if(kind!='floor')for(let i=0;i<7;i++){k.globalAlpha=.2;k.fillStyle='#7f9a70';k.beginPath();k.ellipse(r()*512,r()*512,14+r()*30,8+r()*14,r()*3,0,7);k.fill()}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t;
}
const stoneMat=(kind,tint)=>{const m=new T.MeshToonMaterial({map:stoneTex(kind),gradientMap:ramp,color:tint||0xffffff});m.onBeforeCompile=sketch;return m};
const wallMat=stoneMat('wall'),stepMat=stoneMat('step'),crackMat=stoneMat('step',0xc8b6ae);
// a box whose texture repeats at a steady size on every face
function tbox(w,h,d,m,x,y,z,o,parent=scene){
  const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv,dm=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let i=0;i<24;i++){const [a,b]=dm[i>>2];uv.setXY(i,uv.getX(i)*a/2.5,uv.getY(i)*b/2.5)}
  const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);parent.add(mesh);
  if(o)mesh.add(new T.Mesh(hull(g),inkMat));return mesh;
}

