import React, { useState } from 'react';
import { Platform, ScrollView, View, Text, Pressable, StyleSheet, useWindowDimensions, ViewStyle, StyleProp } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, PALETTE } from '../theme';
import { track } from '../lib/track';
import { Avatar as Face } from './ui';
import { useParentTasks } from '../parentTasks';
import { useModalOpen } from '../lib/modal';
import { useStore } from '../store';
import { dative } from '../lib/tr';
import { Modal } from './KeyboardSpace';

// İlk kullanım rehberi (kullanıcı onayı 26 Ekim 2026, tasarım G1 "numaralı dokunuş yolu"):
// gerçek ekranın sade kopyası karartılır, dokunulacak yerler altın halka + 1 → 2 → 3 sırasıyla gösterilir.
// Tasarım 390×844 noktada çizildi; ekrana sığacak kadar ölçeklenir, alta (sekme çubuğuna) hizalanır.
// 3 Kasım 2026 (kullanıcı kararı; benchmark: kısa turlar ve kullanıcının kendi açtığı turlar çok daha çok bitiriliyor,
// NN/g: sunum tipi turlar görev başarısını artırmıyor): kendiliğinden açılınca önce sorulur ("Göster / Şimdi değil"),
// sonra KISA tur (2 kart: görev ver → onayla; çocuğun oyunda 'Yaptım'a basması onay kartında yazıyla). Aile › Hesap › "Nasıl kullanılır?" TAM turu açar
// (+ ödüller, mesajlar, gelişim, sen de katıl, uzmanım). Çocuk ekleme ve oyuna bağlama Ben'deki "İlk adımlar" kartında.

const KEY = 'onboarding-v1';
function useGuideSize() {
  const { width, height } = useWindowDimensions();
  const keepSize = (Platform.OS === 'ios' && Platform.isPad) || width > height || width >= 600;
  return { width, height, keepSize };
}

const W = 390;
const H = 844;
const GOLD = colors.gold;
const HALO = 'rgba(233,178,43,0.3)';
// Karartma pencere perdesiyle aynı; ölçeklenen sahnenin dışındaki boşluk da zemin + perde (sahneyle aynı ton, iki görünümde)
const DIM = colors.scrim;

type StepId = 'task' | 'review' | 'rewards' | 'chat' | 'progress' | 'parent' | 'clinic' | 'rAdd' | 'rUnlock' | 'rClaim' | 'rGive';
// rewards: Ödüller ekranının ilk açılışı ve ⓘ (kullanıcı isteği 3 Kasım 2026: uzun açıklama yerine aynı "kullanıyormuş gibi" kartlar)
export type GuideMode = 'short' | 'full' | 'rewards';
const STEPS: Record<GuideMode, StepId[]> = {
  // Oyun içi görsel adım (play) çıkarıldı (kullanıcı isteği 5 Kasım 2026); oyundaki 'Yaptım' onay kartının metninde anlatılır
  short: ['task', 'review'],
  full: ['task', 'review', 'rewards', 'chat', 'progress', 'parent', 'clinic'],
  // Gerçek ödül döngüsü dört kartta (bug fixings "Moyo Ebeveyn 4", kullanıcı kararı 1 Aralık 2026): ödülü sen belirle →
  // talep oyunda 4. seviyede açılır → Güneş Taşı kullanarak talep eder → talep sana gelir. Adlar Moyo Oyun'la aynı (Dükkân, Gerçek ödüller).
  rewards: ['rAdd', 'rUnlock', 'rClaim', 'rGive'],
};

export async function shouldShowOnboarding(): Promise<boolean> {
  try { return (await AsyncStorage.getItem(KEY)) !== '1'; } catch { return false; }
}

export async function markOnboardingSeen() {
  try { await AsyncStorage.setItem(KEY, '1'); } catch { /* yalnız bu cihazda hatırlanır */ }
}

// mode: short (kendiliğinden, kurulumdan sonra) | full (elle, "Nasıl kullanılır?"). ask: önce "Göster / Şimdi değil".
// "Sen de katıl" sunucuda ebeveyn görevleri yoksa atlanır.
export default function Onboarding({ visible, onClose, mode = 'full', ask = false }: { visible: boolean; onClose: () => void; mode?: GuideMode; ask?: boolean }) {
  const pt = useParentTasks();
  const steps = STEPS[mode].filter((n) => n !== 'parent' || pt.ready);
  const [step, setStep] = useState(0);
  const [asking, setAsking] = useState(ask);
  const { width, height, keepSize } = useGuideSize();
  const s = keepSize ? 1 : Math.min(width / W, height / H);
  React.useEffect(() => {
    if (!visible) return;
    setStep(0);
    setAsking(ask);
    if (!ask) track('onboarding.start', { mode });
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  const seen = () => { if (mode !== 'rewards') markOnboardingSeen(); };
  const finish = (done: boolean) => {
    track(done ? 'onboarding.done' : 'onboarding.skip', done ? { mode } : { mode, step: step + 1 });
    seen();
    onClose();
  };
  const later = () => { track('onboarding.later', { mode }); seen(); onClose(); };
  const show = () => { track('onboarding.start', { mode }); setAsking(false); };
  const total = steps.length;
  const next = () => (step < total - 1 ? setStep(step + 1) : finish(true));
  const Step = SCENES[steps[step] ?? 'task'];

  const board = (
    <View style={{ width: W * s, height: H * s }}>
      <View style={{ position: 'absolute', left: (W * s - W) / 2, top: (H * s - H) / 2, width: W, height: H, transform: [{ scale: s }], overflow: 'hidden', backgroundColor: colors.bg }}>
        {asking ? <Ask total={total} onShow={show} onLater={later} />
          : <Step step={step} total={total} onNext={next} onBack={step > 0 ? () => setStep(step - 1) : undefined} onSkip={() => finish(false)} />}
      </View>
    </View>
  );

  useModalOpen(visible); // açıkken modal ekran açılamaz (lib/modal whenNoModal)
  return (
    <Modal visible={visible} animationType="fade" presentationStyle="overFullScreen" transparent onRequestClose={() => (asking ? later() : finish(false))}>
      <View style={{ flex: 1, backgroundColor: colors.bg, justifyContent: 'flex-end', alignItems: 'center' }}>
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: DIM }]} />
        {keepSize && (height < H || width < W) ? (
          <ScrollView style={{ width: '100%' }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
            {width < W ? <ScrollView horizontal style={{ width }}>{board}</ScrollView> : board}
          </ScrollView>
        ) : board}
      </View>
    </Modal>
  );
}

