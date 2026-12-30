// ---- Sorn Vault, Layer One: one continuous map from the Threshold Hall to the First Nave ----
// Local coordinates: z grows toward the camera, so the dungeon runs "up" the screen from the entrance (z 24) to the Nave (z -63).
const HZ=AREAS.sorn.z0;
const HC_RECTS=[[-8,8,10,26],[-2,2,6,10],[-5,5,-10,6],[-9,9,-18,-14],[4,9,-26,-18],[-9,-4,-22,-18],[-13,-9,-30,-18],[-10,-8,-30,-26],[-9,9,-34,-26],[-2,2,-38,-34],[-6,6,-50,-38],[-2,2,-55,-50],[-4,4,-71,-55],[-6.5,6.5,-69.5,-56.5],[-8,8,-67,-59]];
const HC_GATE=[-2,2,-14,-10];   // joins the gallery to the Split Passage once the recess sequence is solved
let sornDoor,hcOpen=false,hcIn=[],navePlaying=false,reflect;
const ribs=[],recessGlow=[];
{
  floorOf('sorn',40,110,'sorn',-23);
  for(const r of HC_RECTS)walk.push([r[0],r[1],HZ+r[2],HZ+r[3]]);
  // walls follow the walkable rectangles: low where they stand between the camera and the player, tall elsewhere
  const cell=.5,all=HC_RECTS.concat([HC_GATE]),open=(x,z)=>all.some(r=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3]);
  const horiz={s:{},n:{}},vert={w:{},e:{}};
  for(let x=-16;x<16;x+=cell)for(let z=-72;z<27;z+=cell){
    const cx=x+cell/2,cz=z+cell/2;if(!open(cx,cz)||cz<-55)continue;
    if(!open(cx,cz+cell))(horiz.s[z+cell]=horiz.s[z+cell]||[]).push(cx);
    if(!open(cx,cz-cell))(horiz.n[z]=horiz.n[z]||[]).push(cx);
    if(!open(cx-cell,cz))(vert.w[x]=vert.w[x]||[]).push(cz);
    if(!open(cx+cell,cz))(vert.e[x+cell]=vert.e[x+cell]||[]).push(cz);
  }
  const runs=a=>{a.sort((p,q)=>p-q);const o=[];let s=a[0],l=a[0];for(let i=1;i<=a.length;i++){if(i<a.length&&Math.abs(a[i]-l-cell)<.01){l=a[i];continue}o.push([s,l]);s=a[i];l=a[i]}return o};
  const wall=(w,h,d,x,z,c)=>box(w,h,d,c,x,h/2,HZ+z,true);
  for(const k in horiz.s)for(const [a,b] of runs(horiz.s[k]))wall(b-a+cell,1.5,.5,(a+b)/2,+k+.25,0x8b95a3);
  for(const k in horiz.n)for(const [a,b] of runs(horiz.n[k]))wall(b-a+cell,4.4,.5,(a+b)/2,+k-.25,0x9aa3b0);
  for(const k in vert.w)for(const [a,b] of runs(vert.w[k]))wall(.5,4.4,b-a+cell,+k-.25,(a+b)/2,0x939cab);
  for(const k in vert.e)for(const [a,b] of runs(vert.e[k]))wall(.5,4.4,b-a+cell,+k+.25,(a+b)/2,0x939cab);
  // the First Nave is ringed instead: sixteen slabs, with a gap where the corridor arrives
  for(let i=0;i<16;i++){const a=i*Math.PI/8+Math.PI/16;if(Math.cos(a)>.95)continue;const h=Math.cos(a)>.3?1.5:4.4,m=wall(3.8,h,.6,9.4*Math.sin(a),-63+9.4*Math.cos(a),0x939cab);m.rotation.y=a}
  // repeated pillars in the Threshold Hall
  for(let z=12;z<=24;z+=4)for(const s of [-1,1])box(.8,4.4,.8,0xa3acb9,s*9.2,2.2,HZ+z,true);
  // seal across the way out of the Resonant Gallery
  sornDoor=box(4,3,.4,0x8b95a3,0,1.5,HZ-10.2,true);box(.1,2.4,.05,0x4aa8a0,0,1.5,HZ-10.0);
  // three recesses on the gallery's west wall
  [0,-3.5,-7].forEach(z=>{box(.3,1.6,1.1,0x5a6372,-5.1,1.1,HZ+z,true);const g=new T.Mesh(new T.PlaneGeometry(.5,1),new T.MeshBasicMaterial({color:0x4aa8a0}));g.position.set(-4.93,1.1,HZ+z);g.rotation.y=Math.PI/2;scene.add(g);recessGlow.push(g)});
  // painted decals: the pattern on the gallery floor and the rings of the Nave
  const decal=(w,d,x,z,fn)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*d/w);fn(c.getContext('2d'),c.width,c.height);
    const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}));
    m.rotation.x=-Math.PI/2;m.position.set(x,.03,HZ+z);scene.add(m)};
  decal(10,16,0,-2,(k,W,H)=>{
    const px=(x,z)=>[(x/10+.5)*W,((z+2)/16+.5)*H];k.strokeStyle=k.fillStyle='#4aa8a0';k.globalAlpha=.7;k.lineWidth=5;
    const n=[0,-3.5,-7].map(z=>px(-3,z));n.forEach(([x,y],i)=>{k.beginPath();k.arc(x,y,9,0,7);k.fill();for(let t=0;t<=i;t++){k.fillRect(x+16+t*10,y-8,4,16)}});
    for(const [a,b] of [[1,0],[0,2]]){const [x1,y1]=n[a],[x2,y2]=n[b];k.beginPath();k.moveTo(x1,y1);k.quadraticCurveTo(x1+110,(y1+y2)/2,x2,y2);k.stroke()}});
  decal(20,20,0,-63,(k,W,H)=>{k.strokeStyle=k.fillStyle='#4aa8a0';k.globalAlpha=.55;[[220,6],[170,3]].forEach(([r,w])=>{k.lineWidth=w;k.beginPath();k.arc(W/2,H/2,r,0,7);k.stroke()});
    for(let i=0;i<3;i++){const a=-Math.PI/2+i*2.094;k.beginPath();k.arc(W/2+Math.cos(a)*195,H/2+Math.sin(a)*195,12,0,7);k.fill()}});
  // cracked slabs on the short route
  for(const z of [-20.5,-22.5,-24.5]){box(2.6,.06,1.8,0x6a7381,5.4,.04,HZ+z,true);for(let i=0;i<3;i++)box(.04,.07,1.4,0x3b4250,4.7+i*.7,.05,HZ+z).rotation.y=.4*(i-1)}
  tag('Slabs',5.4,1.4,HZ-19.4);
  // record fragment alcove on the long route
  box(1.4,.9,.5,0x6a7381,-12.6,.45,HZ-24,true);box(1.1,.04,.3,0x4aa8a0,-12.6,.95,HZ-23.78);
  // the misaligned room's far wall: ribs that drift apart as you approach
  for(let i=-3;i<=3;i++){const r=box(.22,3.4,.3,0xb7bfc9,i*1.4,1.7,HZ-49.7,true);r.userData.x=i*1.4;ribs.push(r)}
  // the reflection: a road, a mill wheel and a lit window, shown briefly in the Nave
  add(new T.CylinderGeometry(3.2,3.2,.05,24),0x1d1c24,0,.04,HZ-63);box(.8,.05,4,0xb8ae98,.2,.08,HZ-63);
  reflect=new T.Group();reflect.position.set(0,0,HZ-63);scene.add(reflect);reflect.visible=false;
  add(new T.TorusGeometry(.7,.09,6,16),0x8a6246,-1.2,1.2,0,true,reflect);add(new T.CylinderGeometry(.1,.1,.4,6),0x8a6246,-1.2,1.2,0,false,reflect).rotation.x=Math.PI/2;
  box(1.2,.9,.9,0x9d9283,1.1,.55,-.3,true,reflect);box(.3,.35,.05,0xffd98a,1.1,.6,.18,false,reflect);box(.8,.05,2.2,0xb8ae98,.2,.1,1,false,reflect);
  const rl=new T.PointLight(0xffd98a,.8,6);rl.position.set(0,1.4,0);reflect.add(rl);
  // cool light in every room
  [[0,3.4,18,.6],[0,3.4,-2,.6],[0,3.4,-22,.5],[0,3.4,-44,.5],[0,4,-63,.9]].forEach(([x,y,z,i])=>{const l=new T.PointLight(0xbfe8e4,i,15);l.position.set(x,y,HZ+z);scene.add(l)});
  tag('Leave the Sorn Vault',0,1.8,HZ+26);
}

