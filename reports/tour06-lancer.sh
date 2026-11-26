set -u
cd /Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/probatepoa.com
npm run check > /private/tmp/claude-501/-Users-mottalib-Documents/420dbd44-c5e0-4f9b-a643-3dc07b3930fa/scratchpad/check-probate.log 2>&1; echo "CHECK $?"
cd dist && python3 -m http.server 4397 >/dev/null 2>&1 & SRV=$!
sleep 2
node ~/Documents/GitHub/_trame/test-naif/captures.mjs http://localhost:4397 /Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/probatepoa.com/reports/test-naif-2026-11-26-tour06/captures '/en/|cliquer=[data-rapide]' '/en/role-of-executor/' '/en/letters-of-administration/' '/en/probate-ireland/|cliquer=[data-fond] summary' '/en/probate-nsw/' '/en/lasting-power-of-attorney/' '/en/probate-new-zealand/' --langue=en-GB > /private/tmp/claude-501/-Users-mottalib-Documents/420dbd44-c5e0-4f9b-a643-3dc07b3930fa/scratchpad/captures-probate.log 2>&1; echo "CAPTURES $?"
kill $SRV 2>/dev/null; true