// onBack: önceki karta dön (ilk kartta yok; kullanıcı isteği 3 Kasım 2026)
type StepProps = { step: number; total: number; onNext: () => void; onBack?: () => void; onSkip: () => void };

/* ---------- ortak parçalar ---------- */

function Dim() {
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: DIM }]} />;
}

function Trail({ d }: { d: string }) {
  return (
    <Svg width={W} height={H} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Path d={d} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="7 7" strokeLinecap="round" />
    </Svg>
  );
}

// Altın halkalı öğe: dışta yumuşak hale (12), içte altın çizgi (4), üstte öğenin kendisi + numara rozeti.
function Ring({ style, radius, badge, badgeAt, inner, children }: {
  style: StyleProp<ViewStyle>; radius: number; badge?: number; badgeAt?: ViewStyle; inner?: StyleProp<ViewStyle>; children?: React.ReactNode;
}) {
  return (
    <View pointerEvents="none" style={[{ position: 'absolute' }, style]}>
      <View style={{ position: 'absolute', left: -12, top: -12, right: -12, bottom: -12, borderRadius: radius + 12, backgroundColor: HALO }} />
      <View style={{ position: 'absolute', left: -4, top: -4, right: -4, bottom: -4, borderRadius: radius + 4, backgroundColor: GOLD }} />
      <View style={[{ flex: 1, borderRadius: radius, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }, inner]}>
        {children}
      </View>
      {!!badge && <Badge n={badge} style={badgeAt ?? {}} />}
    </View>
  );
}

function Badge({ n, style }: { n: number; style: ViewStyle }) {
  return (
    <View style={[{ position: 'absolute', width: 26, height: 26, borderRadius: 13, backgroundColor: GOLD, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Text style={{ fontSize: 13, fontWeight: '800', color: colors.black }}>{n}</Text>
    </View>
  );
}

// Sekmeler (28 Ekim 2026): Ben · Uzmanım · Görevler · Gelişim · Aile; her biri W/5 = 78 nokta
// Ana sayfa sekmesi "Bugün" (3 Kasım 2026, ev simgesiyle)
const TAB_NAMES = ['Bugün', 'Uzmanım', 'Rutinler', 'Gelişim', 'Aile'];
const TAB_ICONS: (keyof typeof Ionicons.glyphMap)[] = ['home-outline', 'briefcase-outline', 'list-outline', 'stats-chart-outline', 'people-outline'];
const TAB_W = W / TAB_NAMES.length;
const tabX = (i: number) => i * TAB_W + TAB_W / 2; // sekmenin ortası

// Alttaki sekme çubuğu; vurgulanacak sekmenin yeri boş bırakılır (Ring onu karartmanın üstüne çizer).
function TabBar({ hide, active }: { hide: number; active?: number }) {
  return (
    <View style={st.tabBar}>
      {TAB_NAMES.map((t, i) => (
        <View key={i} style={{ flex: 1, alignItems: 'center' }}>
          {i !== hide && <Text style={[st.tabText, i === active && { color: colors.text, fontWeight: '800' }]}>{t}</Text>}
        </View>
      ))}
    </View>
  );
}

function TabRing({ index }: { index: number }) {
  return (
    <Ring style={{ left: Math.max(14, Math.min(W - 78, tabX(index) - 32)), bottom: 14, width: 64, height: 60 }} radius={16} badge={1} badgeAt={{ top: -12, left: -10 }}>
      <Ionicons name={TAB_ICONS[index]} size={22} color={colors.ink} />
      {!!TAB_NAMES[index] && <Text style={{ fontSize: 12, fontWeight: '800', color: colors.text, marginTop: 3 }}>{TAB_NAMES[index]}</Text>}
    </Ring>
  );
}

// Üst satırdaki kişi: gerçek avatar görseli (Okti) + ad
function Person({ x, id, label, labelColor = colors.text }: { x: number; id: string; label: string; labelColor?: string }) {
  return (
    <View style={{ position: 'absolute', left: x, top: 56, alignItems: 'center', gap: 4 }}>
      <Face id={id} size={54} />
      <Text style={{ fontSize: 11, fontWeight: '600', color: labelColor }}>{label}</Text>
    </View>
  );
}

// Örnek aile: ebeveyn Okti anne, çocuk Nazlı (görseller uygulamadakiyle aynı)
const PARENT_FACE = 'okti_anne_1';
const CHILD_FACE = 'okti_kiz_4';

// Uygulamadaki gibi ortalı sekmeler; hide verilen sekmenin yeri boş kalır (Ring üstüne çizer).
function Segments({ active, hide }: { active?: number; hide?: number }) {
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, top: 146, flexDirection: 'row', justifyContent: 'center', gap: 36 }}>
      {['Genel', 'Mesajlar', 'Hesap'].map((t, i) => (
        <Text key={t} style={{ fontSize: 15, fontWeight: '600', color: i === hide ? 'transparent' : i === active ? colors.text : colors.muted }}>{t}</Text>
      ))}
    </View>
  );
}

function Block({ top, height, left = 20, right = 20, children, style }: { top: number; height: number; left?: number; right?: number; children?: React.ReactNode; style?: ViewStyle }) {
  return <View style={[{ position: 'absolute', left, right, top, height, borderRadius: 18, backgroundColor: colors.card }, style]}>{children}</View>;
}

