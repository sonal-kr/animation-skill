"""Finds every shot of the brief in the voice: writes scripts/three-shops/shots.json (shot, start frame, end frame, [word, frame] list)."""
import json, re, difflib
B = open('C:/Users/Admin/Desktop/Begining/production video/video 9 ai/scrit/ANIMATOR-BRIEF 2.md', encoding='utf8').read()
T = json.load(open('public/three-shops/timeline.json', encoding='utf8')); TW = T['words']
N = {'zero':0,'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'eleven':11,'twelve':12,'thirteen':13,'fourteen':14,'fifteen':15,'twenty':20,'thirty':30,'forty':40,'fifty':50,'sixty':60,'seventy':70,'eighty':80,'ninety':90}
cl = lambda s: re.sub(r"[^a-z0-9$%]", '', s.lower().replace('’', "'")).replace('grock', 'grok')
shots = []
for m in re.finditer(r'^\*\*(\d+)\. ([A-Z ]+)\*\* \(\d+s\) "(.*)"\s*$', B, re.M): shots.append((int(m[1]), m[2], m[3]))
want, own = [], []
for i, (n, p, t) in enumerate(shots):
    for w in re.split(r'[\s\-]+', t):
        c = cl(w)
        if c: want.append(c); own.append((n, w))
got = [cl(w['text']) for w in TW]
s = difflib.SequenceMatcher(None, want, got, autojunk=False); at = {}
for a, b, k in s.get_matching_blocks():
    for i in range(k): at[a + i] = b + i
out = []; j = 0
for n, p, t in shots:
    ids = [i for i, o in enumerate(own) if o[0] == n]; hit = [i for i in ids if i in at]
    words = [[own[i][1], TW[at[i]]['startFrame']] for i in hit]
    out.append({'n': n, 'place': p, 'found': round(len(hit) / len(ids), 2), 'first': ids[0] in at, 'a': words[0][1] if words else None, 'b': TW[at[hit[-1]]]['endFrame'] if words else None, 'words': words})
json.dump(out, open('scripts/three-shops/shots.json', 'w', encoding='utf8'))
for q in out: print(q['n'], q['place'], q['a'], q['b'], q['found'], '' if q['first'] else 'FIRST WORD MISSING ' + str(q['words'][:2]))
