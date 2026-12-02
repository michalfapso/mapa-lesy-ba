#!/usr/bin/env bash
# Skopíruje bratislavské vrstvy (GeoJSON + definície a štýly) z ../maps.sopsr.sk
# a prevezme ich ?v= cache-busting z tamojšieho index.html.
# Generátory v 2026-Bratislava-PSoL zapisujú do ../maps.sopsr.sk/bratislava_psol,
# po ich behu stačí spustiť tento skript a commitnúť.
set -euo pipefail
cd "$(dirname "$0")"
SRC=${1:-../maps.sopsr.sk}

rsync -a --delete --include='*.geojson' --exclude='*' "$SRC/bratislava_psol/" bratislava_psol/
cp "$SRC/js/layers/bratislava_psol.js" "$SRC/js/layers/bratislava_psol_style.js" js/layers/

for f in bratislava_psol_style.js bratislava_psol.js; do
  v=$(grep -o "js/layers/$f?v=[^\"]*" "$SRC/index.html" | head -1 || true)
  [ -n "$v" ] && sed -i "s#js/layers/$f?v=[^\"]*#$v#" index.html
done

# vzory výplní (pattern_psol_*, pattern_vt*) sú v index.html — pri ich zmene treba blok preniesť ručne
if ! diff <(grep -E -A2 'pattern id="pattern_(psol_|vt)' "$SRC/index.html") <(grep -E -A2 'pattern id="pattern_(psol_|vt)' index.html) >/dev/null; then
  echo "POZOR: vzory pattern_psol_*/pattern_vt* v $SRC/index.html sa líšia od tunajších, prenes ich ručne." >&2
fi
git status --short
