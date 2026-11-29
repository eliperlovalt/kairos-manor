// SEED proof (THE ARCHIVE, 28 Nov). node tools/tests/seed_test.js SEEDS.json
// SEEDS.json is made outside this repo (from v1.78 and the private map) and holds numbers only: every room row's v1.78 furnishing seed,
// keyed by bid|floor|rect. This test takes the seed code from src/index.html (hash and the SEED block), runs it over this branch's
// room-register.json, as a visitor (the main building is Kairos Manor) and on the owner's device (an invented name for it), and
// requires every row's seed to equal v1.78's. No browser. Exit 1 on any difference.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
const src = fs.readFileSync(path.join(root, 'src', 'index.html'), 'utf8');
const want = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).seeds;
const hashFn = src.match(/function hash\(s\)\{[^\n]*?return h>>>0\}/)[0];
const block = src.match(/\/\* SEED begin \*\/([\s\S]*?)\/\* SEED end \*\//)[1];
const make = name => new Function('MANORNAME', hashFn + '\n' + block + '\nreturn roomSeed;')(name);
const rows = JSON.parse(fs.readFileSync(path.join(root, 'room-register.json'), 'utf8')).rooms;
const key = r => r.bid + '|' + r.floor + '|' + r.rect.join(',');
let fails = 0;
for (const [who, name] of [['visitor', 'Kairos Manor'], ['owner (invented name)', 'Invented House Name']]) {
  const seed = make(name);
  let ok = 0, bad = [];
  for (const r of rows) {
    const row = Object.assign({}, r, { building: r.building === 'Kairos Manor' ? name : r.building });
    if (seed(row) === want[key(r)]) ok++; else bad.push(key(r));
  }
  console.log('  %s: %d of %d room rows keep their v1.78 seed%s', who, ok, rows.length, bad.length ? ' FAIL ' + bad.slice(0, 4).join('; ') : '');
  if (bad.length || rows.length !== Object.keys(want).length) fails++;
}
console.log('SEED TEST ' + (fails ? 'FAIL' : 'PASS'));
process.exit(fails ? 1 : 0);
