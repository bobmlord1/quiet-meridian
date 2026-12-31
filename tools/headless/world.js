// The world: every story position and named place can be walked to; gates, footings and saving behave.
//   NOTEX=1 node world.js      (same setup as run.js). Also prints walking distances on the built walk map.
const src=require('fs').readFileSync(__dirname+'/run.js','utf8');
eval(src.slice(0,src.indexOf('(async()=>{try{'))+`(async()=>{
 let bad=0;const expect=(what,v)=>{if(!v){bad++;console.log('FAIL',what)}};
 ev("$('title').hidden=true;S.done=1;S.access=1;placeHero(...WORLD.spots.rumor)");await wait(2500);
 for(let k=0;k<60&&!ev('W.batched');k++){await wait(1000);frames(30)}
 frames(60);
 expect('nothing floats: every placed model or its footing reaches the ground',ev("W.batched&&W.seated.every(s=>s.base===undefined||s.base<=s.low+.02||s.footing&&s.footing.position.y-s.footing.geometry.parameters.height/2<=s.low)"));
 // shortest walking routes from the town gate over the walk map, using the same test the player does
const WORLD=JSON.parse(ev("JSON.stringify(WORLD)")),cells=ev("W.cells"),blocks=ev("block.filter(b=>b[1]>5000).map(b=>[b[0],b[1]-6000,b[2]])");
 const can=Uint8Array.from(cells,(v,i)=>{if(!v)return 0;const x=i%400-199.5,z=((i/400)|0)-179.5;return blocks.some(b=>Math.hypot(x-b[0],z-b[1])<b[2]+.32)?0:1});
 const idx=([x,z])=>Math.floor(z+180)*400+Math.floor(x+200);
 const routes=(start,ferry)=>{const d=new Float64Array(400*360).fill(1e9),heap=[[0,idx(start)]];d[idx(start)]=0;
   const push=e=>{heap.push(e);let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}};
   const pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let a=i*2+1,m=i;if(a<heap.length&&heap[a][0]<heap[m][0])m=a;if(a+1<heap.length&&heap[a+1][0]<heap[m][0])m=a+1;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return t};
   while(heap.length){const [c,i]=pop();if(c>d[i])continue;const x=i%400,z=(i/400)|0;
     for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+a,Z=z+b,j=Z*400+X;if(X<0||Z<0||X>=400||Z>=360||!can[j])continue;const n=c+Math.hypot(a,b);if(n<d[j]){d[j]=n;push([n,j])}}
     if(ferry)for(const [f,t] of [['Landing','FarStage'],['FarStage','Landing']])if(i===idx(WORLD.spots[f])){const j=idx(WORLD.spots[t]);if(c<d[j]){d[j]=c;push([c,j])}}}
   return ([x,z],r)=>{let best=1e9;for(let dz=-r;dz<=r;dz+=.5)for(let dx=-r;dx<=r;dx+=.5)if(Math.hypot(dx,dz)<=r)best=Math.min(best,d[idx([x+dx,z+dz])]);return best}};
 const walkR=routes(WORLD.spots.arrive,false),sail=routes(WORLD.spots.arrive,true);
 const lost=Object.entries(WORLD.spots).filter(([k,p])=>k!=='hallExit'&&k!=='fountain'&&sail(p,1.6)>=1e8).map(([k])=>k).join();expect('every prompt can be reached: '+lost,!lost);
 expect('the meadows can be reached on foot by the Old Crossing',walkR(WORLD.spots.far,1.6)<1e8);
 const seg=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
 let swim=0;for(let i=0;i<can.length;i++){if(!can[i])continue;const x=i%400-199.5,z=((i/400)|0)-179.5,R=WORLD.river.points;
  let d=1e9;for(let k=1;k<R.length;k++)d=Math.min(d,seg(x,z,R[k-1],R[k]));
  if(d<WORLD.river.width/2-2&&seg(x,z,WORLD.places.CrossW,WORLD.places.CrossE)>2.5&&![WORLD.spots.Landing,WORLD.spots.FarStage].some(p=>Math.hypot(x-p[0],z-p[1])<3.5))swim++}
 expect('the river cannot be walked into ('+swim+' cells)',!swim);
 console.log('walking from the town gate (metres/seconds):',Object.entries({Market:'rumor',Hall:'hall','Marr Farm':'lysa',Harl:'harl',Watchtower:'bell','Three-Stone':'rise',Sorn:'in','Meadows on foot':'far'}).map(([n,k])=>{const m=walkR(WORLD.spots[k],1.6);return n+' '+Math.round(m)+'/'+Math.round(m/4.2)}).join(', '));
 console.log('steepest road section (%):',ev("(()=>{let w=0,at_='';for(const [a,b] of W.edges){const [x,z]=W.P[a],[u,v]=W.P[b],L=Math.hypot(u-x,v-z),n=Math.ceil(L/4);for(let i=0;i<n;i++){const h=t=>W.height(x+(u-x)*t,W.Z0+z+(v-z)*t),s=Math.abs(h((i+1)/n)-h(i/n))/(L/n)*100;if(s>w){w=s;at_=a+'-'+b}}}return Math.round(w)+' '+at_})()"));
 ev("S.access=0");expect('gates shut again without access',ev("WORLD.gates.every(([x,z])=>!free(x,AREAS.world.z0+z))"));
 expect('camp and vault ground is unchanged',ev("floorY(5,0)===0&&floorY(-20,0)===-4&&free(0,6)&&!free(30,6)"));
 expect('saving works',ev("save()===true&&JSON.parse(localStorage.getItem('qm-save-v1')).world===1"));
 console.log(bad?bad+' WORLD FAILURES':'ALL WORLD CHECKS OK');process.exit(bad?1:0);
})().catch(e=>{console.log(e.stack);process.exit(1)});}`);
