// V1MMWX reference: https://github.com/BlackTrace/pc_wxapkg_decrypt
// Reads saved copies only. Never executes extracted JavaScript.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const [input, output, appid] = process.argv.slice(2);
if (!input || !output || !/^wx[0-9a-f]{16}$/.test(appid || '')) throw Error('Expected input output appid');
fs.mkdirSync(output, { recursive: true });
const report = [];
for (const filename of fs.readdirSync(input).filter(x => x.endsWith('.wxapkg'))) {
  const original = fs.readFileSync(path.join(input, filename));
  let data = original;
  if (original.subarray(0, 6).toString() === 'V1MMWX') {
    const key = crypto.pbkdf2Sync(appid, 'saltiest', 1000, 32, 'sha1');
    const decipher = crypto.createDecipheriv('aes-256-cbc', key, Buffer.from('the iv: 16 bytes'));
    const head = Buffer.concat([decipher.update(original.subarray(6, Math.min(1030, original.length))), decipher.final()]);
    const tail = Buffer.from(original.subarray(1030));
    for (let i = 0; i < tail.length; i++) tail[i] ^= appid.charCodeAt(appid.length - 2);
    data = Buffer.concat([head, tail]);
  }
  if (data.length < 18 || data[0] !== 0xbe || data[13] !== 0xed) throw Error(`Invalid package header: ${filename}`);
  const indexLength = data.readUInt32BE(5);
  const bodyLength = data.readUInt32BE(9);
  if (14 + indexLength + bodyLength !== data.length) throw Error(`Package length mismatch: ${filename}`);
  const count = data.readUInt32BE(14);
  if (count > 100000) throw Error('Excessive file count');
  let cursor = 18;
  const entries = [];
  const root = path.resolve(output, filename.replace(/\.wxapkg$/, ''));
  fs.mkdirSync(root, { recursive: true });
  for (let i = 0; i < count; i++) {
    if (cursor + 4 > 14 + indexLength) throw Error('Truncated index');
    const nameLength = data.readUInt32BE(cursor); cursor += 4;
    if (cursor + nameLength + 8 > 14 + indexLength) throw Error('Invalid filename length');
    const name = data.subarray(cursor, cursor + nameLength).toString('utf8'); cursor += nameLength;
    const offset = data.readUInt32BE(cursor); cursor += 4;
    const length = data.readUInt32BE(cursor); cursor += 4;
    const clean = name.replace(/^\/+/, '');
    if (clean.includes('\\') || clean.includes(':') || clean.split('/').some(x => x === '..')) throw Error('Unsafe filename');
    const target = path.resolve(root, clean);
    if (!target.startsWith(root + path.sep) || offset < 14 + indexLength || offset + length > data.length) throw Error('Invalid file bounds');
    if (fs.existsSync(target)) throw Error(`Duplicate or preexisting file: ${target}`);
    const content = data.subarray(offset, offset + length);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
    entries.push({ name, offset, length, sha256: crypto.createHash('sha256').update(content).digest('hex') });
  }
  if (cursor !== 14 + indexLength) throw Error(`Index length mismatch: ${filename}`);
  fs.writeFileSync(path.join(output, filename + '.decrypted'), data);
  report.push({ filename, originalBytes: original.length, decryptedBytes: data.length, count, entries });
}
fs.writeFileSync(path.join(output, 'unpack-report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report.map(({filename, count, decryptedBytes}) => ({ filename, count, decryptedBytes })), null, 2));
