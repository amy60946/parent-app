import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import NotificationBell from '../components/NotificationBell';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import Svg, { Circle } from 'react-native-svg';
import { Avatar, Card } from '../components/ui';
import { useStore, taskOccursOn, completionKey } from '../store';
import { DAY_SHORT, addDays, toISO, startOfWeek, formatTR } from '../dates';
import { genitive } from '../lib/tr';
import ParentLessons from '../components/ParentLessons';
import { useFocusEffect } from '@react-navigation/native';
import { ReportRow, familyReports } from '../lib/reports';
import { reportDate, reportPeriod } from './ReportScreen';
import { useFlag } from '../clientConfig';
import { PARENT_TRAINING_FLAG } from '../lib/trainings';
import { useTabBarScroll } from '../lib/tabBarScroll';
import { countsForWeek, stepA11y, supportText, weekCompare, weekHeadline } from '../lib/progressText';
import { tick } from '../lib/haptics';
import { track } from '../lib/track';

// Gelişim: çocuklar + aile üyesi "Ben" (ebeveyn eğitimi; ortak akislar.md 22, kullanıcı kararları 5 Kasım 2026)
// Çocuğun görünümü "A · haftanın tek cümlesi" (bug fixings "Moyo Ebeveyn 6", kullanıcı kararı 1 Aralık 2026): bir cümle +
// önceki haftayla kıyas + günler, "İyi gidenler", "Desteğe ihtiyacı olan", "Sıradaki adım". Dört grafik (bugün kutuları, seri,
// 6 haftalık çubuk, 4 haftalık alışkanlık çubukları) kalktı. Benchmark: Greenlight / Homey (cümle ve sayı), Apple Trends
// (kendi geçmişinle kıyas), S'moresUp (haftalık değişim); kırmızı ve "başarısız" dili yok, kıyas yalnız ailenin kendi geçmişiyle.
// Günlerin gösterimi: küçük pasta + altında ince yazıyla "tamamlanan / planlı" (kullanıcı kararı 1 Aralık 2026, gece: "pie chart'ı
// rakamları ince formatta yazarak ürüne geçir"; su dolu rakam ve öteki alternatifler seçilmedi).
const WEEKS_BACK = 8;

// Günün pastası: gri zemin, tamamlanan oran ilerleme rengiyle (progress)
function DayPie({ ratio, size = 30, faded }: { ratio: number; size?: number; faded?: boolean }) {
  const r = size / 4, c = 2 * Math.PI * r, mid = size / 2;
  return (
    <Svg width={size} height={size} style={{ opacity: faded ? 0.45 : 1 }}>
      <Circle cx={mid} cy={mid} r={mid} fill={colors.inset} />
      {ratio > 0 && (ratio >= 1
        ? <Circle cx={mid} cy={mid} r={mid} fill={colors.progress} />
        : <Circle cx={mid} cy={mid} r={r} fill="none" stroke={colors.progress} strokeWidth={mid} strokeDasharray={`${c * ratio} ${c}`} transform={`rotate(-90 ${mid} ${mid})`} />)}
    </Svg>
  );
}

