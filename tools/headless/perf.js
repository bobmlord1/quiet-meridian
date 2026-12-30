// Visibility checks: unseen characters and other areas are skipped, and nothing about the scene is lost.
//   NOTEX=1 node perf.js      (same setup as run.js)
const src=require('fs').readFileSync(__dirname+'/run.js','utf8');
eval(src.slice(0,src.indexOf('(async()=>{try{'))+`(async()=>{
 let bad=0;const expect=(what,v)=>{if(!v){bad++;console.log('FAIL',what)}};
 ev("$('title').hidden=true;S.done=1;go('world',...WORLD.spots.rumor)");await wait(2500);frames(60);
 ev("PERF.chars=true;cullCharacters()");
 expect('distant characters are hidden',ev("MODELS.filter(m=>m.q===kael)[0].hidden===true"));
 expect('the hero is never hidden',ev("MODELS.filter(m=>m.isHero)[0].hidden===false"));
 ev("PERF.chars=false;cullCharacters()");expect('switching off brings everyone back',ev("MODELS.every(m=>m.obj.visible&&!m.hidden)"));
 expect('the near list keeps the hero and lights and drops other areas',ev("(()=>{const a=nearby(scene.children);return a.length<scene.children.length&&a.includes(hero.g)&&scene.children.every(o=>!o.isLight||a.includes(o))})()"));
 const n=ev("scene.children.length");ev("draw()");expect('drawing puts the whole scene back',ev("scene.children.length")===n);
 console.log(bad?bad+' PERF FAILURES':'ALL PERF CHECKS OK');process.exit(bad?1:0);
})().catch(e=>{console.log(e.stack);process.exit(1)});}`);
