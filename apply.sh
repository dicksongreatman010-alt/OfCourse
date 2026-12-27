#!/bin/sh
# Project twists for Biochemistry and Physiology. Run in the inner OfCourse folder.
set -e
do1() { f=$1; t=$2
  [ -f "$f" ] || { echo "$f not found, wrong folder?"; return 1; }
  grep -q "var TW=" "$f" && { echo "$f already done"; return 0; }
  awk -v t="$t" '/^var PR=\{/{while((getline l < t)>0)print l}{print}' "$f" > "$f.tmp"
  sed -f patch.sed "$f.tmp" > "$f.new"; rm -f "$f.tmp"; mv "$f.new" "$f"
  echo "$f  twists: $(grep -c 'var TW=' $f)  render: $(grep -c 'twHtml(k)}' $f)  click: $(grep -c 'data-tw\]' $f)"; }
do1 extras.js tw-bio.js
do1 extras-physio.js tw-phys.js
rm -f tw-bio.js tw-phys.js patch.sed
echo "TWISTS DONE"