// Açıklama kartı: "n / 5", Atla, başlık, tek satır, noktalar + ileri.
function Coach({ step, total, title, text, note, onNext, onBack, onSkip, style }: StepProps & { title: string; text: string; note?: string; style: ViewStyle }) {
  const { keepSize } = useGuideSize();
  return (
    <View style={[st.card, style]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={st.counter}>{step + 1} / {total}</Text>
        <Pressable onPress={onSkip} hitSlop={10} accessibilityRole="button" style={{ height: keepSize ? 44 : 32, minWidth: keepSize ? 44 : undefined, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: colors.muted }}>Atla</Text>
        </Pressable>
      </View>
      <Text style={st.title} accessibilityRole="header">{title}</Text>
      <Text style={st.text}>{text}</Text>
      {!!note && <Text style={st.note}>{note}</Text>}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
        <View style={{ flexDirection: 'row', gap: 5 }} accessible accessibilityLabel={`Adım ${step + 1} / ${total}`}>
          {Array.from({ length: total }, (_, i) => (
            <View key={i} style={{ width: i === step ? 18 : 7, height: 7, borderRadius: 4, backgroundColor: i === step ? colors.progress : colors.faint }} />
          ))}
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {onBack && <BackBtn onPress={onBack} />}
          <Pressable onPress={onNext} accessibilityRole="button" accessibilityLabel={step === total - 1 ? 'Bitir' : 'İleri'} style={st.next}>
            <Ionicons name={step === total - 1 ? 'checkmark' : 'arrow-forward'} size={20} color={colors.onInk} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function BackBtn({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Geri" style={st.back}>
      <Ionicons name="arrow-back" size={20} color={colors.ink} />
    </Pressable>
  );
}

/* ---------- Görev ver: Görevler → + (hazır rutinler) ---------- */

const WEEK = [['Pzt', '26'], ['Sal', '27'], ['Çar', '28'], ['Per', '29'], ['Cum', '30'], ['Cmt', '31'], ['Paz', '1']];

function Chips({ top, on }: { top: number; on: 'all' | 'me' }) {
  return (
    <View style={{ position: 'absolute', left: 20, top, flexDirection: 'row', gap: 8 }}>
      <View style={[st.fchip, on === 'all' && st.fchipOn]}><Text style={[st.fchipText, on === 'all' && { color: colors.onSel }]}>Tümü</Text></View>
      <View style={[st.fchip, on === 'me' && st.fchipOn]}><Face id={PARENT_FACE} size={22} /><Text style={[st.fchipText, on === 'me' && { color: colors.onSel }]}>Ben</Text></View>
      <View style={st.fchip}><Face id={CHILD_FACE} size={22} /><Text style={st.fchipText}>Nazlı</Text></View>
    </View>
  );
}

// Turdaki [Ad]: ilk çocuğun adı; çocuk yoksa "çocuğun" (kullanıcı isteği 24 Kasım 2026, yeni tur metinleri)
function useKid() {
  const name = useStore().children[0]?.name?.trim();
  return { Ad: name || 'Çocuğun', ad: name || 'çocuğun', adA: name ? dative(name) : 'çocuğuna' };
}

function StepTask(p: StepProps) {
  return (
    <>
      <View style={{ position: 'absolute', left: 20, top: 54, gap: 2 }}>
        <Text style={{ fontSize: 26, fontWeight: '800', color: colors.text }}>Rutinler</Text>
        <Text style={{ fontSize: 13, color: colors.muted }}>Ekim 2026</Text>
      </View>
      <View style={{ position: 'absolute', left: 20, right: 20, top: 124, flexDirection: 'row' }}>
        {WEEK.map(([d, n]) => (
          <View key={d} style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 12, color: colors.muted }}>{d}</Text>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>{n}</Text>
          </View>
        ))}
      </View>
      <Chips top={176} on="all" />
      <Block top={226} height={82} style={{ paddingVertical: 14, paddingHorizontal: 16, gap: 6 }}>
        <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>Dişlerini fırçala</Text>
        <Text style={st.chip}>Kolay · 5</Text>
      </Block>
      <Block top={320} height={82} />
      <Block top={414} height={82} />
      <TabBar hide={2} />
      <Dim />
      <Ring style={{ right: 20, bottom: 106, width: 62, height: 62 }} radius={31} badge={2} badgeAt={{ top: -10, left: -10 }} inner={{ backgroundColor: colors.ink }}>
        <Ionicons name="add" size={32} color={colors.onInk} />
      </Ring>
      <TabRing index={2} />
      <Trail d="M238 800 L300 800 Q330 800 330 770 L330 742" />
      {/* + sonrası açılan Görev Oluştur'un üstündeki hazır rutinlerin önizlemesi */}
      <View pointerEvents="none" style={st.preview}>
        <Text style={{ fontSize: 12, fontWeight: '700', color: colors.text }}>Hazır rutinler</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View style={[st.tile, { backgroundColor: colors.amberBg }]}>
            <Ionicons name="sunny-outline" size={16} color={colors.ink} />
            <Text style={st.tileText}>Sabah rutini</Text>
          </View>
          <View style={[st.tile, { backgroundColor: colors.inset }]}>
            <Ionicons name="school-outline" size={16} color={colors.ink} />
            <Text style={st.tileText}>Okul dönüşü</Text>
          </View>
        </View>
        <Text style={{ fontSize: 11, color: colors.muted }}>ya da listeden tek tek seç</Text>
      </View>
      <Coach {...p} title="Rutin ekle" text="Rutinler menüsünden + tuşuna basarak sorumluluk ekle. Hazır rutinler sayesinde birkaç sorumluluğu tek seferde ekleyebilirsin." style={{ left: 20, right: 20, top: 250 }} />
    </>
  );
}

/* ---------- İncele ve onayla: Ben → Onay bekleyen → ✓ (ya da satıra dokun) ---------- */

function StepReview(p: StepProps) {
  const k = useKid();
  return (
    <>
      <View style={{ position: 'absolute', left: 20, top: 54, gap: 2 }}>
        <Text style={{ fontSize: 26, fontWeight: '800', color: colors.text }}>Merhaba!</Text>
        <Text style={{ fontSize: 13, color: colors.muted }}>28 Ekim, Salı</Text>
      </View>
      <Block top={216} height={120} />
      <Block top={350} height={150} />
      <TabBar hide={0} />
      <Dim />
      <Trail d="M24 770 L8 770 L8 176 Q8 162 16 162" />
      <Ring style={{ left: 20, right: 20, top: 122, height: 80 }} radius={20} badge={2} badgeAt={{ top: -12, right: -12 }}
        inner={{ backgroundColor: colors.tealBg, flexDirection: 'row', justifyContent: 'flex-start', paddingHorizontal: 18, gap: 12 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontSize: 12, fontWeight: '700', color: colors.teal }}>Onay bekleyen</Text>
          <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text }}>1 adım onayını bekliyor</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.ink} />
      </Ring>
      {/* Onay bekleyen'e dokununca açılan İnceleme'nin önizlemesi */}
      <View pointerEvents="none" style={[st.preview, st.reviewPreview]}>
        <Text style={{ fontSize: 12, fontWeight: '700', color: colors.text }}>İnceleme</Text>
        <View style={st.previewRow}>
          <Face id={CHILD_FACE} size={32} />
          <View style={{ flex: 1 }}>
            <Text style={st.previewText}>Yatağını topla</Text>
            <Text style={{ fontSize: 11, color: colors.muted }}>Nazlı · bugün</Text>
          </View>
          <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="checkmark" size={18} color={colors.onInk} />
          </View>
        </View>
      </View>
      <TabRing index={0} />
      <Coach {...p} title="Yaptı mı? Onayla" text={`Sorumluluklar Moyo Oyun'da 'Macera' olarak görünür. ${k.Ad} 'Yaptım'a basınca sana bildirim gelir, onaylarsın. ${k.Ad} oyunda İnci ve Güneş Taşı kazanır.`} style={{ left: 20, right: 20, top: 372 }} />
    </>
  );
}

