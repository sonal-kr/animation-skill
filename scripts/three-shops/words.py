"""checks every say(shot, word) used in the parts against the voice"""
import json, re, glob
v = json.load(open('src/videos/three-shops/voice.json')); sh = dict((n, s) for n, s in v['shots']); order = [n for n, s in v['shots']]; cl = lambda s: re.sub(r'[^a-z0-9$]', '', s.lower()); bad = 0
for p in glob.glob('src/videos/three-shops/**/*.ts*', recursive=True):
    for a, w, k in sorted(set(re.findall(r'say\((\d+), "([^"]+)"(?:, (\d+))?', open(p, encoding='utf8').read()))):
        n = int(a); i = order.index(n) if n in order else -1
        if i < 0: print('NO SHOT', n); continue
        b = sh[order[i + 1]] if i + 1 < len(order) else v['end']; ws = [(t, f) for t, f in v['words'] if sh[n] - 1 <= f < b]
        if sum(cl(t) == cl(w) for t, f in ws) <= int(k or 0): bad += 1; print('MISSING', p[-7:], n, w, k, '|', ' '.join(f'{t}@{f}' for t, f in ws)[:300])
print('checked', bad, 'missing')
