#!/bin/sh
# Adds explanations, YouTube searches and certifications to the Biochemistry course. Run in the inner OfCourse folder.
set -e
[ -f index.html ] || { echo "index.html not found, wrong folder?"; exit 1; }
[ -f learn.js ] || { echo "learn.js missing"; exit 1; }
if grep -q "'story','learn'" index.html; then echo "already added"; exit 0; fi
grep -q "'extras','auth','cv','story','scope'" index.html || { echo "script list not found in index.html"; exit 1; }
sed -i "s/'extras','auth','cv','story','scope'/'extras','auth','cv','story','learn','scope'/" index.html
echo "loader lines changed: $(grep -c "'story','learn','scope'" index.html)"
echo "LEARN DONE"
