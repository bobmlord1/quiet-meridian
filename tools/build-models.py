#!/usr/bin/env python3
"""Convert every model listed in tools/models.json into data/models/*.js.

  python3 tools/build-models.py            # all of them
  python3 tools/build-models.py tamsin     # just one
Put new raw Meshy files under assets/raw-models/ and add a line to tools/models.json.
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_model import convert
here = os.path.dirname(os.path.abspath(__file__))
only = set(sys.argv[1:])
total = 0
for m in json.load(open(os.path.join(here, 'models.json'))):
    if only and m['name'] not in only:
        continue
    path, n, meta = convert(os.path.join(here, m['file']), m['name'], m.get('size', 1024))
    total += os.path.getsize(path)
    print('%-12s %6d KB model  %6d KB file  clips=%s' % (m['name'], n // 1024, os.path.getsize(path) // 1024, meta['clips']))
print('total data %.1f MB' % (total / 1048576))
