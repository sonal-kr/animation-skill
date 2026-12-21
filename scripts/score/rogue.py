"""Rogue AI: the musical language every part shares, on top of film.py (recorded orchestra + recorded effects, voice first).
VANTA = F minor, four notes F, A flat, E, G on low brass: the third and fourth never settle. THE MACHINE = spiccato sixteenths locked to the picture (one beat = 30 frames).
MONEY = pizzicato and glockenspiel in A flat. THE DIE = harp clockwork, a breath of nothing, the verdict. THE DIARY = solo piano over still strings.
THE NIGHT DESK = bassoon and walking pizzicato in D minor. PEOPLE = oboe and warm strings in F major. All frames are global."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

VANTA = [53, 56, 52, 55]


class Rogue(Film):
    def t(self, f):
        return self.s(f)

    # ── weight ──
    def braam(self, f, root=41, d=1.6, v=0.6, drum=True, g=0.0):
        """the big low chord: trombones, tuba, horns, basses, one drum"""
        t = self.s(f)
        for a, q, k in [("tbn", root, 1.0), ("tbn", root + 7, 0.9), ("tuba", root - 12, 0.9), ("horn", root + 12, 0.85)]:
            self.n(a, q, t, d, v * k, hall=0.62, att=0.03, rel=0.9, shape=DOWN, gain=g, voices=2)
        self.n("cb", root - 12, t, d, v, hall=0.5, att=0.03, rel=0.8, shape=DOWN, gain=g)
        if drum:
            self.hit(t, min(0.9, v + 0.1), g - 1, root - 3)

    def boom(self, f, g=-9, speed=0.42, d=2.6, lp=900):
        """a sheet of steel falling, slowed down until it is a building"""
        self.shot("1771", self.s(f), g, d=d, lp=lp, hall=0.6, speed=speed)

    def riser(self, end, n=90, top=77, v=0.34):
        """strings climb in half steps into the cut, a cymbal opens behind them"""
        a, i, k = end - n, 0, 9
        while i < k:
            f = a + n * i / k
            for ins, q in [("vlnT", top - k + i), ("vlaT", top - 12 - k + i)]:
                self.n(ins, q, self.s(f), n / k / 60 + 0.12, v * (0.45 + 0.6 * i / k), hall=0.5, att=0.05, rel=0.12)
            i += 1
        self.swell(self.s(end), min(2.2, n / 60), -2)

    # ── motion ──
    def machine(self, a, b, roots, v=0.34, grow=0.12, step=7.5, bar=60, low=True):
        """sixteenths on cellos and violas; roots change every bar"""
        f, i = a, 0
        while f < b - 4:
            k = (f - a) / max(1, b - a)
            r = roots[int((f - a) // bar) % len(roots)]
            pat = [0, 12, 7, 12, 3, 12, 7, 12]
            acc = 1.3 if i % 4 == 0 else 0.85
            self.n("vcS", r + pat[i % 8], self.s(f), 0.1, (v + grow * k) * acc, hall=0.38, rel=0.09, human=0.003)
            if i % 2 == 0:
                self.n("vlaS", r + 12 + [0, 7, 3, 8][i // 2 % 4], self.s(f), 0.1, (v + grow * k) * 0.8, hall=0.42, rel=0.09, human=0.003)
            if low and i % 8 == 0:
                self.n("cbP", r - 12 if r - 12 >= 29 else r, self.s(f), 0.6, 0.5, hall=0.42, rel=0.4, human=0.002)
                self.n("bd", 60, self.s(f), 0.6, 0.26 + 0.12 * k, hall=0.42, rel=0.4, human=0)
            f, i = f + step, i + 1

    def tick(self, a, b, step=30, v=0.16, q=96):
        f, i = a, 0
        while f < b:
            self.n("glock", q - (5 if i % 2 else 0), self.s(f), 0.2, v, hall=0.45, rel=0.12, human=0)
            f, i = f + step, i + 1

    def heart(self, a, b, step=52, v=0.4):
        f = a
        while f < b:
            self.n("bd", 60, self.s(f), 0.5, v, hall=0.35, rel=0.35, human=0)
            self.n("bd", 60, self.s(f + 13), 0.5, v * 0.7, hall=0.35, rel=0.35, human=0)
            f += step

    # ── tunes ──
    def motif(self, f, ins="horn", up=0, step=26, v=0.42, d=0.6, hold=1.4, notes=VANTA):
        for i, q in enumerate(notes):
            self.n(ins, q + up, self.s(f + i * step), hold if i == len(notes) - 1 else d, v, hall=0.6, att=0.04, rel=0.5, shape=DOWN if i < len(notes) - 1 else SOFT, voices=2 if ins in ("horn", "tbn") else 1)

    def pad(self, notes, a, b, v=0.26, att=0.7, rel=0.9, trem=False, shape=SOFT):
        d = (b - a) / 60
        for q in notes:
            fam = ("cb" if q < 40 else "vc" if q < 55 else "vla" if q < 64 else "vln")
            self.n(fam + "T" if trem and fam != "cb" else fam, q, self.s(a), d, v, hall=0.5, att=min(att, d / 3), rel=rel, shape=shape)

    def money(self, a, b, up=0, v=0.32, step=15):
        """little pizzicato walk with coins on top"""
        bass, tune = [44, 51, 48, 51, 46, 53, 49, 51], [68, 72, 75, 72, 70, 73, 77, 75]
        f, i = a, 0
        while f < b:
            self.n("cbP" if i % 2 == 0 else "vcP", bass[i % 8] + up, self.s(f), 0.4, v + 0.1, hall=0.4, rel=0.25, human=0.004)
            if i % 2 == 0:
                self.n("vlnP", tune[i // 2 % 8] + up, self.s(f + 7), 0.3, v, hall=0.42, rel=0.2, human=0.004)
            if i % 4 == 3:
                self.n("glock", tune[i // 4 % 8] + 12 + up, self.s(f), 0.7, v * 0.5, hall=0.6, rel=0.5, human=0)
            f, i = f + step, i + 1

    def coins(self, a, b, n=14, v=0.12):
        for i in range(n):
            self.n("glock", [80, 84, 87, 92, 96][i * 3 % 5], self.s(a + (b - a) * i / n), 0.3, v, hall=0.55, rel=0.2, human=0.006)

    def desk(self, a, b, v=0.36, step=20):
        """the investigators: a walking bass that is always half a step from trouble"""
        bass, reed = [38, 41, 45, 44, 43, 46, 45, 41], [62, None, 65, 64, None, 57, 58, 57]
        f, i = a, 0
        while f < b:
            self.n("cbP", bass[i % 8], self.s(f), 0.42, v + 0.08, hall=0.4, rel=0.28, human=0.005)
            if reed[i % 8] is not None and i % 16 < 8:
                self.n("bsnS" if i % 2 else "clS", reed[i % 8], self.s(f), 0.22, v, hall=0.45, rel=0.15, human=0.006)
            f, i = f + step, i + 1

    def people(self, a, notes=((0, 65, 0.7), (45, 69, 0.4), (70, 72, 0.9), (130, 70, 0.5), (165, 69, 1.2)), v=0.34, up=0):
        for o, q, d in notes:
            self.n("ob", q + up, self.s(a + o), d, v, hall=0.6, att=0.08, rel=0.5, shape=SWELL)

    def diary(self, a, b, up=0):
        """VANTA alone with itself: its four notes on a piano, strings that hardly breathe"""
        self.pad([41 + up, 48 + up, 56 + up], a - 10, b, 0.2, att=1.2, rel=1.2)
        f, i = a, 0
        while f < b - 40:
            q = VANTA[i % 4] + 12 + up
            self.n("pno", q, self.s(f), 1.4, 0.3, hall=0.55, rel=1.0, human=0.008)
            if i % 4 == 0:
                self.n("pno", 41 + up, self.s(f), 2.6, 0.28, hall=0.5, rel=1.6, human=0.008)
            if i % 4 == 2:
                self.n("harp", q + 12, self.s(f + 18), 1.1, 0.16, hall=0.6, rel=0.9, human=0.006)
            f, i = f + 42, i + 1

    # ── the die ──
    def dice(self, odds, hit, res):
        """res: win, fail, huge, bad. The clockwork speeds up, one breath of nothing, then the verdict."""
        t0, t1 = self.s(max(odds, hit - 150)), self.s(hit)
        self.n("harp", 77, self.s(odds), 0.6, 0.3, hall=0.5, rel=0.5, human=0)
        t, g, i = t0, 0.17, 0
        while t < t1 - 0.2:
            self.n("vlnP" if i % 2 else "vlaP", 72 + [0, 1, 0, 3][i % 4], t, 0.12, 0.26 + 0.004 * i, hall=0.4, rel=0.1, human=0.002)
            g = max(0.062, g * 0.955)
            t, i = t + g, i + 1
        self.shot("0581", t1 - 0.35, -14, d=1.1, lp=4200, hall=0.3, peak=False)
        if res in ("win", "huge"):
            for i, q in enumerate([68, 72, 75, 80, 84]):
                self.n("glock", q + 12, t1 + i * 0.05, 1.4, 0.24, hall=0.65, rel=0.9, human=0)
                self.n("harp", q, t1 + i * 0.05, 1.1, 0.42, hall=0.5, rel=0.8, human=0)
            self.hit(t1, 0.5, -2, 44)
            if res == "huge":
                self.strings([44, 51, 56, 60, 63, 68, 75], t1, 2.4, 0.5, SWELL, att=0.05, rel=1.0)
                self.c("horn", [56, 63, 68], t1, 1.8, 0.56, hall=0.62, att=0.03, rel=0.8, shape=DOWN, voices=2)
                self.swell(t1 + 0.05, 0.8, -1)
        elif res == "bad":
            self.braam(hit, 40, 2.2, 0.78)
            self.c("tbn", [46, 47], t1, 1.8, 0.6, hall=0.6, att=0.02, rel=0.8, shape=DOWN, voices=2)
            self.boom(hit, -6)
        else:
            self.hit(t1, 0.52, -2, 38)
            self.c("tbn", [41, 47], t1, 0.9, 0.5, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)
            for i in range(5):
                self.n("vlaS", 65 - i, t1 + 0.12 + i * 0.09, 0.1, 0.3, hall=0.45, rel=0.1, human=0.002)

    # ── air ──
    def hum(self, a, b, g=-20, lp=900):
        """a room full of machines"""
        self.bed("0126", self.s(a), self.s(b), g, off=2, lp=lp, hp=50, fi=0.4, fo=0.5, hall=0.2)

    def whoosh(self, f, g=-15, k="0572", pan=0.0, speed=0.9):
        self.shot(k, self.s(f), g, d=1.3, lp=3200, pan=pan, hall=0.4, speed=speed)


__all__ = ["Rogue", "DOWN", "FLAT", "SOFT", "SWELL", "UP", "VANTA"]
