const fs = require('node:fs');
const assert = require('node:assert/strict');
const [start, end] = process.argv.slice(2).map(Number);
assert(start && end >= start);
const dir = `output/fine-full-20261028/batch-${start}-${end}`;
const file = 'recreation/custom-levels/levels.json';
const before = JSON.parse(fs.readFileSync(file));
const next = structuredClone(before);
const audit = JSON.parse(fs.readFileSync(dir + '/levels.json'));
const report = JSON.parse(fs.readFileSync(dir + '/audit-report.json'));
assert.equal(report.failed.length, 0);
assert.equal(audit.length, end - start + 1);
for (const s of audit) {
  assert(s.level >= start && s.level <= end);
  const l = next.find(x => x.level === s.level);
  assert.equal(l.block, s.block);
  for (const k of ['aspect', 'outline', 'holes', 'seeds', 'partitionMode']) l[k] = s[k];
  const name = `fine-level-${String(l.level).padStart(3, '0')}.png`;
  fs.copyFileSync(dir + '/assets/' + name, 'recreation/custom-levels/assets/' + name);
  l.image = '/custom-levels/assets/' + name;
  l.ver = `fine-full-${start}-${end}-style-v2-20261028`;
}
for (let i = 0; i < before.length; i++) {
  assert.equal(before[i].block, next[i].block);
  if (!audit.some(a => a.level === before[i].level)) assert.deepEqual(before[i], next[i]);
}
fs.writeFileSync(file, JSON.stringify(next, null, 2));
fs.writeFileSync(dir + '/published.json', JSON.stringify({levels:audit.map(l=>l.level),all105CountsPreserved:true},null,2));
console.log(`Published ${start}-${end}; all ${before.length} piece counts preserved.`);
