// Gönderilen fotoğraftan çekildiği yer, saat ve cihaz bilgisini siler (EXIF, XMP, IPTC). Web'de tarayıcı dosyayı olduğu gibi verir,
// Android'de görsel seçici bu bilgileri küçülttüğü kopyaya geri yazar: ikisinde de konum kalabilir. Moyo konum toplamaz.
// Yalnız fotoğrafın yönü (JPEG orientation) korunur, yoksa yan döner. Tanınmayan dosya olduğu gibi döner. Saf; testi tests/photoMeta.test.mjs.
const yazi = (b: Uint8Array, i: number, n: number) => String.fromCharCode(...b.subarray(i, i + n));
const birlestir = (p: Uint8Array[]) => { const o = new Uint8Array(p.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of p) { o.set(x, i); i += x.length; } return o; };

function yon(b: Uint8Array, t: number, son: number): number { // t: TIFF başlığının yeri
  const ters = b[t] === 0x49; const u16 = (i: number) => (i + 1 < son ? (ters ? b[i] | (b[i + 1] << 8) : (b[i] << 8) | b[i + 1]) : 0);
  const ifd = t + (ters ? u16(t + 4) : u16(t + 6));
  for (let k = 0, n = u16(ifd); k < n && k < 200; k++) if (u16(ifd + 2 + k * 12) === 0x0112) { const y = u16(ifd + 2 + k * 12 + 8); return y >= 1 && y <= 8 ? y : 1; }
  return 1;
}
const yonBolumu = (y: number) => new Uint8Array([0xff, 0xe1, 0, 34, 0x45, 0x78, 0x69, 0x66, 0, 0, 0x4d, 0x4d, 0, 42, 0, 0, 0, 8, 0, 1, 0x01, 0x12, 0, 3, 0, 0, 0, 1, 0, y, 0, 0, 0, 0, 0, 0]);

function jpeg(b: Uint8Array): Uint8Array {
  const out: Uint8Array[] = [b.subarray(0, 2)]; let i = 2; let y = 1;
  while (i + 4 <= b.length && b[i] === 0xff) {
    const m = b[i + 1]; if (m === 0xff) { i++; continue; }
    if (m === 0xda) break; // görüntü verisi başlıyor
    const n = 2 + ((b[i + 2] << 8) | b[i + 3]); if (n < 4 || i + n > b.length) return b;
    if (m === 0xe1 && yazi(b, i + 4, 4) === 'Exif') y = yon(b, i + 10, i + n);
    // APP1 (EXIF, XMP), APP13 (IPTC) ve açıklama atılır; renk profili (APP2 ICC) ile çözmeye gereken her şey kalır
    else if (!(m === 0xe1 || m === 0xed || m === 0xfe || (m === 0xe2 && yazi(b, i + 4, 3) === 'MPF'))) out.push(b.subarray(i, i + n));
    i += n;
  }
  if (i + 1 >= b.length || b[i + 1] !== 0xda) return b;
  // Asıl görüntünün bitişinden sonrası (canlı fotoğraf, ikinci görüntü) da bilgi taşıyabilir: orada kesilir
  let e = i + 2 + ((b[i + 2] << 8) | b[i + 3]);
  while (e + 1 < b.length) {
    if (b[e] !== 0xff) { e++; continue; }
    const m = b[e + 1];
    if (m === 0xd9) { e += 2; break; }
    if (m === 0 || m === 0xff || (m >= 0xd0 && m <= 0xd7)) e += m === 0xff ? 1 : 2; // sıkıştırılmış veri
    else e += 2 + ((b[e + 2] << 8) | b[e + 3]); // taramalar arasındaki tablo (aşamalı JPEG)
  }
  if (y !== 1) out.splice(1, 0, yonBolumu(y));
  return birlestir([...out, b.subarray(i, Math.min(e, b.length))]);
}
function png(b: Uint8Array): Uint8Array {
  const out: Uint8Array[] = [b.subarray(0, 8)]; let i = 8;
  while (i + 12 <= b.length) {
    const n = 12 + (((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0); if (i + n > b.length) return b;
    const t = yazi(b, i + 4, 4); if (!['eXIf', 'tEXt', 'iTXt', 'zTXt', 'tIME'].includes(t)) out.push(b.subarray(i, i + n));
    i += n; if (t === 'IEND') break;
  }
  return birlestir(out);
}
function webp(b: Uint8Array): Uint8Array {
  const out: Uint8Array[] = [b.slice(0, 12)]; let i = 12;
  while (i + 8 <= b.length) {
    const n = (b[i + 4] | (b[i + 5] << 8) | (b[i + 6] << 16) | (b[i + 7] << 24)) >>> 0; const d = 8 + n + (n & 1); if (i + 8 + n > b.length) return b;
    const t = yazi(b, i, 4);
    if (t === 'VP8X') { const k = b.slice(i, i + d); k[8] &= ~0x0c; out.push(k); } else if (t !== 'EXIF' && t !== 'XMP ') out.push(b.subarray(i, i + d));
    i += d;
  }
  const o = birlestir(out); const n = o.length - 8; o[4] = n & 255; o[5] = (n >> 8) & 255; o[6] = (n >> 16) & 255; o[7] = (n >>> 24) & 255;
  return o;
}
export function stripPhotoMeta(veri: ArrayBuffer | Uint8Array): Uint8Array {
  const b = veri instanceof Uint8Array ? veri : new Uint8Array(veri);
  if (b.length > 12 && b[0] === 0xff && b[1] === 0xd8) return jpeg(b);
  if (b.length > 12 && b[0] === 0x89 && yazi(b, 1, 3) === 'PNG') return png(b);
  if (b.length > 12 && yazi(b, 0, 4) === 'RIFF' && yazi(b, 8, 4) === 'WEBP') return webp(b);
  return b;
}
