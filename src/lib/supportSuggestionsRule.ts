// "Destek önerileri" ayarı, saf kural (ortak admin.md "1B kapatma"; testi tests/supportSuggestions.test.mjs)
export type SupportSuggestions = { available: boolean; on: boolean; otherOff: boolean };

export const toSuggestions = (d: any): SupportSuggestions => ({ available: d?.available === true, on: d?.on !== false, otherOff: d?.other_off === true });

// Metin yayımlanmadan satır görünmez; kapatılmış ayar her zaman görünür ki ebeveyn yeniden açabilsin
export const showSuggestions = (s: SupportSuggestions | undefined) => !!s && (s.available || !s.on);
