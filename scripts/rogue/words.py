"""python out/ri/words.py: for every spoken word, how far the word (mix minus effects and music) sits above the effects"""
import wave, subprocess, array, math, json, re, os, sys, glob
from concurrent.futures import ThreadPoolExecutor
FF=os.getcwd()+'/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'; SR=12000; H=SR//60
S={int(n):(int(a),int(t)) for n,a,t in re.findall(r'P(\d+) = \{ start: (\d+), total: (\d+)',open('src/videos/rogue-ai/cues.ts',encoding='utf8').read())}
W=json.load(open('public/rogue-ai/timeline.json',encoding='utf8'))['words']
def dec(p):
    o='out/ri/t/'+re.sub(r'[^a-z0-9]+','_',p.lower())+'.wav'
    r=subprocess.run([FF,'-y','-v','error','-i',p,'-ac','1','-ar',str(SR),o],capture_output=True)
    if r.returncode: raise SystemExit(f'cannot read {p}: {r.stderr[:200]}')
    with wave.open(o) as w: a=array.array('h',w.readframes(w.getnframes()))
    return [sum(x*x for x in a[i:i+H])/H/32768**2 for i in range(0,len(a),H)]
def src(n):
    """the score folder whose mix is byte for byte the one the film uses"""
    want=open(f'public/rogue-ai/audio/mix-p{n}.flac','rb').read()
    for d in sorted(glob.glob(f'out/score/p{n}v*'),reverse=True):
        if os.path.exists(f'{d}/effects-p{n}.flac') and open(f'{d}/mix-p{n}.flac','rb').read()==want: return d
def one(n):
    d=src(n); 
    if not d: return n,None
    return n,(d,dec(f'{d}/mix-p{n}.flac'),dec(f'{d}/effects-p{n}.flac'))
db=lambda x:10*math.log10(x+1e-12)
UNDER=float(sys.argv[1]) if len(sys.argv)>1 else 7.0  # fxunder in the score scripts
def real(x):
    # the stem is saved 12 dB up and before the mixer: add fxlevel (+6), speech ducking (-7), compressor (-24 dB, 3:1)
    l=db(x)-12+6-7
    return 10**(((l if l<-24 else -24+(l+24)/3)-UNDER)/10)
with ThreadPoolExecutor(6) as ex: R=dict(ex.map(one,S))
for n,(a,t) in S.items():
    if not R[n]: print(f'P{n}: no stems on disk'); continue
    d,m,e=R[n]; bad=[]; k=0
    for w in W:
        p,q=w['startFrame']-a,w['endFrame']-a
        if p<0 or q>t or q-p<4: continue
        k+=1; M=sum(m[p:q])/(q-p); E=sum(real(x) for x in e[p:q])/(q-p); lead=db(max(M-E,1e-12))-db(E)
        if lead<6: bad.append(f"{w['text']}@{p/60:.1f}s {lead:.0f}dB")
    print(f'P{n} [{d}] {k} words, under 6 dB: {len(bad)}  '+', '.join(bad))
