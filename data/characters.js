// Which model replaces which named stand-in figure (every figure with that name, including followers).
// To add one: put the raw Meshy glb under assets/raw-models, add it to tools/models.json, run tools/build-models.py,
// describe it in data/model-config.js, and name it here.
// named people who use the townswoman model; other named people use the townsman
const TOWNSWOMEN=['Lysa','Mira','Nessa','Vessa','Sive','Sera','Edda','Maelin','Hesta','Pellia'];
const CHARACTER_MODELS={Ilyra:'ilyra',Tamsin:'tamsin',Corren:'corren'};
