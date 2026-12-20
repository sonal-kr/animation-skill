import io
def sub(p, L):
    s = io.open(p, encoding="utf8").read()
    for a, b in L:
        n = s.count(a)
        print("ok" if n == 1 else "MISS %d" % n, a[:80])
        if n == 1:
            s = s.replace(a, b)
    io.open(p, "w", encoding="utf8", newline="\n").write(s)
D = "src/videos/zombie-island/"
