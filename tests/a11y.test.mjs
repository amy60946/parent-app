import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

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
  for (const [f, s] of src) for (const t of etiketler(s)) assert.match(t, /accessibilityRole=|role=|accessible=\{false\}|\.\.\.rowProps/, `${f}: ${t.slice(0, 90)}`);
});
test('düğmenin içinde düğme ya da bağlantı yok (iPhone ekran okuyucusu içtekini göremez; satır RowTarget ile yazılır)', () => {
  const BAS = /^(Pressable|IconButton|Switch|Toggle|Info|TouchableOpacity)$/; const bul = [];
  for (const [f, s] of src.filter(([x]) => x.endsWith('.tsx'))) {
    const dosya = ts.createSourceFile(f, s, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    (function gez(n, dis) {
      let d = dis;
      if (ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n)) {
        const o = n.openingElement ?? n, ad = o.tagName.getText(), t = o.getText().slice(ad.length);
        if (dis && (BAS.test(ad) || (ad === 'Text' && o.attributes.properties.some((p) => p.name?.getText() === 'onPress')))) bul.push(`${f}:${dosya.getLineAndCharacterOfPosition(o.getStart()).line + 1} <${ad}>`);
        if (ad === 'Pressable') d = !/^[^]{0,80}(\.\.\.rowProps|accessible=\{false\})/.test(t);
      }
      ts.forEachChild(n, (c) => gez(c, d));
    })(dosya, false);
  }
  assert.deepEqual(bul, []);
});
