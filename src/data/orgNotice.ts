// Kurum programı ekran metinleri, sürüm `kurum-v1` (ORG_NOTICE_VERSION). Kaynak: ortak hukuk/26-kurum-programi-metinleri.md §1
// (dal claude/kurumsal-satis, 7f522b1; 22 Aralık 2026 TASLAK, avukat incelemesi görmedi). Satır satır aynı tutulur: metin
// değişirse sürüm de değişir. hukuk/26: aydınlatma metnine (hukuk/10) ilgili satır eklenmeden `kurumsal` bayrağı açılmaz.
export const ORG_TEXT = {
  title: 'Kurum programı',
  intro: 'İşyerin ya da kurumun sana bir kod verdiyse buraya yaz.',
  field: 'Kurum kodu',
  next: 'Devam et',
  before: (org: string) => `${org} programına katılıyorsun.`,
  points: [
    'Katıldığını kurumuna söylemeyiz. Adını, çocuğunu ve kayıtlarını görmez.',
    'Kurumun yalnız toplam sayıları görebilir; küçük sayılar gösterilmez.',
    "Programa katılmak Moyo'daki özelliklerini değiştirmez.",
    'Katıldığın tarihi ve kurumun adını saklarız. İstediğin an ayrılırsın; ayrılınca bu kayıt silinir.',
  ],
  noticeLink: 'Aydınlatma Metni',
  join: 'Katıl',
  cancel: 'Vazgeç',
  after: (org: string) => `${org} programındasın.`,
  leave: 'Programdan ayrıl',
  leaveTitle: 'Programdan ayrılmak istiyor musun?',
  leaveText: 'Moyo hesabın ve kayıtların aynen kalır.',
  leaveYes: 'Ayrıl',
} as const;
