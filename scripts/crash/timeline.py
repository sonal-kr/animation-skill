"""Voice timing + the brief's 123 shots -> src/videos/crash/cues.ts, src/videos/crash/voice.json (frames at 60 fps)."""
import json, re, difflib, sys
BRIEF = "C:/Users/Admin/Desktop/Begining/production video/video 11 ai/scrit/ANIMATOR-BRIEF.md"
U = dict(zip("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(), range(20))); T = dict(zip("twenty thirty forty fifty sixty seventy eighty ninety".split(), range(20, 100, 10)))
SAME = {'role': 'roll', 'nour': 'noor', 'nor': 'noor', 'oren': 'auren', 'practice': 'practise', 'anymore': 'more'}
def toks(s): return [SAME.get(q, q) for q in re.findall(r"[a-z0-9']+", s.lower().replace("-", " ").replace("’", "'").replace(",000", "000").replace("%", " percent").replace("dollars", "").replace("$", ""))]
def num(ts):
    o, i = [], 0
    while i < len(ts):
        t, j, v = ts[i], i, None
        if t == "a" and i + 1 < len(ts) and ts[i + 1] == "hundred": v, j = 100, i + 2
        elif t in T: v, j = T[t], i + 1; v, j = (v + U[ts[j]], j + 1) if j < len(ts) and ts[j] in U and 0 < U[ts[j]] < 10 else (v, j)
        elif t in U and U[t] != 1: v, j = U[t], i + 1
        elif t == "one" and i + 1 < len(ts) and ts[i + 1] == "hundred": v, j = 100, i + 2
        elif t == "one" and i + 1 < len(ts) and ts[i + 1] == "and": pass
        if v is not None and j < len(ts) and ts[j] == "hundred": v, j = v * 100, j + 1
        if v is not None and v >= 100 and v % 100 == 0 and v < 1000 and j + 1 < len(ts) and ts[j] == "and" and (ts[j + 1] in T or ts[j + 1] in U):
            w1 = T.get(ts[j + 1], U.get(ts[j + 1])); j += 2; v += w1
            if w1 >= 20 and j < len(ts) and U.get(ts[j], 99) < 10: v += U[ts[j]]; j += 1
        if v is None: v, j = t, i + 1
        o.append((str(v), i)); i = j
    return o
src = open(BRIEF, encoding="utf8").read(); sh = []
for m in re.finditer(r'^\*\*(\d+)\. ([A-Z\' ]+), ([^*]+)\*\* \(\S+ (\d+)s\) "(.*)"\s*$', src, re.M): sh.append(dict(n=int(m[1]), place=m[2].strip(), t=m[3], text=m[5]))
sc = [(int(m[1]), m.start()) for m in re.finditer(r"^### S0(\d)", src, re.M)]
for s in sh: p = src.index(f"**{s['n']}. "); s["scene"] = max(k for k, a in sc if a < p)
assert len(sh) == 123, len(sh)
W = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "out/cr/words.json", encoding="utf8")); w = W["words"]
A, own = [], []
for k, s in enumerate(sh):
    for t, _ in num(toks(s["text"])): A.append(t); own.append(k)
raw, ri = [], []
for i, x in enumerate(w):
    for t in toks(x["text"]): raw.append(t); ri.append(i)
B, wi = [], []
for t, i in num(raw): B.append(t); wi.append(ri[i])
al = {}
for a, b, n in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
    for q in range(n): al[a + q] = b + q
first, last = {}, {}
for i, k in enumerate(own):
    if i in al: first.setdefault(k, (i, al[i])); last[k] = (i, al[i])
print("unmatched script words:", [(sh[own[i]]["n"], A[i]) for i in range(len(A)) if i not in al])
heard = set(al.values()); print("extra heard:", [(B[i], round(w[wi[i]]["start"], 1)) for i in range(len(B)) if i not in heard])
st = []
for k, s in enumerate(sh):
    if s['n'] == 123: st.append(711.0); continue  # the recording has no last line
    i0 = own.index(k); i, b = first[k]; miss = i - i0; j = wi[max(0, b - miss)]; st.append(w[j]["start"])
    if miss: print("shot", s["n"], "first words fuzzy:", s["text"][:40], "->", w[j]["text"], round(w[j]["start"], 2))
total = round(W["duration"] * 60); F = []
for k, t in enumerate(st):
    if k == 0: F.append(0); continue
    prev = max(x["end"] for x in w if x["start"] < t - 0.01); gap = max(0, t - prev); F.append(round((t - min(0.16, gap * 0.6)) * 60))
for a, b in zip(F, F[1:]): assert b > a, (a, b)
TAIL = 432; ends = F[1:] + [total + TAIL]; parts = []
for n in range(1, 9): ks = [k for k, s in enumerate(sh) if s["scene"] == n]; parts.append((n, F[ks[0]], ends[ks[-1]]))
with open("src/videos/crash/cues.ts", "w", encoding="utf8", newline="\n") as f:
    f.write("/** Made by scripts/crash/timeline.py from the voice timing. Frames at 60 fps on one clock. */\nimport V from \"./voice.json\";\nexport const VOICE = %d, TOTAL = %d;\n" % (total, total + TAIL))
    f.write("".join("export const P%d = { start: %d, total: %d };\n" % (n, a, b - a) for n, a, b in parts)); f.write("export const PARTS = [" + ", ".join("P%d" % p[0] for p in parts) + "].map((p) => ({ start: p.start, end: p.start + p.total }));\n")
    f.write("/** shot number: start, end */\nexport const SHOT: Record<number, { a: number; b: number; d: number }> = {\n" + "".join("  %d: { a: %d, b: %d, d: %s }, // %s\n" % (s["n"], F[k], ends[k], re.search(r"\d+", s["t"])[0], s["place"]) for k, s in enumerate(sh)) + "};\n")
    f.write("""export const from = (n: number) => SHOT[n].a, to = (n: number) => SHOT[n].b;
/** the frame on which a word of a shot is spoken (i = which one, if it comes more than once) */
export function say(n: number, word: string, i = 0): number { const s = SHOT[n], w = word.toLowerCase(); let k = 0; for (const [t, a] of V as [string, number][]) { if (a < s.a - 3 || a >= s.b - 3) continue; if (t.toLowerCase().replace(/[^a-z0-9']/g, "") === w && k++ === i) return a; } throw new Error(`shot ${n}: no word "${word}"`); }
""")
json.dump([[x["text"], round(x["start"] * 60)] for x in w], open("src/videos/crash/voice.json", "w", encoding="utf8"))
with open("out/cr/tl.txt", "w", encoding="utf8") as g:
    for k, s in enumerate(sh): ws = [x for x in w if F[k] - 3 <= round(x["start"] * 60) < ends[k] - 3]; g.write(f"{s['n']} {s['place']} {F[k]} +{ends[k]-F[k]} | " + " ".join(f"{x['text']}@{round(x['start']*60)-F[k]}" for x in ws) + "\n")
print(parts, total)
