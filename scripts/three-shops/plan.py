"""prints a look plan: plan.py <first shot> <last shot> <machines> [k1,k2] : frames at these fractions of every shot, sheets of 6"""
import json, sys
v = json.load(open('src/videos/three-shops/voice.json')); S = v['shots']; a, b, m = map(int, sys.argv[1:4]); ks = [float(x) for x in (sys.argv[4] if len(sys.argv) > 4 else '0.4,0.88').split(',')]
fr = []
for i, (n, s) in enumerate(S):
    e = S[i + 1][1] if i + 1 < len(S) else v['end'] - 130
    if a <= n <= b: fr += [round(s + (e - s) * k) for k in ks]
sh = [["sheet", f"f{fr[i]:05d}", fr[i:i + 6], 2, 960] for i in range(0, len(fr), 6)]
print(json.dumps([x for x in [sh[k * -(-len(sh) // m):(k + 1) * -(-len(sh) // m)] for k in range(m)] if x], separators=(',', ':')))
