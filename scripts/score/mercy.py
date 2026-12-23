"""Mercy: the musical language every part shares, on top of film.py (recorded orchestra, recorded effects, voice first).
THE BELL = the note A. Every theme leans on it, and after the grief is cured (Part of shot 66) it is missing.
MERCY = a lullaby for two hands: harp and glockenspiel in falling pairs, F major. THE LANTERNS = piano and harp climbing in open fifths.
NO NAME = A, then B flat: a question that is never answered. BED NINE = solo cello in D minor. THE DIE = harp clockwork, one breath of nothing, the answer."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

PAIRS = [(81, 77), (79, 76), (77, 74), (76, 72), (77, 74), (79, 72), (81, 77), (84, 81)]


class Mercy(Film):
    def bell(self, f, v=0.3, low=False):
        t = self.s(f)
        self.n("glock", 93, t, 2.4, v * 0.8, hall=0.75, rel=1.8, human=0)
        self.n("harp", 81, t, 2.0, v, hall=0.65, rel=1.4, human=0)
        if low:
            self.n("pno", 45, t, 2.6, v, hall=0.55, rel=1.6, human=0)

    def pad(self, notes, a, b, v=0.26, att=0.8, rel=1.0, trem=False, shape=SOFT, g=0.0):
        d = (b - a) / 60
        for q in notes:
            fam = "cb" if q < 40 else "vc" if q < 55 else "vla" if q < 64 else "vln"
            self.n(fam + "T" if trem and fam != "cb" else fam, q, self.s(a), d, v, hall=0.5, att=min(att, d / 3), rel=rel, shape=shape, gain=g, voices=2 if q > 54 else 1)

    def lullaby(self, a, b, step=34, v=0.3, up=0, bass=(41, 48, 46, 45), full=True):
        """two gentle hands: each pair falls a little, like something being put down carefully"""
        f, i = a, 0
        while f < b - 6:
            hi, lo = PAIRS[i % 8]
            self.n("harp", hi + up, self.s(f), 1.3, v, hall=0.55, rel=1.0, human=0.006)
            self.n("harp", lo + up, self.s(f + 3), 1.3, v * 0.8, hall=0.55, rel=1.0, human=0.006)
            if i % 2 == 0:
                self.n("glock", hi + 12 + up, self.s(f), 0.9, v * 0.42, hall=0.7, rel=0.8, human=0)
            if full and i % 2 == 0:
                q = bass[i // 2 % len(bass)]
                self.n("vcP", q + up, self.s(f), 0.9, v + 0.06, hall=0.45, rel=0.6, human=0.004)
                self.n("harp", q + 12 + up, self.s(f + step / 2), 0.9, v * 0.6, hall=0.5, rel=0.7, human=0.004)
            f, i = f + step, i + 1

    def climb(self, a, b, root=50, n=16, v=0.28, ins="harp"):
        """open fifths climbing from the floor to the dome"""
        sc = [0, 7, 12, 14, 19, 24, 26, 31, 36, 38]
        for i in range(n):
            self.n(ins, root + sc[min(9, i * 10 // n)] + (0 if i % 2 == 0 else 7), self.s(a + (b - a) * i / n), 1.0, v * (0.7 + 0.6 * i / n), hall=0.55, rel=0.8, human=0.005)

    def fall(self, a, b, top=93, n=22, v=0.2, ins="harp"):
        sc = [0, 3, 5, 8, 10, 12]
        for i in range(n):
            k = i * 1.35
            self.n(ins, top - 12 * int(k // 6) - sc[int(k % 6)], self.s(a + (b - a) * i / n), 0.9, v, hall=0.6, rel=0.8, human=0.01)

    def cello(self, seq, v=0.4, ins="vc", hall=0.5):
        """[(frame, note, frames)] one player, one line"""
        for f, q, d in seq:
            self.n(ins, q, self.s(f), d / 60, v, hall=hall, att=0.12, rel=0.45, shape=SWELL)

    def noname(self, f, v=0.34, far=26):
        for i, q in enumerate((69, 70)):
            self.n("pno", q, self.s(f + i * far), 2.2, v, hall=0.65, rel=1.6, human=0)
            self.n("vln", q + 12, self.s(f + i * far), 1.8, v * 0.55, hall=0.7, att=0.4, rel=0.9, shape=SWELL)

    def run(self, a, b, root=38, v=0.24, grow=0.26, step=8):
        """strings that start as a whisper and end as a wave of light"""
        f, i, pat = a, 0, [0, 7, 12, 7, 14, 7, 12, 7]
        while f < b:
            k = (f - a) / (b - a)
            up = 12 * int(k * 2.99)
            self.n("vcS", root + pat[i % 8] + (12 if k > 0.6 else 0), self.s(f), 0.12, v + grow * k, hall=0.4, rel=0.1, human=0.003)
            self.n("vlaS", root + 12 + pat[(i + 3) % 8] + up, self.s(f + step / 2), 0.12, (v + grow * k) * 0.8, hall=0.45, rel=0.1, human=0.003)
            if k > 0.35:
                self.n("vlnS", root + 24 + pat[(i + 5) % 8] + (12 if k > 0.7 else 0), self.s(f), 0.12, (v + grow * k) * 0.75, hall=0.45, rel=0.1, human=0.003)
            f, i = f + step, i + 1

    def ticks(self, a, b, n, v=0.10, seed=1):
        """each lantern is one tiny glass tick; hundreds sound like rain"""
        for i in range(n):
            q = ((i * 7919 + seed * 104729) % 1000) / 1000
            self.n("glock", [88, 93, 96, 100, 91, 98][(i * 5 + seed) % 6], self.s(a + (b - a) * ((i + q) / n)), 0.25, v * (0.6 + 0.7 * q), hall=0.6, rel=0.2, human=0, pan=-0.6 + 1.2 * (((i * 37) % 100) / 100))

    def clock(self, a, b, v=0.3, step=15, q=62):
        f, i = a, 0
        while f < b:
            self.n("vlaP" if i % 2 else "vcP", q + [0, 7, 3, 7][i % 4] - (12 if i % 2 == 0 else 0), self.s(f), 0.16, v, hall=0.4, rel=0.14, human=0.003)
            f, i = f + step, i + 1

    def dice(self, start, hit, res):
        """the die: clockwork that quickens, one breath of nothing, then GOOD (thread hums, warm), BAD (thread snaps) or DISASTER"""
        t, t1, g, i = self.s(start), self.s(hit), 0.17, 0
        while t < t1 - 0.28:
            self.n("harp", [81, 80, 81, 84][i % 4] - 12, t, 0.2, 0.24 + 0.006 * i, hall=0.4, rel=0.14, human=0.002)
            t, g, i = t + g, max(0.07, g * 0.95), i + 1
        if res == "good":
            for k, q in enumerate((65, 69, 72, 77, 81)):
                self.n("harp", q, t1 + k * 0.055, 1.6, 0.38, hall=0.55, rel=1.1, human=0)
                self.n("glock", q + 12, t1 + k * 0.055, 1.2, 0.16, hall=0.7, rel=0.9, human=0)
            self.pad([53, 57, 60, 65], hit, hit + 80, 0.3, att=0.05, rel=1.0, shape=DOWN)
        else:
            self.hit(t1, 0.5 if res == "bad" else 0.75, -1, 38)
            self.c("tbn", [38, 44] if res == "bad" else [38, 39, 44], t1, 1.2, 0.5, hall=0.6, att=0.02, rel=0.7, shape=DOWN, voices=2)

    def low(self, f, root=38, d=2.0, v=0.5, drum=True):
        t = self.s(f)
        for a, q, k in [("tbn", root, 0.9), ("tuba", root - 12, 1.0), ("horn", root + 12, 0.7)]:
            self.n(a, q, t, d, v * k, hall=0.65, att=0.10, rel=1.0, shape=SWELL, voices=2)
        self.n("cb", root - 12 if root - 12 >= 28 else root, t, d, v, hall=0.5, att=0.08, rel=1.0, shape=SWELL)
        if drum:
            self.hit(t, v * 0.8, -3, root)


__all__ = ["Mercy", "DOWN", "FLAT", "SOFT", "SWELL", "UP"]


class Hollow(Mercy):
    """after shot 66 nobody misses anything, so the note A is gone from every instrument; only the years before may still play it"""

    def __init__(self, start, total, seed=3, keep=()):
        super().__init__(start, total, seed)
        self.keep, self.lost = [(self.s(a), self.s(b)) for a, b in keep], 0

    def gone(self, q, t):
        if q % 12 != 9 or any(a <= t < b for a, b in self.keep):
            return False
        self.lost += 1
        return True

    def n(self, name, note, t, d, v=0.5, **k):
        if not self.gone(note, t):
            super().n(name, note, t, d, v, **k)

    def c(self, name, notes, t, d, v=0.5, **k):
        q = [x for x in notes if not self.gone(x, t)]
        if q:
            super().c(name, q, t, d, v, **k)


__all__ = ["Mercy", "Hollow", "DOWN", "FLAT", "SOFT", "SWELL", "UP"]
