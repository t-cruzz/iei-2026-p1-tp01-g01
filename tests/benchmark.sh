#!/usr/bin/env bash
set -euo pipefail
URL_CACHE="http://localhost:8080/"
URL_NOCACHE="http://localhost:8081/"
N=1000
C=50
REPS=3
OUT="tests/results"
mkdir -p "$OUT"
curl -sf "$URL_CACHE" > /dev/null || { echo "Arranca primeiro com docker compose up -d"; exit 1; }

curl -s -o /dev/null "$URL_CACHE"        # aquece a cache

for i in $(seq 1 "$REPS"); do
  ab -n "$N" -c "$C" "$URL_CACHE"   > "$OUT/com_cache_$i.txt"
  ab -n "$N" -c "$C" "$URL_NOCACHE" > "$OUT/sem_cache_$i.txt"
done

grep -E "Requests per second|Time per request|Failed requests|95%" "$OUT"/*.txt