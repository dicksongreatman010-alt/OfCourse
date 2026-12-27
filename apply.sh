#!/bin/sh
# Project twists for Sociology (and any course whose extras file has "twists"). Run in the inner OfCourse folder.
set -e
[ -f coursemap.js ] || { echo "coursemap.js not found, wrong folder?"; exit 1; }
[ -f courses/sociology.extras.json ] || { echo "courses folder missing"; exit 1; }
cp sociology.extras.json courses/sociology.extras.json
if grep -q "function twx(" coursemap.js; then echo "coursemap already done"; else
  awk -v t=twx.js '/^var xs=document.createElement\(.style.\)/{while((getline l < t)>0)print l}{print}' coursemap.js > coursemap.tmp
  sed -f patch.sed coursemap.tmp > coursemap.new; rm -f coursemap.tmp; mv coursemap.new coursemap.js
fi
echo "helper: $(grep -c 'function twx(' coursemap.js)  render: $(grep -c "twx(fid+i)" coursemap.js)  twists in json: $(grep -c '"twists"' courses/sociology.extras.json)"
rm -f twx.js patch.sed sociology.extras.json
echo "SOCIOLOGY TWISTS DONE"
