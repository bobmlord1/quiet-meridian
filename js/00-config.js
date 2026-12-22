// Numbers you can tune live in the "Camera and look" panel. Copy values you like back into TUNE_DEFAULTS.
const TUNE_DEFAULTS={hatch:.65,wobble:2.2,edge:.9,canvas:1,frame:.97,walk:4.2,run:7,music:.5,sfx:.8};
const TUNE=Object.assign({},TUNE_DEFAULTS);
try{Object.assign(TUNE,JSON.parse(localStorage.getItem('qm-tune')||'{}'))}catch(e){}
const TUNE_U={};for(const k in TUNE)TUNE_U[k]={value:TUNE[k]};

// Areas are built far apart along the z axis; the player is moved between them with a fade.
const AREAS={
  camp:{name:'Expedition Camp',z0:0,half:[12,16],spawn:[0,9]},
  ward:{name:'Market Ward',z0:300,half:[22,17],spawn:[-19.5,0]},
  lantern:{name:'Lantern Close',z0:600,half:[16,14],spawn:[0,10]},
  upper:{name:'Upper Ward',z0:900,half:[18,14],spawn:[0,10]},
  hall:{name:'Castellan\u2019s Hall',z0:1200,half:[11,9],spawn:[0,6],inside:true},
  slate:{name:'Slate Uplands',z0:1500,half:[20,16],spawn:[0,12]},
  sorn:{name:'The Sorn Vault',z0:1800,half:[16,50],spawn:[0,24],inside:true}
};
const areaAtZ=z=>{let b='camp',bd=1e9;for(const k in AREAS){const d=Math.abs(z-AREAS[k].z0);if(d<bd){bd=d;b=k}}return b};
let trans=false;

// Debug and editor buttons show unless the page address ends in ?nodebug
const DEBUG=!/[?&]nodebug/.test(location.search);

// Models: base64 glb data is filled in by data/models/*.js (loaded on demand); PENDING_MODELS collects models early code asks for
const MODEL_DATA={},MODEL_META={},PENDING_MODELS=[];
