set -u
cd /Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/probatepoa.com
npm run check > ${TMPDIR:-/tmp}/check-probate.log 2>&1; echo "CHECK $?"
cd dist && python3 -m http.server 4397 >/dev/null 2>&1 & SRV=$!
sleep 2
node /Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/probatepoa.com/reports/test-main-nz.mjs http://localhost:4397 > ${TMPDIR:-/tmp}/main-nz-probate.log 2>&1; echo "MAIN-NZ $?"
node ~/Documents/GitHub/_trame/test-naif/captures.mjs http://localhost:4397 /Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/probatepoa.com/reports/test-naif-2026-11-26-tour06/captures '/en/|cliquer=[data-rapide]|cliquer=[data-rapide]' '/en/role-of-executor/' '/en/letters-of-administration/' '/en/probate-ireland/|cliquer=[data-fond] summary' '/en/probate-nsw/' '/en/lasting-power-of-attorney/' '/en/probate-new-zealand/' --langue=en-GB > ${TMPDIR:-/tmp}/captures-probate.log 2>&1; echo "CAPTURES $?"
kill $SRV 2>/dev/null; true
