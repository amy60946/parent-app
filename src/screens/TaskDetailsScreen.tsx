import React, { useEffect, useMemo, useState } from 'react';
import Info from '../components/Info';
import { View, Text, TextInput, Pressable, ScrollView, Alert, StyleSheet } from 'react-native';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass, Difficulty, difficultyMeta, MAX_TASK_COINS, PAGE_BOTTOM } from '../theme';
import { Avatar, IconButton, Segmented, Toggle, Label, Pearl } from '../components/ui';
import DateField from '../components/DateField';
import { useStore, Assignment, RepeatKind } from '../store';
import { DAY_SHORT, fromISO, todayISO } from '../dates';
import { TaskDayPart, dayPartLabel, taskDayPartOf } from '../data/dayParts';
import { Category, categories, categorySkill, skillLabels } from '../data/templates';
import { useParentTasks, memberName } from '../parentTasks';
import { dayToShow, scheduleProblem } from '../lib/taskSchedule';
import { tick, tap } from '../lib/haptics';
import { useOneShot } from '../lib/once';
import { fetchChildPush } from '../lib/childPushData';
import { ChildPush, quietConflicts } from '../lib/childPush';
import { routineTimed, shiftedPart, shiftPatches, shiftTimes } from '../lib/shiftTimes';
import ShiftTimes from '../components/ShiftTimes';

type Row = { on: boolean; difficulty: Difficulty; coins: string };

