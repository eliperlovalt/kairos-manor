#!/usr/bin/env bash
# The push gate. Runs the CLAUDE.md rules that bind every push:
#   1. the root index.html is exactly the build of src/index.html
#   2. walk_test, reach_test and audit_test pass on src/ AND on the root copy
# On success it writes .git/eh-gate-ok (never committed) holding the hashes of
# both pages. The push hook in .claude/hooks/guard.py checks that stamp.
#
# usage: tools/tests/gate.sh          (about 4.5 minutes in a cloud session)
# Finds EH_NODE_MODULES and CHROME on its own when they are not set.
set -u
cd "$(git rev-parse --show-toplevel)" || exit 1

if [ -z "${EH_NODE_MODULES:-}" ]; then
  for d in /root/eh-node/node_modules /home/claude/tools/node_modules; do
    [ -d "$d/three" ] && export EH_NODE_MODULES="$d" && break
  done
fi
if [ -z "${CHROME:-}" ]; then
  c=$(ls /opt/pw-browsers/chromium-*/chrome-linux64/chrome 2>/dev/null | head -1)
  [ -n "$c" ] && export CHROME="$c"
fi
[ -d "${EH_NODE_MODULES:-}/three" ] || { echo "gate: no three.js; run npm i three@0.160.0 esbuild and set EH_NODE_MODULES"; exit 1; }

tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
python3 tools/build.py src/index.html "$tmp/built.html" >/dev/null || { echo "gate: build failed"; exit 1; }
if ! cmp -s "$tmp/built.html" index.html; then
  echo "gate: FAIL root index.html is not the build of src/index.html"
  echo "      run: python3 tools/build.py src/index.html index.html"
  exit 1
fi
echo "gate: build matches root copy"
cmp -s src/kits.json kits.json || { echo "gate: FAIL kits.json beside the root page is missing or stale (the Catalog reads it); rebuild"; exit 1; }

fail=0
for f in src .; do
  for t in walk reach audit goal; do
    s=$(date +%s)
    if python3 tools/tests/${t}_test.py "$f" > "$tmp/$t.log" 2>&1; then
      echo "gate: ok   ${t}_test $f ($(( $(date +%s) - s ))s)"
    else
      echo "gate: FAIL ${t}_test $f"; tail -20 "$tmp/$t.log"; fail=1
    fi
  done
done
for f in src .; do
  s=$(date +%s)
  if python3 tools/tests/objects_test.py "$f" > "$tmp/ob.log" 2>&1; then
    echo "gate: ok   objects_test $f ($(( $(date +%s) - s ))s)"
  else
    echo "gate: FAIL objects_test $f"; tail -30 "$tmp/ob.log"; fail=1
  fi
done
for f in src .; do
  s=$(date +%s)
  if ZF_STRICT=0 python3 tools/tests/surface_test.py "$f" > "$tmp/sf.log" 2>&1; then
    echo "gate: ok   surface_test $f ($(( $(date +%s) - s ))s) $(grep -o 'z-fight scan.*' "$tmp/sf.log")"
  else
    echo "gate: FAIL surface_test $f"; tail -20 "$tmp/sf.log"; fail=1
  fi
done
for f in src .; do
  s=$(date +%s)
  if python3 tools/tests/kairos_turntable.py "$f" > "$tmp/kt.log" 2>&1; then
    echo "gate: ok   kairos_turntable $f ($(( $(date +%s) - s ))s)"
  else
    echo "gate: FAIL kairos_turntable $f"; tail -20 "$tmp/kt.log"; fail=1
  fi
done
# v1.70: owner and visitor. No private link in the files; nothing of the owner's shown to a visitor; the visitor's own house works at phone size.
for f in src .; do
  s=$(date +%s)
  if python3 tools/tests/visitor_test.py "$f" > "$tmp/vt.log" 2>&1; then
    echo "gate: ok   visitor_test $f ($(( $(date +%s) - s ))s) $(grep -c ' ok ' "$tmp/vt.log") checks"
  else
    echo "gate: FAIL visitor_test $f"; grep -v ' ok ' "$tmp/vt.log" | head -20; fail=1
  fi
done
# v1.72: the figures. Every role and House carved and checked for a whole face and ten parts; one draw a figure; the fine copy near, the far copy far.
for f in src .; do
  s=$(date +%s)
  if python3 tools/tests/figure_test.py "$f" > "$tmp/ft.log" 2>&1; then
    echo "gate: ok   figure_test $f ($(( $(date +%s) - s ))s) $(grep -c ' ok ' "$tmp/ft.log") checks"
  else
    echo "gate: FAIL figure_test $f"; grep -v ' ok ' "$tmp/ft.log" | head -20; fail=1
  fi
done
# vx3-M (WO-M1): the furniture tiers and pools. Every pooled piece drawn once, fine and middle boxes agree, the fine copy near inside its budget, the winter run.
for f in src .; do
  s=$(date +%s)
  if python3 tools/tests/pinst_test.py "$f" > "$tmp/pi.log" 2>&1; then
    echo "gate: ok   pinst_test $f ($(( $(date +%s) - s ))s) $(grep -c '^PASS' "$tmp/pi.log") checks"
  else
    echo "gate: FAIL pinst_test $f"; grep '^FAIL' "$tmp/pi.log" | head -20; fail=1
  fi