export default function ProgressScreen({ navigation, route }: any) {
  const { children, tasks, completions, parent } = useStore();
  const lessonsOn = useFlag(PARENT_TRAINING_FLAG); // kapalıyken "Ben" seçeneği ve dersler görünmez (23 Kasım 2026)
  const [childId, setChildId] = useState<string | undefined>(children[0]?.id ?? (lessonsOn ? 'me' : undefined));
  const bar = useTabBarScroll(); // yüzen sekme çubuğu
  // Bildirimden (lesson_assigned) ya da Bugün'den gelince Ben seçili açılır
  useEffect(() => { if (route?.params?.who === 'me') { if (lessonsOn) setChildId('me'); navigation.setParams({ who: undefined }); } }, [route?.params?.who, navigation, lessonsOn]);
  const me = lessonsOn && (childId === 'me' || children.length === 0);
  const child = me ? undefined : children.find((c) => c.id === childId) ?? children[0];
  // Uzmandan gelen raporlar, yalnız bu çocuğun (arşiv Gelişim'de; kullanıcı kararı 23 Kasım 2026). İşlev yoksa bölüm görünmez.
  const [reports, setReports] = useState<ReportRow[] | null>(null);
  const childKey = child?.id;
  useEffect(() => setReports(null), [childKey]); // çocuk değişince önceki çocuğun raporları görünmesin
  useFocusEffect(useCallback(() => {
    if (!childKey) { setReports(null); return; }
    let live = true;
    familyReports(childKey).then((r) => { if (live) setReports(r); }).catch(() => { if (live) setReports(null); });
    return () => { live = false; };
  }, [childKey]));
  const today = new Date();
  const todayIso = toISO(today);
  const [week, setWeek] = useState(0); // 0 bu hafta, -1 geçen hafta …
  const moveWeek = (dir: -1 | 1) => {
    const to = week + dir;
    if (to > 0 || to < -WEEKS_BACK) return;
    tick();
    setWeek(to);
    track('progress.week', { dir });
  };

  const stat = (iso: string) => {
    if (!child) return { total: 0, done: 0 };
    const scheduled = tasks.filter((t) => taskOccursOn(t, iso) && t.assignments.some((a) => a.childId === child.id));
    const done = scheduled.filter((t) => completions[completionKey(t.id, child.id, iso)] === 'approved').length;
    return { total: scheduled.length, done };
  };

  const data = useMemo(() => {
    const base = addDays(startOfWeek(today), week * 7);
    // Bu haftada yalnız bugüne kadarki günler sayılır; kıyas geçen haftanın AYNI günleriyle (yarım hafta tam haftayla
    // kıyaslanmasın: salı günü "12 adım az" yanıltıyordu, 1 Aralık 2026 denetimi)
    const upto = week === 0 ? (today.getDay() + 6) % 7 : 6;
    const sum = (b: Date) => {
      let total = 0, done = 0;
      for (let k = 0; k <= upto; k++) {
        const iso = toISO(addDays(b, k));
        if (iso > todayIso) continue;
        const x = stat(iso); total += x.total; done += x.done;
      }
      return { total, done };
    };
    const days = Array.from({ length: 7 }, (_, k) => {
      const d = addDays(base, k), iso = toISO(d);
      return { d, iso, future: iso > todayIso, ...stat(iso) };
    });
    // Adım adım: bu haftadaki planlı gün, onaylanan, "Yapamam"
    const per = new Map<string, { id: string; title: string; emoji: string; planned: number; done: number; declined: number }>();
    days.forEach(({ iso, future }) => {
      if (future || !child) return;
      tasks.forEach((t) => {
        if (!taskOccursOn(t, iso) || !t.assignments.some((a) => a.childId === child.id)) return;
        const st = completions[completionKey(t.id, child.id, iso)];
        if (!countsForWeek(iso, todayIso, st)) return; // bugünün bitmemiş adımı "tamamlanmadı" sayılmaz
        const x = per.get(t.id) ?? { id: t.id, title: t.title, emoji: t.emoji, planned: 0, done: 0, declined: 0 };
        x.planned++;
        if (st === 'approved') x.done++;
        if (st === 'declined') x.declined++;
        per.set(t.id, x);
      });
    });
    const steps = [...per.values()].filter((x) => x.planned >= 2);
    const rate = (x: { planned: number; done: number }) => x.done / x.planned;
    const good = steps.filter((x) => rate(x) >= 0.8).sort((a, b) => rate(b) - rate(a) || b.planned - a.planned).slice(0, 2);
    const support = steps.filter((x) => rate(x) < 0.6).sort((a, b) => rate(a) - rate(b) || b.declined - a.declined).slice(0, 2);
    const pending = child ? Object.entries(completions).filter(([k, v]) => v === 'pending' && k.split('|')[1] === child.id).length : 0;
    return { base, now: sum(base), prev: sum(addDays(base, -7)), days, good, support, pending };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, completions, child?.id, week, todayIso]);

  const weekName = week === 0 ? 'bu hafta' : week === -1 ? 'geçen hafta' : `${formatTR(toISO(data.base))} haftası`;
  const compare = weekCompare(week, data.now, data.prev);
  const next = !child || week !== 0 ? null
    : data.pending > 0 ? { text: `${data.pending} adım onayını bekliyor.`, cta: 'İncele', go: () => navigation.navigate('Review', { childId: child.id }) }
    : data.support[0] ? { text: supportText(data.support[0].title, data.support[0].planned, data.support[0].done), cta: 'Adımı düzenle',
      go: () => navigation.navigate('TaskDetails', { taskId: data.support[0].id }) }
    : data.now.total === 0 ? { text: 'Bu hafta için planlı adım yok. Bir rutinle başlayabilirsin.', cta: 'Adım ekle', go: () => navigation.navigate('CreateTask') }
    : data.now.done / data.now.total >= 0.8 ? { text: 'Bu hafta planlanan adımların çoğu tamamlandı. Bir ödülle kutlamak ister misin?', cta: 'Ödüller', go: () => navigation.navigate('Rewards') }
    : { text: 'Bugünün adımlarına çocuğunla birlikte bakabilirsin.', cta: 'Rutinler', go: () => navigation.navigate('Maceralar', { filter: child.id, date: todayIso }) };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={{ alignItems: 'flex-end', paddingHorizontal: 20, paddingTop: 4 }}>
        <NotificationBell />
      </View>
      <ScrollView {...bar.scrollProps} contentContainerStyle={{ padding: 20, paddingBottom: bar.contentInsetBottom, gap: 16 }}>
        {/* Davranış kayıtları arşivi (yeni kayıt: Görevler'de + düğmesine basılı tut) */}
        <Pressable style={styles.abcList} onPress={() => navigation.navigate('Abc')} accessibilityLabel="Davranış kayıtları">
          <Ionicons name="document-text-outline" size={18} color={colors.ink} />
          <Text style={{ flex: 1, color: colors.text, fontSize: 14, fontWeight: '600' }}>Davranış kayıtları</Text>
          <Ionicons name="chevron-forward" size={16} color={colors.faint} />
        </Pressable>

        <View style={{ flexDirection: 'row', gap: 16 }}>
          {children.map((c) => (
            <Pressable key={c.id} onPress={() => { if (c.id !== child?.id) tick(); setChildId(c.id); }} style={{ alignItems: 'center', gap: 4 }}
              accessibilityRole="button" accessibilityLabel={`${c.name} gelişimi`}>
              <View style={{ opacity: c.id === child?.id ? 1 : 0.55 }}><Avatar id={c.avatar} size={48} ring={c.id === child?.id} /></View>
              <Text style={{ fontSize: 11, color: colors.text, fontWeight: '600' }}>{c.name}</Text>
            </Pressable>
          ))}
          {lessonsOn && <Pressable onPress={() => { if (!me) tick(); setChildId('me'); }} style={{ alignItems: 'center', gap: 4 }}
            accessibilityRole="button" accessibilityLabel="Ben: senin gelişimin">
            <View style={{ opacity: me ? 1 : 0.55 }}><Avatar id={parent.avatar} size={48} ring={me} /></View>
            <Text style={{ fontSize: 11, color: colors.text, fontWeight: '600' }}>Ben</Text>
          </Pressable>}
        </View>

        {me ? (
          <>
            <Text style={styles.title}>Senin gelişimin</Text>
            <ParentLessons navigation={navigation} />
          </>
        ) : !child ? (
          <Text style={[styles.title, { fontSize: 15, fontWeight: '500' }]}>Çocuğunu eklediğinde gelişimini burada görürsün.</Text>
        ) : (
        <>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text style={[styles.title, { flex: 1 }]}>{genitive(child.name)} haftası</Text>
          <Pressable onPress={() => moveWeek(-1)} disabled={week <= -WEEKS_BACK} hitSlop={8}
            style={[styles.weekBtn, week <= -WEEKS_BACK && { opacity: 0.35 }]} accessibilityRole="button" accessibilityLabel="Önceki hafta">
            <Ionicons name="chevron-back" size={18} color={colors.ink} />
          </Pressable>
          <Pressable onPress={() => moveWeek(1)} disabled={week >= 0} hitSlop={8}
            style={[styles.weekBtn, week >= 0 && { opacity: 0.35 }]} accessibilityRole="button" accessibilityLabel="Sonraki hafta">
            <Ionicons name="chevron-forward" size={18} color={colors.ink} />
          </Pressable>
        </View>

        <Card style={{ gap: 14 }}>
          <Text style={styles.headline}>
            {weekHeadline(child.name, week, weekName, data.now)}
          </Text>
          {!!compare && (
            <View style={[styles.pill, compare.up && styles.pillGood]}>
              <Text style={[styles.pillText, compare.up && { color: colors.easy.fg }]}>{compare.text}</Text>
            </View>
          )}
          <View style={{ flexDirection: 'row' }} accessible accessibilityLabel={data.days.map((x) => `${DAY_SHORT[(x.d.getDay() + 6) % 7]} ${x.future ? 'henüz yok' : x.total ? `${x.done} / ${x.total}` : 'adım yok'}`).join(', ')}>
            {data.days.map((x) => (
              <View key={x.iso} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
                <Text style={[styles.dayName, x.iso === todayIso && { color: colors.text, fontWeight: '800' }]}>{DAY_SHORT[(x.d.getDay() + 6) % 7]}</Text>
                <DayPie ratio={x.total ? x.done / x.total : 0} faded={x.future || !x.total} />
                {/* "12/14" gibi iki basamak: tek satır, sütuna sığmazsa yazı küçülür (en çok %60); komşu güne taşmaz */}
                <Text style={styles.dayCount} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>{x.future ? '' : x.total ? `${x.done}/${x.total}` : '–'}</Text>
              </View>
            ))}
          </View>
          {data.now.total > 0 && <Text style={styles.dayKey}>Günlerin altında: tamamlanan / planlanan adım</Text>}
        </Card>

        {data.good.length > 0 && (
          <View style={{ gap: 12 }}>
            <Text style={styles.section}>İyi gidenler</Text>
            <Card style={{ paddingVertical: 4 }}>
              {data.good.map((x, i) => (
                <View key={x.id} style={[styles.stepRow, i > 0 && styles.sep]} accessible accessibilityLabel={stepA11y(x.title, x.planned, x.done)}>
                  <Text style={styles.emoji}>{x.emoji}</Text>
                  <Text style={styles.stepTitle} numberOfLines={2}>{x.title}</Text>
                  <Text style={styles.stepNum}>{x.done} / {x.planned} gün</Text>
                </View>
              ))}
            </Card>
          </View>
        )}

        {data.support.length > 0 && (
          <View style={{ gap: 12 }}>
            <Text style={styles.section}>Desteğe ihtiyacı olan</Text>
            <Card style={{ paddingVertical: 4 }}>
              {data.support.map((x, i) => (
                <View key={x.id} style={[styles.stepRow, i > 0 && styles.sep]} accessible accessibilityLabel={stepA11y(x.title, x.planned, x.done)}>
                  <Text style={styles.emoji}>{x.emoji}</Text>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={[styles.stepTitle, { flex: 0 }]} numberOfLines={2}>{x.title}</Text>
                    {x.declined > 0 && <Text style={styles.cap}>{x.declined} kez "Yapamam" dedi</Text>}
                  </View>
                  <Text style={styles.stepNum}>{x.done} / {x.planned} gün</Text>
                </View>
              ))}
            </Card>
          </View>
        )}

        {next && (
          <View style={styles.next}>
            <Text style={styles.section}>Sıradaki adım</Text>
            <Text style={styles.nextText}>{next.text}</Text>
            <Pressable onPress={next.go} style={styles.nextBtn} accessibilityRole="button">
              <Text style={styles.nextBtnText}>{next.cta}</Text>
            </Pressable>
          </View>
        )}
        {!!reports?.length && (
          <Card style={{ padding: 0 }}>
            <Text style={[styles.h, { padding: 16, paddingBottom: 4 }]}>Uzmanından gelen raporlar</Text>
            {reports.map((r, i) => (
              <Pressable key={r.id} onPress={() => navigation.navigate('Report', { reportId: r.id })} accessibilityRole="button"
                accessibilityLabel={`${r.title}${r.seenAt ? '' : ', yeni'}`}
                style={styles.reportRow}>
                {i > 0 && <View style={styles.reportSep} />}
                <Ionicons name="document-text-outline" size={20} color={colors.ink} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[styles.reportTitle, !r.seenAt && { fontWeight: '700' }]} numberOfLines={2}>{r.title}</Text>
                  {!!r.clinicianName && <Text style={styles.cap}>{r.clinicianName}</Text>}
                  <Text style={styles.cap}>{reportPeriod(r.periodStart, r.periodEnd) || reportDate(r.createdAt)}</Text>
                </View>
                {!r.seenAt && <View style={styles.newDot} accessibilityElementsHidden importantForAccessibility="no" />}
                <Ionicons name="chevron-forward" size={16} color={colors.faint} />
              </Pressable>
            ))}
          </Card>
        )}
        {/* hukuk/50 §13 */}
        <Text style={{ fontSize: 11, lineHeight: 16, color: colors.muted, textAlign: 'center' }}>Bu sayılar çocuğunun uygulamadaki rutinlerini özetler; tanı, zekâ ya da dikkat puanı değildir.</Text>
        </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  abcMain: { flex: 1, flexDirection: 'row', gap: 8, height: 50, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  abcList: { flexDirection: 'row', gap: 10, height: 48, paddingHorizontal: 16, borderRadius: radius.md, backgroundColor: colors.card, alignItems: 'center', ...glass.card },
  safe: { flex: 1 },
  title: { fontSize: 17, fontWeight: '700', color: colors.text },
  headline: { fontSize: 17, lineHeight: 24, fontWeight: '700', color: colors.text },
  pill: { alignSelf: 'flex-start', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: colors.inset },
  pillGood: { backgroundColor: colors.easy.bg },
  pillText: { fontSize: 12, lineHeight: 17, fontWeight: '600', color: colors.text },
  weekBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  dayName: { fontSize: 11, color: colors.muted, fontWeight: '600' },
  dayCount: { alignSelf: 'stretch', textAlign: 'center', paddingHorizontal: 1, fontSize: 12, color: colors.text, fontWeight: '300', letterSpacing: 0.2, minHeight: 15, fontVariant: ['tabular-nums'] },
  section: { fontSize: 15, fontWeight: '800', color: colors.text },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  emoji: { fontSize: 22, width: 30, textAlign: 'center' },
  stepTitle: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text },
  stepNum: { fontSize: 14, fontWeight: '700', color: colors.text },
  next: { gap: 10, backgroundColor: colors.card, borderRadius: radius.md, padding: 16, ...glass.card },
  nextText: { fontSize: 15, lineHeight: 21, color: colors.text },
  nextBtn: { alignSelf: 'flex-start', height: 44, paddingHorizontal: 18, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  nextBtnText: { fontSize: 15, fontWeight: '700', color: colors.onInk },
  big: { fontSize: 18, fontWeight: '700', color: colors.text },
  dayKey: { fontSize: 12, color: colors.muted, textAlign: 'center' },
  cap: { fontSize: 11, color: colors.muted, marginTop: 2 },
  h: { fontSize: 13, fontWeight: '600', color: colors.text },
  reportRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12, minHeight: 56 },
  // Ayırıcı yazının hizasından başlar (iç boşluk 16 + simge 40 + aralık 12)
  reportSep: { position: 'absolute', top: 0, left: 68, right: 0, height: StyleSheet.hairlineWidth, backgroundColor: colors.line },
  reportTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  newDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.progress },
});