export default function TaskDetailsScreen({ navigation, route }: any) {
  const { taskId, templateIds, custom, date } = route.params ?? {};
  const { tasks, children, allTemplates, addTasks, updateTask, deleteTask, addCustomTemplate, ready } = useStore();
  const pt = useParentTasks();

  const editing = taskId ? tasks.find((t) => t.id === taskId) : undefined;
  // Bildirimden (ör. "Hatırlatma etkisiz görünüyor") silinmiş bir adıma gelinirse boş form açılmasın
  const missing = !!taskId && ready && !editing;
  useEffect(() => {
    if (!missing) return;
    Alert.alert('Adım bulunamadı', 'Bu adım silinmiş olabilir.');
    navigation.goBack();
  }, [missing, navigation]);
  const picked = useMemo(
    () => (templateIds ?? []).map((id: string) => allTemplates.find((t) => t.id === id)!).filter(Boolean),
    [templateIds, allTemplates],
  );

  const initialDifficulty: Difficulty = picked[0]?.difficulty ?? 'easy';
  const [title, setTitle] = useState(editing?.title ?? '');
  const [description, setDescription] = useState(editing?.description ?? '');
  // Bir çocuğun satırı: form açıkken aileye eklenen çocuğun satırı yoktur, başlangıç değeri buradan gelir (çökmesin)
  const rowInit = (id: string): Row => {
    const a = editing?.assignments.find((x) => x.childId === id);
    return a
      ? { on: true, difficulty: a.difficulty, coins: String(a.coins) }
      : { on: !editing, difficulty: initialDifficulty, coins: String(difficultyMeta[initialDifficulty].coins) };
  };
  const [rows, setRows] = useState<Record<string, Row>>(() => Object.fromEntries(children.map((c) => [c.id, rowInit(c.id)])));
  // Sonradan eklenen çocuk kendiliğinden atanmaz: satırı kapalı başlar
  const rowOf = (id: string) => rows[id] ?? { ...rowInit(id), on: false };
  // Ebeveyn atamaları (akislar.md 18): kendine ya da eşine; ödül zorluğa göre Güneş Taşı
  const prowsInit = () => {
    const r: Record<string, { on: boolean; difficulty: Difficulty }> = {};
    pt.members.forEach((m) => {
      const a = editing ? pt.assigns[editing.id]?.find((x) => x.userId === m.id) : undefined;
      r[m.id] = { on: !!a, difficulty: a?.difficulty ?? initialDifficulty };
    });
    return r;
  };
  const [prows, setProws] = useState<Record<string, { on: boolean; difficulty: Difficulty }>>(prowsInit);
  // Ebeveyn atamaları form açıldıktan sonra yüklenirse: dokunulmadıysa yeniden doldurulur. Yüklenmeden kaydedilirse
  // ebeveyn atamalarına dokunulmaz (boş liste var olanları silerdi).
  const [prowsReady, setProwsReady] = useState(pt.ready);
  const [prowsTouched, setProwsTouched] = useState(false);
  useEffect(() => {
    if (!pt.ready || prowsReady) return;
    if (!prowsTouched) setProws(prowsInit());
    setProwsReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pt.ready]);
  const setProw = (id: string, patch: Partial<{ on: boolean; difficulty: Difficulty }>) => {
    setProwsTouched(true);
    setProws((p) => ({ ...p, [id]: { ...(p[id] ?? { on: false, difficulty: initialDifficulty }), ...patch } }));
  };
  const [startDate, setStartDate] = useState<string>(editing?.startDate ?? date ?? todayISO());
  const [recurring, setRecurring] = useState(editing?.recurring ?? false);
  const [repeatKind, setRepeatKind] = useState<RepeatKind>(editing?.repeatKind ?? 'daily');
  const [repeatDays, setRepeatDays] = useState<number[]>(editing?.repeatDays ?? []);
  const [endDate, setEndDate] = useState<string | undefined>(editing?.endDate);
  const [reminder, setReminder] = useState<string | undefined>(editing?.reminder);
  const [dayPart, setDayPart] = useState<TaskDayPart | 'any'>(editing?.dayPart ?? (editing?.reminder ? taskDayPartOf(editing.reminder) : 'any'));
  // Hatırlatma saati seçilince gün bölümü kendiliğinden dolar (sonra değiştirilebilir)
  const pickReminder = (v?: string) => { setReminder(v); if (v) { setDayPart(taskDayPartOf(v)); warnQuiet(v); } };
  // Saat, bildirimi açık bir çocuğun sessiz saatlerine denk gelirse o anda uyar (ortak akislar.md "Çocuğa hatırlatma")
  const warnQuiet = async (time: string) => {
    const kids = children.filter((c) => rowOf(c.id).on);
    if (!kids.length) return;
    const d = fromISO(startDate).getDay(); // 0 Pazar
    const weekday = !recurring ? d >= 1 && d <= 5
      : repeatKind === 'weekly' && repeatDays.length ? repeatDays.some((x) => x <= 5) : true;
    try {
      const withPush = await Promise.all(kids.map(async (c) => ({ name: c.name, push: await fetchChildPush(c.id) })));
      const names = quietConflicts(time, withPush, weekday);
      if (names.length) {
        Alert.alert('Sessiz saatlere denk geliyor',
          `Bu saat ${names.join(', ')} için sessiz saatlerin içinde; o saatte hatırlatma gitmez. Başka bir saat seçebilir ya da sessiz saatleri Aile ekranında çocuğun kartından değiştirebilirsin.`);
      }
    } catch { /* ayar okunamazsa uyarı yok; kayıt etkilenmez */ }
  };
  // Ekli rutinde bütün saatleri birlikte kaydırma: öteki adımlar da Kaydet'e basınca, bu adımla aynı kayıtta değişir
  const others = editing ? routineTimed(tasks, editing.id, todayISO()) : [];
  const [shift, setShift] = useState(0);
  const canShift = (min: number) => (!reminder || !!shiftTimes([reminder], min)) && !!shiftTimes(others.map((t) => t.reminder!), shift + min);
  const shiftAll = (min: number) => {
    if (!canShift(min)) return;
    setShift(shift + min);
    if (!reminder) return;
    const to = shiftTimes([reminder], min)![0];
    setReminder(to);
    setDayPart(shiftedPart(dayPart, reminder, to) as TaskDayPart | 'any');
  };
  const routineTimes = [...(reminder ? [reminder] : []), ...(shiftTimes(others.map((t) => t.reminder!), shift) ?? [])].sort();
  // Kaydırınca sessiz saate düşen adım olursa satırın altında uyarı (her dokunuşta pencere açılmaz)
  const [push, setPush] = useState<Record<string, ChildPush>>({});
  const shiftable = others.length > 0;
  useEffect(() => {
    if (!shiftable) return;
    let live = true;
    Promise.all(children.map(async (c) => [c.id, await fetchChildPush(c.id)] as const))
      .then((l) => { if (live) setPush(Object.fromEntries(l)); })
      .catch(() => { /* okunamazsa uyarı yok */ });
    return () => { live = false; };
  }, [shiftable, children]);
  const quietAt = (time: string | undefined, kidIds: string[], t: { recurring: boolean; repeatKind: RepeatKind; repeatDays: number[]; startDate: string }) => {
    const weekday = !t.recurring ? fromISO(t.startDate).getDay() % 6 !== 0
      : t.repeatKind === 'weekly' && t.repeatDays.length ? t.repeatDays.some((d) => d <= 5) : true;
    return time ? quietConflicts(time, children.filter((c) => kidIds.includes(c.id)).map((c) => ({ name: c.name, push: push[c.id] })), weekday) : [];
  };
  const quietNames = !shift ? [] : [...new Set([
    ...quietAt(reminder, children.filter((c) => rowOf(c.id).on).map((c) => c.id), { recurring, repeatKind, repeatDays, startDate }),
    ...others.flatMap((t) => quietAt(shiftTimes([t.reminder!], shift)?.[0], t.assignments.map((a) => a.childId), t)),
  ])];
  const [requiresReview, setRequiresReview] = useState(editing?.requiresReview ?? true);
  const [saveTemplate, setSaveTemplate] = useState(false);
  const [category, setCategory] = useState<Category>('home'); // yeni özel görevde beceri buradan gelir

  const oneShot = useOneShot(); // kapanma hareketi sürerken ikinci Kaydet aynı adımı yeniden eklemesin
  const isPast = startDate < todayISO();
  const isCustom = !!custom;
  const canTitle = editing || isCustom;

  // Haftalık/aylık seçilince gün seçili değilse başlangıç tarihinin gününü öner
  const chooseKind = (k: RepeatKind) => {
    setRepeatKind(k);
    const d = fromISO(startDate);
    if (k === 'weekly') setRepeatDays(repeatKind === 'weekly' && repeatDays.length ? repeatDays : [((d.getDay() + 6) % 7) + 1]);
    else if (k === 'monthly') setRepeatDays(repeatKind === 'monthly' && repeatDays.length ? repeatDays : [d.getDate()]);
    else setRepeatDays([]);
  };
  const toggleDay = (n: number) =>
    setRepeatDays((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n].sort((a, b) => a - b)));

  const setRow = (id: string, patch: Partial<Row>) => setRows((p) => ({ ...p, [id]: { ...(p[id] ?? { ...rowInit(id), on: false }), ...patch } }));

  const submit = () => {
    const assignments: Assignment[] = children
      .filter((c) => rowOf(c.id).on)
      .map((c) => ({
        childId: c.id,
        difficulty: rowOf(c.id).difficulty,
        coins: Math.min(MAX_TASK_COINS, Math.max(0, parseInt(rowOf(c.id).coins || '0', 10) || 0)),
      }));
    const parentList = pt.members.filter((m) => prows[m.id]?.on).map((m) => ({ userId: m.id, difficulty: prows[m.id].difficulty }));
    if (assignments.length === 0 && parentList.length === 0) return Alert.alert('En az bir kişi seç');
    if (canTitle && !title.trim()) return Alert.alert('Adım adı gerekli');
    // Tarih ve tekrar denetimi (lib/taskSchedule.ts, testli): son tarih başlangıçtan önce (iOS çarkında yıl ilerlemez),
    // gün seçilmemiş ya da seçilen günler tarih aralığına hiç düşmüyor
    const problem = scheduleProblem({ startDate, recurring, repeatKind, repeatDays, endDate: recurring ? endDate : undefined });
    if (problem) return Alert.alert(problem.title, problem.message);

    // Form açıkken başka biri saatleri değiştirdiyse ve artık sığmıyorsa yarım kayıt yapılmaz
    const also = shift ? shiftPatches(others, shift) : [];
    if (!also) return Alert.alert('Saatler kaydırılamadı', 'Rutindeki bir adımın saati bu arada değişti. Ekranı kapatıp yeniden dene.');

    // Ebeveyn atamaları görevle tek işlemde (sunucu destekliyorsa); eski sunucuda ayrıca yazılır
    const parentsSaved = (ids: string[], server: boolean) =>
      ids.forEach((id) => (server ? pt.applyAssigns(id, parentList) : pt.saveAssigns(id, parentList)));
    const common = {
      description: description.trim(),
      assignments,
      startDate,
      recurring,
      repeatKind: recurring ? repeatKind : 'daily' as RepeatKind,
      repeatDays: recurring && repeatKind !== 'daily' ? repeatDays : [],
      endDate: recurring ? endDate : undefined,
      reminder,
      dayPart: dayPart === 'any' ? undefined : dayPart,
      requiresReview,
    };

    oneShot(() => {
      if (editing) {
        // Tekrarlayan görevde tek kayıt güncellenir; her güne yansır.
        // Ebeveyn atamaları yüklenmeden kaydedilirse onlara dokunulmaz
        updateTask(editing.id, { ...common, title: title.trim() }, { also, ...(pt.ready && prowsReady && prowsTouched ? { parents: parentList, parentsSaved } : {}) });
      } else if (isCustom) {
        if (saveTemplate) {
          addCustomTemplate({ title: title.trim(), emoji: '⭐', category, difficulty: assignments[0]?.difficulty ?? parentList[0].difficulty });
        }
        addTasks([{ ...common, title: title.trim(), emoji: '⭐', skill: categorySkill[category] }], undefined, parentList.length ? { parents: parentList, parentsSaved } : {});
      } else {
        addTasks(picked.map((t: any) => ({ ...common, title: t.title, emoji: t.emoji, skill: t.skill })), undefined, parentList.length ? { parents: parentList, parentsSaved } : {});
      }
      navigation.popToTop();
      // Yeni adım: Rutinler, adımın düştüğü ilk günde ve süzgeçsiz açılır. Önceden seçili gün (çoğu zaman bugün) kalıyordu;
      // "her Cumartesi" gibi bugüne düşmeyen adım görünmüyor, "eklenmedi" sanılıyordu (geri bildirim 7 Aralık 2026).
      if (!editing) {
        navigation.popTo('Tabs', { screen: 'Maceralar', params: { date: dayToShow(common, todayISO()), reset: true } });
      }
    });
  };

  const confirmDelete = () => {
    if (!editing) return;
    Alert.alert(
      'Adım silinsin mi?',
      editing.recurring ? 'Tekrarlayan adım tüm günlerden silinir.' : 'Bu işlem geri alınamaz.',
      [
        { text: 'Vazgeç', style: 'cancel' },
        { text: 'Sil', style: 'destructive', onPress: () => { deleteTask(editing.id); navigation.goBack(); } },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.top}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        <Text style={styles.topTitle}>{editing ? 'Adımı düzenle' : 'Adım ayrıntıları'}</Text>
        <IconButton name="close" label="Kapat" onPress={() => navigation.popToTop()} />
      </View>

      {isPast && (
        <View style={styles.banner}>
          <Ionicons name="information-circle" size={18} color={colors.medium.fg} />
          <Text style={{ flex: 1, fontSize: 13, color: colors.medium.fg }}>
            Geçmiş bir güne göre atama yapıyorsun.
          </Text>
        </View>
      )}

      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 140 }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        automaticallyAdjustKeyboardInsets
      >
        {canTitle ? (
          <>
            <Label>Adım adı</Label>
            <TextInput accessibilityLabel="Adım adı" value={title} onChangeText={setTitle} maxLength={120} placeholder="Örn. Çantanı hazırla" placeholderTextColor={colors.muted} style={styles.input} />
            {isCustom && !editing && (
              <>
                <Label>{`Kategori · ${skillLabels[categorySkill[category]]} becerisini geliştirir`}</Label>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {categories.map((c) => {
                    const on = c.id === category;
                    return (
                      <Pressable key={c.id} onPress={() => { if (!on) tick(); setCategory(c.id); }} accessibilityRole="button" {...stateProps({ selected: on })}
                        style={{ height: 38, paddingHorizontal: 14, borderRadius: 19, justifyContent: 'center', borderWidth: 1,
                          borderColor: 'transparent', backgroundColor: on ? colors.sel : colors.card }}>
                        <Text style={{ fontSize: 13, fontWeight: '600', color: on ? colors.onSel : colors.text }}>{c.label}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </>
            )}
          </>
        ) : (
          <>
            <Label>Seçilen adımlar</Label>
            {picked.map((t: any) => (
              <Text key={t.id} style={{ fontSize: 15, color: colors.text, marginBottom: 4 }}>{t.title}</Text>
            ))}
          </>
        )}

        <Label>Açıklama (isteğe bağlı)</Label>
        <TextInput accessibilityLabel="Açıklama (isteğe bağlı)"
          value={description} onChangeText={setDescription} multiline maxLength={2000}
          placeholder="Çocuğuna kısa bir ipucu yaz" placeholderTextColor={colors.muted}
          style={[styles.input, { minHeight: 76, textAlignVertical: 'top' }]}
        />

        <Label>Atanan çocuklar ve ödül</Label>
        <View style={{ backgroundColor: colors.card, borderRadius: radius.md, ...glass.card }}>
          {children.map((c, i) => {
            const r = rowOf(c.id);
            return (
              <View key={c.id} style={[{ padding: 16, gap: 12 }, i > 0 && { borderTopWidth: 1, borderTopColor: colors.line }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Avatar id={c.avatar} size={36} />
                  <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: colors.text }}>{c.name}</Text>
                  <Toggle label={`${c.name} için ver`} value={r.on} onChange={(v) => setRow(c.id, { on: v })} />
                </View>
                {r.on && (
                  <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                    <View style={{ flex: 1 }}>
                      <Segmented
                        options={(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => ({ id: d, label: difficultyMeta[d].label }))}
                        value={r.difficulty}
                        onChange={(d) => setRow(c.id, { difficulty: d, coins: String(difficultyMeta[d].coins) })}
                      />
                    </View>
                    <View style={styles.coinBox}>
                      <Pearl size={11} />
                      <TextInput
                        value={r.coins} keyboardType="number-pad" maxLength={2} accessibilityLabel={`${c.name} için inci`}
                        onChangeText={(v) => {
                          const digits = v.replace(/[^0-9]/g, '');
                          setRow(c.id, { coins: digits && Number(digits) > MAX_TASK_COINS ? String(MAX_TASK_COINS) : digits });
                        }}
                        style={{ width: 36, fontSize: 14, fontWeight: '700', color: colors.text, padding: 0 }}
                      />
                    </View>
                  </View>
                )}
              </View>
            );
          })}
        </View>

        {pt.ready && pt.members.length > 0 && (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 20, marginBottom: 8 }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.muted }}>Ebeveynler (isteğe bağlı)</Text>
              <Info title="Ebeveynler" text="Ailece ya da senin yapacağın adımlarda kendini ya da eşini de seç. Ebeveyn 'Yaptım' deyince zorluğa göre Güneş Taşı kazanır (Kolay 1, Orta 2, Zor 3). Güneş Taşlarınla Aile › Ben › Hediye dükkânından çocuğuna oyunda hediye gönderirsin." />
            </View>
            <View style={{ backgroundColor: colors.card, borderRadius: radius.md, ...glass.card }}>
              {pt.members.map((m, i) => {
                const r = prows[m.id] ?? { on: false, difficulty: initialDifficulty };
                return (
                  <View key={m.id} style={[{ padding: 14, gap: 10 }, i > 0 && { borderTopWidth: 1, borderTopColor: colors.line }]}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <Avatar id={m.avatar} size={36} />
                      <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: colors.text }}>{m.id === pt.me ? `${memberName(m)} (ben)` : memberName(m)}</Text>
                      <Toggle label={m.id === pt.me ? 'Bana da ekle' : `${memberName(m)} için de ekle`} value={r.on} onChange={(v) => setProw(m.id, { on: v })} />
                    </View>
                    {r.on && (
                      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                        <View style={{ flex: 1 }}>
                          <Segmented
                            options={(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => ({ id: d, label: difficultyMeta[d].label }))}
                            value={r.difficulty}
                            onChange={(d) => setProw(m.id, { difficulty: d })}
                          />
                        </View>
                        <View style={styles.coinBox}>
                          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.gold, borderWidth: 2, borderColor: colors.amberEdge }} />
                          <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text }}>{({ easy: 1, medium: 2, hard: 3 } as const)[r.difficulty]} Güneş Taşı</Text>
                        </View>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </>
        )}

        <Label>Başlangıç tarihi</Label>
        <DateField mode="date" value={startDate} onChange={(v) => v && setStartDate(v)} placeholder="Tarih seç" />

        <Label>Program</Label>
        <Segmented
          options={[{ id: 'once', label: 'Tek seferlik' }, { id: 'repeat', label: 'Tekrarlayan' }]}
          value={recurring ? 'repeat' : 'once'}
          onChange={(v) => setRecurring(v === 'repeat')}
        />
        {recurring && (
          <View style={styles.repeatBox}>
            <Segmented
              options={[{ id: 'daily', label: 'Her gün' }, { id: 'weekly', label: 'Haftalık' }, { id: 'monthly', label: 'Aylık' }]}
              value={repeatKind}
              onChange={chooseKind}
            />
            {repeatKind === 'weekly' && (
              <>
                <Text style={styles.repeatHint}>Hangi günler? (birden fazla seçebilirsin)</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  {DAY_SHORT.map((d, i) => (
                    <DayDot key={d} label={d} on={repeatDays.includes(i + 1)} onPress={() => toggleDay(i + 1)} size={40} />
                  ))}
                </View>
              </>
            )}
            {repeatKind === 'monthly' && (
              <>
                <Text style={styles.repeatHint}>Ayın hangi günleri? (birden fazla seçebilirsin)</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                  {Array.from({ length: 31 }, (_, i) => (
                    <DayDot key={i} label={String(i + 1)} on={repeatDays.includes(i + 1)} onPress={() => toggleDay(i + 1)} size={38} />
                  ))}
                </View>
                {repeatDays.some((x) => x > 28) && (
                  <Text style={styles.sub}>29, 30 ve 31 olmayan aylarda adım ayın son gününe atanır.</Text>
                )}
              </>
            )}
            <View style={styles.summary}>
              <Ionicons name="repeat" size={16} color={colors.ink} />
              <Text style={{ flex: 1, fontSize: 13, fontWeight: '600', color: colors.text }}>
                {repeatSummary(repeatKind, repeatDays)}
              </Text>
            </View>
            <Text style={[styles.sub, { marginTop: 4 }]}>Son tarih (isteğe bağlı · boş bırakırsan sürekli tekrar eder)</Text>
            <DateField mode="date" value={endDate} onChange={setEndDate} placeholder="Son tarih seç" clearable minimumDate={fromISO(startDate)} bg={colors.inset} />
          </View>
        )}

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 20, marginBottom: 8 }}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.muted }}>Hatırlatma saati (isteğe bağlı)</Text>
          <Info title="Hatırlatma saati" text={`${editing?.routine ? 'Her rutin için günde tek hatırlatma gider.' : 'Bu saatte çocuğuna hatırlatma gider.'} Yaptığı adım hatırlatılmaz. Saatinden önce yaparsa küçük bir ek ödül alır. Çocuğa bildirim açık olmalı.`} />
        </View>
        <DateField mode="time" value={reminder} onChange={pickReminder} placeholder="Saat seç (ör. 19:00)" clearable />
        {shiftable && (
          <View style={styles.shift}>
            <ShiftTimes label="Bütün saatleri kaydır" sub={`${routineTimes.length} adım · ${routineTimes[0]}–${routineTimes[routineTimes.length - 1]}`} can={canShift} onShift={shiftAll} />
            {shift !== 0 && <Text style={[styles.sub, { marginTop: 0 }]}>Kaydedince öteki adımların saati de değişir.</Text>}
            {quietNames.length > 0 && (
              <Text style={[styles.sub, { marginTop: 0, color: colors.medium.fg }]}>Sessiz saatlere denk gelen adım var ({quietNames.join(', ')}): hatırlatma gitmez.</Text>
            )}
          </View>
        )}

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 20, marginBottom: 8 }}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.muted }}>Günün bölümü</Text>
          <Info title="Günün bölümü" text={'Rutinler ekranındaki Sabah / Öğlen / Akşam süzgeci için. Belli bir saati yoksa "Serbest" kalsın.'} />
        </View>
        <Segmented<TaskDayPart | 'any'>
          options={[
            { id: 'morning', label: dayPartLabel.morning }, { id: 'noon', label: dayPartLabel.noon },
            { id: 'evening', label: dayPartLabel.evening }, { id: 'any', label: 'Serbest' },
          ]}
          value={dayPart}
          onChange={setDayPart}
        />

        <View style={[styles.switchRow, { marginTop: 20 }]}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>İnceleme gerekli</Text>
            <Text style={styles.sub}>Kapalıysa tamamlanınca otomatik onaylanır</Text>
          </View>
          <Toggle label="İnceleme gerekli" value={requiresReview} onChange={setRequiresReview} />
        </View>

        {isCustom && !editing && (
          <View style={[styles.switchRow, { marginTop: 14 }]}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>Şablon olarak kaydet</Text>
              <Text style={styles.sub}>Daha sonra Kaydedilenler'den bulabilirsin</Text>
            </View>
            <Toggle label="Şablon olarak kaydet" value={saveTemplate} onChange={setSaveTemplate} />
          </View>
        )}

        {editing && (
          <Pressable accessibilityRole="button" onPress={confirmDelete} style={{ marginTop: 32, alignItems: 'center', padding: 12 }}>
            <Text style={{ color: colors.danger, fontWeight: '600' }}>Adımı sil</Text>
          </Pressable>
        )}
      </ScrollView>

      <View style={styles.bottom}>
        <Pressable accessibilityRole="button" style={styles.cta} onPress={() => { tap(); submit(); }}>
          <Text style={styles.ctaText}>{editing ? 'Kaydet' : 'Adımı ekle'}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function DayDot({ label, on, onPress, size }: { label: string; on: boolean; onPress: () => void; size: number }) {
  return (
    <Pressable
      onPress={() => { tick(); onPress(); }}
      accessibilityLabel={label}
      accessibilityRole="button" {...stateProps({ selected: on })}
      style={{
        width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center',
        backgroundColor: on ? colors.sel : colors.inset,
      }}
    >
      <Text style={{ fontSize: label.length > 2 ? 11 : 13, fontWeight: '700', color: on ? colors.onSel : colors.text }}>{label}</Text>
    </Pressable>
  );
}

