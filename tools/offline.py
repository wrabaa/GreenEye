#!/usr/bin/env python3
"""Lists every app file with its fingerprint inside sw.js, so the phone saves all of them.
Runs by itself on each commit (git config core.hooksPath .githooks), or by hand: python3 tools/offline.py"""
import hashlib, json, os, re, subprocess
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
names = subprocess.check_output(['git', 'ls-files', '-z', '-co', '--exclude-standard'], text=True).split('\0')
skip = re.compile(r'^(sw\.js$|tools/|\.|.*(LICENSE.*|\.md|\.txt|\.DS_Store)$)')
# Kept on GitHub but not used in the app yet, so not saved on the phone. Write names like 'animation/ph.mp4' here, and remove them when a page uses them.
waiting = {'plant.html', 'images/plants/tomato-round.webp', 'images/plants/basil.webp'}
files = {n: hashlib.sha256(open(n, 'rb').read()).hexdigest() for n in sorted(names)
         if n and os.path.isfile(n) and not skip.match(n) and n not in waiting}
s = open('sw.js', encoding='utf-8').read()
s = re.sub(r'(/\* FILES \*/).*?(/\* END \*/)', lambda m: m[1] + json.dumps(files, indent=0, ensure_ascii=False) + m[2], s, flags=re.S)
open('sw.js', 'w', encoding='utf-8').write(s)
print(len(files), 'files,', round(sum(os.path.getsize(f) for f in files) / 1e6, 1), 'MB saved on the phone')
