import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

// Küçük hareketler (22 Aralık 2026; araştırma belgesi "Küçük animasyonlar için araç önerisi"): yerleşik Animated,
// yerel sürücüyle (yalnız opacity / transform); yeni yerel paket yok. "Hareketi azalt" açıksa hareket yok, durum anında değişir.
// Süreler kısa (≤ 260 ms): hareket kullanıcının yaptığı işe yanıt verir, dikkat çekmez.
// Ayar bir kez okunur ve paylaşılır; ilk okumadan önce null (bu sırada hareket başlatılmaz).
let known: boolean | null = null;
export function useReduceMotionState(): boolean | null {
  const [on, setOn] = useState<boolean | null>(known);
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => { known = v; if (live) setOn(v); }).catch(() => { known = known ?? false; if (live) setOn(known); });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (v: boolean) => { known = v; setOn(v); });
    return () => { live = false; sub?.remove(); };
  }, []);
  return on;
}

export function useReduceMotion(): boolean {
  return useReduceMotionState() ?? false;
}

export const MOTION = {
  enter: 220,      // satır / kart girişi
  stagger: 35,     // sıradaki satırın gecikmesi
  staggerMax: 8,   // bundan sonraki satırlar beklemeden gelir
  fade: 180,       // soluklaşma
};
