"""Map cloud word timings (out/align/words.json) onto the recorded script's speakers and spellings.

    python -I scripts/merge-alignment.py out/align/words.json public/<slug>/script.txt public/<slug>/timestamps.json

Speakers come from a difflib alignment of normalised tokens (script numbers are spelled out, the audio
transcript uses digits; unmatched stretches take the speaker of the script words they replace).
"""
import difflib, json, re, sys

words_p, script_p, out_p = sys.argv[1:4]
FIX = {"Tompf": "Trumpf", "Tomf": "Trumpf", "CYMA": "Cymer", "Cyma": "Cymer", "Simer": "Cymer", "TSNC": "TSMC"}

words = json.load(open(words_p, encoding="utf-8"))["words"]
# glue split tokens ("Hi" + "-NA", "50" + ",000")
merged = []
for w in words:
    t = w["text"]
    if merged and (t.startswith("-") or re.match(r"^,\d", t) or re.match(r"^%", t)):
        merged[-1]["text"] += t
        merged[-1]["end"] = w["end"]
    else:
        merged.append(dict(w))
for w in merged:
    core = re.sub(r"[^\w-]", "", w["text"])
    if core in FIX:
        w["text"] = w["text"].replace(core, FIX[core])
    w["text"] = w["text"].replace("Hi-NA", "High-NA").replace("HiNA", "High-NA")

sw = []
for line in open(script_p, encoding="utf-8"):
    m = re.match(r"^\[([A-Z]+)\]", line.strip())
    if not m:
        continue
    spk = m.group(1).lower()
    text = re.sub(r"\[[^\]]*\]", " ", line)
    for tok in text.split():
        n = re.sub(r"[^a-z0-9]", "", tok.lower())
        if n:
            sw.append((n, spk))

norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
a = [norm(w["text"]) for w in merged]
b = [n for n, _ in sw]
sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    for k in range(i1, i2):
        if j2 > j1:
            j = j1 + min(j2 - j1 - 1, int((k - i1) * (j2 - j1) / max(1, i2 - i1)))
        else:
            j = max(0, j1 - 1)
        merged[k]["speaker"] = sw[min(j, len(sw) - 1)][1]

out = [{"text": w["text"], "start": w["start"], "end": w["end"], "speaker": w["speaker"]} for w in merged if w["text"]]
json.dump({"words": out}, open(out_p, "w", encoding="utf-8"), indent=0)
# report speaker runs
runs, cur = [], None
for w in out:
    if not cur or cur[0] != w["speaker"]:
        cur = [w["speaker"], w["start"], w["end"], []]
        runs.append(cur)
    cur[2] = w["end"]
    cur[3].append(w["text"])
for r in runs:
    if r[0] != "narrator":
        print(f"{r[0]:8} {r[1]:7.2f}-{r[2]:7.2f} {' '.join(r[3])}")
print(len(out), "words,", sum(1 for r in runs if r[0] != "narrator"), "viewer runs")
