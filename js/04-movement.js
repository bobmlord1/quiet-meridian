// movement: walkable rectangles [x1,x2,z1,z2] minus round obstacles [x,z,r]
const walk=[[-9,9,-.3,14],[-1.9,1.9,-10.6,.2],[-4,4,-24.4,-10],[-1.5,1.5,-28.4,-24],[-8,8,-40,-27.6]];
const block=[[1.8,3.5,.4],[4,7.4,.4],[-3.5,4.8,.4],[-3,7,.8],[-6.5,8,1.4],[-6,11.8,1.4],[6.5,10.5,1.4],[4.4,6,.7],[5.6,6,.7],[3.5,2,.6],[-3.4,-14,1],[3.4,-17,1],[-3.4,-21,1],[-1.8,-37.5,1.6],[0,-37.5,1.6],[1.8,-37.5,1.6],[-3.6,-30,.2],[3.6,-30,.2]];
const R=.32, inside=(x,z)=>walk.some(a=>x>=a[0]&&x<=a[1]&&z>=a[2]&&z<=a[3]);
// an area with real terrain sets this to {has(x,z), height(x,z), open(x,z)}; elsewhere the ground is flat rectangles
let terrain=null;
const free=(x,z)=>terrain&&terrain.has(x,z)?terrain.open(x,z):(ready()||z>.35)&&[[R,0],[-R,0],[0,R],[0,-R]].every(d=>inside(x+d[0],z+d[1]))&&!block.some(b=>Math.hypot(x-b[0],z-b[1])<b[2]+R);
const floorY=(z,x=0)=>terrain&&terrain.has(x,z)?terrain.height(x,z):z>0?0:z<-10?-4:z*.4;

const keys={};let drag=null,stick={x:0,y:0};
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code.startsWith('Arrow')&&e.target.tagName!='INPUT')e.preventDefault()});
addEventListener('keyup',e=>keys[e.code]=0);
addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
const cv=renderer.domElement;
cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag)stick={x:(e.clientX-drag.x)/60,y:(e.clientY-drag.y)/60}};
cv.onpointerup=cv.onpointercancel=()=>{drag=null;stick={x:0,y:0}};

const ui=['dist','pitch','fov'].map(id=>document.getElementById(id));
const show=()=>ui.forEach(i=>i.previousElementSibling.value=i.value);ui.forEach(i=>i.oninput=show);show();
const resize=()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()};
addEventListener('resize',resize);resize();

