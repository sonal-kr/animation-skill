#!/bin/bash
# watch.sh <run id> <n>: returns when n pieces are finished, when a piece fails, or when the run ends
id=$1; n=$2; while :; do s=$(gh run view $id --json status,conclusion -q '.status+" "+.conclusion' 2>/dev/null)
c=$(gh api --paginate "repos/{owner}/{repo}/actions/runs/$id/jobs?per_page=100" -q '.jobs[]|[.name,.status,.conclusion//""]|@tsv' 2>/dev/null); ok=$(grep -c "^Piece.*success" <<<"$c"); bad=$(grep "failure\|cancelled" <<<"$c")
echo "$(date +%H:%M) $s pieces $ok" ; [[ "$s" == completed* ]] && break; [ "$ok" -ge "$n" ] && break; [ -n "$bad" ] && [ "$bad" != "$OLD" ] && { echo "$bad"; break; }; sleep 240; done
