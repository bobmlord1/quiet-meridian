// Stage 1a safety checks: batching is reversible, leaves people and arches alone, and culled characters come back.
//   NOTEX=1 node perf.js      (same setup as run.js)
const src=require('fs').readFileSync(__dirname+'/run.js','utf8');
eval(src.slice(0,src.indexOf('(async()=>{try{'))+`(async()=>{
 let bad=0;const expect=(what,v)=>{if(!v){bad++;console.log('FAIL',what)}};
 ev("$('title').hidden=true;S.done=1;go('ward',0,6)");await wait(2500);
 const masks=()=>ev("(()=>{const a=[];scene.traverse(o=>{if(o.isMesh&&!o.userData.batch)a.push(o.layers.mask)});return a.join()})()");
 ev("PERF.batch=false;unbatchWard()");const before=masks();
 ev("batchWard()");
 expect('something was batched',ev("BATCH.meshes.length>0&&BATCH.originals.length>BATCH.meshes.length"));
 expect('no person or exit arch was batched',ev("(()=>{const keep=new Set([...PEOPLE.map(q=>q.g),...ARCHES.flatMap(a=>a.parts)]);return BATCH.originals.every(([o])=>{for(let p=o;p;p=p.parent)if(keep.has(p))return false;return true})})()"));
 expect('only ward objects were batched',ev("BATCH.originals.every(([o])=>Math.abs(o.matrixWorld.elements[14]-AREAS.ward.z0)<60)"));
 expect('vertex count is preserved',ev("BATCH.originals.reduce((n,[o])=>n+(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count),0)===BATCH.meshes.reduce((n,m)=>n+m.geometry.attributes.position.count,0)"));
 console.log('batched',ev('BATCH.originals.length'),'meshes into',ev('BATCH.meshes.length'));
 ev("unbatchWard()");expect('unbatch restores every mesh',masks()===before);
 ev("PERF.batch=true;PERF.chars=true;hero.g.position.set(0,0,AREAS.ward.z0+6);camera.position.set(0,6,AREAS.ward.z0+14);camera.lookAt(0,1,AREAS.ward.z0+6);cullCharacters()");
 expect('distant characters are hidden',ev("MODELS.filter(m=>m.q===kael)[0].hidden===true"));
 expect('the hero is never hidden',ev("MODELS.filter(m=>m.isHero)[0].hidden===false"));
 ev("PERF.chars=false;cullCharacters()");expect('switching off brings everyone back',ev("MODELS.every(m=>m.obj.visible&&!m.hidden)"));
 expect('story visibility is untouched',ev("!tamQ.g.visible===!S.fnt"));
 const n=ev("scene.children.length");ev("PERF.areas=true;go('ward',0,6)");await wait(1500);
 expect('the near list is much shorter and keeps the hero and lights',ev("(()=>{const a=nearby(scene.children);return a.length<scene.children.length/2&&a.includes(hero.g)&&scene.children.every(o=>!o.isLight||a.includes(o))})()"));
 ev("draw()");expect('drawing puts the whole scene back',ev("scene.children.length")===n);
 console.log(bad?bad+' PERF FAILURES':'ALL PERF CHECKS OK');process.exit(bad?1:0);
})().catch(e=>{console.log(e.stack);process.exit(1)});}`);
