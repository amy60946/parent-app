import React, { useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow } from '../theme';
import { BehaviorDays, BehaviorLink, DayMark, noneError, stripDays } from '../lib/incidents';
import { DAY_SHORT, formatTR, fromISO } from '../dates';
import { track } from '../lib/track';
import { afterModal } from '../lib/modal';
import { usePreviewOption } from '../lib/previewOption';
import Sheet from './Sheet';
import Info from './Info';

// "Bugün olmadı" (rapor Aşama 2 adım 7, ortak akislar.md 24; kullanıcı kararı 2 Aralık 2026: ana ekranda kart, düğme bütün gün).
// Üç durum biçimle ayrılır, renkle değil: boş = kayıt yok, ✓ = "olmadı" (dokununca geri alınır), ● = o gün olay bildirildi.
// Uzmanın grafiğinde "kayıt yok" ile "olmadı" böyle ayrılır. Seri / puan / renkli iyi-kötü / mor yok.
//
// ÖNİZLEME (kullanıcı isteği 7 Aralık 2026: "daha minimal nasıl sunulabilir"): dört düzen aynı veri ve işlemle çizilir;
// önizleme kabuğu <html data-kart="simdi|k1|k2|k3"> ile seçer, uygulamada karara kadar `simdi`. Tarif ve benchmark:
// docs/tasarim/hedef-davranis-karti.md. Karardan sonra seçilen düzen kalır, ötekiler ve `usePreviewOption` silinir.
type Props = {
  links: BehaviorLink[];
  days: BehaviorDays;
  mark: (linkId: string, behaviorId: string, day: string, on: boolean) => Promise<void>;
  onReport: (linkId: string, behaviorId: string) => void;
};
type Mark = DayMark | undefined;
type Row = { l: BehaviorLink; b: BehaviorLink['behaviors'][number] };
type Ctx = {
  rows: Row[]; days: BehaviorDays; strip: string[]; today: string; many: boolean; busy: string | null;
  toggle: (linkId: string, behaviorId: string, day: string, on: boolean) => void;
  onReport: Props['onReport'];
};

const dayName = (iso: string) => DAY_SHORT[(fromISO(iso).getDay() + 6) % 7];
const STATE_TEXT: Record<DayMark | 'empty', string> = { none: 'olmadı', incident: 'olay bildirildi', empty: 'kayıt yok' };
const STATE_CAP: Record<DayMark | 'empty', string> = { none: 'Olmadı', incident: 'Olay bildirildi', empty: 'Kayıt yok' };
const dayLabel = (d: string, today: string, m: Mark) => `${d === today ? 'Bugün' : formatTR(d)}: ${STATE_TEXT[m ?? 'empty']}`;
const hintOf = (m: Mark) => (m === 'incident' ? undefined : m === 'none' ? 'Geri almak için dokun' : '"Olmadı" diye işaretlemek için dokun');
const previous = (row: Record<string, DayMark>, prev: string[]) => {
  const none = prev.filter((d) => row[d] === 'none').length;
  const inc = prev.filter((d) => row[d] === 'incident').length;
  return `Önceki ${prev.length} gün: ${none} gün olmadı, ${inc} gün olay bildirildi, ${prev.length - none - inc} gün kayıt yok`;
};

