import re,sys,statistics as S
R=[tuple(map(float,m)) for m in re.findall(r"([\d.]+)s voice\s+(-?[\d.]+) music\s+(-?[\d.]+) effects\s+(-?[\d.]+)",open(sys.argv[1],encoding="utf8").read())]
v=[r for r in R if r[1]>-30]
print(len(R),"rows; median under voice: music %.1f effects %.1f"%(S.median(r[1]-r[2] for r in v),S.median(r[1]-r[3] for r in v)))
m=sorted((r[1]-r[2],r[0]*60) for r in v)[:22]; e=sorted((r[1]-r[3],r[0]*60) for r in v)[:26]
print("music closest:",[(round(a,1),int(b)) for a,b in m]);print("effects closest:",[(round(a,1),int(b)) for a,b in e])
print("quiet music (<-46):",[int(r[0]*60) for r in R if r[2]<-46])
