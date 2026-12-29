"""join.py <out.jpg> <cols> <in…>: puts sheets next to each other, each 960 wide"""
import sys
from PIL import Image
o, c, F = sys.argv[1], int(sys.argv[2]), sys.argv[3:]; I = [Image.open(f) for f in F]; W = 1920 // c; I = [i.resize((W, i.height * W // i.width), Image.LANCZOS) for i in I]; h = max(i.height for i in I); r = -(-len(I) // c)
S = Image.new("RGB", (W * c, h * r)); [S.paste(i, (k % c * W, k // c * h)) for k, i in enumerate(I)]; S.save(o, quality=90)
