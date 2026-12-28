// characters are drawn after the filter so they stay crisp; their shadows stay in the painting
for(const q of [hero,kael,sive,vessa,...townFolk,...citizens])q.g.traverse(o=>{if(o.material!==shadowMat)o.layers.set(1)});
scene.traverse(o=>{if(o.isLight)o.layers.enable(1)});

const clock=new T.Clock();let step=0,time=0;
scene.traverse(o=>{if(o.isPointLight)AREA_LIGHTS.push(o)});lightsFor(areaAtZ(hero.g.position.z));
renderer.setAnimationLoop(()=>{
  perfStart();
  const dt=Math.min(clock.getDelta(),.05);time+=dt;
  let dx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+stick.x;
  let dz=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+stick.y;
  const len=Math.hypot(dx,dz),p=hero.g.position;
  if(len>.1&&!busy()){
    const v=(keys.ShiftLeft||keys.ShiftRight||(terrain&&terrain.has(p.x,p.z)&&Math.hypot(stick.x,stick.y)>1.8)?TUNE.run:TUNE.walk)*dt*Math.min(len,1)/len;
    if(free(p.x+dx*v,p.z))p.x+=dx*v;
    if(free(p.x,p.z+dz*v))p.z+=dz*v;
    const turn=Math.atan2(dx,dz)-hero.g.rotation.y;
    hero.g.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*14);
    step+=v*3.5;
  }else step=0;
  hero.legs.forEach((l,i)=>l.rotation.x=Math.sin(step+i*Math.PI)*.6);
  p.y=floorY(p.z,p.x);
  const [d0,a0,f]=ui.map(i=>+i.value),[d,a]=camBlend(d0,a0,dt),r=a*Math.PI/180;
  if(camera.fov!=f){camera.fov=f;camera.updateProjectionMatrix()}
  look.lerp(editing?edCam:aim.set(p.x,p.y+1.2,p.z),1-Math.exp(-8*dt));
  camera.position.set(look.x,look.y+Math.sin(r)*d,look.z+Math.cos(r)*d);
  camera.lookAt(look);
  scene.fog.near=d+10;scene.fog.far=d+40;
  if(terrain)terrain.frame(p,dt);
  scene.background.lerp((p.z<-4||AREAS[areaAtZ(p.z)].inside)?dark:sky,.05);scene.fog.color.copy(scene.background);
  flame.scale.y=1+Math.sin(time*11)*.15;
  recesses.forEach((m,i)=>m.scale.setScalar(1+Math.sin(time*2-i*1.2)*.08));
  const label=areaAtZ(p.z)!='camp'?AREAS[areaAtZ(p.z)].name:names.find(n=>p.z>n[0])[1],h=document.getElementById('area');
  if(h.textContent!=label)h.textContent=label;
  editorTick(dt);followerTick(dt);cullCharacters();charTick();tick(p);ambience(p,dt,time);draw();perfFrame();
});
