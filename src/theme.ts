import { Platform, DynamicColorIOS } from 'react-native';

/* Yeni görünüm (kullanıcı isteği 7 Aralık 2026: "lacivert yerine açık ton; düğmeler siyah ve mor; mor en az oranda; Moyo Mercek'in
 * diline benzer"). Jeton adları ve nötr değerler Moyo Mercek'le aynıdır (clinic-app src/theme.ts), iki uygulama tek dil konuşsun diye.
 * Her renk bir çift (açık, koyu). Değerler çalışma anında değişir, stil dosyaları yeniden kurulmaz:
 *   - web: CSS değişkeni (`var(--mm-…)`); seçim <html data-theme>, yoksa tarayıcının tercihi (src/lib/appearance.web.ts)
 *   - iOS: DynamicColorIOS; seçim Appearance.setColorScheme (src/lib/appearance.ts)
 * Bu yüzden `colors.*` bir METİN DEĞİLDİR: birleştirme (`colors.ink + '20'`), karşılaştırma, `rgba()` içine gömme, `Animated` renk
 * geçişi ya da HTML / paylaşılan içerik metnine yazma yapılmaz; orada `PALETTE.x[0]` kullanılır. Saydamlık için `opacity`. */

export const PALETTE = {
  // yüzeyler
  bg: ['#EFEFF2', '#0E0E10'],          // sayfa zemini
  card: ['#FFFFFF', '#1B1B1E'],        // kart, pencere, alan
  inset: ['#EFEFF0', '#27272B'],       // kartın içindeki gri dolgu, seçili satır, iz
  raised: ['#FFFFFF', '#3F3F45'],      // gri izin üstünde kabaran hap (üst seçicinin seçili parçası); koyuda izden AÇIK
  line: ['#EBEBEC', '#2E2E33'],        // ince çizgi
  // yazı ve ana vurgu
  ink: ['#171717', '#F2F2F3'],         // ana düğme, vurgulu yazı ve simge
  onInk: ['#FFFFFF', '#171717'],       // ink dolgunun üstündeki yazı ve simge
  text: ['#171717', '#F2F2F3'],
  muted: ['#5C5C5C', '#A6A6AC'],       // ikincil yazı (zeminle en az 4,5:1; daha açığı yok)
  faint: ['#C9C9CC', '#4C4C52'],       // pasif simge, kesikli çerçeve, yer tutucu çizgi
  // mor: logodaki ton (uygulama simgesi M1, #6670EE → #4C57D9). Tek vurgu rengi, en az oranda.
  // Ölçüm: #4C57D9 beyazda 5,7:1 (küçük yazıya yeter); #6670EE 4,1:1 (yalnız simge zemininde, yazıda kullanılmaz).
  accent: ['#4C57D9', '#9AA2FF'],      // mor yazı, simge, ilerleme çizgisi
  accentFill: ['#4C57D9', '#8F98FA'],  // mor dolgu
  onAccent: ['#FFFFFF', '#14153A'],    // mor dolgunun üstündeki yazı ve simge
  accentBg: ['#EEF0FF', '#1F2247'],    // çok açık mor zemin (üstünde accent yazı 5:1)
  // "moyo" yazısı: marka kiti açık zeminde lacivert der; siyah seçeneği önizlemede (karar bekliyor)
  brand: ['#16113A', '#FFFFFF'],
  // veri renkleri (yalnız veride: durum, etiket, grafik)
  ok: ['#2F7D4A', '#6CC790'],
  okBg: ['#E6F4EA', '#15301F'],
  amber: ['#9A6B00', '#E5B64A'],
  amberBg: ['#FFF3D6', '#372B0E'],
  amberEdge: ['#F1DFAE', '#5A4A1C'],
  danger: ['#B3263E', '#F27E90'],
  dangerBg: ['#FDE7EA', '#3A1820'],
  gold: ['#E9B22B', '#E9B22B'],
  teal: ['#2F6B5E', '#7FD1BD'],
  tealBg: ['#DDF1EC', '#16302B'],
  blue: ['#2C4A9A', '#93B1FF'],        // etiket / kimlik rengi (Mercek'le aynı ad ve değer)
  blueBg: ['#E8EEFB', '#1A2440'],
  orange: ['#C26A12', '#F0A45A'],
  orangeBg: ['#FDEEDD', '#3A2612'],
  purple: ['#6B4FC0', '#B7A4F5'],      // vurgu moru DEĞİL; yalnız etiket / kimlik
  purpleBg: ['#EEE9FB', '#2A2344'],
  // rapor grafiğinde kayıt türü (ortak rapor.md §2.5, Okabe–Ito; başka hiçbir yerde kullanılmaz, her zaman şekil ve adla birlikte)
  kindFreq: ['#0072B2', '#56B4E9'],    // sıklık ●
  kindAbc: ['#B86E00', '#F0A93A'],     // ABC ◆
  kindDur: ['#A8508A', '#E39BCB'],     // süre ■
  badge: ['#B3263E', '#F27E90'],       // okunmamış rozeti (iOS kalıbı kırmızı; Moyo Mercek'in değeri)
  onBadge: ['#FFFFFF', '#171717'],
  // oyun parası İnci (sedef; sarı / altın simge yok)
  pearl: ['#ECE9F4', '#34323F'],
  pearlEdge: ['#C9C6DD', '#5A5870'],
  // sabitler
  white: ['#FFFFFF', '#FFFFFF'],       // renkli dolgunun (kırmızı, yeşil, perde, fotoğraf) üstündeki yazı
  black: ['#000000', '#000000'],
  scrim: ['rgba(0,0,0,0.42)', 'rgba(0,0,0,0.62)'],   // pencere arkasındaki perde
} as const;