// ---- scenes ----
const hcEntrance=()=>seq([['Tamsin','I will go first. If the floor shifts, we stop. If the walls start moving, we get out. Quickly.'],['Corren','Good. I appreciate a plan that includes what we do when things go wrong.']],
  ()=>pick2('Ilyra','These recesses match the pattern we found at Shale Vault. Whatever made that panel, it was meant to be used here.',[
    ['Then let\u2019s see what it opens.',[['Tamsin','After we make sure we can get back out.']],{}],
    ['We should document everything first.',[['Corren','I agree. I would just like us to finish the expedition before we spend the rest of our lives writing it up.']],{}],
    ['You two can argue while I inspect the wall.',[['Tamsin','I can manage both.']],{}]]));
const hcEcho=()=>seq([['Tamsin','Keep your voices low.'],['Echo','Low.'],['Corren','I have been interrupted by people with better manners.'],['Echo','Architecture.'],['Ilyra','It is only repeating the last word. It is not answering us.'],['Tamsin','Then stop talking to it. We have work to do.'],['Corren','At last, a plan we can all follow without another meeting.']]);
function study(){
  const faint=S.panel=='SCARRED'&&!S.clue;
  if(!faint)return seq([['Pattern copy','Fine lines link three recesses. The line leaves the second recess for the first, then runs on to the third.']],hcPuzzle);
  seq([['Pattern copy','The line leaves the second recess for the first. The last link is too faint to read.']],()=>say('Pattern copy','One link is hard to make out.',[
    ['[Observation] The faint line bends toward the third recess.',()=>{if(!checkPassed('CHK-HC01-RECESS-OBS'))return hcPuzzle();S.clue=1;commit();seq([['Ilyra','The faint line bends toward the third recess. That settles it.']],hcPuzzle)}],['Never mind.',hcPuzzle]]));
}
function hcPuzzle(){
  const touch=i=>()=>{
    hcIn.push(i);recessGlow[i].scale.setScalar(1.6);setTimeout(()=>recessGlow[i].scale.setScalar(1),500);
    if(hcIn.length<3)return hcPuzzle();
    const ok=hcIn.join()=='1,0,2';hcIn=[];
    if(ok){grow('GROW-HC01-OBSERVATION-RECESS');S.gal=1;commit();tones();recessGlow.forEach(g=>g.material.color.setHex(0xa8f5ea));seq([['Ilyra','They are not ordinary locks. The recesses respond when we use the pattern in the right order.']])}
    else{ping(110,.12,.5);if(!S.hcFail){S.hcFail=1;seq([['Tamsin','The sound came from behind that wall. I checked. There is no space back there.'],['Corren','Then perhaps it is not behind the wall in the usual sense.']],hcPuzzle)}else{toast('A low tone sounds. The sequence resets.');hcPuzzle()}}
  };
  say('The recesses','Three shallow recesses are set into the wall. Touch them in order.',[...['first','second','third'].map((n,i)=>['Touch the '+n+' recess'+(hcIn.length?' ('+hcIn.length+' of 3 so far)':''),touch(i)]),['Study the pattern copy',study],['Step back',()=>{hcIn=[];close()}]]);
}
const splitScene=()=>seq([['Corren','Ilyra, are you writing all of this down?'],['Ilyra','Yes.'],['Tamsin','Then why are you carrying the field kit, the lamp, and the notebook?'],['Ilyra','Because you both said you had a free hand.'],['Corren','I said I would help. I did not offer to carry the entire archive.'],['Tamsin','I am carrying the rope.'],['Ilyra','It is tied to your belt. You are not actually holding it.'],['Tamsin','It is still with me. That counts.']],
  ()=>pick2('Ilyra','The passage splits ahead.',[
    ['I\u2019ll carry the notebook. You two can negotiate the lamp.',[['Corren','I will take the lamp, then. Do not expect me to hold it steady.']],{}],
    ['Corren, you have the free hand.',[['Corren','So I do. I will try to look busy with it.']],{}],
    ['Tamsin, you volunteered for the rope; take the notebook too.',[['Tamsin','Fine. The rope stays tied to my belt.']],{}]],
  ()=>seq([['Tamsin','The longer gallery is the safer route.'],['Corren','The shorter passage saves time. I mention it only because someone should.']])));
