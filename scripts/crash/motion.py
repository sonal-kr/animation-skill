"""motion.py <piece.mkv…>: finds frames that jump (a pop, a flash, a repeated frame) by comparing each step with its neighbours"""
import subprocess, sys, os, tempfile
R = r"C:\Users\Admin\Documents\animation skill\node_modules\@remotion\compositor-win32-x64-msvc"
W, H = 192, 108
for p in sys.argv[1:]:
    t = tempfile.mktemp(".avi"); subprocess.run([R + r"\ffmpeg.exe", "-y", "-loglevel", "error", "-i", os.path.abspath(p), "-vf", f"scale={W}:{H}:flags=area", "-pix_fmt", "gray", "-c:v", "rawvideo", "-f", "avi", t], cwd=R, check=False)
    if not os.path.exists(t): print(p, "not decoded"); continue
    b = open(t, "rb").read(); os.remove(t); n = W * H; F = []; i = b.find(b"movi") + 4
    while i + 8 < len(b):
        k, s = b[i:i + 4], int.from_bytes(b[i + 4:i + 8], "little")
        if k[2:] in (b"db", b"dc") and s >= n: F.append(b[i + 8:i + 8 + n])
        if k == b"idx1": break
        i += 8 + s + (s & 1)
    D = [sum(abs(x - y) for x, y in zip(F[j][::3], F[j - 1][::3])) / (n / 3) for j in range(1, len(F))]
    out = [f"{j + 1}:{d:.1f}/{m:.1f}" for j, d in enumerate(D) for m in [sorted(D[max(0, j - 4):j] + D[j + 1:j + 5])[len(D[max(0, j - 4):j] + D[j + 1:j + 5]) // 2]] if d > 2.2 * m + 1.0 or (d < 0.02 and m > 0.3)]
    print(os.path.basename(p), len(F), "frames, mean step %.2f max %.2f" % (sum(D) / len(D), max(D)), "jumps", out)
