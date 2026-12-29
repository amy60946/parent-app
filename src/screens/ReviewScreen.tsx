import { clock } from '../lib/trCase';
import React, { useEffect, useRef, useState } from 'react';
import Info from '../components/Info';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, radius, glass } from '../theme';
import { Avatar, IconButton } from '../components/ui';
import Sheet from '../components/Sheet';
import Dialog from '../components/Dialog';
import PushAsk from '../components/PushAsk';
import { useStore, Task, Child, ReviewDecision, ReviewExtra, CompletionStatus } from '../store';
import { formatTR, todayISO } from '../dates';
import { useToday } from '../lib/useToday';
import { supabase } from '../lib/supabase';
import { shouldAskPush } from '../lib/notifications';
import { isFirstApproval } from '../lib/firsts';
import { afterModal } from '../lib/modal';
import { tapLight, tick, tap, success } from '../lib/haptics';
import { EnterRow, FadeTo, PopIn } from '../components/Motion';
import { UNDO_LOCK_MS, reviewRows, headerLabel, bulkTitle, undoReady } from '../lib/quickApprove';

type Item = { key: string; task: Task; child: Child; date: string };

// Güneş Taşı varsayılanı zorluğa göre (ortak/sozlesme/ekonomi.md 5A); incelemede 0–6 arası değişir
const STONES = { easy: 1, medium: 2, hard: 3 } as const;
const MAX_STONES = 6;
const NOTE_MAX = 140;
// İpucu (kullanıcı isteği 30 Kasım 2026, "Moyo Ebeveyn: 2"): ✓ doğrudan onaylar; adıma dokununca ayrıntı açılır.
// Listenin üstünde bir kez görünür; ebeveyn bir ayrıntıyı açınca ya da × ile kapatınca bir daha çıkmaz.
const TIP_KEY = 'tip-review-detail';