done
# v1.73: the souls. Names and timetables; the household in its places at four hours; the ways found on foot; a servant walks; a curtsey; the card.
for f in src .; do
  s=$(date +%s)
  if python3 tools/tests/soul_test.py "$f" > "$tmp/so.log" 2>&1; then
    echo "gate: ok   soul_test $f ($(( $(date +%s) - s ))s) $(grep -c ' ok ' "$tmp/so.log") checks;$(grep '^  ways:' "$tmp/so.log")"
  else
    echo "gate: FAIL soul_test $f"; grep -v ' ok ' "$tmp/so.log" | head -20; fail=1
  fi
done
# v1.74: the chain of command (the source copy; the build check above proves the root copy is the same code). An order from Kairos is carried out and reported.
s=$(date +%s)
if python3 tools/tests/cmd_test.py src > "$tmp/cm.log" 2>&1; then
  echo "gate: ok   cmd_test src ($(( $(date +%s) - s ))s) $(grep -c ' ok ' "$tmp/cm.log") checks"
else
  echo "gate: FAIL cmd_test src"; grep -v ' ok ' "$tmp/cm.log" | head -20; fail=1
fi
# v1.75: the extras. The model files for AR are sound in both folders (no browser); the preview tags, the portrait, Call Kairos and the sheet (the source copy).
for f in src .; do
  if python3 tools/tests/ar_test.py "$f" > "$tmp/ar.log" 2>&1; then echo "gate: ok   ar_test $f $(grep -c ' ok ' "$tmp/ar.log") checks"; else echo "gate: FAIL ar_test $f"; grep -v ' ok ' "$tmp/ar.log" | head -12; fail=1; fi
done
s=$(date +%s)
if python3 tools/tests/extras_test.py src > "$tmp/ex.log" 2>&1; then
  echo "gate: ok   extras_test src ($(( $(date +%s) - s ))s) $(grep -c ' ok ' "$tmp/ex.log") checks"
else
  echo "gate: FAIL extras_test src"; grep -v ' ok ' "$tmp/ex.log" | head -20; fail=1
fi
# v1.8.0: the Settings button and the web keys, as a computer and as a phone (the built copy, which is what visitors get).
s=$(date +%s)
if python3 tools/tests/settings_test.py . > "$tmp/se.log" 2>&1; then
  echo "gate: ok   settings_test . ($(( $(date +%s) - s ))s) $(grep -c ' ok ' "$tmp/se.log") checks"
else
  echo "gate: FAIL settings_test ."; grep -v ' ok ' "$tmp/se.log" | head -20; fail=1
fi
# v1.76: the phone. The page as an iPhone gets it (its own budget, the lighter house after a failed start, the messages), on both copies; then the walker bot once on the phone budget.
for f in src .; do
  s=$(date +%s)
  if python3 tools/tests/phone_test.py "$f" > "$tmp/ph.log" 2>&1; then
    echo "gate: ok   phone_test $f ($(( $(date +%s) - s ))s) $(grep -c ' ok ' "$tmp/ph.log") checks;$(grep '^  phone budget:' "$tmp/ph.log")"
  else
    echo "gate: FAIL phone_test $f"; grep -v ' ok ' "$tmp/ph.log" | head -20; fail=1
  fi
done
s=$(date +%s)
if EH_LITE=1 python3 tools/tests/walkbot.py src 1 --strict > "$tmp/wbl.log" 2>&1; then
  echo "gate: ok   walkbot src on the phone budget ($(( $(date +%s) - s ))s)$(sed -n 2p "$tmp/wbl.log");$(grep -E '^  (falls|pass-throughs|sticks) ' "$tmp/wbl.log" | tr -s ' ' | tr '\n' ';')"
else
  echo "gate: FAIL walkbot src on the phone budget"; head -40 "$tmp/wbl.log"; fail=1
fi
# v1.67: the walker bot. Every pair of rooms joined by a door, every stair and a circuit of the grounds, walked on foot twice.
# A fall or a pass-through fails the gate; sticks, missing routes and rooms with no way in are printed.
s=$(date +%s)
if python3 tools/tests/walkbot.py src 2 --strict > "$tmp/wb.log" 2>&1; then
  echo "gate: ok   walkbot src ($(( $(date +%s) - s ))s)$(sed -n 2p "$tmp/wb.log")"
  echo "gate:      walkbot:$(grep -E '^  (falls|pass-throughs|sticks|no route|rooms with no way in) ' "$tmp/wb.log" | tr -s ' ' | tr '\n' ';')"
  grep -E '^      ' "$tmp/wb.log" | head -20
else
  echo "gate: FAIL walkbot src"; head -60 "$tmp/wb.log"; fail=1
fi
# v1.68: the connection checker (report only): floating and sunk pieces, clashes, doors onto nothing, holes, panes between rooms, dead clicks.
if python3 tools/tests/connect_check.py src --rows 12 > "$tmp/cc.log" 2>&1; then
  echo "gate:      $(tail -1 "$tmp/cc.log") ($(sed -n 2p "$tmp/cc.log" | sed 's/^ *//'))"; grep -E '^      ' "$tmp/cc.log" | head -16
else
  echo "gate: FAIL connect_check src could not run"; tail -20 "$tmp/cc.log"; fail=1
fi
[ $fail = 0 ] || { rm -f .git/eh-gate-ok; exit 1; }

sha256sum src/index.html index.html > .git/eh-gate-ok
echo "gate: passed; stamp written"
