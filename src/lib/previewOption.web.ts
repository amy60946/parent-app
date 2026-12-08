import { useEffect, useState } from 'react';

// Web önizlemesi: <html data-<ad>> özniteliğini izler; kabuk değiştirince ekran yeniden çizilir (sayfa yenilenmez).

// Kabuk (preview/gorunum.html) çerçevenin belgesine erişemezse (yayında çerçeve başka kökenden açılırsa) seçimleri iletiyle gönderir.
// Yalnız üst pencereden, yalnız bilinen öznitelik ve değerler kabul edilir.
const ALLOWED: Record<string, string[]> = {
  'data-mor': ['1', '2', '3'], 'data-kart': ['simdi', 'k1', 'k2', 'k3'], 'data-theme': ['light', 'dark'], 'data-yazi': ['lacivert', 'siyah'],
};
if (typeof window !== 'undefined' && window.parent && window.parent !== window) {
  window.addEventListener('message', (e: MessageEvent) => {
    if (e.source !== window.parent || !e.data || e.data.type !== 'moyo-gorunum' || typeof e.data.attrs !== 'object') return;
    for (const [k, v] of Object.entries(e.data.attrs as Record<string, unknown>)) {
      if (typeof v === 'string' && ALLOWED[k]?.includes(v)) document.documentElement.setAttribute(k, v);
    }
  });
}
const read = (name: string) => (typeof document === 'undefined' ? undefined : document.documentElement.getAttribute('data-' + name) ?? undefined);

export function usePreviewOption(name: string): string | undefined {
  const [v, setV] = useState(() => read(name));
  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return;
    const o = new MutationObserver(() => setV(read(name)));
    o.observe(document.documentElement, { attributes: true, attributeFilter: ['data-' + name] });
    setV(read(name));
    return () => o.disconnect();
  }, [name]);
  return v;
}