export type ColorName = keyof typeof PALETTE;

/* Morun dozu (KARAR BEKLİYOR; önizlemede <html data-mor="1|2|3"> ile denenir):
 *   1 = yalnız yazı bağlantısı, ilerleme ve küçük işaretler
 *   2 = 1 + seçili durumlar (seçili gün, çip, anahtar, onay kutusu)
 *   3 = 2 + her ekranın TEK ana düğmesi
 * Ekran dosyaları anlam jetonu kullanır (`link`, `progress`, `sel`, `cta` …); doz burada tek yerden değişir. */
export const ACCENT_LEVEL: 1 | 2 | 3 = 1;
/* "moyo" yazısı siyah mı (true) lacivert mi (false; marka kiti). KARAR BEKLİYOR; önizlemede <html data-yazi="siyah">. */
export const WORDMARK_INK: boolean = true;

// Anlam jetonu → temel jeton (doza göre)
const SEMANTIC = {
  link: () => 'accent',
  progress: () => 'accent',
  sel: (l: number) => (l >= 2 ? 'accentFill' : 'ink'),          // seçili öğenin dolgusu
  onSel: (l: number) => (l >= 2 ? 'onAccent' : 'onInk'),
  selSoft: (l: number) => (l >= 2 ? 'accentBg' : 'inset'),      // seçili satırın açık zemini
  onSelSoft: (l: number) => (l >= 2 ? 'accent' : 'ink'),
  cta: (l: number) => (l >= 3 ? 'accentFill' : 'ink'),          // ekranın tek ana düğmesi
  onCta: (l: number) => (l >= 3 ? 'onAccent' : 'onInk'),
} as const satisfies Record<string, (l: number) => ColorName>;

export type SemanticName = keyof typeof SEMANTIC | 'wordmark';

const base = (name: ColorName): string => {
  const [light, dark] = PALETTE[name];
  if (Platform.OS === 'web') return `var(--mm-${name})`;
  if (Platform.OS === 'ios') return DynamicColorIOS({ light, dark }) as unknown as string;
  return light;
};

// Web: değişkenler sayfaya bir kez yazılır (renkler kullanılmadan önce hazır olsun diye burada)
if (Platform.OS === 'web' && typeof document !== 'undefined' && !document.getElementById('mm-theme')) {
  const vars = (i: 0 | 1) => (Object.keys(PALETTE) as ColorName[]).map((k) => `--mm-${k}:${PALETTE[k][i]}`).join(';');
  const sem = (l: number) => (Object.keys(SEMANTIC) as (keyof typeof SEMANTIC)[]).map((k) => `--mm-${k}:var(--mm-${SEMANTIC[k](l)})`).join(';');
  const el = document.createElement('style');
  el.id = 'mm-theme';
  el.textContent =
    `:root{color-scheme:light;${vars(0)}}` +
    `@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){color-scheme:dark;${vars(1)}}}` +
    `:root[data-theme="dark"]{color-scheme:dark;${vars(1)}}` +
    `:root{${sem(ACCENT_LEVEL)};--mm-wordmark:var(--mm-${WORDMARK_INK ? 'ink' : 'brand'})}` +
    [1, 2, 3].map((l) => `:root[data-mor="${l}"]{${sem(l)}}`).join('') +
    ':root[data-yazi="siyah"]{--mm-wordmark:var(--mm-ink)}:root[data-yazi="lacivert"]{--mm-wordmark:var(--mm-brand)}' +
    'html,body{background-color:var(--mm-bg)}';
  document.head.appendChild(el);
}

