// ---- dressing: seeded rubble and trees ----
for(const s of [-1,1]){
  for(let z=-11;z>-24;z-=.8)rock(s*(4.1+rnd()*.2),-3.9,z+rnd()*.5,.2+rnd()*.35,rnd()<.5?0x6a6680:0x7d7890);
  for(let z=-28;z>-40;z-=.9)rock(s*(8.1+rnd()*.2),-3.85,z,.3+rnd()*.5,0x57546c);
  for(let z=1;z<11;z+=2.4){const x=s*(10.4+rnd()*.4),h=1.6+rnd();box(.25,.8,.25,0x6e4a35,x,.4,z);add(new T.ConeGeometry(.8,h,6),0x4f8a5b,x,.7+h/2,z,true)}
}
for(let i=0;i<70;i++){const x=rnd()*17-8.5,z=rnd()*12+1;add(new T.OctahedronGeometry(.06),rnd()<.5?0xffe08a:0xf2f0ff,x,.12,z)}
function cloud(n,color,size,x1,w,y1,h,z1,d){
  const a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([x1+rnd()*w,y1+rnd()*h,z1+rnd()*d],i*3);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));
  const pts=new T.Points(g,new T.PointsMaterial({color,size,transparent:true,opacity:.7,depthWrite:false}));pts.layers.set(1);scene.add(pts);
  return rise=>{for(let i=0;i<n;i++){let y=a[i*3+1]+rise;if(y>y1+h)y=y1;if(y<y1)y=y1+h;a[i*3+1]=y}g.attributes.position.needsUpdate=true};
}
const motes=cloud(260,0xd8d0f0,.035,-6,12,-4,3.5,-40,30), embers=cloud(30,0xffb347,.07,-3.3,.6,.4,2,6.7,.6);

// ---- sound, generated in code ----
let au=null,wind,hum,drip=2,muted=false;
try{muted=localStorage.getItem('qm-mute')=='1'}catch(e){}
function startSound(){
  if(au){au.resume();return}
  try{
    au=new AudioContext();
    const buf=au.createBuffer(1,au.sampleRate*3,au.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const src=au.createBufferSource(),low=au.createBiquadFilter();src.buffer=buf;src.loop=true;low.frequency.value=420;
    wind=au.createGain();wind.gain.value=0;src.connect(low).connect(wind).connect(au.destination);src.start();
    const o=au.createOscillator();o.frequency.value=55;hum=au.createGain();hum.gain.value=0;o.connect(hum).connect(au.destination);o.start();
  }catch(e){au=null}
}
addEventListener('pointerdown',startSound);addEventListener('keydown',startSound);
const sb=Object.assign(document.createElement('button'),{style:'position:fixed;right:108px;top:calc(12px + env(safe-area-inset-top,0px))'});
const label=()=>sb.textContent=muted?'Sound off':'Sound on';label();document.body.append(sb);
sb.onclick=()=>{muted=!muted;label();try{localStorage.setItem('qm-mute',muted?'1':'0')}catch(e){}};

function ambience(p,dt,t){
  motes(-dt*.08);embers(dt*.7);
  fire.intensity=.45+Math.sin(t*13)*.06+Math.sin(t*7.3)*.05;
  hero.arms.forEach((a,i)=>a.rotation.x=-hero.legs[i].rotation.x*.7);
  [hero,kael,sive,vessa,...townFolk].forEach((q,i)=>{
    q.body.scale.y=1+Math.sin(t*2+i*1.7)*.025;
    if(i&&!q.follow){const x=p.x-q.g.position.x,z=p.z-q.g.position.z,turn=(Math.hypot(x,z)<3.5?Math.atan2(x,z):0)-q.g.rotation.y;q.g.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*5)}
  });
  if(!au)return;
  const below=p.z<-6,v=muted?0:1,now=au.currentTime;
  wind.gain.setTargetAtTime(v*(hush>0?.1:1)*(below?.008:.07+Math.sin(t*.4)*.025),now,.5);
  hum.gain.setTargetAtTime(v*(below?.04:(areaAtZ(p.z)=='slate'&&p.z<AREAS.slate.z0-4?.02:0)),now,.8);
  if(below&&!muted&&(drip-=dt)<0){
    drip=1.5+Math.random()*4;
    const o=au.createOscillator(),g=au.createGain();o.frequency.setValueAtTime(1300+Math.random()*500,now);o.frequency.exponentialRampToValueAtTime(600,now+.12);
    g.gain.setValueAtTime(.05,now);g.gain.exponentialRampToValueAtTime(.001,now+.25);o.connect(g).connect(au.destination);o.start();o.stop(now+.3);
  }
}

const names=[[-.5,'Expedition Camp'],[-10,'Broken Stair'],[-26,'Dust Gallery'],[-99,'Sealed Chamber']];
const sky=new T.Color(0x8fc9d6),dark=new T.Color(0x232736),look=new T.Vector3(0,1.2,9),aim=new T.Vector3();
