"""sheets.py <first> <last> <step> [frames per sheet]: prints the job lists for cloud.sh (one sheet per machine)"""
import json, sys
a, b, st = map(int, sys.argv[1:4]); n = int(sys.argv[4]) if len(sys.argv) > 4 else 9
F = list(range(a, b, st)); print(json.dumps([[["sheet", "f%05d" % F[i], F[i:i + n], 3, 960]] for i in range(0, len(F), n)], separators=(",", ":")))
