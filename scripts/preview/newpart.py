"""python out/newpart.py N "doc line" "show json-ish" "places json-ish": PartN.tsx from Part(N-1).tsx, registered."""
import io, re, sys, subprocess
n, doc, show, places = int(sys.argv[1]), sys.argv[2], sys.argv[3], sys.argv[4]
D = "src/videos/zombie-island/"
s = io.open(f"{D}Part{n-1}.tsx", encoding="utf8").read()
s = re.sub(r"^/\*\*.*?\*/", f"/** Zombie Island Part {n} {doc}. Drawn on GLOBAL frames inside a shifted sequence. */", s, count=1, flags=re.S)
for a, b in [(f"P{n-1}", f"P{n}"), (f"part{n-1}", f"part{n}"), (f"Part{n-1}", f"Part{n}"), (f"mix-p{n-1}", f"mix-p{n}")]:
    s = s.replace(a, b)
s = re.sub(r"show=\{\[.*?\]\}", lambda m: "show={[" + show + "]}", s, flags=re.S)
s = re.sub(r"places=\{\[.*?\n    \]\}", lambda m: "places={[\n      " + places + "\n    ]}", s, flags=re.S)
io.open(f"{D}Part{n}.tsx", "w", encoding="utf8", newline="\n").write(s)
subprocess.run([sys.executable, "out/addpart.py", str(n)])