/* ---------- Sen de katıl: kendine görev ver, Güneş Taşı kazan, hediye gönder ---------- */

function StepParent(p: StepProps) {
  const k = useKid();
  return (
    <>
      <View pointerEvents="none" style={{ position: 'absolute', left: 20, top: 56, alignItems: 'center', gap: 4 }}>
        <Face id={PARENT_FACE} size={54} ring />
        <Text style={{ fontSize: 11, fontWeight: '700', color: colors.text }}>Anne</Text>
      </View>
      <Person x={90} id={CHILD_FACE} label="Nazlı" />
      <Segments active={0} />
      <Block top={190} height={84} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16 }}>
        <Face id={PARENT_FACE} size={52} />
        <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>Anne</Text>
      </Block>
      <Text style={{ position: 'absolute', left: 20, top: 292, fontSize: 16, fontWeight: '700', color: colors.text }}>Güneş Taşım</Text>
      <Block top={322} height={88} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16 }}>
        <View style={st.coinDot} />
        <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text }}>5</Text>
        <Text style={{ flex: 1, fontSize: 12, color: colors.muted }}>kullanılabilir</Text>
        <View style={{ width: 140 }} />
      </Block>
      <TabBar hide={4} />
      <Dim />
      <Trail d="M351 760 L380 760 L380 380 Q380 366 366 366 L356 366" />
      <Ring style={{ right: 32, top: 344, width: 140, height: 44 }} radius={22} badge={2} badgeAt={{ top: -12, right: -12 }} inner={{ backgroundColor: colors.amberBg, flexDirection: 'row', gap: 6 }}>
        <Ionicons name="gift-outline" size={16} color={colors.ink} />
        <Text style={{ fontSize: 13, fontWeight: '800', color: colors.text }}>Hediye dükkânı</Text>
      </Ring>
      <TabRing index={4} />
      <Coach {...p} title="Sen de katıl" text={`Örneğin 'Ailece bir hafta' rutinine kendini de ekle, 'Yaptım'a tıkla. Sen de Güneş Taşı kazan, bunlarla ${k.adA} oyunda hediye gönder.`} style={{ left: 20, right: 32, top: 440 }} />
    </>
  );
}

/* ---------- Uzmanını ekle (isteğe bağlı, tam turun sonu): Uzmanım → Uzman bağla ---------- */

function StepClinic({ onNext, onBack, step, total }: StepProps) {
  return (
    <>
      <Text style={{ position: 'absolute', left: 20, top: 54, fontSize: 26, fontWeight: '800', color: colors.text }}>Uzmanım</Text>
      <Block top={210} height={110} style={{ backgroundColor: colors.amberBg }} />
      <TabBar hide={1} />
      <Dim />
      <Trail d="M117 760 L117 196" />
      <Ring style={{ left: 20, right: 20, top: 110, height: 72 }} radius={18} badge={2} badgeAt={{ top: -14, right: -10 }}
        inner={{ flexDirection: 'row', justifyContent: 'flex-start', gap: 12, paddingHorizontal: 16 }}>
        <View style={{ width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: colors.faint, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="add" size={20} color={colors.ink} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '800', color: colors.text }}>Uzman bağla</Text>
          <Text style={{ fontSize: 12, color: colors.muted }}>Uzmanından aldığın kodla</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={colors.ink} />
      </Ring>
      <TabRing index={1} />
      <View style={[st.card, { left: 20, right: 20, top: 360 }]}>
        <Text style={[st.counter, { alignSelf: 'flex-start' }]}>{step + 1} / {total} · isteğe bağlı</Text>
        <Text style={st.title} accessibilityRole="header">Uzmanını ekle</Text>
        <Text style={st.text}>Uzmanının kodunu kullanarak bağlan. Uzmanın rutinleri takip edebilir, davranış kayıtlarını görebilir, sürece dahil olur.</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Ionicons name="shield-checkmark-outline" size={14} color={colors.ok} />
          <Text style={{ fontSize: 12, fontWeight: '600', color: colors.ok }}>İstediğin zaman sonlandırabilirsin.</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-end' }}>
          {onBack && <BackBtn onPress={onBack} />}
          <Pressable onPress={onNext} accessibilityRole="button" style={[st.start, { flex: 1 }]}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: colors.onCta }}>Başla</Text>
          </Pressable>
        </View>
      </View>
    </>
  );
}

/* ---------- Ödüller: Ana sayfa › Ödül (çocuk Güneş Taşı yetince oyundan ister, sen onaylarsın) ---------- */