const c = Object.fromEntries((Object.keys(PALETTE) as ColorName[]).map((k) => [k, base(k)])) as Record<ColorName, string>;
const s = Object.fromEntries(
  (Object.keys(SEMANTIC) as (keyof typeof SEMANTIC)[]).map((k) => [k, Platform.OS === 'web' ? `var(--mm-${k})` : c[SEMANTIC[k](ACCENT_LEVEL)]]),
) as Record<keyof typeof SEMANTIC, string>;

export const colors = {
  ...c,
  ...s,
  wordmark: Platform.OS === 'web' ? 'var(--mm-wordmark)' : WORDMARK_INK ? c.ink : c.brand,
  // Eski adlar; yeni kodda yukarıdakileri kullan.
  navy: c.ink,
  navySoft: c.ink,
  today: c.inset,
  easy: { bg: c.okBg, fg: c.ok },
  medium: { bg: c.amberBg, fg: c.amber },
  hard: { bg: c.dangerBg, fg: c.danger },
};

/* Gölge: renk değişkeni taşımaz (web'de var() ile saydamlık hesaplanamaz). Koyu görünümde gölge görünmez; yüzeyler tonla ayrışır. */
export const shadow = {
  card: { boxShadow: '0 1px 2px rgba(0,0,0,0.06)' },
  float: { boxShadow: '0 8px 28px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06)' },
  sheet: { boxShadow: '0 18px 48px rgba(0,0,0,0.16)' },
} as const;

// 21 Aralık 2026, Oguz onayı: zemin N3 (nötr dikey geçiş, marka rengi yok). Koyu görünüm gelince koyu değeri eklenecek.
export const PAGE_TOP = '#F8F8F9'; // üstteki sabit başlık şeritleri (ör. Rutinler süzgeçleri) bu düz renkte: geçiş üst %35'te başlamaz, dikiş olmaz
export const PAGE_BOTTOM = '#EAEAEE';
const pageGradient = `linear-gradient(180deg, ${PAGE_TOP} 0%, ${PAGE_TOP} 35%, #EFEFF2 65%, ${PAGE_BOTTOM} 100%)`;
export const pageBg = {
  backgroundColor: colors.bg,
  ...Platform.select<{ backgroundImage?: string; experimental_backgroundImage?: string }>({
    web: { backgroundImage: pageGradient },
    default: { experimental_backgroundImage: pageGradient },
  }),
};

// Düğmeler düz renk kalır (Oguz, 21 Aralık 2026): cam yalnız kartlarda ve alt çubukta.
// Koyu görünüm gelince koyu değerleri eklenecek (şimdilik görünüm hep Açık).
const diag = (a: number, b: number) =>
  `inset 1.5px 1.5px 0 rgba(255,255,255,${a}), inset -1px -1px 0 rgba(255,255,255,${b})`;

function radial(stops: string) {
  const image = `radial-gradient(120% 140% at 30% 20%, ${stops})`;
  return Platform.select<{ backgroundImage?: string; experimental_backgroundImage?: string }>({
    web: { backgroundImage: image },
    default: { experimental_backgroundImage: image },
  });
}

const cardEdge = {
  boxShadow: `${diag(1, 0.7)}, 0 0 0 1px rgba(0,0,0,0.035), 0 1px 2px rgba(0,0,0,0.06)`,
};

export const glass = {
  // Saydam degrade: beyaz kartta #fff → #eef0f3 gibi görünür, seçili (renkli) arka planı örtmez.
  card: { ...cardEdge, ...radial('rgba(30,40,70,0) 0%, rgba(30,40,70,0.025) 55%, rgba(30,40,70,0.065) 100%') },
  cardEdge,
  tab: {
    boxShadow: `${diag(0.95, 0.5)}, inset 0 0 12px rgba(255,255,255,0.4)`,
    ...radial('rgba(255,255,255,0.92) 0%, rgba(246,247,250,0.80) 55%, rgba(230,232,237,0.74) 100%'),
  },
} as const;

export const radius = { sm: 10, md: 16, lg: 22, pill: 999 };

export const font = {
  title: { fontSize: 20, fontWeight: '700' as const, color: colors.text },
  heading: { fontSize: 15, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 14, color: colors.text },
  small: { fontSize: 12, color: colors.muted },
  tiny: { fontSize: 11, color: colors.muted },
};

export type Difficulty = 'easy' | 'medium' | 'hard';

// Görev ödülü üst sınırı; sunucudaki kısıtla aynı (ortak/sozlesme/ekonomi.md 2.1).
export const MAX_TASK_COINS = 50;

export const difficultyMeta: Record<Difficulty, { label: string; coins: number }> = {
  easy: { label: 'Kolay', coins: 5 },
  medium: { label: 'Orta', coins: 10 },
  hard: { label: 'Zor', coins: 20 },
};