function repeatSummary(kind: RepeatKind, days: number[]) {
  if (kind === 'daily') return 'Her gün tekrar eder';
  if (!days.length) return 'Gün seçilmedi';
  if (kind === 'weekly') {
    if (days.length === 7) return 'Haftada 7 gün (her gün)';
    return `Haftada ${days.length} gün: ${days.map((d) => DAY_SHORT[d - 1]).join(', ')}`;
  }
  return `Ayda ${days.length} kez: her ayın ${days.join(', ')}. günü`;
}

const styles = StyleSheet.create({
  repeatBox: { backgroundColor: colors.card, borderRadius: radius.md, padding: 14, marginTop: 10, gap: 10, ...glass.card },
  repeatHint: { fontSize: 12, color: colors.muted },
  summary: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.inset, borderRadius: radius.sm, padding: 10 },
  safe: { flex: 1 },
  // Alttan açılan pencerede (modal) üst güvenli alan yok: başlık kenara yapışmasın
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 18, paddingBottom: 6 },
  topTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.medium.bg, marginHorizontal: 20, marginTop: 12, padding: 12, borderRadius: radius.sm },
  input: { letterSpacing: 0, backgroundColor: colors.card, borderRadius: radius.md, padding: 14, fontSize: 15, color: colors.text },
  coinBox: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.inset, borderRadius: radius.sm, paddingHorizontal: 12, height: 40 },
  sub: { fontSize: 12, color: colors.muted, marginTop: 6, marginBottom: 6 },
  shift: { backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 14, marginTop: 8, ...glass.card },
  switchRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md, padding: 14, ...glass.card },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: PAGE_BOTTOM, paddingHorizontal: 20, paddingTop: 10, paddingBottom: 28 },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
});
