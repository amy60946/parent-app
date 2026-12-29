import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { trLower, trUpper, clock } from '../src/lib/trCase.ts';

const YAZI = ['ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ', 'abcçdefgğhıijklmnoöprsştuüvyz', 'Isparta İzmir ışık İĞNE', 'Çocuğun ÂLİM hâli', 'Okul 3. sınıf · %40 🍽️', '', 'I\u0307stanbul'];
test('küçük ve büyük harf, sistemin Türkçe kuralıyla aynı', () => {
  const katalog = JSON.parse(readFileSync(new URL('../src/data/taskCatalog.json', import.meta.url))).map((t) => t.title);
  for (const s of [...YAZI, ...katalog]) { assert.equal(trLower(s), s.toLocaleLowerCase('tr'), s); assert.equal(trUpper(s), s.toLocaleUpperCase('tr'), s); }
});
test('saat yazımı', () => {
  for (const d of [new Date(2026, 0, 1, 0, 0), new Date(2026, 11, 27, 9, 5), new Date(2026, 5, 3, 23, 59)]) assert.equal(clock(d), d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
});
test('yavaş çağrılar geri gelmez', () => {
  const dosya = (y) => readdirSync(y).flatMap((f) => (statSync(`${y}/${f}`).isDirectory() ? dosya(`${y}/${f}`) : /\.(ts|tsx)$/.test(f) ? [`${y}/${f}`] : []));
  const kok = new URL('../src', import.meta.url).pathname; const bul = dosya(decodeURIComponent(kok)).filter((f) => !/trCase\.ts$/.test(f) && /\.(toLocale(Lower|Upper)Case|toLocaleTimeString)\(/.test(readFileSync(f, 'utf8')));
  assert.deepEqual(bul, [], 'trLower / trUpper / clock kullan (src/lib/trCase.ts)');
});
