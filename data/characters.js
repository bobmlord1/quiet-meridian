// Character models by name. Each entry replaces the matching stand-in figure everywhere that name appears.
// To add one: run tools/make-character.py on your Meshy glb, add its data file to index.html, then register it here.
//   height  how tall to make it in metres (default 1.9)
//   outline thickness of the dark outline (default 0.02)
//   idle    which moment of the walk clip to hold while standing still (legs and hips are reset to the rest pose)
const CHARACTER_MODELS={};
if(typeof ILYRA_GLB!=='undefined')CHARACTER_MODELS.Ilyra={glb:ILYRA_GLB,height:1.9,outline:.02,idle:.4667};