const fragment=()=>{S.frag=1;commit();seq([['Record fragment','A shallow tablet records a row of marks: three gaps, a pause, then three again. It echoes the pattern copy.']])};
const farWall=()=>pick2('Misaligned Room','The far wall seems to move away as you approach.',[
  ['The ribs seem farther apart as we approach.',[['Tamsin','Then the wall has not moved. It only looks that way.']],{hcWallSeen:1}],
  ['The spacing repeats the three-part interval from the pattern copy.',[['Ilyra','Three, a pause, then three again. I’ll note it.']],{hcWallSeen:1}],
  ['Move on.',[],{hcWallSeen:1}]]);
function naveScene(){
  navePlaying=true;S.reachNave=1;save();tones();reflect.visible=true;setTimeout(()=>reflect.visible=false,8000);
  seq([['First Nave','Three low notes sound. The shallow depression in the floor shows a settlement beneath a different sky: a road, a mill wheel, and a lit window.'],['Ilyra','That is not a reflection. There is a road, a mill, and a light in one of the windows.'],['Tamsin','Can we get there?']],
  ()=>pick2('Corren','And if we tell the wrong people, someone will try to claim it before we know what it is.',[
    ...(S.bf01?[['It matches the boundary pattern from the field.',[['Ilyra','Yes. The marks line up the same way. Whatever we are seeing, it is connected to this region.']],{}]]:[]),
    ['It could be a memory.',[['Tamsin','Whose?']],{}],
    ['We should tell Maelin before anyone else acts.',[['Corren','Agreed. A rare moment when all three of us can leave with the same plan.']],{}],
    ['We should stay and learn more.',[['Tamsin','Not until we know how to get back out. We have learned that this place can show us things. We have no idea what happens if we stay.']],{}]],
  ()=>{S.nave=1;commit();navePlaying=false;close();toast('The way back to the surface is open')}));
}
districtTick.sorn=p=>{
  const z=p.z-HZ;
  if(S.gal&&!hcOpen){walk.push([HC_GATE[0],HC_GATE[1],HZ+HC_GATE[2],HZ+HC_GATE[3]]);hcOpen=true}
  sornDoor.visible=!S.gal;
  const f=1+(1-Math.max(0,Math.min(1,(z+50)/12)))*.35;ribs.forEach(r=>r.position.x=r.userData.x*f);
  if(busy()||trans)return;
  if(!S.hcStart){S.hcStart=1;save();return hcEntrance()}
  if(!S.echo&&z<3&&z>-8&&p.x<-2.2){S.echo=1;save();return hcEcho()}
  if(!S.split&&z<-14.5&&z>-18){S.split=1;save();return splitScene()}
  if(!S.warn&&z<-17&&z>-20&&p.x>3.4){S.warn=1;return seq([['Tamsin','Careful. Those slabs on the near side look loose.']])}
  if(p.x>3.8&&p.x<6.9&&z<-19.7&&z>-25.3){hero.g.position.set(6.6,hero.g.position.y,HZ-17);toast('A slab gives way. You slide back to the start of the passage, unhurt.');return}
  if(!S.passed&&z<-30){S.passed=1;save()}
  if(!S.nave&&!navePlaying&&z<-58.5)return naveScene();
  const L=[['out','Leave the Sorn Vault',0,25,()=>go('world',...WORLD.spots.sornExit,()=>{if(S.nave){S.out=1;save()}})],['rec','Touch the recesses',-3.8,-3.5,()=>S.gal?seq([['Ilyra','The recesses are lit. The way north is open.']]):hcPuzzle()]];
  if(!S.frag)L.push(['frag','Read the record fragment',-12,-24,fragment]);
  if(!S.hcWallSeen)L.push(['far','Study the far wall',0,-47.2,farWall]);
  pickSpot(p,'sorn',L);
};
// the report to Maelin and Sera ends the slice
const finalReport=()=>seq([['Castellan\u2019s Hall','Maelin asks for a concise report. Sera asks to examine the pattern copy.']],()=>pick2('Maelin','How should this discovery be handled?',[
  ['Joint report: The three of us saw the same thing. Put our accounts together.',[['Maelin','Then I will record all three accounts together. At least no one can claim we changed our stories to suit our offices.']],{report2:'JOINT'}],
  ['Collegium-first: Sera should examine the pattern before the offices decide what it means.',[['Sera','I will study it. I cannot promise I will understand it.']],{report2:'COLLEGIUM'}],
  ['Security-first: Secure the ridge. We can argue over the record after no one is in danger.',[['Tamsin','I will put guards on the road before nightfall.']],{report2:'SECURITY'}]],
  ()=>seq([['Castellan\u2019s Hall','The accepted histories of the March say that no settlement ever stood where the stone showed one.'],['Castellan\u2019s Hall','On the table, the pattern copy shows the same three marks in a row. Somewhere beyond the records, a mill wheel turns and a window stays lit.']],
    ()=>{S.demo=1;commit();say('The Quiet Meridian','The first expedition is complete. This is the end of the vertical slice. Thank you for playing.',[['Keep exploring',close]])})));
const _hallTick=districtTick.hall;
districtTick.hall=p=>{if(!busy()&&!target&&!trans&&S.nave&&S.out&&!S.demo)return finalReport();_hallTick(p)};
