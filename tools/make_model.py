#!/usr/bin/env python3
"""Slim a Meshy .glb and turn it into a data file the game can embed.

  python3 tools/make_model.py path/to/model.glb tamsin            (one model)
  python3 tools/build-models.py                                   (everything listed in tools/models.json)

Writes data/models/<name>.js. The colour texture is shrunk to --size pixels (JPEG); the normal map, metal/roughness map
and any other images are dropped, since the storybook style does not use them. Mesh, skeleton and animations are kept.
For characters it also finds the standing frame of the walk clip. Needs Python 3 and Pillow (pip install pillow).
"""
import sys, struct, json, io, base64, os, math, argparse
from PIL import Image


def parse(data):
    off, j, binc = 12, None, b''
    while off < len(data):
        length, kind = struct.unpack('<I4s', data[off:off + 8])
        chunk = data[off + 8:off + 8 + length]
        if kind == b'JSON':
            j = json.loads(chunk)
        else:
            binc = chunk
        off += 8 + length
    return j, binc


def pack(j, binc):
    js = json.dumps(j, separators=(',', ':')).encode()
    js += b' ' * ((-len(js)) % 4)
    binc += b'\0' * ((-len(binc)) % 4)
    return (struct.pack('<4sII', b'glTF', 2, 20 + len(js) + 8 + len(binc)) + struct.pack('<I4s', len(js), b'JSON') + js
            + struct.pack('<I4s', len(binc), b'BIN\0') + binc)


def slim(data, size=1024, keep_texture=True):
    j, binc = parse(data)
    views = j['bufferViews']
    mats = j.get('materials', [])
    view = lambda i: binc[views[i].get('byteOffset', 0):views[i].get('byteOffset', 0) + views[i]['byteLength']]
    base_view, jpeg = None, None
    if keep_texture and mats and 'baseColorTexture' in mats[0].get('pbrMetallicRoughness', {}):
        image = j['images'][j['textures'][mats[0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]
        base_view = image['bufferView']
        im = Image.open(io.BytesIO(view(base_view))).convert('RGB').resize((size, size), Image.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, 'JPEG', quality=86, optimize=True)
        jpeg = buf.getvalue()
    image_views = {img['bufferView'] for img in j.get('images', [])}
    keep = [i for i in range(len(views)) if i not in image_views or i == base_view]
    remap, out_views, chunks, cur = {}, [], [], 0
    for i in keep:
        payload = jpeg if i == base_view else view(i)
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
    for m in mats:
        m.pop('normalTexture', None)
        m.pop('occlusionTexture', None)
        m.pop('emissiveTexture', None)
        pbr = m.setdefault('pbrMetallicRoughness', {})
        pbr.pop('metallicRoughnessTexture', None)
        if base_view is not None:
            pbr['baseColorTexture'] = {'index': 0}
        else:
            pbr.pop('baseColorTexture', None)
    if base_view is not None:
        j['images'] = [{'bufferView': remap[base_view], 'mimeType': 'image/jpeg', 'name': 'BaseColor'}]
        j['textures'] = [{'sampler': 0, 'source': 0}]
    else:
        j['images'], j['textures'] = [], []
    binout = b''.join(chunks)
    j['buffers'] = [{'byteLength': len(binout) + (-len(binout)) % 4}]
    return pack(j, binout), j


def idle_time(data):
    """The moment of the walk clip where the legs are closest together."""
    j, binc = parse(data)
    names = [n.get('name', '') for n in j['nodes']]
    acc, views = j['accessors'], j['bufferViews']

    def read(i, n):
        a = acc[i]
        v = views[a['bufferView']]
        count = a['count'] * n
        start = v.get('byteOffset', 0) + a.get('byteOffset', 0)
        return struct.unpack('<%df' % count, binc[start:start + count * 4])

    walk = next((a for a in j.get('animations', []) if 'walk' in (a.get('name') or '').lower()), None)
    if not walk:
        return 0.0
    rot = {}
    for c in walk['channels']:
        nm = names[c['target']['node']]
        if c['target']['path'] == 'rotation' and nm.endswith(('LeftUpLeg', 'RightUpLeg')):
            s = walk['samplers'][c['sampler']]
            rot[nm.split(':')[-1]] = (read(s['input'], 1), read(s['output'], 4))
    if len(rot) < 2:
        return 0.0
    pitch = lambda q: math.atan2(2 * (q[3] * q[0] + q[1] * q[2]), 1 - 2 * (q[0] * q[0] + q[1] * q[1]))
    (tl, ql), (tr, qr) = rot['LeftUpLeg'], rot['RightUpLeg']
    best = min(range(len(tl)), key=lambda i: abs(pitch(ql[4 * i:4 * i + 4]) - pitch(qr[4 * i:4 * i + 4])))
    return round(tl[best], 4)


def convert(src, name, size=1024, texture=True, out_dir=None):
    data = open(src, 'rb').read()
    glb, j = slim(data, size, texture)
    out_dir = out_dir or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'models')
    os.makedirs(out_dir, exist_ok=True)
    meta = {'idle': idle_time(data), 'clips': [a.get('name') for a in j.get('animations', [])]}
    path = os.path.join(out_dir, name + '.js')
    open(path, 'w').write('// %s (Meshy). Colour texture %d px; other maps dropped.\nMODEL_DATA[%s]="%s";\nMODEL_META[%s]=%s;\n'
                          % (name, size, json.dumps(name), base64.b64encode(glb).decode(), json.dumps(name), json.dumps(meta)))
    return path, len(glb), meta


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('glb')
    ap.add_argument('name')
    ap.add_argument('--size', type=int, default=1024)
    ap.add_argument('--no-texture', action='store_true')
    ap.add_argument('--out')
    a = ap.parse_args()
    path, n, meta = convert(a.glb, a.name, a.size, not a.no_texture, a.out)
    print('wrote %s (%d KB model) clips=%s idle=%s' % (path, n // 1024, meta['clips'], meta['idle']))
    print('Next: describe it in data/model-config.js, then reload the game.')