export default function BehaviorDaysCard({ links, days, mark, onReport }: Props) {
  const variant = usePreviewOption('kart') ?? 'simdi';
  const strip = stripDays();
  const today = strip[strip.length - 1];
  const [busy, setBusy] = useState<string | null>(null); // "davranış:gün"

  const toggle = async (linkId: string, behaviorId: string, day: string, on: boolean) => {
    if (busy) return;
    setBusy(`${behaviorId}:${day}`);
    try { await mark(linkId, behaviorId, day, on); track('behavior.none', { on, today: day === today }); }
    catch (e) { Alert.alert('Kaydedilemedi', noneError(e)); }
    finally { setBusy(null); }
  };

  const ctx: Ctx = { rows: links.flatMap((l) => l.behaviors.map((b) => ({ l, b }))), days, strip, today, many: links.length > 1, busy, toggle, onReport };
  return (
    <View style={{ gap: 12 }}>
      <View style={styles.head}>
        <Text style={styles.section}>Hedef davranışlar</Text>
        {variant === 'simdi' && <Text style={styles.cap}>son 7 gün</Text>}
        {variant !== 'simdi' && (
          <Info title="İşaretler">
            <Legend column />
            <Text style={styles.infoText}>{variant === 'k1'
              ? 'Bugünün dairesine dokunarak "olmadı" diye işaretlersin; yeniden dokununca geri alınır. Önceki günler küçük işaretlerle görünür; satıra dokununca son 7 gün açılır.'
              : variant === 'k2'
                ? 'Üstten günü seç, sonra daireye dokunarak "olmadı" diye işaretle; yeniden dokununca geri alınır. Altında nokta olan günde kayıt var.'
                : 'Bir güne dokunarak "olmadı" diye işaretlersin; yeniden dokununca geri alınır. Geçmiş günleri de işaretleyebilirsin.'}</Text>
          </Info>
        )}
      </View>
      {variant === 'k1' ? <CardK1 {...ctx} /> : variant === 'k2' ? <CardK2 {...ctx} /> : variant === 'k3' ? <CardK3 {...ctx} /> : <CardNow {...ctx} />}
    </View>
  );
}

/* ---------- ortak parçalar ---------- */

// Büyük daire (dokunulan). Küçük işaretle aynı mantık: dolu = olmadı, halka + nokta = olay bildirildi, boş = kayıt yok.
function Big({ m, size = 32, busy, strong, dashed }: { m: Mark; size?: number; busy?: boolean; strong?: boolean; dashed?: boolean }) {
  const pip = Math.round(size * 0.31);
  return (
    <View style={[styles.big, { width: size, height: size, borderRadius: size / 2 }, dashed && !m && styles.bigDashed, !m && strong && styles.bigStrong,
      m === 'none' && styles.bigNone, m === 'incident' && styles.bigIncident]}>
      {busy ? <ActivityIndicator size="small" color={m === 'none' ? colors.onInk : colors.ink} />
        : m === 'none' ? <Ionicons name="checkmark" size={Math.round(size * 0.56)} color={colors.onInk} />
        : m === 'incident' ? <View style={{ width: pip, height: pip, borderRadius: pip / 2, backgroundColor: colors.ink }} />
        : null}
    </View>
  );
}

// Küçük işaret (yalnız gösterir): çizgi = kayıt yok, dolu = olmadı, halka + nokta = olay bildirildi
function Small({ m }: { m: Mark }) {
  if (m === 'none') return <View style={styles.smNone} />;
  if (m === 'incident') return <View style={styles.smIncident}><View style={styles.smPip} /></View>;
  return <View style={styles.smEmpty}><View style={styles.smDash} /></View>;
}

function Legend({ column }: { column?: boolean }) {
  return (
    <View style={[styles.keyRow, column && { flexDirection: 'column' }]} accessible accessibilityLabel="İşaretler: tik olmadı, nokta olay bildirildi, boş daire kayıt yok">
      <View style={styles.keyItem}><Big m="none" size={16} /><Text style={styles.keyText}>olmadı</Text></View>
      <View style={styles.keyItem}><Big m="incident" size={16} /><Text style={styles.keyText}>olay bildirildi</Text></View>
      <View style={styles.keyItem}><Big m={undefined} size={16} /><Text style={styles.keyText}>kayıt yok</Text></View>
    </View>
  );
}

// 7 günün daireleri gün adlarıyla; her biri dokunulur
function DayStrip({ r, c, size = 32, dashed }: { r: Row; c: Ctx; size?: number; dashed?: boolean }) {
  const row = c.days[r.b.id] ?? {};
  return (
    <View style={styles.strip}>
      {c.strip.map((d) => {
        const m = row[d];
        const isToday = d === c.today;
        return (
          <Pressable key={d} onPress={() => c.toggle(r.l.linkId, r.b.id, d, m !== 'none')} disabled={m === 'incident' || !!c.busy}
            style={styles.cell} hitSlop={4} accessibilityRole="button" accessibilityLabel={dayLabel(d, c.today, m)} accessibilityHint={hintOf(m)}
            accessibilityState={{ disabled: m === 'incident', selected: m === 'none' }}>
            <Text style={[styles.day, isToday && styles.dayToday]}>{isToday ? 'Bugün' : dayName(d)}</Text>
            <Big m={m} size={size} strong={isToday && !!dashed} dashed={dashed} busy={c.busy === `${r.b.id}:${d}`} />
          </Pressable>
        );
      })}
    </View>
  );
}

