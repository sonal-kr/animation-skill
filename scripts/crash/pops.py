"""pops.py <out.json>: jobs that look for jumps: every frame round each gate, every fifth frame elsewhere"""
import json, sys
C=list(map(int,open("out/cr/cuts.txt").read().split()[1:])); W=[]
for c in C:
    a,b=max(0,c-40),min(43080,c+24)
    if W and a<=W[-1][1]: W[-1][1]=b
    else: W.append([a,b])
jobs=[["pops",f"g{a:05d}",a,b,1] for a,b in W]; g=sum(b-a for a,b in W); p=0
for a,b in W+[[43080,43080]]:
    while a-p>30: e=min(a,p+1500); jobs.append(["pops",f"r{p:05d}",p,e,5]); p=e
    p=b
fr=lambda j:(j[3]-j[2])/j[4]; jobs.sort(key=fr,reverse=True); B=[[] for _ in range(48)]
for j in jobs: min(B,key=lambda x:sum(map(fr,x))+20*len(x)).append(j)
B=[b for b in B if b]; print(len(C),"cuts",g,sum(map(fr,jobs)),len(B),max(sum(map(fr,b)) for b in B)); json.dump(B,open(sys.argv[1],"w"),separators=(",",":"))
