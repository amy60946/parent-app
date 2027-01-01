import { avatarImages } from '../../assets/avatars';

// Görseli olmayan simgede emoji gösterilir. Çizim görseller assets/avatars/ altına
// `file` adıyla konur ve assets/avatars/index.ts içinde açılır; Avatar bileşeni
// image varsa onu gösterir. `id` veritabanında saklandığı için değiştirilmemeli.
export type AvatarDef = { id: string; name: string; emoji: string; file: string; image?: number; full?: boolean }; // full: görsel dairenin tamamını kaplar

const withImage = (a: Omit<AvatarDef, 'image'>): AvatarDef => ({ ...a, image: avatarImages[a.file] });

// Çocuk: oyunun beş arkadaşı (Seki, Okti, Çıt, Tını, Kömür), önce sade hâlleri, sonra oyundaki takılarla (26 Aralık 2026).
// 28 Ekim 2026'daki 12 kimlik (okti_kiz_*, okti_erkek_*) aynı kaldı: eski seçim aynı ya da en yakın takıyla yeni karakteri gösterir.
// Kimlikteki "kiz" / "erkek" yalnız eski addır; seçenekler cinsiyete göre ayrılmaz.
export const childAvatars: AvatarDef[] = [
  { id: 'seki', name: 'Seki', emoji: '🦎', file: 'seki', full: true },
  { id: 'okti', name: 'Okti', emoji: '🐙', file: 'okti', full: true },
  { id: 'cit', name: 'Çıt', emoji: '🐿️', file: 'cit', full: true },
  { id: 'tini', name: 'Tını', emoji: '🎵', file: 'tini', full: true },
  { id: 'komur', name: 'Kömür', emoji: '🐾', file: 'komur', full: true },
  { id: 'okti_kiz_1', name: 'Çiçek taçlı Seki', emoji: '🦎', file: 'okti_kiz_1', full: true },
  { id: 'okti_kiz_2', name: 'Çiçek taçlı Okti', emoji: '🐙', file: 'okti_kiz_2', full: true },
  { id: 'okti_kiz_3', name: 'Taçlı Seki', emoji: '🦎', file: 'okti_kiz_3', full: true },
  { id: 'okti_kiz_4', name: 'Kalp gözlüklü Tını', emoji: '🎵', file: 'okti_kiz_4', full: true },
  { id: 'okti_kiz_5', name: 'Bereli Çıt', emoji: '🐿️', file: 'okti_kiz_5', full: true },
  { id: 'okti_kiz_6', name: 'Kulaklıklı Kömür', emoji: '🐾', file: 'okti_kiz_6', full: true },
  { id: 'okti_erkek_1', name: 'Kasketli Çıt', emoji: '🐿️', file: 'okti_erkek_1', full: true },
  { id: 'okti_erkek_2', name: 'Pervaneli Okti', emoji: '🐙', file: 'okti_erkek_2', full: true },
  { id: 'okti_erkek_3', name: 'Pilot Kömür', emoji: '🐾', file: 'okti_erkek_3', full: true },
  { id: 'okti_erkek_4', name: 'Güneş gözlüklü Okti', emoji: '🐙', file: 'okti_erkek_4', full: true },
  { id: 'okti_erkek_5', name: 'Antenli Tını', emoji: '🎵', file: 'okti_erkek_5', full: true },
  { id: 'okti_erkek_6', name: 'Köpek balığı şapkalı Seki', emoji: '🦎', file: 'okti_erkek_6', full: true },
].map(withImage);

// Elle seçilmediyse: kardeşlerde henüz kullanılmayan ilk sade karakter (ilki Seki)
const PLAIN = ['seki', 'okti', 'cit', 'tini', 'komur'];
export const defaultChildAvatar = (siblings: { avatar: string }[] = []) =>
  PLAIN.find((id) => !siblings.some((c) => c.avatar === id)) ?? PLAIN[0];

// Eski hayvan kimlikleri (veritabanında kalmış olabilir; veri değiştirilmez): çocuğun cinsiyetine göre eski 12 kimlikten biri;
// cinsiyet yoksa listedeki sırası çift olan kız, tek olan erkek. Kural ortak/sozlesme/durumlar.md §6a.
const LEGACY_CHILD = ['martı', 'kedi', 'sincap', 'köpek', 'kuş', 'caretta', 'ayı', 'kurt', 'keçi', 'flamingo', 'fil', 'zebra', 'at'];
export function childAvatarId(id: string, gender?: 'kız' | 'erkek' | null): string {
  const i = LEGACY_CHILD.indexOf(id);
  if (i < 0) return id;
  const g = gender ?? (i % 2 === 0 ? 'kız' : 'erkek');
  return `okti_${g === 'kız' ? 'kiz' : 'erkek'}_${(i % 6) + 1}`;
}

// Ebeveyn: aynı beş arkadaşın yetişkin kıyafetli hâlleri (26 Aralık 2026). Kimlikler değişmedi (ortak/sozlesme/durumlar.md §6a);
// oyun aynı kimliğin kendi kopyasını gösterir, resimler iki uygulamada birlikte değişir.
export const parentAvatars: AvatarDef[] = [
  { id: 'okti_anne_1', name: 'Çiçekli Okti', emoji: '🐙', file: 'okti_anne_1', full: true },
  { id: 'okti_anne_2', name: 'Şapkalı Çıt', emoji: '🐿️', file: 'okti_anne_2', full: true },
  { id: 'okti_anne_3', name: 'Gözlüklü Tını', emoji: '🎵', file: 'okti_anne_3', full: true },
  { id: 'okti_baba_1', name: 'Kâşif Okti', emoji: '🐙', file: 'okti_baba_1', full: true },
  { id: 'okti_baba_2', name: 'Kaptan Seki', emoji: '🦎', file: 'okti_baba_2', full: true },
  { id: 'okti_baba_3', name: 'Kasketli Kömür', emoji: '🐾', file: 'okti_baba_3', full: true },
].map(withImage);

// Eski kimlikler (veritabanında kalmış olabilir; profiles.avatar varsayılanı 'erkek'): bugünkü karşılığıyla gösterilir
const LEGACY: Record<string, string> = { 'kadın': 'okti_anne_1', 'erkek': 'okti_baba_1' };
export const parentAvatarId = (id: string) => LEGACY[id] ?? id;

export const findAvatar = (id: string): AvatarDef =>
  [...childAvatars, ...parentAvatars].find((a) => a.id === parentAvatarId(childAvatarId(id))) ?? childAvatars[0];
