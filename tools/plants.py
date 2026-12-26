#!/usr/bin/env python3
"""The guard of the plant data. It runs by itself on each commit, or by hand: python3 tools/plants.py
- No source, no number: a value with a number must name a source from data/sources.json, or the commit stops.
- Every picture and every details file must carry the id of a plant in data/plants.json.
- It marks in data/plants.json what each plant has: i = its picture, r = its page is ready."""
import json, os, re, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
load = lambda f: json.load(open(f, encoding='utf-8'))
ids = lambda d, end: {f[:-len(end)] for f in os.listdir(d) if f.endswith(end)} if os.path.isdir(d) else set()
plants, sources, bad = load('data/plants.json'), load('data/sources.json'), []
names = [p['id'] for p in plants]
big, small, details = ids('images/plants', '.webp'), ids('images/plants/small', '.webp'), ids('data/details', '.json')
if len(set(names)) < len(names): bad.append('the same id twice in data/plants.json')
for what, s in (('picture', big | small), ('details', details)):
    bad += [f'{what} "{n}": no plant with this id' for n in sorted(s - set(names))]
bad += [f'picture "{n}": the small copy is missing' for n in sorted(big - small)]

def check(who, what, value, src):
    keys = [k for k in (src or '').split(',') if k]
    bad.extend(f'{who}: {what}: unknown source "{k}"' for k in keys if k not in sources)
    if re.search(r'\d', str(value)) and not keys: bad.append(f'{who}: {what}: "{value}" has no source')

for n in sorted(details):
    d = load(f'data/details/{n}.json')
    if 'crop' in d:  # shared by the whole crop, the plant's own file only says what is different
        c = load(f'data/crops/{d["crop"]}.json'); own = d.get('steps', {})
        bad += [f'{n}: unknown step "{k}"' for k in own if k not in [s[0] for s in c['steps']]]
        d = {**c, **d, 'steps': [own.get(s[0], s) for s in c['steps']]}
    for a, b, s, *_ in d['facts']: check(n, a, b, s)
    for a, m1, m2, _, s, *_ in d['cal']:
        check(n, a, f'months {m1}-{m2}', s)
        if not (1 <= m1 <= 12 and 1 <= m2 <= 12): bad.append(f'{n}: {a}: month outside 1-12')
    for _, title, x, rows, *note in d['steps']:
        for a, b, s in rows: check(n, f'{title}, {a}', b, s)
        if note: check(n, f'{title}, note', note[0], note[1] if len(note) > 1 else '')
        if any(k in x for k in ('range', 'bad')): check(n, f'{title}, drawing', '1', x.get('s'))
        if any(k in x for k in ('depth', 'temp', 'space')) and not any(s for *_, s in rows): bad.append(f'{n}: {title}: drawing has no source')
bad += [f'code "{n}": no plant with this id' for n in load('data/codes.json') if n not in names]
for n, d in load('data/sort.json').items():  # the numbers the list is sorted by
    if n not in names: bad.append(f'sort "{n}": no plant with this id')
    for k, v in d.items():
        for x in (v if k in ('ec', 'ph') else [v]): check(f'sort {n}', k, x[:-1], x[-1])
if bad: sys.exit('STOP, the plant data is not right:\n- ' + '\n- '.join(bad))
for p in plants:
    for k in 'iwr': p.pop(k, None)
    n = p['id']
    if n in small: p['i'] = 1
    if n in details and n in big: p['r'] = 1
new = json.dumps(plants, ensure_ascii=False, separators=(',', ':'))
if new != open('data/plants.json', encoding='utf-8').read(): open('data/plants.json', 'w', encoding='utf-8').write(new)
print(len(plants), 'plants,', sum('i' in p for p in plants), 'with a picture,', sum('r' in p for p in plants), 'with a page')
