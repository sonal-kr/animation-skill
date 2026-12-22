"""every scanned prop must have all its files; prints what is missing"""
import glob, json, os
bad = []
for g in glob.glob("public/mercy/model/*/*.gltf"):
    d = json.load(open(g, encoding="utf8"))
    for x in d.get("buffers", []) + d.get("images", []):
        p = os.path.join(os.path.dirname(g), x.get("uri", ""))
        if not os.path.isfile(p) or os.path.getsize(p) == 0 or ("byteLength" in x and os.path.getsize(p) != x["byteLength"]): bad.append(p)
tex = {os.path.basename(p)[:-6] for p in glob.glob("public/mercy/tex/*.jpg")}
bad += [f"public/mercy/tex/{t}_{k}.jpg" for t in sorted(tex) for k in "dna" if not os.path.isfile(f"public/mercy/tex/{t}_{k}.jpg")]
print("missing:", *bad, sep="\n  ") if bad else print("all assets complete")
raise SystemExit(1 if bad else 0)
