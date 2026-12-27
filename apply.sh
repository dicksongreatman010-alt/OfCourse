#!/bin/sh
# Sync v2: separate parts, version checks, batching, devices list. Run in the inner OfCourse folder.
set -e
[ -f auth.js ] || { echo "auth.js not found, wrong folder?"; exit 1; }
grep -q "PUSH_WAIT" auth.js && { echo "already applied"; exit 0; }
grep -q "^/\* ---------- sync ---------- \*/" auth.js || { echo "sync marker missing"; exit 1; }
grep -q "^/\* ---------- auth ---------- \*/" auth.js || { echo "auth marker missing"; exit 1; }
awk -v f=sync-new.js '
/^\/\* ---------- sync ---------- \*\//{while((getline l < f)>0)print l;skip=1;next}
/^\/\* ---------- auth ---------- \*\//{skip=0}
!skip{print}' auth.js > auth.tmp
sed -f patch.sed auth.tmp > auth.new
rm -f auth.tmp
mv auth.new auth.js
echo "parts: $(grep -c PUSH_WAIT auth.js)  devices: $(grep -c 'devHtml()' auth.js)  others: $(grep -c "a==='others'" auth.js)  poll: $(grep -c 'lastPull>120000' auth.js)"
rm -f sync-new.js patch.sed
echo "SYNC V2 DONE"
