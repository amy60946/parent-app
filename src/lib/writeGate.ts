// Okuma ile yazma çakışması (Astra incelemesi 27 Aralık 2026). Ekrandaki değişiklik hemen gösterilir, sunucuya ardından yazılır;
// yazma başlamadan ya da biterken yola çıkmış bir okuma daha sonra dönerse eski hâli geri getiriyordu. Kural: okuma sürerken
// yazma olduysa okumanın sonucu kullanılmaz, yazma bitince yeniden okunur; sırası geçmiş okuma yenisinin üstüne yazmaz.
export type ReadTicket = { n: number; epoch: number };
export function createWriteGate(reload: () => void) {
  let ticket = 0, applied = 0, epoch = 0, writing = 0, stale = false;
  return {
    begin: (): ReadTicket => ({ n: ++ticket, epoch }),
    // true: sonuç ekrana yazılır. false: kullanılmaz; gerekiyorsa yeni okuma kendiliğinden başlar
    accept: (t: ReadTicket): boolean => {
      if (t.n < applied) return false;
      if (t.epoch === epoch && !writing) { applied = t.n; return true; }
      if (writing) stale = true; else reload();
      return false;
    },
    write: async <T>(op: () => PromiseLike<T>): Promise<T> => {
      writing++; epoch++;
      try { return await op(); } finally {
        writing--; epoch++;
        if (!writing && stale) { stale = false; reload(); }
      }
    },
    reset: () => { applied = ++ticket; stale = false; }, // hesap değişti: yoldaki okumalar düşer
  };
}
export type WriteGate = ReturnType<typeof createWriteGate>;
