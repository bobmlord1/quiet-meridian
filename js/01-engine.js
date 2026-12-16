const T=THREE, scene=new T.Scene();
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
document.body.appendChild(renderer.domElement);
const camera=new T.PerspectiveCamera(45,1,.1,200);
scene.background=new T.Color(0x8fc9d6);
scene.fog=new T.Fog(0x8fc9d6,22,55);

// cel shading: three flat light bands
const ramp=new T.DataTexture(new Uint8Array([90,90,90,255,170,170,170,255,255,255,255,255]),3,1);
ramp.minFilter=ramp.magFilter=T.NearestFilter; ramp.needsUpdate=true;
const mats={}, hatch={value:0}, dprU={value:1};
// shadows are drawn as ink strokes that stick to each object; alpha carries depth for the outlines
function sketch(s){
  s.uniforms.hatch=hatch;s.uniforms.dpr=dprU;s.uniforms.hstr=TUNE_U.hatch;
  s.vertexShader='varying vec3 vP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
  s.fragmentShader='uniform float hatch;uniform float dpr;uniform float hstr;varying vec3 vP;\n'+s.fragmentShader.replace('#include <output_fragment>',`{
    float sh=dot(outgoingLight,vec3(.3,.6,.1))/max(dot(diffuseColor.rgb,vec3(.3,.6,.1)),.02);
    float s1=dot(vP,vec3(1.,1.3,.8))*8.+sin(dot(vP,vec3(3.1,2.3,4.7))*2.)*.35,s2=dot(vP,vec3(-1.,1.3,-.8))*8.+sin(dot(vP,vec3(4.3,1.7,2.9))*2.)*.35,w1=fwidth(s1),w2=fwidth(s2);
    float t1=.12+.06*sin(floor(s1)*7.),t2=.12+.06*sin(floor(s2)*5.),gap=dot(vP,vec3(-1.3,.9,1.1))*6.;
    float l1=(1.-smoothstep(t1-w1,t1+w1,abs(fract(s1)-.5)))*smoothstep(-.7,-.2,sin(gap+floor(s1)*2.4)),l2=(1.-smoothstep(t2-w2,t2+w2,abs(fract(s2)-.5)))*smoothstep(-.7,-.2,sin(gap*1.3+floor(s2)*4.1));
    float k=min(1.,l1*(1.-smoothstep(.94,1.,sh))+l2*(1.-smoothstep(.74,.8,sh)))*(1.-smoothstep(14.,20.,vViewPosition.z));
    vec3 drawn=mix(diffuseColor.rgb*clamp(sh*.95,.68,1.05),diffuseColor.rgb*.25,k*hstr);
    outgoingLight=mix(outgoingLight,drawn,min(hatch,1.));
    outgoingLight*=1.+.035*(1.-abs(hatch-1.))*(sin(gl_FragCoord.x*1.57/dpr)+sin(gl_FragCoord.y*1.57/dpr))*.5;
  }
  #include <output_fragment>
  gl_FragColor.a=mix(gl_FragColor.a,clamp(vViewPosition.z/60.,0.,.99),step(1.5,hatch));`);
}
const mat=c=>mats[c]||(mats[c]=Object.assign(new T.MeshToonMaterial({color:c,gradientMap:ramp}),{onBeforeCompile:sketch}));
const inkMat=new T.MeshBasicMaterial({color:0x231f2e,side:T.BackSide});
scene.add(new T.HemisphereLight(0xffeedd,0x4a4468,.6));
const sun=new T.DirectionalLight(0xffdca8,.8); sun.position.set(5,10,6); scene.add(sun);

function add(geo,color,x,y,z,outline,parent=scene){
  const m=new T.Mesh(geo,mat(color)); m.position.set(x,y,z); parent.add(m);
  if(outline)m.add(new T.Mesh(hull(geo),inkMat));
  return m;
}
// outline shell: push each corner out along its averaged normal so edges never split
function hull(g,t=.04){
  const o=g.clone(),p=o.attributes.position,n=o.attributes.normal,sum={},ids=[];
  for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(3)).join();ids.push(k);(sum[k]||(sum[k]=new T.Vector3())).add(new T.Vector3().fromBufferAttribute(n,i))}
  ids.forEach((k,i)=>{const v=sum[k].clone().normalize().multiplyScalar(t);p.setXYZ(i,p.getX(i)+v.x,p.getY(i)+v.y,p.getZ(i)+v.z)});
  return o;
}
const box=(w,h,d,c,x,y,z,o,p)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,o,p);

