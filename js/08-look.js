// ---- art direction comparison ----
const hemi=scene.children.find(o=>o.isHemisphereLight);
const GRASS=[0x7fae5c,0x94c466,0x6b9c4e,0x4f8a5b], STONE=[0x8d8794,0x7d7786,0x9a93a3,0x8f7f79,0x6c667a,0x77707f,0x77728a,0x58546a,0x696882,0x57546c,0x6a6680,0x7d7890,0x4b475e,0xa39a88,0xa7a3ad];
const LOOKS={
 'Current':{sky:0x8fc9d6,dark:0x232736,hemi:[0xffeedd,0x4a4468,.6],sun:[0xffdca8,.8],ink:0x231f2e,mag:0x6fe0d0,warm:0xffc865,sat:1,lit:0},
 'A Lantern':{g:0x4f6a57,s:0x7a7f9e,sky:0x2f3b5c,dark:0x1c2036,hemi:[0xaab4ff,0x2e2450,.55],sun:[0xffb870,.85],ink:0x1a1730,mag:0x5fe0cf,warm:0xf0a64a,sat:1.05,lit:0},
 'B Storybook':{g:0x7fbf5a,s:0xa9a3bd,sky:0x9bd7e0,dark:0x2b2a45,hemi:[0xf4fbff,0x7a6aa0,.65],sun:[0xfff0c0,.8],ink:0x2a2338,mag:0x4fd8c4,warm:0xffd166,sat:1.2,lit:.04},
 'C Fresco':{g:0x8ba56f,s:0xaaa299,sky:0xc9d2c9,dark:0x302d33,hemi:[0xf4f3ee,0x625863,.6],sun:[0xffeace,.72],ink:0x332a2e,mag:0x4aa8a0,warm:0xdd9448,sat:.82,lit:0}
};
const lum=c=>c.r*.3+c.g*.6+c.b*.1;
function paint(name){
 const L=LOOKS[name]||LOOKS.Current;
 for(const key in mats){
  const hex=+key,c=mats[key].color.setHex(hex);
  const base=GRASS.includes(hex)?[L.g,0x7fae5c]:STONE.includes(hex)?[L.s,0x8d8794]:null;
  if(base&&base[0]){const k=lum(c)/lum(new T.Color(base[1]));c.setHex(base[0]).multiplyScalar(k)}
  else if(hex==0xffc865)c.setHex(L.warm);
  else{const h={};c.getHSL(h);c.setHSL(h.h,Math.min(1,h.s*L.sat),Math.min(1,h.l+L.lit))}
 }
 sky.setHex(L.sky);dark.setHex(L.dark);
 hemi.color.setHex(L.hemi[0]);hemi.groundColor.setHex(L.hemi[1]);hemi.intensity=L.hemi[2];
 sun.color.setHex(L.sun[0]);sun.intensity=L.sun[1];
 inkMat.color.setHex(L.ink);glowMat.color.setHex(L.mag);glow.color.setHex(L.mag);
 fire.color.setHex(L.warm);flame.material.color.setHex(L.warm);
 bar.querySelectorAll('button').forEach(b=>{const on=b.textContent==name;b.style.background=on?'var(--amber)':'';b.style.color=on?'#232736':''});
}
const bar=Object.assign(document.createElement('div'),{style:'position:fixed;left:16px;top:calc(52px + env(safe-area-inset-top,0px));display:flex;flex-direction:column;gap:4px;align-items:start'});
document.body.append(bar);
paint('C Fresco');

// ---- cel shading experiment: two firm bands of light and shadow, no screen filter ----
const softRamp=Uint8Array.from(ramp.image.data),celRamp=Uint8Array.from([112,108,128,255,122,118,136,255,255,255,255,255]);
let cel=false;try{cel=localStorage.getItem('qm-cel')=='1'}catch(e){}
const celBtn=document.createElement('button');bar.append(celBtn);
function setCel(on){cel=on;ramp.image.data.set(on?celRamp:softRamp);ramp.needsUpdate=true;celBtn.textContent=on?'Cel shading: on (V)':'Cel shading: off (V)';
  try{localStorage.setItem('qm-cel',on?'1':'0')}catch(e){}}
celBtn.onclick=()=>{setCel(!cel);celBtn.blur()};
addEventListener('keydown',e=>{if(e.code=='KeyV'&&!e.repeat)setCel(!cel)});
setCel(cel);

