#!/usr/bin/env python3
"""Build a single-file copy of the game (everything inlined) for previewing in chat or sharing as one file.

  python3 tools/build-preview.py [output.html]

Three.js comes from a CDN in the single file; all scripts, styles and models (data/models/*.js) are inlined.
"""
import re, glob, os, sys
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(root)
out = sys.argv[1] if len(sys.argv) > 1 else 'preview.html'
h = open('index.html').read()
h = h.replace('<link rel="stylesheet" href="css/style.css">', '<style>\n' + open('css/style.css').read() + '</style>')
def inline(m):
    src = m.group(1)
    if src == 'vendor/three.min.js':
        return '<script src="https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js"></script>'
    text = '<script>\n' + open(src).read() + '\n</script>'
    if src == 'js/00-config.js':                       # models must exist before the code that asks for them
        for f in sorted(glob.glob('data/models/*.js')):
            text += '\n<script>\n' + open(f).read() + '\n</script>'
    return text
h = re.sub(r'<script src="([^"]+)"></script>', inline, h)
open(out, 'w').write(h)
print('wrote %s (%.1f MB)' % (out, len(h) / 1048576))
