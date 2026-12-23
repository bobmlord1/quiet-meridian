import sys, os, json
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(here, '..'))
from make_model import convert
out = os.path.join(here, 'models-notex')
for m in json.load(open(os.path.join(here, '..', 'models.json'))):
    convert(os.path.join(here, '..', m['file']), m['name'], 256, False, out)
print('wrote texture-free test models to', out)
