// Türkçe büyük / küçük harf ve saat yazımı. toLocaleLowerCase('tr') ile toLocaleTimeString Android'de her çağrıda sistemin dil
// servisine gider (27 Aralık 2026 ölçümü, hızlı emülatör: 300 çağrı 251 ms ve 164 ms; buradakiler 1 ms). Arama gibi her harfte bütün
// listeyi dolaşan yerde yazı donuyordu. Saf; testi tests/trCase.test.mjs.
export const trLower = (s: string): string => s.replace(/I\u0307/g, 'i').replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
export const trUpper = (s: string): string => s.replace(/i/g, 'İ').toUpperCase(); // ı zaten I olur
const iki = (n: number) => String(n).padStart(2, '0');
export const clock = (d: Date): string => `${iki(d.getHours())}:${iki(d.getMinutes())}`; // 09:05, cihazın saat dilimi