function Title({ r, many, row }: { r: Row; many: boolean; row?: boolean }) {
  return (
    <View style={row ? styles.titleBox : styles.titleCol}>
      <Text style={styles.title} numberOfLines={2}>{r.b.title}</Text>
      {many && !!r.l.childName && <Text style={styles.cap}>{r.l.childName}</Text>}
    </View>
  );
}

/* ---------- bugünkü düzen ---------- */

function CardNow(c: Ctx) {
  return (
    <View style={styles.card}>
      {c.rows.map((r, i) => {
        const now = (c.days[r.b.id] ?? {})[c.today];
        return (
          <View key={r.b.id} style={[styles.item, i > 0 && styles.sep]}>
            <Title r={r} many={c.many} />
            <DayStrip r={r} c={c} dashed />
            {now === 'incident' ? (
              <View style={styles.actions}><Text style={styles.state}>Bugün olay bildirildi.</Text></View>
            ) : now === 'none' ? (
              <View style={styles.actions}>
                <Text style={[styles.state, { flex: 1 }]}>Bugün olmadı diye işaretlendi.</Text>
                <Pressable onPress={() => c.toggle(r.l.linkId, r.b.id, c.today, false)} disabled={!!c.busy} hitSlop={10} accessibilityRole="button">
                  <Text style={styles.link}>Geri al</Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.actions}>
                <Pressable onPress={() => c.toggle(r.l.linkId, r.b.id, c.today, true)} disabled={!!c.busy} style={[styles.btn, styles.btnMain]} accessibilityRole="button">
                  <Text style={styles.btnMainText}>Bugün olmadı</Text>
                </Pressable>
                <Pressable onPress={() => c.onReport(r.l.linkId, r.b.id)} style={styles.btn} accessibilityRole="button">
                  <Text style={styles.btnText}>Olay bildir</Text>
                </Pressable>
              </View>
            )}
          </View>
        );
      })}
      <View style={styles.key}>
        <Legend />
        <Text style={styles.keyText}>Geçmiş bir güne dokunarak da işaretleyebilirsin.</Text>
      </View>
    </View>
  );
}

// Kartın altında tek "Olay bildir": tek davranış varsa doğrudan, birden çoksa "Hangi davranış?" sayfası
function ReportFoot({ c }: { c: Ctx }) {
  const [pick, setPick] = useState(false);
  const report = () => { if (c.rows.length === 1) c.onReport(c.rows[0].l.linkId, c.rows[0].b.id); else setPick(true); };
  return (
    <>
      <Pressable onPress={report} style={[styles.foot, styles.sep]} accessibilityRole="button">
        <Text style={styles.link}>Olay bildir</Text>
      </Pressable>
      <Sheet visible={pick} title="Hangi davranış?" onClose={() => setPick(false)}>
        <View>
          {c.rows.map((r, i) => (
            <Pressable key={r.b.id} onPress={() => { setPick(false); afterModal(() => c.onReport(r.l.linkId, r.b.id)); }}
              style={[styles.pickRow, i > 0 && styles.sep]} accessibilityRole="button">
              <Title r={r} many={c.many} row />
              <Ionicons name="chevron-forward" size={18} color={colors.faint} />
            </Pressable>
          ))}
        </View>
      </Sheet>
    </>
  );
}

/* ---------- K1 · tek satır ---------- */

