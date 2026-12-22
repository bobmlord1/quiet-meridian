// ---- "Camera and look" panel: live tuning plus a copyable report ----
function copyText(t){
  return (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(()=>{
    const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()});
}
{
  const box=document.querySelector('details');box.querySelector('summary').textContent='Camera and look';
  const defs=[['hatch','Hatching strength',0,1.2,.05],['wobble','Line wobble',0,6,.1],['edge','Sel-out strength',0,1.5,.05],['canvas','Canvas texture',0,3,.1],['frame','Frame (higher = thinner)',.85,1.05,.01],['walk','Walk speed',2,8,.1],['run','Run speed',4,12,.1],['music','Music volume',0,1,.05],['sfx','Effects volume',0,1,.05]];
  const save=()=>{try{localStorage.setItem('qm-tune',JSON.stringify(TUNE))}catch(e){}};
  const sliders=defs.map(([k,name,lo,hi,st])=>{
    const l=document.createElement('label'),o=document.createElement('output'),i=Object.assign(document.createElement('input'),{type:'range',min:lo,max:hi,step:st,value:TUNE[k]});
    o.textContent=' '+TUNE[k];l.append(name,o,i);box.append(l);
    i.oninput=()=>{TUNE[k]=+i.value;if(TUNE_U[k])TUNE_U[k].value=TUNE[k];o.textContent=' '+TUNE[k];save()};
    return [k,i,o];
  });
  const row=document.createElement('div');row.style.marginTop='8px';box.append(row);
  const b=(t,f)=>{const x=Object.assign(document.createElement('button'),{textContent:t,onclick:e=>{f();e.target.blur()}});x.style.cssText='padding:3px 8px;margin:2px;font-size:13px';row.append(x)};
  b('Copy values',()=>{copyText('const TUNE_DEFAULTS='+JSON.stringify(TUNE)+';');toast('Values copied. Paste them over TUNE_DEFAULTS in js/00-config.js')});
  b('Reset',()=>{for(const [k,i,o] of sliders){TUNE[k]=TUNE_DEFAULTS[k];if(TUNE_U[k])TUNE_U[k].value=TUNE[k];i.value=TUNE[k];o.textContent=' '+TUNE[k]}save()});
  b('Copy report',()=>{copyText(JSON.stringify({area:areaAtZ(hero.g.position.z),x:+hero.g.position.x.toFixed(2),z:+hero.g.position.z.toFixed(2),flags:S,tune:TUNE,layout:laySource,agent:navigator.userAgent},null,1));toast('Report copied')});
}

// ---- title card: the first click also lets the browser start sound ----
{
  const b=$('begin');b.textContent=(S.vessa||S.x!=null)?'Continue':'Begin';
  b.onclick=()=>{$('title').hidden=true;startSound()};b.focus();
}

// ---- tuck the debug and editor buttons into one fold-out menu ----
if(DEBUG){
  const extra=[...bar.querySelectorAll('button')].filter(b=>/^(Debug|Map editor)/.test(b.textContent));
  const box=document.createElement('div');box.style.cssText='display:flex;flex-direction:column;gap:4px;align-items:start';
  let open=false;try{open=localStorage.getItem('qm-dbg')=='1'}catch(e){}
  const tog=Object.assign(document.createElement('button'),{onclick:e=>{open=!open;box.hidden=!open;tog.textContent=open?'Debug \u25be':'Debug \u25b8';try{localStorage.setItem('qm-dbg',open?'1':'0')}catch(x){}e.target.blur()}});
  extra.forEach(b=>box.append(b));box.hidden=!open;tog.textContent=open?'Debug \u25be':'Debug \u25b8';bar.append(tog,box);
}
