import { useEffect, useState } from 'react';

// Web önizlemesi: <html data-<ad>> özniteliğini izler; kabuk değiştirince ekran yeniden çizilir (sayfa yenilenmez).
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