function CardK1(c: Ctx) {
  const [open, setOpen] = useState<string | null>(null);
  const prev = c.strip.slice(0, -1);
  const cur = c.rows.find((r) => r.b.id === open);
  const last = useRef<Row | undefined>(undefined); // sayfa kapanırken içeriği boşalmasın
  if (cur) last.current = cur;
  const shown = cur ?? last.current;
  const report = (r: Row) => { setOpen(null); afterModal(() => c.onReport(r.l.linkId, r.b.id)); };
  return (
    <View style={styles.card}>
      <View style={styles.k1Head} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Text style={[styles.colCap, { width: PREV_W }]}>Önceki {prev.length} gün</Text>
        <Text style={[styles.colCap, { width: HIT }]}>Bugün</Text>
      </View>
      {c.rows.map((r, i) => {
        const row = c.days[r.b.id] ?? {};
        const now = row[c.today];
        return (
          <View key={r.b.id} style={[styles.k1Row, i > 0 && styles.sep]}>
            <Pressable onPress={() => setOpen(r.b.id)} style={styles.k1Main} accessibilityRole="button"
              accessibilityLabel={`${r.b.title}. ${previous(row, prev)}`} accessibilityHint="Son 7 günü ve olay bildirmeyi açar">
              <Title r={r} many={c.many} row />
              <View style={styles.smalls}>{prev.map((d) => <Small key={d} m={row[d]} />)}</View>
            </Pressable>
            <Pressable onPress={() => c.toggle(r.l.linkId, r.b.id, c.today, now !== 'none')} disabled={now === 'incident' || !!c.busy}
              style={styles.hit} accessibilityRole="button" accessibilityLabel={dayLabel(c.today, c.today, now)} accessibilityHint={hintOf(now)}
              accessibilityState={{ disabled: now === 'incident', selected: now === 'none' }}>
              <Big m={now} busy={c.busy === `${r.b.id}:${c.today}`} />
            </Pressable>
          </View>
        );
      })}
      <ReportFoot c={c} />
      <Sheet visible={!!cur} title={shown?.b.title ?? ''} onClose={() => setOpen(null)}
        footer={shown && (
          <Pressable onPress={() => report(shown)} style={styles.sheetBtn} accessibilityRole="button">
            <Text style={styles.btnMainText}>Olay bildir</Text>
          </Pressable>
        )}>
        {shown && (
          <View style={{ gap: 16 }}>
            {c.many && !!shown.l.childName && <Text style={styles.cap}>{shown.l.childName}</Text>}
            <DayStrip r={shown} c={c} />
            <Legend />
            <Text style={styles.keyText}>Bir güne dokunarak "olmadı" diye işaretlersin; yeniden dokununca geri alınır.</Text>
          </View>
        )}
      </Sheet>
    </View>
  );
}

/* ---------- K2 · ortak gün şeridi ---------- */

function CardK2(c: Ctx) {
  const [sel, setSel] = useState(c.today);
  const day = c.strip.includes(sel) ? sel : c.today; // gece yarısından sonra eski seçim kalmasın
  return (
    <View style={styles.card}>
      <View style={styles.k2Days}>
        {c.strip.map((d) => {
          const on = d === day;
          const any = c.rows.some((r) => !!(c.days[r.b.id] ?? {})[d]);
          return (
            <Pressable key={d} onPress={() => setSel(d)} style={styles.k2Cell} accessibilityRole="button" accessibilityState={{ selected: on }}
              accessibilityLabel={`${d === c.today ? 'Bugün' : formatTR(d)}${any ? ', kayıt var' : ''}`}>
              <View style={[styles.k2Pill, on && styles.k2PillOn]}>
                <Text style={[styles.k2Day, on && styles.k2DayOn]} numberOfLines={1}>{d === c.today ? 'Bugün' : dayName(d)}</Text>
              </View>
              <View style={[styles.k2Dot, !any && { opacity: 0 }]} />
            </Pressable>
          );
        })}
      </View>
      {c.rows.map((r) => {
        const m = (c.days[r.b.id] ?? {})[day];
        return (
          <View key={r.b.id} style={[styles.k2Row, styles.sep]}>
            <View style={styles.titleBox}>
              <Text style={styles.title} numberOfLines={2}>{r.b.title}</Text>
              <Text style={styles.cap}>{c.many && !!r.l.childName ? `${r.l.childName} · ` : ''}{STATE_CAP[m ?? 'empty']}</Text>
            </View>
            <Pressable onPress={() => c.toggle(r.l.linkId, r.b.id, day, m !== 'none')} disabled={m === 'incident' || !!c.busy}
              style={styles.hit} accessibilityRole="button" accessibilityLabel={dayLabel(day, c.today, m)} accessibilityHint={hintOf(m)}
              accessibilityState={{ disabled: m === 'incident', selected: m === 'none' }}>
              <Big m={m} busy={c.busy === `${r.b.id}:${day}`} />
            </Pressable>
          </View>
        );
      })}
      <ReportFoot c={c} />
    </View>
  );
}

/* ---------- K3 · sade şerit ---------- */

