// ---- Slate Uplands: the Old Pilgrim Road up to the Choir Ridge approach ----
let ridgeOpen=false,barricade;
{
  const z0=AREAS.slate.z0,slateT=stoneMat('wall',0xaab6c6);
  floorOf('slate',40,32,'slate');
  perimeter('slate',20,16,5.2,3.6,1.6,slateT);
  for(const [x1,x2,a,b] of SLATE_PATH)walk.push([x1,x2,z0+a,z0+b]);
  buildAll('slate');
  // distant mountains
  [[-26,-24,16],[-12,-30,14],[6,-33,17],[22,-27,13],[32,-12,12]].forEach(([x,z,r],i)=>add(new T.ConeGeometry(r,r*.9,5),i%2?0x8c98a8:0x7e8a9c,x,r*.45,z0+z,true));
  // Choir Ridge: two slabs with a cleft, an old stone arch with a teal inlay, and the Castellan's barricade
  tbox(15,9,6,slateT,-9.5,4.5,z0-19);tbox(15,9,6,slateT,9.5,4.5,z0-19);tbox(4,6,4,slateT,0,7,z0-19);
  box(3.2,4.5,.4,0x1d1c24,0,2.25,z0-21.2);
  for(const s of [-1,1])tbox(.9,4.4,1,slateT,s*2.1,2.2,z0-17.4);tbox(5.2,.9,1.2,slateT,0,4.8,z0-17.4);
  box(2.2,.12,.06,0x4aa8a0,0,4.2,z0-16.78);for(const s of [-1,1])box(.06,2.6,.06,0x4aa8a0,s*1.7,2.2,z0-16.9);
  barricade=new T.Group();barricade.position.set(0,0,z0-16);scene.add(barricade);
  for(const x of [-1.6,-.8,0,.8,1.6])box(.16,2.1,.16,0x6e4a35,x,1.05,0,true,barricade);box(3.6,.18,.16,0x8a6246,0,1.5,.05,true,barricade);box(3.6,.18,.16,0x8a6246,0,.8,.05,true,barricade);box(.9,1.1,.05,0x7a3a3a,0,1.2,.15,true,barricade);
  tag('Choir Ridge',0,6.6,z0-16.5);
  // Three-Stone Rise
  [[8.5,4.6,.1],[11,4.2,0],[13.5,4.6,-.1]].forEach(([x,z,r],i)=>{
    const m=box(1.1,3.4,.7,0x8f98a3,x,1.7,z0+z,true);m.rotation.z=r;block.push([x,z0+z,.7]);shadow(x,.03,z0+z,1,.8);
    for(const y of [1,1.8,2.6])box(.8-.12*i,.05,.04,0x4a4650,x,y,z0+z+.37);
  });
  box(.5,.4,.05,0x2a2630,11,.9,z0+4.58);tag('Three-Stone Rise',11,4.6,z0+4);
  // Abandoned Quarry Spur: a cut face scored with tool marks, closed by a fall of stone
  tbox(1,4,9,slateT,-17,2,z0+5.5);for(let i=0;i<9;i++)box(.04,.05,.9,0x4a4650,-16.45,.8+i*.35,z0+3+i*.6).rotation.x=.5;
  tag('Quarry Spur',-14.5,3.6,z0+5.5);
  // Pilgrim Shelter
  const sx=-6,sz=-11.6;
  for(const [dx,dz] of [[-1.8,-1.2],[1.8,-1.2],[-1.8,1.2],[1.8,1.2]])box(.2,2.4,.2,0x6e4a35,sx+dx,1.2,z0+sz+dz,true);
  tbox(4.6,.2,3.2,wallMat,sx,2.55,z0+sz,true).rotation.x=.12;box(4,2.2,.3,0x8f98a3,sx,1.1,z0+sz-1.3,true);box(3,.4,.6,0x8a6246,sx,.3,z0+sz-.6,true);
  box(.5,.45,.1,0x2a2630,sx+1.2,1.1,z0+sz-1.12);shadow(sx,.03,z0+sz,2.6,2);block.push([sx,z0+sz-.6,1.5]);tag('Pilgrim Shelter',sx,3.8,z0+sz);
  arch(0,15.2,'Caer Veyr',1,z0);
}
const narrate=(who,t)=>()=>seq([[who,t]]);
const rise=narrate('Three-Stone Rise','Shallow grooves run across all three stones. They are older than the road, and they do not match any script you know.');
const quarry=narrate('Quarry Spur','Tool marks score the slate. A fall of stone has blocked the cut.');
const shelter=narrate('Pilgrim Shelter','A small roofed shelter for travelers. A niche in the back wall holds a few small offerings.');
const ridgeView=()=>seq([['Choir Ridge','The ridge rises above the plateau. A narrow cleft cuts into the stone, and the wind coming out of it carries a faint, low note.']].concat(S.access?[]:[['Choir Ridge','The approach is closed off with a barricade.']]));
districtTick.slate=p=>{
  const z0=AREAS.slate.z0;
  barricade.visible=!S.access;
  if(S.access&&!ridgeOpen){walk.push([-1.8,1.8,z0-17.5,z0-14]);ridgeOpen=true}
  if(!S.atRidge&&p.z<z0-9){S.atRidge=1;save()}
  if(busy()||target)return;
  const L=[['back','To Caer Veyr',0,13.6,()=>go('upper',16,0)],['rise','Inspect the three stones',11,6.2,rise],['quarry','Inspect the blocked cut',-13,5.4,quarry],['shelter','Look in the Pilgrim Shelter',-6,-8.6,shelter],['ridge','Look toward Choir Ridge',0,-12.6,ridgeView]];
  if(S.access)L.push(['in','Enter the Hollow Choir',0,-16.4,()=>go('choir')]);
  pickSpot(p,'slate',L);
};
