"""big.py <frames…>: job lists with four large stills per sheet"""
import json, sys
F = [int(x) for x in sys.argv[1:]]; print(json.dumps([[["sheet", "b%05d" % F[i], F[i:i + 4], 2, 1280]] for i in range(0, len(F), 4)], separators=(",", ":")))
