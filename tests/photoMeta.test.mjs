import test from 'node:test';
import assert from 'node:assert/strict';
import { stripPhotoMeta } from '../src/lib/photoMeta.ts';

const bol = (m, ...v) => { const g = Buffer.concat(v.map((x) => Buffer.from(x))); return Buffer.concat([Buffer.from([0xff, m, (g.length + 2) >> 8, (g.length + 2) & 255]), g]); };
// Yönü 6 olan, konum (GPS) işaretçisi ve cihaz adı taşıyan EXIF
const exif = (yon) => bol(0xe1, 'Exif\0\0', [0x4d, 0x4d, 0, 42, 0, 0, 0, 8, 0, 2, 0x01, 0x12, 0, 3, 0, 0, 0, 1, 0, yon, 0, 0, 0x88, 0x25, 0, 4, 0, 0, 0, 1, 0, 0, 0, 38, 0, 0, 0, 0], 'KONUM 41.0082N 28.9784E');
const SOF = bol(0xc0, [8, 0, 1, 0, 1, 1, 1, 0x11, 0]); const DQT = bol(0xdb, Buffer.alloc(65, 1)); const ICC = bol(0xe2, 'ICC_PROFILE\0', [1, 1]);
const DHT = bol(0xc4, [0, 0xff, 0xd9, 1]); // içinde rastlantıyla FFD9 geçen tablo
const tarama = Buffer.concat([bol(0xda, [1, 1, 0, 0, 63, 0]), Buffer.from([1, 2, 0xff, 0, 3, 0xff, 0xd0, 4])]);
const jpg = (yon) => Buffer.concat([Buffer.from([0xff, 0xd8]), bol(0xe0, 'JFIF\0', [1, 1, 0, 0, 1, 0, 1, 0, 0]), exif(yon), bol(0xe1, 'http://ns.adobe.com/xap/1.0/\0<exif:GPSLatitude>41</exif:GPSLatitude>'), bol(0xed, 'Photoshop 3.0\0sehir'), ICC, DQT, SOF, tarama, DHT, tarama, Buffer.from([0xff, 0xd9]), Buffer.from('ikinci görüntü GPS')]);

test('JPEG: konum, XMP, IPTC ve sondaki ek veri gider; yön, renk profili ve görüntü kalır', () => {
  const o = Buffer.from(stripPhotoMeta(jpg(6)));
  for (const x of ['KONUM', 'GPS', 'Photoshop', 'adobe']) assert.equal(o.includes(x), false, x);
  assert.ok(o.includes(ICC) && o.includes(DQT) && o.includes(SOF) && o.includes(Buffer.concat([tarama, DHT, tarama, Buffer.from([0xff, 0xd9])])));
  assert.deepEqual([...o.subarray(-2)], [0xff, 0xd9]);
  assert.deepEqual(Buffer.from(stripPhotoMeta(o)), o); // ikinci kez temizlemek bir şey değiştirmez, yön korunur
  assert.equal(o.includes('Exif'), true); assert.equal(Buffer.from(stripPhotoMeta(jpg(1))).includes('Exif'), false);
});
test('PNG ve WebP: metin ve EXIF parçaları gider', () => {
  const p = (t, v) => { const g = Buffer.from(v); const n = Buffer.alloc(4); n.writeUInt32BE(g.length); return Buffer.concat([n, Buffer.from(t), g, Buffer.alloc(4)]); };
  const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10]), p('IHDR', Buffer.alloc(13)), p('eXIf', 'GPS'), p('iTXt', 'GPS'), p('IDAT', 'veri'), p('IEND', '')]);
  const o = Buffer.from(stripPhotoMeta(png)); assert.ok(!o.includes('GPS') && o.includes('IDAT') && o.includes('IEND'));
  const w = (t, v) => { const g = Buffer.from(v); const n = Buffer.alloc(4); n.writeUInt32LE(g.length); return Buffer.concat([Buffer.from(t), n, g, Buffer.alloc(g.length & 1)]); };
  const ic = Buffer.concat([Buffer.from('WEBP'), w('VP8X', [0x0c, 0, 0, 0, 0, 0, 0, 0, 0, 0]), w('VP8 ', 'veri'), w('EXIF', 'GPS'), w('XMP ', 'GPS1')]); const n = Buffer.alloc(4); n.writeUInt32LE(ic.length);
  const q = Buffer.from(stripPhotoMeta(Buffer.concat([Buffer.from('RIFF'), n, ic]))); assert.ok(!q.includes('GPS') && q.includes('VP8 ')); assert.equal(q.readUInt32LE(4), q.length - 8); assert.equal(q[20] & 0x0c, 0);
});
test('tanınmayan ya da bozuk dosya olduğu gibi kalır', () => {
  for (const b of [Buffer.from('merhaba dünya!!'), Buffer.alloc(0), Buffer.from([0xff, 0xd8, 0xff, 0xe1, 0xff, 0xff, 1, 2, 3, 4, 5, 6, 7, 8])]) assert.deepEqual(Buffer.from(stripPhotoMeta(b)), b);
});