function StepRewards(p: StepProps) {
  const k = useKid();
  return (
    <>
      <View style={{ position: 'absolute', left: 20, top: 54, gap: 2 }}>
        <Text style={{ fontSize: 26, fontWeight: '800', color: colors.text }}>Merhaba!</Text>
        <Text style={{ fontSize: 13, color: colors.muted }}>Bugün</Text>
      </View>
      <Block top={122} height={80} style={{ backgroundColor: colors.tealBg }} />
      <Block top={216} height={150} />
      <Block top={380} height={150} />
      <View style={{ position: 'absolute', left: 20, right: 20, top: 646, flexDirection: 'row', gap: 8 }}>
        {['Rutin ekle', '', 'Davranış kaydı'].map((t, i) => (
          <View key={i} style={[st.quick, !t && { backgroundColor: 'transparent', borderColor: 'transparent' }]}><Text style={st.quickText}>{t}</Text></View>
        ))}
      </View>
      <TabBar hide={-1} active={0} />
      <Dim />
      <Ring style={{ left: 20 + (W - 56) / 3 + 8 + 14, top: 646, width: (W - 56) / 3 - 28, height: 44 }} radius={12} badge={1} badgeAt={{ top: -12, right: -12 }}
        inner={{ flexDirection: 'row', gap: 6 }}>
        <Ionicons name="gift-outline" size={18} color={colors.ink} />
        <Text style={st.quickText}>Ödül</Text>
      </Ring>
      <View pointerEvents="none" style={[st.preview, { top: 470, bottom: 'auto', right: 20 }]}>
        <Text style={{ fontSize: 12, fontWeight: '700', color: colors.text }}>Ödüller</Text>
        {[['film-outline', 'Film gecesi', '12'], ['football-outline', 'Parkta oyun', '8']].map(([ic, t, n]) => (
          <View key={t} style={st.previewRow}>
            <Ionicons name={ic as keyof typeof Ionicons.glyphMap} size={18} color={colors.ink} />
            <Text style={[st.previewText, { flex: 1 }]}>{t}</Text>
            <View style={st.coinDot} /><Text style={st.previewText}>{n}</Text>
          </View>
        ))}
      </View>
      <Coach {...p} title="Ödülleri sen belirle" text={`Bugün menüsünden 'Ödül' seçebilirsin. Ödül için yeterli Güneş Taşı varsa ${k.ad} oyunun içinden talep eder, sen onaylarsın.`} style={{ left: 20, right: 20, top: 150 }} />
    </>
  );
}

/* ---------- Mesajlar: Aile › Mesajlar ---------- */

function StepChat(p: StepProps) {
  const k = useKid();
  return (
    <>
      <Person x={20} id={PARENT_FACE} label="Anne" />
      <Person x={90} id={CHILD_FACE} label="Nazlı" />
      <Segments active={0} hide={1} />
      <Block top={190} height={300} style={{ padding: 16, gap: 10 }}>
        <View style={{ alignSelf: 'flex-start', backgroundColor: colors.inset, borderRadius: 14, paddingVertical: 8, paddingHorizontal: 12 }}>
          <Text style={{ fontSize: 14, color: colors.text }}>Anne bugün çok eğlendim!</Text>
        </View>
        <View style={{ alignSelf: 'flex-end', backgroundColor: colors.ink, borderRadius: 14, paddingVertical: 8, paddingHorizontal: 12 }}>
          <Text style={{ fontSize: 14, color: colors.onInk }}>Seninle gurur duyuyorum 🌟</Text>
        </View>
      </Block>
      <TabBar hide={4} />
      <Dim />
      <Trail d="M351 760 L380 760 L380 210 Q380 198 368 198 L205 198 Q193 198 193 186" />
      <Ring style={{ left: 150, top: 140, width: 86, height: 32 }} radius={16} badge={2} badgeAt={{ top: -14, right: -14 }}>
        <Text style={{ fontSize: 15, fontWeight: '800', color: colors.text }}>Mesajlar</Text>
      </Ring>
      <TabRing index={4} />
      <Coach {...p} title="Mesaj gönder" text={`Aile › Mesajlar: yazı, fotoğraf, sesli mesaj ya da emoji gönder. ${k.Ad} oyunda okur, sana yazıyla ya da emojiyle döner.`} style={{ left: 20, right: 32, top: 400 }} />
    </>
  );
}

/* ---------- Gelişim: alışkanlıklar, seri, haftalık tamamlama ---------- */

const BARS = [40, 70, 55, 90, 65, 80, 100];

function StepProgress(p: StepProps) {
  return (
    <>
      <Text style={{ position: 'absolute', left: 20, top: 54, fontSize: 26, fontWeight: '800', color: colors.text }}>Gelişim</Text>
      <Block top={330} height={120} />
      <TabBar hide={3} />
      <Dim />
      <Ring style={{ left: 20, right: 20, top: 110, height: 190 }} radius={18} badge={2} badgeAt={{ top: -12, right: -12 }} inner={{ alignItems: 'stretch', justifyContent: 'flex-start', padding: 16, gap: 10 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: colors.text }}>Günlük tutarlılık</Text>
          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.ok }}>Seri: 4 gün</Text>
        </View>
        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'flex-end', gap: 10 }}>
          {BARS.map((h, i) => <View key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 6, backgroundColor: i === BARS.length - 1 ? GOLD : colors.faint }} />)}
        </View>
      </Ring>
      <TabRing index={3} />
      <Coach {...p} title="Gelişimi takip et" text="Gelişim menüsünde hangi sorumluluğun ne kadar tutarlı sürdürüldüğünü düzenli olarak takip et." style={{ left: 20, right: 20, top: 400 }} />
    </>
  );
}

/* ---------- Ödüller ekranı turu (mode: rewards): taş kazanılır → ödül ekle → ödülü ver ---------- */

// Örnek çocuklar: harf ve renkler Ödüller ekranındakiyle aynı düzen
const KIDS: { name: string; bal: number; tint: [string, string] }[] = [
  { name: 'Nazlı', bal: 14, tint: [colors.dangerBg, colors.danger] },
  { name: 'Can', bal: 6, tint: [colors.okBg, colors.ok] },
];
const R_ROWS: { icon: keyof typeof Ionicons.glyphMap; title: string; price: string; cost: number }[] = [
  { icon: 'film-outline', title: 'Film gecesi', price: '12 Güneş Taşı', cost: 12 },
  { icon: 'football-outline', title: 'Parkta oyun', price: '8 Güneş Taşı', cost: 8 },
  { icon: 'tablet-portrait-outline', title: 'Tablet süresi', price: '1 Güneş Taşı = 10 dk', cost: 1 },
];
const R_TOP = { bal: 100, req: 166, sugLabel: 234, sug: 266, title: 322, card: 350 };
const LETTER = 44;