// Ben › Onay bekleyen (kullanıcı isteği 28 Ekim 2026: İnceleme sekmesi Ben'in içine alındı); bildirimden de açılır
export default function ReviewScreen({ navigation, route }: any) {
  const { tasks, children, completions, review } = useStore();
  const [filter, setFilter] = useState<string | 'all'>(route?.params?.childId ?? 'all');
  const [open, setOpen] = useState<Item | null>(null); // ayrıntısı açık tamamlama
  // Ayrıntı açıldığı andaki durum: karar bununla gider (açıkken öteki ebeveynin kararı gelirse sunucu reddeder)
  const seenAtOpen = useRef<{ key: string; status: string } | null>(null);
  useEffect(() => { seenAtOpen.current = open ? { key: open.key, status: completions[open.key] ?? 'none' } : null; }, [open?.key]); // eslint-disable-line react-hooks/exhaustive-deps
  const [ask, setAsk] = useState<Item | null>(null); // bildirim ön sorusu, ardından ayrıntı açılır
  const [askAfter, setAskAfter] = useState<string | null>(null); // aynı soru hızlı onaydan sonra (çocuğun adı); ayrıntı açılmaz
  const [party, setParty] = useState<string | null>(null); // ilk onay kutlaması (çocuğun adı)
  const [tip, setTip] = useState(false);
  useEffect(() => { AsyncStorage.getItem(TIP_KEY).then((v) => { if (!v) setTip(true); }).catch(() => {}); }, []);
  const hideTip = () => { setTip(false); AsyncStorage.setItem(TIP_KEY, '1').catch(() => {}); };

  // Hızlı onay ve "Hepsini onayla" (src/lib/quickApprove.ts): onaylanan satır listeden çıkmaz, yerinde soluk kalır
  // ve "Geri al" gösterir (sıra kaymaz, parmağın altına başka satır gelmez). Ekrana yeniden girince gider.
  const [done, setDone] = useState<Record<string, number>>({}); // bu ziyarette onaylanan → onay anı
  const [busy, setBusy] = useState<Record<string, true>>({}); // istek giden satırlar (düğme kapalı)
  const [bulk, setBulk] = useState<Item[] | null>(null); // Hepsini onayla penceresi: açıldığı andaki adımlar
  const [, setNow] = useState(0); // Geri al kilidi bitince yeniden çiz
  const busyRef = useRef<Record<string, true>>({});
  const mounted = useRef(true);
  const askingRef = useRef(false);
  useEffect(() => () => { mounted.current = false; }, []);
  const doneKeys = new Set(Object.keys(done));

  const rows = reviewRows(completions, doneKeys)
    .map((key) => {
      const [taskId, childId, date] = key.split('|');
      return { key, task: tasks.find((t) => t.id === taskId), child: children.find((c) => c.id === childId), date };
    })
    .filter((x): x is Item => !!x.task && !!x.child && (filter === 'all' || x.child.id === filter));
  const pending = rows.filter((x) => completions[x.key] === 'pending');
  const pendingRef = useRef(0);
  pendingRef.current = pending.length;
  const header = headerLabel(pending.length, rows.length - pending.length);

  // Bildirimden (retry_done) gelince o adımın ayrıntısı doğrudan açılır; adım beklemiyorsa yalnız liste
  const openKey: string | undefined = route?.params?.open;
  useEffect(() => {
    if (!openKey) return;
    const st = completions[openKey];
    if (st === undefined) return; // veri henüz gelmedi
    navigation.setParams({ open: undefined });
    if (st !== 'pending') return;
    const [taskId, childId, date] = openKey.split('|');
    const task = tasks.find((t) => t.id === taskId), child = children.find((c) => c.id === childId);
    if (task && child) { if (tip) hideTip(); setOpen({ key: openKey, task, child, date }); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openKey, completions, tasks, children]);

  // Ekrandaki değil, o andaki durum: izin sorusu açıkken öteki ebeveyn karar verdiyse o karar ezilmez
  const latest = useRef(completions);
  latest.current = completions;
  const openIfPending = (x: Item) => {
    if (!mounted.current) return;
    if (latest.current[x.key] === 'pending') setOpen(x);
    else Alert.alert('Adımın durumu değişti', 'Bu adıma az önce karar verildi. Güncel hâli listede.');
  };
  const openDetail = async (x: Item) => {
    if (busyRef.current[x.key] || completions[x.key] !== 'pending') return;
    if (tip) hideTip();
    if (await shouldAskPush()) setAsk(x);
    else openIfPending(x);
  };

  const setRowBusy = (key: string, on: boolean) => {
    if (on) busyRef.current = { ...busyRef.current, [key]: true };
    else { const { [key]: _, ...rest } = busyRef.current; busyRef.current = rest; }
    if (mounted.current) setBusy(busyRef.current);
  };

  // Hızlı onay / Hepsini onayla: sunucuya hemen gider, satır yerinde "Onaylandı" olur
  const approveInPlace = async (x: Item) => {
    if (busyRef.current[x.key]) return false;
    setRowBusy(x.key, true);
    // Satır istek giderken de yerinde kalsın (store iyimser olarak 'approved' yazar; done'da yoksa liste kayardı)
    setDone((d) => ({ ...d, [x.key]: Date.now() }));
    const ok = await review(x.key, 'approved', { expected: 'pending' });
    setRowBusy(x.key, false);
    if (!mounted.current) return ok;
    if (ok) {
      setDone((d) => ({ ...d, [x.key]: Date.now() })); // Geri al kilidi sunucu yanıtından başlar
      setTimeout(() => { if (mounted.current) setNow(Date.now()); }, UNDO_LOCK_MS + 20);
    } else setDone((d) => { const { [x.key]: _, ...rest } = d; return rest; });
    return ok;
  };

  // Bildirim izni hızlı ✓ ve "Hepsini onayla"dan sonra da sorulur: yalnız ayrıntı açılınca sorulduğu için hep hızlı onaylayan
  // ebeveynin telefonuna hiç bildirim gitmiyordu (25 Aralık 2026). Kutlama varsa sonraki onaya kalır.
  const askPushAfter = async (name: string) => {
    if (askingRef.current) return;
    askingRef.current = true;
    try { if ((await shouldAskPush()) && mounted.current) afterModal(() => { if (mounted.current) setAskAfter(name); }); } finally { askingRef.current = false; }
  };

  const quickApprove = async (x: Item) => {
    if (busyRef.current[x.key] || completions[x.key] !== 'pending') return;
    tapLight();
    const ok = await approveInPlace(x);
    if (ok) success();
    if (!ok || !mounted.current) return;
    if (await isFirstApproval()) setParty(x.child.name);
    else if (!pendingRef.current) await askPushAfter(x.child.name); // bekleyen kalmayınca: art arda onayın arasına girmez
  };

  const undo = async (x: Item) => {
    if (busyRef.current[x.key] || !undoReady(Date.now(), done[x.key])) return; // onaydan sonra kısa süre kapalı
    tick();
    setRowBusy(x.key, true);
    const ok = await review(x.key, 'pending', { expected: 'approved' });
    setRowBusy(x.key, false);
    if (ok && mounted.current) setDone((d) => { const { [x.key]: _, ...rest } = d; return rest; });
  };

  const approveAll = async () => {
    const items = bulk ?? [];
    setBulk(null);
    tap();
    let first: string | null = null; // sonradan gelen adım onaylanmaz: yalnız pencere açıldığı andakiler
    for (const x of items) {
      if (latest.current[x.key] !== 'pending' || busyRef.current[x.key]) continue; // bu arada karar verildiyse atlanır
      const ok = await approveInPlace(x);
      if (!ok) break; // hata uyarısı store'dan geldi; kalanlar bekler
      first ??= x.child.name;
    }
    if (!first || !mounted.current) return;
    const name = first;
    if (await isFirstApproval()) afterModal(() => setParty(name));
    else await askPushAfter(name);
  };

  const decide = async (x: Item, decision: ReviewDecision, extra?: ReviewExtra) => {
    const seen = seenAtOpen.current?.key === x.key ? seenAtOpen.current.status : completions[x.key] ?? 'none';
    const ok = await review(x.key, decision, { ...extra, expected: seen as CompletionStatus | 'none' });
    if (!ok) return false;
    setOpen((o) => (o?.key === x.key ? null : o)); // yanıt gecikirken başka adım açıldıysa o açık kalır
    // Sayfa kapanırken ikinci pencere açılamaz (iOS): kapanış bitince kutlama
    if (decision === 'approved' && (await isFirstApproval())) afterModal(() => setParty(x.child.name));
    return true;
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        <Text style={styles.title} accessibilityRole="header">İnceleme</Text>
        <Info title="İnceleme" text="Adıma dokun: motive etmek ne kadar zordu, Güneş Taşı, not; ardından Onayla, Tekrar dene ya da Reddet. Sağdaki ✓ hızlı onaydır (Güneş Taşı zorluğa göre); onaylanan adım yerinde kalır, Geri al ile geri alınır." />
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, flexShrink: 0 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16, gap: 16 }}>
        <Pressable accessibilityRole="button" onPress={() => { if (filter !== 'all') tick(); setFilter('all'); }} style={{ alignItems: 'center', gap: 4 }}>
          <View style={[styles.all, filter === 'all' && { borderWidth: 2, borderColor: colors.sel }]}>
            <Text style={{ color: colors.onInk, fontWeight: '700', fontSize: 12 }}>Tümü</Text>
          </View>
        </Pressable>
        {children.map((c) => (
          <Pressable accessibilityRole="button" {...stateProps({ selected: filter === c.id })} key={c.id} onPress={() => { if (filter !== c.id) tick(); setFilter(c.id); }} style={{ alignItems: 'center', gap: 4, opacity: filter === 'all' || filter === c.id ? 1 : 0.5 }}>
            <Avatar id={c.avatar} size={48} ring={filter === c.id} />
            <Text style={{ fontSize: 11, color: colors.text, fontWeight: '600' }}>{c.name}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Başlık satırı kaydırınca da görünür (ScrollView dışında); bekleyen ve onaylanan yoksa gizli, bekleyen yoksa düğme gizli */}
      {header && (
        <View style={styles.listHead}>
          <Text style={styles.listHeadText} numberOfLines={2}>{header}</Text>
          {pending.length > 0 && (
          <Pressable onPress={() => { tick(); setBulk(pending); }} style={styles.allBtn} accessibilityRole="button" accessibilityLabel={`Hepsini onayla, ${pending.length} adım`} hitSlop={6}>
            <Ionicons name="checkmark-done" size={16} color={colors.onInk} />
            <Text style={styles.allBtnText}>Hepsini onayla ({pending.length})</Text>
          </Pressable>
          )}
        </View>
      )}

      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40, gap: 14 }}>
        {rows.length === 0 ? (
          <View style={styles.empty}>
            <Text style={{ color: colors.muted, textAlign: 'center', fontSize: 13 }}>
              Onay bekleyen adım yok.
            </Text>
          </View>
        ) : (
          <>
          {tip && (
            <View style={styles.tip}>
              <Ionicons name="hand-left-outline" size={18} color={colors.ink} style={{ marginTop: 1 }} />
              <Text style={styles.tipText}>
                <Text style={{ fontWeight: '700' }}>Adıma dokun: </Text>
                ne kadar zorlandığını, Güneş Taşı'nı ve notu seçebilirsin. Sağdaki <Ionicons name="checkmark" size={14} color={colors.ink} /> doğrudan onaylar.
              </Text>
              <Pressable onPress={hideTip} hitSlop={10} accessibilityRole="button" accessibilityLabel="İpucunu kapat">
                <Ionicons name="close" size={18} color={colors.muted} />
              </Pressable>
            </View>
          )}
          {rows.map((x, i) => {
            const approved = completions[x.key] === 'approved';
            const rowBusy = !!busy[x.key];
            const undoOn = approved && !rowBusy && undoReady(Date.now(), done[x.key]);
            return (
              <EnterRow key={x.key} index={i} style={styles.row}>
                <FadeTo value={approved ? 0.45 : 1} style={{ flex: 1 }}>
                <Pressable
                  onPress={() => openDetail(x)}
                  disabled={approved || rowBusy}
                  style={styles.rowMainIn}
                  accessibilityRole="button"
                  accessibilityLabel={approved ? `${x.task.title}, ${x.child.name}: onaylandı` : `${x.task.title}, ${x.child.name}: incele`}
                >
                  <Avatar id={x.child.avatar} size={36} />
                  <View style={{ flex: 1 }}>
                    <Text numberOfLines={1} style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>
                      {x.task.title}
                    </Text>
                    {approved ? (
                      <PopIn style={{ flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2, alignSelf: 'flex-start' }}>
                        <Ionicons name="checkmark-circle" size={13} color={colors.ok} />
                        <Text style={{ fontSize: 12, color: colors.ok, fontWeight: '700' }}>Onaylandı</Text>
                        <Text numberOfLines={1} style={{ fontSize: 12, color: colors.muted, flexShrink: 1 }}>· {x.child.name} · {formatTR(x.date)}</Text>
                      </PopIn>
                    ) : (
                      <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>
                        {x.child.name} · {formatTR(x.date)}
                      </Text>
                    )}
                  </View>
                  {/* Ok belirgin: ipucu kapandıktan sonra da "dokununca ayrıntı açılır" anlaşılsın */}
                  {!approved && <Ionicons name="chevron-forward" size={18} color={colors.muted} />}
                </Pressable>
                </FadeTo>
                {approved ? (
                  <Pressable needsOffscreenAlphaCompositing onPress={() => undo(x)} disabled={!undoOn} style={[styles.undoBtn, !undoOn && { opacity: 0.4 }]} accessibilityRole="button" accessibilityLabel={`Onayı geri al: ${x.task.title}, ${x.child.name}, ${formatTR(x.date)}`} {...stateProps({ disabled: !undoOn })} hitSlop={6}>
                    <Text style={styles.undoText}>Geri al</Text>
                  </Pressable>
                ) : (
                  <Pressable needsOffscreenAlphaCompositing onPress={() => quickApprove(x)} disabled={rowBusy} style={[styles.btn, { backgroundColor: colors.ink }, rowBusy && { opacity: 0.4 }]} accessibilityRole="button" accessibilityLabel={`Hızlı onayla: ${x.task.title}, ${x.child.name}, ${formatTR(x.date)}`} {...stateProps({ disabled: rowBusy })} hitSlop={6}>
                    <Ionicons name="checkmark" size={20} color={colors.onInk} />
                  </Pressable>
                )}
              </EnterRow>
            );
          })}
          </>
        )}
      </ScrollView>
      {open && <ReviewSheet item={open} onClose={() => setOpen(null)} onDecide={(d, e) => decide(open, d, e)} />}
      <PushAsk visible={!!ask} childName={ask?.child.name} onDone={() => { const x = ask; setAsk(null); if (x) afterModal(() => openIfPending(x)); }} />
      <PushAsk visible={!!askAfter} childName={askAfter ?? undefined} onDone={() => setAskAfter(null)} />
      <Dialog
        visible={!!bulk}
        icon="checkmark-done-outline"
        title={bulkTitle(bulk?.length ?? 0)}
        text="Taşlar zorluğa göre verilir. Özel ayar için önce adıma dokun."
        primary="Hepsini onayla"
        onPrimary={approveAll}
        secondary="Vazgeç"
        onSecondary={() => setBulk(null)}
      />
      <Dialog
        visible={!!party}
        icon="trophy-outline"
        badge="sparkles"
        title="İlk onayın tamam!"
        text={`${party ?? ''} Leikki Oyun: Pofi Adası'nı açınca onayı kutlamayla görecek; inciler ve Güneş Taşları hesabına geçer.`}
        primary="Harika"
        onPrimary={() => setParty(null)}
      />
    </SafeAreaView>
  );
}

