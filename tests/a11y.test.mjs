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

// <Pressable …> etiketinin tamamı (süslü parantez içindeki > sayılmaz)
const etiketler = (s) => [...s.matchAll(/<(Pressable|TouchableOpacity)\b/g)].map((m) => { let d = 0; let k = m.index; for (; ; k++) { const c = s[k]; if (c === '{') d++; else if (c === '}') d--; else if (c === '>' && d === 0 && s[k - 1] !== '=') return s.slice(m.index, k + 1); } });
test('dokunulan her şeyin türü (düğme, seçenek, bağlantı) yazılı', () => {
  for (const [f, s] of src) for (const t of etiketler(s)) assert.match(t, /accessibilityRole=|role=|accessible=\{false\}/, `${f}: ${t.slice(0, 90)}`);
});
