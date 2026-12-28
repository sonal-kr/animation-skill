"""Memory pictures of the film, cut from its own stills: python scripts/moth/mem.py"""
from PIL import Image
P = {"lift": ("d1/x08240", 0, 1), "ship": ("c1/f11556", 0, 2), "ward": ("d1/f17830", 0, 0), "night": ("c1/f14886", 0, 2), "trams": ("c1/f07560", 1, 0), "lamps": ("d1/f32680", 2, 1), "sunset": ("d1/x12700", 1, 2), "nell": ("d1/f27730", 0, 2), "pinky": ("d1/x12700", 1, 1)}
for n, (s, r, c) in P.items():
    x, y = c * 640, r * 360
    Image.open(f"out/mo/{s}.jpg").crop((x + 64, y + 30, x + 637, y + 352)).resize((960, 540), Image.LANCZOS).save(f"public/moth/mem/{n}.jpg", quality=92)