// İnceleme ayrıntısı (ortak/sozlesme/akislar.md 3, 9c–9d): zorluk (uzmana akar), taş ±, not, Reddet / Tekrar dene / Onayla.
function ReviewSheet({ item, onClose, onDecide }: {
  item: Item; onClose: () => void; onDecide: (d: ReviewDecision, e: ReviewExtra) => Promise<boolean>;
}) {
  const { task, child, date } = item;
  const base = STONES[task.assignments.find((a) => a.childId === child.id)?.difficulty ?? 'easy'];
  const [motivation, setMotivation] = useState<number | null>(null);
  const [stones, setStones] = useState<number>(base);
  const [note, setNote] = useState('');
  const [doneAt, setDoneAt] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const today = date === useToday(); // gece yarısı ekran açıkken de güncellenir

  useEffect(() => {
    supabase.from('completions').select('child_done_at').match({ task_id: task.id, child_id: child.id, date }).maybeSingle()
      .then(({ data }) => setDoneAt((data as any)?.child_done_at ?? null));
  }, [task.id, child.id, date]);

  const go = async (d: ReviewDecision) => {
    if (d === 'retry' && date !== todayISO()) {
      Alert.alert('Yalnız bugünün adımı', 'Geçmiş günün adımı oyunda kapanmış olur; tekrar denenemez. Onaylayabilir ya da reddedebilirsin.');
      return;
    }
    tap();
    setBusy(true);
    await onDecide(d, { note, motivation, stones: stones === base ? null : stones });
    setBusy(false);
  };

  const time = doneAt ? clock(new Date(doneAt)) : null;
  return (
    <Sheet
      visible
      title="Adımı incele"
      onClose={onClose}
      footer={
        <View style={styles.actions}>
          <ActionButton icon="thumbs-down-outline" label="Reddet" color={colors.danger} onPress={() => go('rejected')} disabled={busy} />
          <ActionButton icon="refresh" label="Tekrar dene" color={colors.text} onPress={() => go('retry')} disabled={busy} dim={!today} />
          <Pressable needsOffscreenAlphaCompositing onPress={() => go('approved')} disabled={busy} style={[styles.approve, busy && { opacity: 0.6 }]} accessibilityRole="button" accessibilityLabel="Onayla">
            <Ionicons name="thumbs-up" size={20} color={colors.onCta} />
            <Text style={{ color: colors.onCta, fontSize: 15, fontWeight: '700' }}>Onayla</Text>
          </Pressable>
        </View>
      }
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Avatar id={child.avatar} size={40} />
        <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text }}>{child.name}</Text>
      </View>
      <View style={styles.taskCard}>
        <Text style={styles.cap}>{today ? 'Bugünün adımı' : formatTR(date)}{time ? ` · Yaptım dedi: ${time}` : ''}</Text>
        <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text }}>{task.title}</Text>
      </View>

      <View style={{ gap: 8 }}>
        <View style={styles.headRow}>
          <Text style={[styles.h, { flex: 1 }]}>Motive etmek ne kadar zordu?</Text>
          <Info title="Motive etmek ne kadar zordu?" text="İsteğe bağlı. Hangi sorumluluklarda desteğe ihtiyaç olduğunu zamanla gösterir; uzmanla paylaşım açıksa uzmanın da görür. Bir puan ya da tanı değildir; çocuğun görmez." />
        </View>
        <View style={styles.scale} accessibilityRole="adjustable" accessibilityLabel="Motive etme zorluğu" accessibilityValue={{ text: motivation ? `${motivation} / 5` : 'seçilmedi' }}>
          <View style={styles.track} />
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable accessibilityRole="button" key={n} onPress={() => { if (motivation !== n) tick(); setMotivation(n); }} hitSlop={10} accessibilityLabel={`${n}`}
              style={[styles.dot, motivation != null && n <= motivation && styles.dotOn, motivation === n && styles.dotSel]} />
          ))}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text style={[styles.cap, { flex: 1 }]}>Çok kolay</Text>
          <Text style={styles.cap}>Çok zor</Text>
        </View>
        {motivation != null && (
          <Pressable accessibilityRole="button" onPress={() => setMotivation(null)} hitSlop={8} style={{ alignSelf: 'flex-end' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: colors.danger }}>Temizle</Text>
          </Pressable>
        )}
      </View>

      <View style={{ gap: 8 }}>
        <View style={styles.headRow}>
          <Text style={[styles.h, { flex: 1 }]}>Güneş Taşı</Text>
          <Info title="Güneş Taşı" text={`Onaylayınca ${child.name} bu kadar Güneş Taşı kazanır. Varsayılan zorluğa göre: Kolay 1, Orta 2, Zor 3. Özenle yaptıysa artır, eksik kaldıysa azalt (0–${MAX_STONES}). İnci ödülü değişmez.`} />
        </View>
        <View style={styles.stepper}>
          <Pressable accessibilityRole="button" needsOffscreenAlphaCompositing onPress={() => { tick(); setStones((n) => Math.max(0, n - 1)); }} disabled={stones <= 0} style={[styles.step, stones <= 0 && { opacity: 0.35 }]} accessibilityLabel="Azalt">
            <Ionicons name="remove" size={20} color={colors.onInk} />
          </Pressable>
          <View style={styles.stepVal}>
            <View style={styles.stone} />
            <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text }}>{stones}</Text>
          </View>
          <Pressable accessibilityRole="button" needsOffscreenAlphaCompositing onPress={() => { tick(); setStones((n) => Math.min(MAX_STONES, n + 1)); }} disabled={stones >= MAX_STONES} style={[styles.step, stones >= MAX_STONES && { opacity: 0.35 }]} accessibilityLabel="Artır">
            <Ionicons name="add" size={20} color={colors.onInk} />
          </Pressable>
        </View>
        {stones !== base && <Text style={[styles.cap, { textAlign: 'center' }]}>Zorluğa göre {base}</Text>}
      </View>

      <View style={{ gap: 6 }}>
        <View style={styles.headRow}>
          <Text style={[styles.h, { flex: 1 }]}>{child.name} için not</Text>
          <Info title="Not" text="Not, kararla birlikte çocuğun oyununda görünür. Tekrar dene ya da Reddet seçersen ne yapması gerektiğini kısaca yaz." />
        </View>
        <TextInput accessibilityLabel="Çocuğuna not"
          value={note}
          onChangeText={(v) => setNote(v.slice(0, NOTE_MAX))}
          placeholder="Örn. Yatağı da toplarsan tamam"
          placeholderTextColor={colors.muted}
          multiline
          style={styles.input}
        />
        <Text style={[styles.cap, { alignSelf: 'flex-end' }]}>{note.length}/{NOTE_MAX}</Text>
      </View>
    </Sheet>
  );
}

