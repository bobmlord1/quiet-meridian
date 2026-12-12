// Generates the Market Ward's background buildings and market clutter from a seed.
// It is only used when data/ward-layout.js is missing. The map editor saves its result into that file.
function makeRnd(seed){let s=seed;return()=>(s=s*16807%2147483647)/2147483647}
function generateWardLayout(rnd){
  const wc=[0xcbbfa6,0xb7ab94,0xa89f8f,0xc2b08a,0xb19b82],rc=[0x7a5a48,0x6b6f76,0x7d6a50,0x8a6048],out=[];
  const pick=a=>a[(rnd()*a.length)|0],r2=v=>Math.round(v*100)/100;
  const house=(x,z,w,d,h,ridgeZ,face)=>out.push({type:'house',x:r2(x),z:r2(z),rot:0,s:1,w:r2(w),d:r2(d),h:r2(h),wall:pick(wc),roof:pick(rc),rh:h<2?.9:r2(1.3+rnd()*.5),ridgeZ,face});
  const fill=(a,b,fn)=>{for(let p=a;;){const w=3.4+rnd()*2;if(p+w>b)break;fn(p+w/2,w);p+=w+.3}};
  for(const [a,b] of [[-20.3,-14],[12.4,20.3]])fill(a,b,(x,w)=>{const d=4+rnd()*1.2;house(x,-6.4-d/2,w,d,2.5+rnd(),false,1)});
  for(const [a,b] of [[-20.3,-1.5],[14,20.3]])fill(a,b,(x,w)=>{const d=4+rnd();house(x,10.9+d/2,w,d,1.7,false,-1)});
  fill(2.6,10.3,(z,l)=>{house(-17.3,z,5,l,1.4+rnd()*.3,true,0);house(17.3,z,5,l,1.4+rnd()*.3,true,0)});
  out.push({type:'stall',x:-9.5,z:6,rot:0,s:1,col:0x9a5446},{type:'stall',x:8.5,z:6.5,rot:0,s:1,col:0x56706a},{type:'stall',x:-8.5,z:-1.5,rot:0,s:1,col:0xb59a58});
  for(const [x,z] of [[-12,9],[11,1.5],[-6,9.5],[6,3.5]])out.push({type:'barrel',x,z,rot:0,s:1});
  return out;
}