function KidLetter({ k, faded, size = LETTER }: { k: number; faded?: boolean; size?: number }) {
  const [bg, fg] = KIDS[k].tint;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: faded ? colors.inset : bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: size * 0.36, fontWeight: '800', color: faded ? colors.faint : fg }}>{KIDS[k].name[0]}</Text>
    </View>
  );
}

function Balance({ k }: { k: number }) {
  return (
    <>
      <KidLetter k={k} size={32} />
      <Text style={{ flex: 1, fontSize: 14, fontWeight: '600', color: colors.text }}>{KIDS[k].name}</Text>
      <Ionicons name="sunny" size={14} color={GOLD} />
      <Text style={{ fontSize: 16, fontWeight: '800', color: colors.text }}>{KIDS[k].bal}</Text>
      <Ionicons name="chevron-forward" size={14} color={colors.faint} />
    </>
  );
}

const SUGGEST = [['Dondurma', '6'], ['Kitap okuma', '4']];
function Suggestions() {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {SUGGEST.map(([t, n]) => (
        <View key={t} style={st.sugChip}>
          <Ionicons name="add" size={15} color={colors.ink} />
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text }}>{t}</Text>
          <Text style={{ fontSize: 12, fontWeight: '600', color: colors.muted }}>{n}</Text>
        </View>
      ))}
    </View>
  );
}

// Ödüller ekranının sade kopyası; hide: halkayla üstte çizilecek parça boş bırakılır
function RequestBand({ name }: { name: string }) {
  return (
    <>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 12, fontWeight: '600', color: colors.amber }}>{name} istiyor</Text>
        <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text }}>Parkta oyun · 8 Güneş Taşı</Text>
      </View>
      <View style={[st.round, { backgroundColor: colors.card }]}><Ionicons name="close" size={18} color={colors.ink} /></View>
      <View style={[st.round, { backgroundColor: colors.ink }]}><Ionicons name="checkmark" size={18} color={colors.onInk} /></View>
    </>
  );
}

