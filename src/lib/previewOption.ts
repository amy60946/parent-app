// Önizleme seçenekleri (kart alternatifi gibi) yalnız web önizlemesinde vardır: preview/gorunum.html uygulamanın <html data-…>
// özniteliklerini değiştirir (previewOption.web.ts). Uygulamada hep undefined döner; karar verilince bu iki dosya silinir.
export function usePreviewOption(_name: string): string | undefined { return undefined; }
