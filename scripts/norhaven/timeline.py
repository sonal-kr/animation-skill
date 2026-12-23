"""Voice timing + the brief's 111 shots -> public/norhaven/timeline.json and src/videos/norhaven/cues.ts (frames at 60 fps)."""
import json, re, difflib, sys
BRIEF = sys.argv[1] if len(sys.argv) > 1 else "C:/Users/Admin/Desktop/Begining/production video/video 10 ai/scrit/ANIMATOR-BRIEF.md"
U = dict(zip("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(), range(20))); T = dict(zip("twenty thirty forty fifty sixty seventy eighty ninety".split(), range(20, 100, 10)))
def toks(s): return re.findall(r"[a-z0-9']+", s.lower().replace("-", " ").replace("\u2019", "'").replace(",000", "000"))
def num(ts):
    """number words to digits; keeps the index of the first source word"""
    o, i = [], 0
    while i < len(ts):
        t, j, v = ts[i], i, None
        if t == "a" and i + 1 < len(ts) and ts[i + 1] == "hundred": v, j = 100, i + 2
        elif t in T: v, j = T[t], i + 1; v, j = (v + U[ts[j]], j + 1) if j < len(ts) and ts[j] in U and 0 < U[ts[j]] < 10 else (v, j)
        elif t in U and U[t] != 1: v, j = U[t], i + 1
        elif t == "one" and i + 1 < len(ts) and ts[i + 1] == "hundred": v, j = 100, i + 2
        if v == 100 and j < len(ts) and ts[j] == "and" and j + 1 < len(ts) and (ts[j + 1] in T or ts[j + 1] in U):
            q = ts[j + 1]; v += T.get(q, U.get(q, 0)); j += 2
        if v is None: v, j = t, i + 1
        o.append((str(v), i)); i = j
    return o
src = open(BRIEF, encoding="utf8").read(); sh, day = [], 0
for m in re.finditer(r'^\*\*(\d+)\. ([A-Z ]+), day (\d+)\*\* \(\S+ (\d+)s\) "(.*)"\s*$', src, re.M): sh.append(dict(n=int(m[1]), place=m[2].strip(), day=int(m[3]), text=m[5]))
sc = [(int(m[1]), m.start()) for m in re.finditer(r"^### S0(\d)", src, re.M)]
for s in sh: p = src.index(f"**{s['n']}. "); s["scene"] = max(k for k, a in sc if a < p)
assert len(sh) == 111, len(sh)
W = json.load(open("out/align10/words.json", encoding="utf8")); w = W["words"]
A, own = [], []
for k, s in enumerate(sh):
    for t, _ in num(toks(s["text"])): A.append(t); own.append(k)
B, wi = [], []
raw, ri = [], []
for i, x in enumerate(w):
    for t in toks(x["text"]): raw.append(t); ri.append(i)
for t, i in num(raw): B.append(t); wi.append(ri[i])
al = {}
for a, b, n in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
    for q in range(n): al[a + q] = b + q
first, last = {}, {}
for i, k in enumerate(own):
    if i in al: first.setdefault(k, (i, al[i])); last[k] = (i, al[i])
st = []
for k, s in enumerate(sh):
    i0 = own.index(k); i, b = first[k]; miss = i - i0; j = wi[b - miss] if miss else wi[b]; st.append(w[j]["start"])
    if miss: print("shot", s["n"], "first words fuzzy:", s["text"][:40], "->", w[j]["text"], round(w[j]["start"], 2))
total = round(W["duration"] * 60); F = []
for k, t in enumerate(st):
    if k == 0: F.append(0); continue
    prev = max(x["end"] for x in w if x["start"] < t - 0.01); gap = max(0, t - prev); F.append(round((t - min(0.16, gap * 0.6)) * 60))
for a, b in zip(F, F[1:]): assert b > a, (a, b)
json.dump({"fps": 60, "durationInFrames": total, "words": [{"text": x["text"], "startFrame": round(x["start"] * 60), "endFrame": round(x["end"] * 60)} for x in w]}, open("public/norhaven/timeline.json", "w", encoding="utf8"))
TAIL = 200; ends = F[1:] + [total + TAIL]
parts = []
for n in range(1, 9): ks = [k for k, s in enumerate(sh) if s["scene"] == n]; parts.append((n, F[ks[0]], ends[ks[-1]]))
with open("src/videos/norhaven/cues.ts", "w", encoding="utf8", newline="\n") as f:
    f.write("/** Made by scripts/norhaven/timeline.py from the voice timing. Frames at 60 fps on one clock. */\nexport const VOICE = %d, TOTAL = %d;\n" % (total, total + TAIL))
    f.write("".join("export const P%d = { start: %d, total: %d };\n" % (n, a, b - a) for n, a, b in parts)); f.write("export const PARTS = [" + ", ".join("P%d" % p[0] for p in parts) + "].map((p) => ({ start: p.start, end: p.start + p.total }));\n")
    f.write("/** shot number: start, end, day */\nexport const SHOT: Record<number, { a: number; b: number; day: number }> = {\n" + "".join("  %d: { a: %d, b: %d, day: %d }, // %s\n" % (s["n"], F[k], ends[k], s["day"], s["place"]) for k, s in enumerate(sh)) + "};\n")
for k, s in enumerate(sh):
    ws = [x for x in w if F[k] - 3 <= round(x["start"] * 60) < ends[k] - 3]; print(s["n"], s["place"], "d%d" % s["day"], F[k], ends[k] - F[k], "|", " ".join(f"{x['text']}@{round(x['start']*60)-F[k]}" for x in ws))
print(parts)
