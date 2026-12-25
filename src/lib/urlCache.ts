// Gizli kovadaki dosyaların geçici bağlantıları: süresi yeterince kalan bağlantı yeniden kullanılır (25 Aralık 2026 taraması).
// Bağlantı her yenilendiğinde adres değişir; telefon da aynı fotoğrafı baştan indirir.
export function createUrlCache(reuseMs: number, now: () => number = Date.now) {
  const urls = new Map<string, { url: string; until: number }>();
  const get = (path: string) => {
    const x = urls.get(path);
    if (!x) return undefined;
    if (x.until > now()) return x.url;
    urls.delete(path);
    return undefined;
  };
  return {
    get,
    put: (path: string, url: string) => { urls.set(path, { url, until: now() + reuseMs }); },
    missing: (paths: string[]) => paths.filter((p) => !get(p)),
    clear: () => urls.clear(),
  };
}
