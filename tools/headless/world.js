// Stage 1b checks: the world builds, every named place can be walked to from the market, and the real game is unaffected.
//   NOTEX=1 node world.js      (same setup as run.js). Also prints measured walking distances on the built walk map.
const src=require('fs').readFileSync(__dirname+'/run.js','utf8');
eval(src.slice(0,src.indexOf('(async()=>{try{'))+`(async()=>{
 let bad=0;const expect=(what,v)=>{if(!v){bad++;console.log('FAIL',what)}};
 ev("$('title').hidden=true;S.done=1;go('ward',0,6)");await wait(1500);
 ev("localStorage.setItem('qm-save-v1','{\\"mark\\":1}')");
 ev("enterWorld()");await wait(2500);
 expect('world built',ev('W.built'));expect('saving is off in the stand-in',ev("save()===false&&localStorage.getItem('qm-save-v1')==='{\\"mark\\":1}'"));
 // shortest walking routes over the 1 m walk map, with and without the ferry
 ev(\`var routes=function(from,ferry){const C=W.cells,N=C.length,d=new Float64Array(N).fill(1e9),id=n=>{const [x,z]=W.P[n];return Math.floor(z+W.SZ)*W.CW+Math.floor(x+W.SX)};
   const heap=[[0,id(from)]];d[id(from)]=0;const push=e=>{heap.push(e);let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}};
   const pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let a=i*2+1,m=i;if(a<heap.length&&heap[a][0]<heap[m][0])m=a;if(a+1<heap.length&&heap[a+1][0]<heap[m][0])m=a+1;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return t};
   while(heap.length){const [c,i]=pop();if(c>d[i])continue;const x=i%W.CW,z=(i/W.CW)|0;
     for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+a,Z=z+b,j=Z*W.CW+X;if(X<0||Z<0||X>=W.CW||Z>=W.CH||!C[j])continue;const n=c+Math.hypot(a,b);if(n<d[j]){d[j]=n;push([n,j])}}
     if(ferry&&i===id('Landing')&&c<d[id('FarStage')]){d[id('FarStage')]=c;push([c,id('FarStage')])}
     if(ferry&&i===id('FarStage')&&c<d[id('Landing')]){d[id('Landing')]=c;push([c,id('Landing')])}}
   const out={};for(const n in W.P){const [x,z]=W.P[n];let best=1e9;for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++){const j=Math.floor(z+W.SZ+dz)*W.CW+Math.floor(x+W.SX+dx);if(d[j]<best)best=d[j]}out[n]=best}return out}\`);
 const walk=ev("routes('Market',false)"),all=ev("routes('Market',true)"),marr=ev("routes('Marr',false)");
 for(const n in all)expect('can walk to '+n,all[n]<1e8);
 expect('meadows reachable without the ferry (Old Crossing)',walk.Trade<1e8);
 console.log('MEASURED on the walk map: place, metres, seconds walking, seconds running');
 for(const [n,t] of [['Lantern',0],['Upper',0],['Quay',0],['Marr',0],['Harl',0],['Tower',0],['Three',0],['Sorn',0],['Trade',1]]){const m=(t?all:walk)[n];console.log(' Market >',n,Math.round(m),Math.round(m/4.2)+(t?6:0),Math.round(m/7)+(t?6:0),t?'by ferry':'')}
 console.log(' Market > Trade by Old Crossing',Math.round(walk.Trade),Math.round(walk.Trade/4.2));console.log(' Marr > Circle',Math.round(marr.Circle),Math.round(marr.Circle/4.2));
 console.log(' steepest walked road section (%)',ev("(()=>{let w=0,at='';for(const [a,b] of W.edges){const [x,z]=W.P[a],[u,v]=W.P[b],L=Math.hypot(u-x,v-z),n=Math.ceil(L/4);for(let i=0;i<n;i++){const h=t=>W.height(x+(u-x)*t,W.Z0+z+(v-z)*t),s=Math.abs(h((i+1)/n)-h(i/n))/(L/n)*100;if(s>w){w=s;at=a+'-'+b}}}return Math.round(w)+' '+at})()"));
 await wait(3000);frames(60);expect('nothing floats: every placed model or its footing reaches the ground',ev("W.batched&&W.seated.every(s=>s.base===undefined||s.base<=s.low+.02||s.footing&&s.footing.position.y-s.footing.geometry.parameters.height/2<=s.low)"));
 ev("$('talk').hidden=true;hero.g.position.set(W.P.Landing[0],0,W.Z0+W.P.Landing[1]);target=null;trans=false;districtTick.world(hero.g.position)");
 expect('ferry prompt',ev("target&&target[0]==='ferry'"));ev("target[4]()");await wait(5200);
 expect('ferry lands on the south stage',ev("Math.abs(hero.g.position.z-W.Z0-W.P.FarStage[1])<1&&!trans"));
 ev("go('ward',0,6)");await wait(1500);
 expect('normal ground is unchanged',ev("floorY(5,0)===0&&floorY(-20,0)===-4&&free(0,6)&&!free(30,6)"));
 expect('saving works again outside',ev("save()!==false&&localStorage.getItem('qm-save-v1')!=='{\\"mark\\":1}'"));
 console.log(bad?bad+' WORLD FAILURES':'ALL WORLD CHECKS OK');process.exit(bad?1:0);
})().catch(e=>{console.log(e.stack);process.exit(1)});}`);