function RewardsMock({ hide }: { hide?: 'bal' | 'sug' | 'letter' | 'req' }) {
  return (
    <>
      <View style={{ position: 'absolute', left: 14, right: 14, top: 50, height: 40, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Ionicons name="chevron-back" size={22} color={colors.ink} />
        <Text style={{ flex: 1, fontSize: 20, fontWeight: '700', color: colors.text }}>Ödüller</Text>
        <Ionicons name="information-circle-outline" size={22} color={colors.ink} />
        <Ionicons name="time-outline" size={22} color={colors.ink} />
      </View>
      {hide !== 'bal' && KIDS.map((_, k) => (
        <View key={k} style={[st.balance, { left: 20 + k * ((W - 48) / 2 + 8), top: R_TOP.bal, width: (W - 48) / 2 }]}><Balance k={k} /></View>
      ))}
      {hide !== 'req' && <View style={[st.request, { top: R_TOP.req }]}><RequestBand name="Nazlı" /></View>}
      <View style={{ position: 'absolute', left: 20, right: 20, top: R_TOP.sugLabel, flexDirection: 'row' }}>
        <Text style={{ flex: 1, fontSize: 13, fontWeight: '700', color: colors.text }}>Öneriler · dokun, eklensin</Text>
        <Text style={{ fontSize: 14, fontWeight: '700', color: colors.link }}>Tümü ›</Text>
      </View>
      {hide !== 'sug' && <View style={{ position: 'absolute', left: 20, top: R_TOP.sug }}><Suggestions /></View>}
      <Text style={{ position: 'absolute', left: 20, top: R_TOP.title, fontSize: 16, fontWeight: '700', color: colors.text }}>Ödüller</Text>
      <Block top={R_TOP.card} height={R_ROWS.length * 64} style={{ borderRadius: 14 }}>
        {R_ROWS.map((r, i) => (
          <View key={r.title} style={{ height: 64, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, borderTopWidth: i ? 1 : 0, borderTopColor: colors.line }}>
            <View style={st.rIcon}><Ionicons name={r.icon} size={20} color={colors.ink} /></View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>{r.title}</Text>
              <Text style={{ fontSize: 12, color: colors.muted }}>{r.price}</Text>
            </View>
            {KIDS.map((kid, k) => (
              <View key={k} style={{ opacity: hide === 'letter' && i === 0 && k === 0 ? 0 : 1 }}>
                <KidLetter k={k} faded={kid.bal < r.cost} />
              </View>
            ))}
          </View>
        ))}
      </Block>
      <View style={st.newReward}>
        <Ionicons name="add" size={20} color={colors.onInk} />
        <Text style={{ color: colors.onInk, fontSize: 15, fontWeight: '700' }}>Yeni ödül</Text>
      </View>
    </>
  );
}

function StepAdd(p: StepProps) {
  return (
    <>
      <RewardsMock hide="sug" />
      <Dim />
      <Ring style={{ left: 20, top: R_TOP.sug, width: W - 40, height: 40 }} radius={20} badge={1} badgeAt={{ top: -12, left: -12 }}
        inner={{ backgroundColor: colors.bg, alignItems: 'flex-start', justifyContent: 'center' }}>
        <Suggestions />
      </Ring>
      <Ring style={{ right: 20, bottom: 34, width: 150, height: 56 }} radius={28} badge={2} badgeAt={{ top: -12, left: -12 }}
        inner={{ backgroundColor: colors.ink, flexDirection: 'row', gap: 8 }}>
        <Ionicons name="add" size={20} color={colors.onInk} />
        <Text style={{ color: colors.onInk, fontSize: 15, fontWeight: '700' }}>Yeni ödül</Text>
      </Ring>
      <Coach {...p} title="Ödülü sen belirle" text="Bir öneriye dokun ya da 'Yeni ödül' ile kendi ödülünü yaz. Kaç Güneş Taşı edeceğine sen karar verirsin." style={{ left: 20, right: 20, top: 340 }} />
    </>
  );
}

function StepGive(p: StepProps) {
  const k = useKid();
  return (
    <>
      <RewardsMock hide="req" />
      <Dim />
      <Ring style={{ left: 20, right: 20, top: R_TOP.req, height: 58 }} radius={14} badge={1} badgeAt={{ top: -12, left: -12 }}
        inner={{ flexDirection: 'row', justifyContent: 'flex-start', gap: 8, paddingLeft: 12, paddingRight: 8, backgroundColor: colors.amberBg }}>
        <RequestBand name={k.Ad === 'Çocuğun' ? KIDS[0].name : k.Ad} />
      </Ring>
      <Coach {...p} title="Talep sana gelir" text={`${k.Ad} ödülü isteyince telefonuna bildirim gelir. ✓ ile onayla ve ödülü ver; Güneş Taşı o an düşer. Şimdi olmazsa ✕.`}
        note="İnci ve Güneş Taşı'nın parasal değeri yoktur: satın alınamaz, paraya çevrilemez. Ödülün sözünü sen verirsin; biz ödüllerin tarafı değiliz."
        style={{ left: 20, right: 20, top: R_TOP.req + 100 }} />
    </>
  );
}

/* ---------- Ödüller turu: Moyo Oyun'daki Dükkân (çizim; düzeni gösterir) ---------- */

// Tahta: üstte başlık, sekmeler (son sekme "Gerçek ödüller"), altında ödül satırları. Halkayla çizilecek parça boş bırakılır.
const G = { top: 120, tabsTop: 52, tabH: 36, tabW: 64, rowsTop: 104, rowH: 54, rowGap: 10, pad: 14 };
const G_REWARDS: { icon: keyof typeof Ionicons.glyphMap; title: string; cost: number }[] = [
  { icon: 'film-outline', title: 'Film gecesi', cost: 12 },
  { icon: 'football-outline', title: 'Parkta oyun', cost: 8 },
];
const gTab3Left = 20 + G.pad + 2 * (G.tabW + 6);
const gRowTop = (i: number) => G.top + G.rowsTop + i * (G.rowH + G.rowGap);
const G_BOTTOM = gRowTop(G_REWARDS.length) + 4;

function GameRow({ r, claim }: { r: (typeof G_REWARDS)[number]; claim?: boolean }) {
  return (
    <>
      <Ionicons name={r.icon} size={20} color="#4A2F12" />
      <Text style={{ flex: 1, fontSize: 15, fontWeight: '700', color: '#4A2F12' }}>{r.title}</Text>
      <View style={st.gStone} />
      <Text style={{ fontSize: 14, fontWeight: '800', color: '#4A2F12' }}>{r.cost}</Text>
      {claim && <View style={st.gAsk}><Text style={{ fontSize: 13, fontWeight: '800', color: colors.white }}>İste</Text></View>}
    </>
  );
}

function GameShop({ hide }: { hide?: 'tab' | 'row' }) {
  return (
    <>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#6FC0E6' }]} />
      <View style={{ position: 'absolute', right: 20, top: 62, flexDirection: 'row', gap: 8 }}>
        <View style={st.gHud}><Text style={st.gHudText}>Seviye 4</Text></View>
        <View style={st.gHud}><View style={st.gStone} /><Text style={st.gHudText}>14</Text></View>
      </View>
      <View style={[st.gBoard, { top: G.top, height: G_BOTTOM - G.top }]}>
        <Text style={{ position: 'absolute', left: G.pad, top: 14, fontSize: 18, fontWeight: '800', color: '#4A2F12' }}>Dükkân</Text>
        {[0, 1].map((i) => <View key={i} style={[st.gTab, { left: G.pad - 3 + i * (G.tabW + 6), top: G.tabsTop - 3, width: G.tabW }]} />)}
        {hide !== 'tab' && (
          <View style={[st.gTab, st.gTabOn, { left: gTab3Left - 20 - 3, top: G.tabsTop - 3, right: G.pad - 3 }]}>
            <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFF6DF' }}>Gerçek ödüller</Text>
          </View>
        )}
      </View>
      {G_REWARDS.map((r, i) => (hide === 'row' && i === 1 ? null : (
        <View key={r.title} style={[st.gRow, { top: gRowTop(i) }]}><GameRow r={r} /></View>
      )))}
    </>
  );
}

function StepUnlock(p: StepProps) {
  const k = useKid();
  return (
    <>
      <GameShop hide="tab" />
      <Dim />
      <Ring style={{ left: gTab3Left, right: 20 + G.pad, top: G.top + G.tabsTop, height: G.tabH }} radius={10} badge={1} badgeAt={{ top: -12, right: -12 }}
        inner={{ backgroundColor: '#8A5A2B' }}>
        <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFF6DF' }}>Gerçek ödüller</Text>
      </Ring>
      <Coach {...p} title="Ödül talebi oyunda 4. seviyede açılır" text={`${k.Ad} Moyo Oyun'da 4. seviyeye gelince Dükkân'da "Gerçek ödüller" sekmesi açılır. Senin eklediğin ödüller orada görünür.`}
        style={{ left: 20, right: 20, top: G_BOTTOM + 40 }} />
    </>
  );
}

function StepClaim(p: StepProps) {
  const k = useKid();
  return (
    <>
      <GameShop hide="row" />
      <Dim />
      <Ring style={{ left: 20 + G.pad, right: 20 + G.pad, top: gRowTop(1), height: G.rowH }} radius={12} badge={1} badgeAt={{ top: -12, left: -12 }}
        inner={{ flexDirection: 'row', justifyContent: 'flex-start', gap: 8, paddingHorizontal: 12, backgroundColor: PALETTE.amberBg[0] }}>
        <GameRow r={G_REWARDS[1]} claim />
      </Ring>
      <Coach {...p} title="Güneş Taşı kullanarak talep eder" text={`${k.Ad} yeterli Güneş Taşı biriktirince ödülü oyundan ister. Güneş Taşı, onayladığın adımlardan gelir: kolay 1, orta 2, zor 3.`}
        style={{ left: 20, right: 20, top: G_BOTTOM + 40 }} />
    </>
  );
}

/* ---------- Önce sor: "Göster / Şimdi değil" (kendiliğinden açılınca) ---------- */

function Ask({ total, onShow, onLater }: { total: number; onShow: () => void; onLater: () => void }) {
  const { keepSize } = useGuideSize();
  return (
    <>
      <View style={{ position: 'absolute', left: 20, top: 54 }}>
        <Text style={{ fontSize: 26, fontWeight: '800', color: colors.text }}>Merhaba!</Text>
      </View>
      <Block top={122} height={80} style={{ backgroundColor: colors.tealBg }} />
      <Block top={216} height={150} />
      <TabBar hide={-1} active={0} />
      <Dim />
      <View style={[st.card, { left: 20, right: 20, top: 300 }]}>
        <Text style={[st.counter, { alignSelf: 'flex-start' }]}>{total} adım · 30 saniye</Text>
        <Text style={st.title} accessibilityRole="header">Moyo nasıl çalışır?</Text>
        <Text style={st.text}>Sorumluluk verirsin, çocuğun oyunda macera olarak yapar, sen onaylarsın. Kısaca göstereyim mi?</Text>
        <Pressable onPress={onShow} accessibilityRole="button" style={st.start}>
          <Text style={{ fontSize: 15, fontWeight: '700', color: colors.onCta }}>Göster</Text>
        </Pressable>
        <Pressable onPress={onLater} accessibilityRole="button" hitSlop={8} style={{ alignSelf: 'center', minHeight: keepSize ? 44 : undefined, paddingVertical: 4, justifyContent: 'center' }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: colors.muted }}>Şimdi değil</Text>
        </Pressable>
        <Text style={{ fontSize: 12, color: colors.muted, textAlign: 'center' }}>İstediğin zaman: Aile › Hesap › Nasıl kullanılır?</Text>
      </View>
    </>
  );
}

const SCENES: Record<StepId, (p: StepProps) => React.ReactElement> = {
  task: StepTask, review: StepReview, rewards: StepRewards, chat: StepChat, progress: StepProgress, parent: StepParent, clinic: StepClinic,
  rAdd: StepAdd, rUnlock: StepUnlock, rClaim: StepClaim, rGive: StepGive,
};

const st = StyleSheet.create({
  tabBar: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 84, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.line, flexDirection: 'row', paddingTop: 10 },
  tabText: { fontSize: 11, fontWeight: '600', color: colors.muted },
  avatar: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center' },
  card: { position: 'absolute', backgroundColor: colors.card, borderRadius: 22, padding: 18, gap: 10, shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 20, shadowOffset: { width: 0, height: 16 }, elevation: 12 },
  counter: { fontSize: 12, fontWeight: '700', color: colors.muted, backgroundColor: colors.inset, borderRadius: 10, paddingVertical: 3, paddingHorizontal: 9, overflow: 'hidden' },
  title: { fontSize: 24, fontWeight: '800', color: colors.text },
  text: { fontSize: 15, color: colors.muted },
  next: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  back: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  start: { marginTop: 4, height: 50, borderRadius: 999, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  chip: { alignSelf: 'flex-start', fontSize: 11, fontWeight: '700', color: colors.ok, backgroundColor: colors.okBg, borderRadius: 8, paddingVertical: 2, paddingHorizontal: 8, overflow: 'hidden' },
  preview: { position: 'absolute', left: 20, right: 110, bottom: 100, backgroundColor: colors.card, borderRadius: 18, padding: 12, gap: 8, shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 10 }, elevation: 8 },
  previewRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  reviewPreview: { top: 232, bottom: 'auto', right: 20 },
  previewText: { fontSize: 13, fontWeight: '600', color: colors.text },
  check: { width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  coin: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.amberBg, borderRadius: 999, paddingHorizontal: 10, height: 30 },
  coinDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: colors.gold },
  fchip: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 34, paddingLeft: 6, paddingRight: 12, borderRadius: 999, backgroundColor: colors.card, borderWidth: 1, borderColor: 'transparent' },
  fchipOn: { backgroundColor: colors.sel, borderColor: colors.sel, paddingLeft: 12 },
  fchipText: { fontSize: 13, fontWeight: '700', color: colors.text },
  tile: { flex: 1, borderRadius: 12, padding: 10, gap: 6, height: 70 },
  tileText: { fontSize: 12, fontWeight: '700', color: colors.text },
  previewBtn: { height: 34, borderRadius: 999, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  quick: { flex: 1, height: 44, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  quickText: { fontSize: 13, fontWeight: '700', color: colors.text },
  note: { fontSize: 12, lineHeight: 17, color: colors.muted },
  balance: { position: 'absolute', height: 52, borderRadius: 14, backgroundColor: colors.card, flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 10, paddingRight: 8 },
  request: { position: 'absolute', left: 20, right: 20, height: 58, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.amberBg, borderRadius: 14, paddingLeft: 12, paddingRight: 8 },
  round: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  gBoard: { position: 'absolute', left: 20, right: 20, backgroundColor: '#F4E4BC', borderRadius: 16, borderWidth: 3, borderColor: '#8A5A2B' },
  gTab: { position: 'absolute', height: 36, borderRadius: 10, backgroundColor: '#E6D2A2', alignItems: 'center', justifyContent: 'center' },
  gTabOn: { backgroundColor: '#8A5A2B' },
  gRow: { position: 'absolute', left: 34, right: 34, height: 54, borderRadius: 12, backgroundColor: PALETTE.amberBg[0], borderWidth: 2, borderColor: '#D9BE85', flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12 },
  gStone: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.gold, borderWidth: 2, borderColor: PALETTE.amberEdge[0] },
  gAsk: { marginLeft: 6, backgroundColor: colors.ok, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  gHud: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  gHudText: { fontSize: 12, fontWeight: '800', color: '#4A2F12' },
  sugChip: { height: 40, paddingLeft: 10, paddingRight: 14, borderRadius: 20, backgroundColor: colors.card, flexDirection: 'row', alignItems: 'center', gap: 6 },
  rIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  newReward: { position: 'absolute', right: 20, bottom: 34, width: 150, height: 56, borderRadius: 28, backgroundColor: colors.ink, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
