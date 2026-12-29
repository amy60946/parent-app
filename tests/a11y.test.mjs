import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const files = []; (function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) f.isDirectory() ? walk(path.join(d, f.name)) : /\.tsx$/.test(f.name) && files.push(path.join(d, f.name)); })('src');
const src = files.map((f) => [f, fs.readFileSync(f, 'utf8')]);

test('durum bilgisi stateProps ile verilir (web kitaplığı accessibilityState okumaz)', () => {
  assert.deepEqual(src.filter(([, s]) => /accessibilityState=/.test(s)).map(([f]) => f), []);
});
test('anahtarların (Toggle, Switch) ekran okuyucu adı var', () => {
  for (const [f, s] of src) if (!f.endsWith('components/Toggle.tsx')) for (const m of s.matchAll(/<(Toggle|Switch)\s[^]*?\/>/g)) assert.match(m[0], /label=|accessibilityLabel=/, `${f}: ${m[0].slice(0, 80)}`);
});