function ActionButton({ icon, label, color, onPress, disabled, dim }: {
  icon: keyof typeof Ionicons.glyphMap; label: string; color: string; onPress: () => void; disabled?: boolean; dim?: boolean;
}) {
  return (
    <Pressable needsOffscreenAlphaCompositing onPress={onPress} disabled={disabled} style={[styles.action, dim && { opacity: 0.45 }]} accessibilityRole="button" accessibilityLabel={label}>
      <Ionicons name={icon} size={20} color={color} />
      <Text style={{ fontSize: 12, fontWeight: '700', color }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  all: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8 },
  title: { fontSize: 20, fontWeight: '800', color: colors.text },
  empty: { backgroundColor: colors.card, borderRadius: radius.lg, padding: 24, ...glass.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: radius.md, padding: 14, ...glass.card },
  btn: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  tip: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: colors.inset, borderRadius: radius.md, paddingVertical: 12, paddingHorizontal: 14 },
  tipText: { flex: 1, fontSize: 13, lineHeight: 19, color: colors.text },
  taskCard: { gap: 4, paddingBottom: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  cap: { fontSize: 12, color: colors.muted },
  h: { fontSize: 14, fontWeight: '700', color: colors.text },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  scale: { height: 36, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4 },
  track: { position: 'absolute', left: 12, right: 12, height: 6, borderRadius: 3, backgroundColor: colors.inset },
  dot: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.card, borderWidth: 2, borderColor: colors.faint },
  dotOn: { backgroundColor: colors.selSoft, borderColor: colors.selSoft },
  dotSel: { backgroundColor: colors.sel, borderColor: colors.sel, transform: [{ scale: 1.15 }] },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  step: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  stepVal: { flex: 1, height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  stone: { width: 14, height: 14, borderRadius: 7, backgroundColor: colors.gold, borderWidth: 2, borderColor: colors.amberEdge },
  input: { letterSpacing: 0, backgroundColor: colors.inset, borderRadius: radius.sm, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: colors.text, minHeight: 64, textAlignVertical: 'top' },
  actions: { flexDirection: 'row', gap: 8, paddingTop: 14, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line, marginTop: 10 },
  action: { flex: 1, height: 56, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center', gap: 2 },
  rowMainIn: { flexDirection: 'row', alignItems: 'center', gap: 12 }, // FadeTo (flex: 1) içinde
  undoBtn: { minWidth: 38, height: 38, paddingHorizontal: 12, borderRadius: 19, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  undoText: { fontSize: 13, fontWeight: '700', color: colors.text },
  listHead: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 20, paddingRight: 20 + 14, paddingBottom: 12 },
  listHeadText: { flex: 1, fontSize: 13, fontWeight: '600', color: colors.muted },
  allBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 34, paddingHorizontal: 14, borderRadius: radius.pill, backgroundColor: colors.ink },
  allBtnText: { fontSize: 13, fontWeight: '700', color: colors.onInk },
  approve: { flex: 1.6, height: 56, borderRadius: radius.pill, backgroundColor: colors.cta, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
