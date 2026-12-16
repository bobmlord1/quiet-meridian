#!/usr/bin/env python3
"""Turn a Meshy .glb into a slim data file the game can embed.

  python3 tools/make-character.py path/to/model.glb Tamsin

Writes data/<name>-glb.js (const <NAME>_GLB="...") and prints the lines to add to index.html and data/characters.js.
It shrinks the colour texture to 1024 px (JPEG), drops the normal map and any other images, and keeps the mesh,
skeleton and animations. Needs Python 3 and Pillow (pip install pillow).
"""
import sys, struct, json, io, base64, os
from PIL import Image

if len(sys.argv) < 3:
    sys.exit(__doc__)
src, name = sys.argv[1], sys.argv[2]
SIZE = 1024

data = open(src, 'rb').read()
off, j, binc = 12, None, b''
while off < len(data):
    length, kind = struct.unpack('<I4s', data[off:off + 8])
    chunk = data[off + 8:off + 8 + length]
    if kind == b'JSON':
        j = json.loads(chunk)
    else:
        binc = chunk
    off += 8 + length

views = j['bufferViews']
mat = j['materials'][0]
pbr = mat['pbrMetallicRoughness']
view = lambda i: binc[views[i].get('byteOffset', 0):views[i].get('byteOffset', 0) + views[i]['byteLength']]

base_view = None            # the buffer view holding the base colour image
new_jpeg = None
if 'baseColorTexture' in pbr:
    image = j['images'][j['textures'][pbr['baseColorTexture']['index']]['source']]
    base_view = image['bufferView']
    im = Image.open(io.BytesIO(view(base_view))).convert('RGB').resize((SIZE, SIZE), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=88, optimize=True)
    new_jpeg = buf.getvalue()

image_views = {img['bufferView'] for img in j.get('images', [])}
keep = [i for i in range(len(views)) if i not in image_views or i == base_view]

remap, out_views, chunks, cur = {}, [], [], 0
for i in keep:
    payload = new_jpeg if i == base_view else view(i)
    pad = (-cur) % 4
    chunks.append(b'\0' * pad)
    cur += pad
    v = {k: val for k, val in views[i].items() if k not in ('byteOffset', 'byteLength')}
    v.update(buffer=0, byteOffset=cur, byteLength=len(payload))
    remap[i] = len(out_views)
    out_views.append(v)
    chunks.append(payload)
    cur += len(payload)
for a in j['accessors']:
    if 'bufferView' in a:
        a['bufferView'] = remap[a['bufferView']]
j['bufferViews'] = out_views

mat.pop('normalTexture', None)
if base_view is not None:
    j['images'] = [{'bufferView': remap[base_view], 'mimeType': 'image/jpeg', 'name': 'BaseColor'}]
    j['textures'] = [{'sampler': 0, 'source': 0}]
    pbr['baseColorTexture'] = {'index': 0}
else:
    j['images'], j['textures'] = [], []

binout = b''.join(chunks)
binout += b'\0' * ((-len(binout)) % 4)
j['buffers'] = [{'byteLength': len(binout)}]
js = json.dumps(j, separators=(',', ':')).encode()
js += b' ' * ((-len(js)) % 4)
glb = (struct.pack('<4sII', b'glTF', 2, 20 + len(js) + 8 + len(binout)) + struct.pack('<I4s', len(js), b'JSON') + js
       + struct.pack('<I4s', len(binout), b'BIN\0') + binout)

const = name.upper() + '_GLB'
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
path = os.path.join(root, 'data', name.lower() + '-glb.js')
open(path, 'w').write('// %s, made in Meshy. Base colour is %d px; the normal map was dropped.\nconst %s="%s";\n' % (name, SIZE, const, base64.b64encode(glb).decode()))
print('wrote', path, '(%d KB model)' % (len(glb) // 1024))
print('animations:', [a.get('name') for a in j.get('animations', [])])
print('\nNext:')
print('  1. add  <script src="data/%s-glb.js"></script>  to index.html, next to data/ilyra-glb.js' % name.lower())
print('  2. add to data/characters.js:')
print("     if(typeof %s!=='undefined')CHARACTER_MODELS.%s={glb:%s,height:1.9,outline:.02,idle:.4667};" % (const, name, const))
