"""prints the look-test job list: python scripts/norhaven/sheets.py "0.3,0.8" [scenes or shot numbers like s1 s4 23 88] : one machine per scene, sheets of 12"""
import re, sys, json
src = open('src/videos/norhaven/cues.ts', encoding='utf8').read(); S = {int(a): (int(b), int(c)) for a, b, c in re.findall(r'^  (\d+): \{ a: (\d+), b: (\d+)', src, re.M)}; P = [(int(n), int(a), int(a) + int(t)) for n, a, t in re.findall(r'P(\d) = \{ start: (\d+), total: (\d+)', src)]
fr = [float(x) for x in sys.argv[1].split(',')]; want = sys.argv[2:]; jobs = []
for n, a, b in P:
    L = [k for k, (x, y) in S.items() if a <= x < b and (not want or f's{n}' in want or str(k) in want)]; F = [round(S[k][0] + (S[k][1] - S[k][0] - 1) * q) for k in L for q in fr]
    if F: jobs.append([["sheet", f"s{n}-{i // 12}", F[i:i + 12], 3, 960] for i in range(0, len(F), 12)])
print(json.dumps(jobs, separators=(',', ':')))
