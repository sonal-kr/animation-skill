# sets.py <per sheet> <a> <b> <step> [<a> <b> <step>…] → job JSON of contact sheets named by first frame
import sys, json
n=int(sys.argv[1]); v=list(map(int,sys.argv[2:])); out=[]
for i in range(0,len(v),3):
    fr=list(range(v[i],v[i+1],v[i+2]))
    out+=[[["sheet",f"f{fr[k]:05d}",fr[k:k+n],4,960]] for k in range(0,len(fr),n)]
print(json.dumps(out))