// ---- storybook shader experiment ----
// 24-bit depth: the default for this kind of target is 16-bit, which makes flat layers (painted floors) flicker at a distance
const rt=new T.WebGLRenderTarget(1,1,{samples:4,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)});
camera.near=.5;camera.updateProjectionMatrix();
const post=new T.ShaderMaterial({
 extensions:{fragDepth:true},depthFunc:T.AlwaysDepth,                        // the filter also copies the world's depth to the screen
 uniforms:{depthMap:{value:rt.depthTexture},map:{value:rt.texture},px:{value:new T.Vector2()},pr:{value:1},wob:TUNE_U.wobble,edge:TUNE_U.edge,can:TUNE_U.canvas,frm:TUNE_U.frame},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 uniform sampler2D map;uniform highp sampler2D depthMap;uniform vec2 px;uniform float pr;uniform float wob,edge,can,frm;varying vec2 v;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float L(vec3 c){return dot(c,vec3(.3,.6,.1));}
 vec3 at(vec2 u,float x,float y){return texture2D(map,u+vec2(x,y)*px).rgb;}
 void main(){
  vec2 q=gl_FragCoord.xy/pr;
  vec2 u=v+(vec2(n(q/13.),n(q/13.+9.))-.5)*px*wob;                   // wobbly, hand-drawn edges
  vec3 c=(at(u,0.,0.)*2.+at(u,1.5,.5)+at(u,-.5,1.5)+at(u,-1.5,-.5)+at(u,.5,-1.5))/6.; // soft wash
  float e=abs(L(at(u,1.,1.))-L(at(u,-1.,-1.)))+abs(L(at(u,1.,-1.))-L(at(u,-1.,1.)));
  float l=L(c);
  vec3 ink=vec3(.24,.17,.15),paper=vec3(.96,.93,.85);
  vec3 col=c*.98+paper*.02;
  col=mix(col,col*col*(3.-2.*col),.35);                             // richer darks, creamy lights
  col*=.98+.04*n(q/90.);                                             // very faint pigment variation
  // sel-out: only left and lower silhouettes, tinted from whatever sits behind them
  float d0=texture2D(map,u).a;
  vec4 sa=texture2D(map,u+vec2(-1.8,0.)*px),sb=texture2D(map,u+vec2(0.,-1.8)*px);
  float near=1.-smoothstep(.2,.3,d0);
  col=mix(col,sa.rgb*.4,smoothstep(.007,.015,sa.a-d0)*edge*near);
  col=mix(col,sb.rgb*.4,smoothstep(.007,.015,sb.a-d0)*edge*near);
  col*=.985+.025*h(floor(q));                                          // paper grain
  // canvas: a woven grain everywhere, with the paint breaking up raggedly at the frame
  vec2 f=abs(v-.5)*2.;
  float d=pow(pow(f.x,6.)+pow(f.y,6.),1./6.)+(n(q/38.)-.5)*.13+(n(q/11.)-.5)*.06+(n(vec2(q.x/3.,q.y/24.))-.5)*.04;
  float weave=(sin(q.x*1.57+n(q/7.)*2.)+sin(q.y*1.57+n(q/7.+5.)*2.))*.5;
  col=mix(col,paper,smoothstep(frm,frm+.07,d)*.85);
  col*=1.+weave*can*n(q/6.)*2.*mix(.018,.045,smoothstep(.82,1.,d));
  gl_FragColor=vec4(col,1.);
  gl_FragDepthEXT=texture2D(depthMap,v).x;
 }`
});
const flat=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,1),size=new T.Vector2();
flat.add(new T.Mesh(new T.PlaneGeometry(2,2),post));
let story=false;                                   // off unless chosen; a new key, because the old one saved 'on' for everyone
try{story=localStorage.getItem('qm-story2')=='1'}catch(e){}
const storyBtn=document.createElement('button');bar.append(storyBtn);
function setStory(on){
 story=on;storyBtn.textContent=on?'Storybook: on (B)':'Storybook: off (B)';
 try{localStorage.setItem('qm-story2',on?'1':'0')}catch(e){}
}
storyBtn.onclick=()=>{setStory(!story);storyBtn.blur()};
addEventListener('keydown',e=>{if(e.code=='KeyB'&&!e.repeat)setStory(!story)});
setStory(story);
function draw(){
 if(!story)return renderer.render(scene,camera);
 renderer.getDrawingBufferSize(size);
 if(rt.width!=size.x||rt.height!=size.y)rt.setSize(size.x,size.y);
 const pr=renderer.getPixelRatio();post.uniforms.pr.value=pr;dprU.value=pr;post.uniforms.px.value.set(pr/size.x,pr/size.y);
 camera.layers.set(0);hatch.value=2;inkMat.visible=false;renderer.setRenderTarget(rt);renderer.render(scene,camera);hatch.value=0;inkMat.visible=true;
 renderer.setRenderTarget(null);renderer.render(flat,eye);
 // name labels go on top, untouched by the filter
 const bg=scene.background;scene.background=null;renderer.autoClear=false;
 // redraw depth only, so walls and people still hide labels and sparks
 // walls and people hide labels using the depth the filter copied; older browsers redraw the world for it instead
 if(!PERF.depth||!(renderer.capabilities&&renderer.capabilities.isWebGL2)){renderer.clearDepth();camera.layers.set(0);scene.overrideMaterial=depthOnly;renderer.render(scene,camera);scene.overrideMaterial=null}
 camera.layers.set(1);hatch.value=1;renderer.render(scene,camera);hatch.value=0;
 camera.layers.enableAll();scene.background=bg;renderer.autoClear=true;
}

const depthOnly=new T.MeshBasicMaterial({colorWrite:false});
// ---- painted camp ground ----
{
  const c=document.createElement('canvas');c.width=704;c.height=512;const k=c.getContext('2d');
  let s=77;const r=()=>(s=s*16807%2147483647)/2147483647;
  const dab=(x,y,size,col,a)=>{k.globalAlpha=a;k.fillStyle=col;k.beginPath();k.ellipse(x,y,size,size*(.4+r()*.5),r()*3,0,7);k.fill()};
  k.fillStyle='#86a06a';k.fillRect(0,0,704,512);
  for(let i=0;i<90;i++){const x=r()*704,y=r()*512,col=['#6f8c59','#9ab077','#a8ad70','#779668'][i%4];for(let j=0;j<14;j++)dab(x+r()*70-35,y+r()*50-25,8+r()*22,col,.22)}
  for(let y=0;y<300;y+=5)for(let j=0;j<5;j++)dab(352+Math.sin(y/50)*18+(r()-.5)*105,y+r()*10,7+r()*16,['#bda177','#c9ad82','#ac9270'][j%3],.55);
  for(let i=0;i<1800;i++)dab(r()*704,r()*512,1+r()*3,r()<.5?'#5f7a4c':'#b5bd85',.5);
  const m=new T.Mesh(new T.PlaneGeometry(22,16),new T.MeshToonMaterial({map:new T.CanvasTexture(c),gradientMap:ramp}));
  m.material.onBeforeCompile=sketch;m.rotation.x=-Math.PI/2;m.position.set(0,.012,8);scene.add(m);
  shadow(5,.03,6,1.4,.8);shadow(3.5,.03,2,.6,.4);
  for(const [x,z] of [[-6.5,8],[-6,11.8],[6.5,10.5]])shadow(x,.03,z,1.9,1.7);
  for(const side of [-10.5,10.5])for(let z=1;z<11;z+=2.4)shadow(side,.03,z,1,.9);
}

// ---- painted underground floors and a faint teal inlay before the panel ----
{
  const tex=stoneTex('floor');
  const floor=(w,d,x,z)=>{const t=tex.clone();t.repeat.set(w/4,d/4);t.needsUpdate=true;
    const m=new T.Mesh(new T.PlaneGeometry(w,d),Object.assign(new T.MeshToonMaterial({map:t,gradientMap:ramp}),{onBeforeCompile:sketch}));
    m.rotation.x=-Math.PI/2;m.position.set(x,-3.988,z);scene.add(m)};
  floor(9,17,0,-18.5);floor(3.4,3.4,0,-26.5);floor(18,14,0,-34.5);
  const c=document.createElement('canvas');c.width=c.height=512;const k=c.getContext('2d');
  k.strokeStyle='#4aa8a0';k.fillStyle='#4aa8a0';k.globalAlpha=.55;k.lineWidth=6;
  k.beginPath();k.arc(256,256,230,0,7);k.stroke();k.lineWidth=3;k.beginPath();k.arc(256,256,190,0,7);k.stroke();
  for(let i=0;i<24;i++){const a=i*Math.PI/12;k.beginPath();k.moveTo(256+Math.cos(a)*200,256+Math.sin(a)*200);k.lineTo(256+Math.cos(a)*222,256+Math.sin(a)*222);k.stroke()}
  for(let i=0;i<3;i++){const a=-Math.PI/2+i*2.094;k.beginPath();k.arc(256+Math.cos(a)*210,256+Math.sin(a)*210,12,0,7);k.fill()}
  const ring=new T.Mesh(new T.PlaneGeometry(8,8),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}));
  ring.rotation.x=-Math.PI/2;ring.position.set(0,-3.972,-33);scene.add(ring);
}