function CardK3(c: Ctx) {
  return (
    <View style={styles.card}>
      {c.rows.map((r, i) => (
        <View key={r.b.id} style={[styles.k3Item, i > 0 && styles.sep]}>
          <Title r={r} many={c.many} />
          <DayStrip r={r} c={c} size={28} />
        </View>
      ))}
      <ReportFoot c={c} />
    </View>
  );
}

const HIT = 44;                      // dokunma alanı
const SMALL = 10;
const SMALL_GAP = 6;
const PREV_W = 6 * SMALL + 5 * SMALL_GAP;

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  section: { fontSize: 16, fontWeight: '800', color: colors.text },
  cap: { fontSize: 12, lineHeight: 16, color: colors.muted },
  card: { backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 16, ...shadow.card },
  item: { paddingVertical: 14, gap: 12 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  titleBox: { flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0, gap: 1 }, // yalnız satırın içinde
  titleCol: { gap: 1 },
  title: { fontSize: 15, fontWeight: '700', color: colors.text },
  link: { fontSize: 14, fontWeight: '700', color: colors.link },
  infoText: { fontSize: 14, lineHeight: 21, color: colors.text },

  // daireler
  big: { borderWidth: 1.5, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center' },
  bigDashed: { borderStyle: 'dashed' },
  bigStrong: { borderColor: colors.ink },
  bigNone: { backgroundColor: colors.ink, borderColor: colors.ink },
  bigIncident: { borderColor: colors.ink },
  smNone: { width: SMALL, height: SMALL, borderRadius: SMALL / 2, backgroundColor: colors.ink },
  smIncident: { width: SMALL, height: SMALL, borderRadius: SMALL / 2, borderWidth: 1.5, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  smPip: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.ink },
  smEmpty: { width: SMALL, height: SMALL, alignItems: 'center', justifyContent: 'center' },
  smDash: { width: 6, height: 2, borderRadius: 1, backgroundColor: colors.faint },
  hit: { width: HIT, height: HIT, alignItems: 'center', justifyContent: 'center' },

  // 7 günlük şerit
  strip: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', maxWidth: 440 }, // geniş ekranda daireler dağılmasın
  cell: { flex: 1, alignItems: 'center', gap: 6, minHeight: 56 },
  day: { fontSize: 12, color: colors.muted },
  dayToday: { color: colors.text, fontWeight: '700' },

  // bugünkü düzen
  actions: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, width: '100%', maxWidth: 440 }, // üç durumda aynı yükseklik: dokununca alt satırlar oynamaz
  btn: { flex: 1, height: 44, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.inset },
  btnText: { fontSize: 14, fontWeight: '700', color: colors.text },
  btnMain: { backgroundColor: colors.ink },
  btnMainText: { fontSize: 14, fontWeight: '700', color: colors.onInk },
  state: { fontSize: 14, lineHeight: 20, color: colors.muted },
  key: { paddingVertical: 12, gap: 6, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  keyRow: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 8 },
  keyItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  keyText: { fontSize: 12, lineHeight: 16, color: colors.muted },

  // K1
  k1Head: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, paddingTop: 12 },
  colCap: { fontSize: 11, lineHeight: 14, color: colors.muted, textAlign: 'center' },
  k1Row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 60, paddingVertical: 8 },
  k1Main: { flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0, minHeight: HIT, flexDirection: 'row', alignItems: 'center', gap: 12 },
  smalls: { width: PREV_W, flexDirection: 'row', alignItems: 'center', gap: SMALL_GAP },
  sheetBtn: { height: 50, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center', marginTop: 16 },

  // K2
  k2Days: { flexDirection: 'row', paddingTop: 12, paddingBottom: 8, width: '100%', maxWidth: 440 },
  k2Cell: { flex: 1, alignItems: 'center', gap: 4, minHeight: HIT },
  k2Pill: { minWidth: 40, maxWidth: '100%', height: 30, paddingHorizontal: 4, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  k2PillOn: { backgroundColor: colors.sel },
  k2Day: { fontSize: 12, color: colors.muted },
  k2DayOn: { color: colors.onSel, fontWeight: '700' },
  k2Dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.ink },
  k2Row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 60, paddingVertical: 8 },
  foot: { minHeight: 48, justifyContent: 'center' },
  pickRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, paddingVertical: 8 },

  // K3
  k3Item: { paddingVertical: 14, gap: 12 },
});
