#!/bin/sh
set -e
[ -f auth.js ] || { echo "auth.js not found, wrong folder?"; exit 1; }
sh google.sh
grep -q "OCAuthGet" auth.js || { sed -f remind.sed auth.js > auth.new && mv auth.new auth.js; }
echo "reminders hook: $(grep -c remind.js auth.js)"
rm -f google.sh google.sed remind.sed
echo "ALL DONE"
