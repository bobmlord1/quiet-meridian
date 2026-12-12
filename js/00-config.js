// Numbers you can tune live in the "Camera and look" panel. Copy values you like back into TUNE_DEFAULTS.
const TUNE_DEFAULTS={hatch:.65,wobble:2.2,edge:.9,canvas:1,frame:.97,walk:4.2,run:7};
const TUNE=Object.assign({},TUNE_DEFAULTS);
try{Object.assign(TUNE,JSON.parse(localStorage.getItem('qm-tune')||'{}'))}catch(e){}
const TUNE_U={};for(const k in TUNE)TUNE_U[k]={value:TUNE[k]};
