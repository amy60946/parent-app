// Mağaza incelemesinde ret nedeni olan izler geri gelmesin (App Review 2.1, 2.2, 2.5.19; ortak magaza/)
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const dosyalar = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? dosyalar(`${d}/${f.name}`) : /\.tsx?$/.test(f.name) ? [`${d}/${f.name}`] : []));
const yorumsuz = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
test('uygulamada deneme sürümü izi ve "Yakında" satırı yok', () => {
  const kotu = [];
  for (const f of [...dosyalar('src'), 'App.tsx']) {
    const m = yorumsuz(fs.readFileSync(f, 'utf8')).match(/itms-beta|TestFlight|['">]Yakında['"<]|ClinicApp['"<]/);
    if (m) kotu.push(`${f}: ${m[0]}`);
  }
  assert.deepEqual(kotu, []);
});
test('kullanılmayan güncelleme paketi yok', () => {
  const p = JSON.parse(fs.readFileSync('package.json', 'utf8')), a = JSON.parse(fs.readFileSync('app.json', 'utf8')).expo;
  assert.equal(p.dependencies['expo-updates'], undefined); assert.equal(a.runtimeVersion, undefined); assert.equal(a.updates, undefined);
});
