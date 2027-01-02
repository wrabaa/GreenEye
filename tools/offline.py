#!/usr/bin/env python3
"""Lists every app file with its fingerprint inside sw.js, so the phone saves all of them.
Runs by itself on each commit (git config core.hooksPath .githooks), or by hand: python3 tools/offline.py
Full-size plant photos (images/plants/*.webp, not the small/ thumbnails) are listed separately,
as MEDIA: the app, its data and every thumbnail are all saved right away; a plant's big photo is
only downloaded the first time that plant is actually opened, then kept offline from then on."""
import hashlib, json, os, re, subprocess
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
names = subprocess.check_output(['git', 'ls-files', '-z', '-co', '--exclude-standard'], text=True).split('\0')
skip = re.compile(r'^(sw\.js$|tools/|new-layout/|\.|.*(LICENSE.*|\.md|\.txt|\.DS_Store)$)')
# Kept on GitHub but not used in the app yet, so not saved on the phone. Write names like 'animation/ph.mp4' here, and remove them when a page uses them.
waiting = set()
is_big_photo = lambda n: n.startswith('images/plants/') and not n.startswith('images/plants/small/')
fingerprint = lambda n: hashlib.sha256(open(n, 'rb').read()).hexdigest()
all_names = [n for n in sorted(names) if n and os.path.isfile(n) and not skip.match(n) and n not in waiting]
files = {n: fingerprint(n) for n in all_names if not is_big_photo(n)}
media = {n: fingerprint(n) for n in all_names if is_big_photo(n)}
s = open('sw.js', encoding='utf-8').read()
# The version in Settings goes up by one whenever any app file or plant photo changed
old_files = re.search(r'/\* FILES \*/(.*?)/\* END FILES \*/', s, flags=re.S)
old_media = re.search(r'/\* MEDIA \*/(.*?)/\* END MEDIA \*/', s, flags=re.S)
if old_files and old_media and (json.loads(old_files[1]) != files or json.loads(old_media[1]) != media):
    h = open('settings.js', encoding='utf-8').read()
    h = re.sub(r"(VERSION='1\.)(\d+)", lambda m: m[1] + str(int(m[2]) + 1), h)
    open('settings.js', 'w', encoding='utf-8').write(h)
    files['settings.js'] = fingerprint('settings.js')
s = re.sub(r'(/\* FILES \*/).*?(/\* END FILES \*/)', lambda m: m[1] + json.dumps(files, indent=0, ensure_ascii=False) + m[2], s, flags=re.S)
s = re.sub(r'(/\* MEDIA \*/).*?(/\* END MEDIA \*/)', lambda m: m[1] + json.dumps(media, indent=0, ensure_ascii=False) + m[2], s, flags=re.S)
open('sw.js', 'w', encoding='utf-8').write(s)
print(len(files), 'app files,', round(sum(os.path.getsize(f) for f in files) / 1e6, 1), 'MB saved on the phone right away,',
      len(media), 'big plant photos,', round(sum(os.path.getsize(f) for f in media) / 1e6, 1), 'MB saved the first time each is opened')
