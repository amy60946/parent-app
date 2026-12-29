import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { VOICE_PRESET, webVoiceProblem } from '../lib/voicePreset';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Info from '../components/Info';
import {
  useAudioRecorder, useAudioRecorderState, requestRecordingPermissionsAsync, setAudioModeAsync,
} from 'expo-audio';
import { colors, radius } from '../theme';
import { Avatar, Card, IconButton } from '../components/ui';
import DateField from '../components/DateField';
import { useStore } from '../store';
import { useAuth } from '../lib/auth';
import { addDays, formatTR, toISO, todayISO } from '../dates';
import { AbcEvent, abcAudioUrl, addAbc, deleteAbc, listAbc } from '../lib/abc';
import { ClinicLink } from '../lib/clinic';
import { useCached } from '../lib/cached';
import { DayPart, dayPartLabel, dayPartOf } from '../data/dayParts';
import { Voice, mmss } from '../components/Voice';
import { useCare } from '../lib/care';
import { errorText } from '../lib/errors';
import { tick, tap } from '../lib/haptics';

const NO_LINKS: ClinicLink[] = [];
// Davranış kayıtları (ABC kaydı): yeni kayıt (çok çocuk, gün bölümü seçimi, sesli kayıt) + geçmiş kayıtlar (arşiv).
// Rızalı paylaşım varsa kayıt o çocuğun uzmanına gider; olmasa da ailenin raporunda kalır.
export default function AbcScreen({ navigation, route }: any) {
  const { children, familyId } = useStore();
  const [childFilter, setChildFilter] = useState<string | 'all'>(route.params?.childId ?? 'all');
  const [form, setForm] = useState<boolean>(!!route.params?.new);
  const { care } = useCare(familyId);
  // Paylaşımlar Uzmanım özetinden (aynı bellek; ayrıca okunmaz). Kayıtlar önce eldeki, öne gelişte arkada yenilenir ("Moyo Mercek: G2").
  const links = care?.links ?? NO_LINKS;
  const abc = useCached(familyId ? `abc:${familyId}` : null, () => listAbc(familyId!));
  // İlk okuma başarısızsa liste boş görünür; her yeni hata bugünkü gibi uyarı verir
  const events: AbcEvent[] | null = abc.data ?? (abc.error && !abc.refreshing ? [] : null);
  const seenError = useRef(abc.error);
  useEffect(() => {
    if (!abc.error || abc.error === seenError.current) return;
    seenError.current = abc.error;
    Alert.alert('Yüklenemedi', errorText(abc.error));
  }, [abc.error]);
  const load = abc.reload;

  const name = (id: string) => children.find((c) => c.id === id)?.name ?? '';
  const shown = (events ?? []).filter((e) => childFilter === 'all' || e.childIds.includes(childFilter));
  const sharedWith = (e: AbcEvent) =>
    [...new Set(links.filter((l) => e.childIds.includes(l.childId)).map((l) => l.clinician || l.clinic))];

  const remove = (e: AbcEvent) => Alert.alert('Kayıt silinsin mi?', 'Uzman da artık göremez.', [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Sil', style: 'destructive', onPress: async () => {
      try { await deleteAbc(e); load(); } catch (err) { Alert.alert('Silinemedi', errorText(err)); }
    } },
  ]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <IconButton name="chevron-back" onPress={() => (form && events?.length ? setForm(false) : navigation.goBack())} label="Geri" />
        <Text style={styles.title}>{form ? 'Davranış kaydı ekle' : 'Davranış kayıtları'}</Text>
        <View style={{ width: 36 }} />
      </View>

      {form ? (
        <AbcForm onDone={() => { setForm(false); load(); }} defaultChild={childFilter === 'all' ? undefined : childFilter} links={care ? links : null} />
      ) : (
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }}>
          <Pressable accessibilityRole="button" style={styles.cta} onPress={() => { tap(); setForm(true); }}>
            <Ionicons name="add" size={20} color={colors.onCta} />
            <Text style={styles.ctaText}>Davranış kaydı ekle</Text>
          </Pressable>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={{ flex: 1 }} />
            <Info title="Davranış kaydı" text="Ne oldu, öncesinde ne vardı, sonrasında ne oldu: kısaca yaz. Davranış kaydı tanı ya da puan değildir." />
          </View>

          {children.length > 1 && (
            <ScrollView keyboardShouldPersistTaps="handled" horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 4 }}>
              <Chip label="Tümü" on={childFilter === 'all'} onPress={() => setChildFilter('all')} />
              {children.map((c) => <Chip key={c.id} label={c.name} on={childFilter === c.id} onPress={() => setChildFilter(c.id)} />)}
            </ScrollView>
          )}

          <Text style={styles.section}>Geçmiş kayıtlar</Text>
          {!events ? <ActivityIndicator color={colors.ink} style={{ marginTop: 20 }} /> : shown.length === 0 ? (
            <Text style={[styles.cap, { textAlign: 'center', marginTop: 20 }]}>Henüz kayıt yok.</Text>
          ) : shown.map((e) => {
            const to = sharedWith(e);
            return (
              <Pressable accessible={false} key={e.key} onLongPress={() => remove(e)}>
                <Card style={{ gap: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Text style={styles.h}>{formatTR(toISO(new Date(e.occurredAt)))} · {dayPartLabel[e.dayPart]}</Text>
                    <View style={{ flex: 1 }} />
                    <Text style={styles.badge}>Şiddet {e.intensity}/5</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    {e.childIds.map((id) => {
                      const c = children.find((x) => x.id === id);
                      return c ? <Avatar key={id} id={c.avatar} size={22} /> : null;
                    })}
                    <Text style={styles.cap}>{e.childIds.map(name).join(', ')}</Text>
                  </View>
                  {!!e.antecedent && <Line k="Öncesinde" v={e.antecedent} />}
                  <Line k="Ne oldu" v={e.behavior} />
                  {!!e.consequence && <Line k="Sonrasında" v={e.consequence} />}
                  {!!e.audioPath && <Voice uri={e.audioUrl} durationMs={e.durationMs} color={colors.ink} renew={() => abcAudioUrl(e.audioPath!)} />}
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 }}>
                    <Text style={[styles.cap, { flex: 1 }]}>
                      {to.length ? `🩺 Uzmana iletildi: ${to.join(', ')}` : care ? 'Yalnız ailede (uzmanla paylaşım yok)' : ''}
                    </Text>
                    <Pressable onPress={() => remove(e)} hitSlop={12} accessibilityRole="button" accessibilityLabel={`Kaydı sil: ${formatTR(toISO(new Date(e.occurredAt)))}, ${e.behavior}`}>
                      <Ionicons name="trash-outline" size={18} color={colors.muted} />
                    </Pressable>
                  </View>
                </Card>
              </Pressable>
            );
          })}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

function Line({ k, v }: { k: string; v: string }) {
  return <Text style={styles.body}><Text style={{ fontWeight: '700' }}>{k}: </Text>{v}</Text>;
}

function Chip({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" {...stateProps({ selected: on })} onPress={() => { if (!on) tick(); onPress(); }} style={[styles.chip, on && { backgroundColor: colors.sel }]}>
      <Text style={{ fontSize: 13, fontWeight: '600', color: on ? colors.onSel : colors.text }}>{label}</Text>
    </Pressable>
  );
}

/* ---------- Yeni kayıt ---------- */

const PARTS: DayPart[] = ['morning', 'noon', 'evening', 'night'];

function AbcForm({ onDone, defaultChild, links }: { onDone: () => void; defaultChild?: string; links: ClinicLink[] | null }) {
  const { children, familyId } = useStore();
  const { session } = useAuth();
  const today = todayISO();
  const yesterday = toISO(addDays(new Date(), -1));
  const [childIds, setChildIds] = useState<string[]>(defaultChild ? [defaultChild] : children.length === 1 ? [children[0].id] : []);
  const [date, setDate] = useState(today);
  const [otherDay, setOtherDay] = useState(false);
  const [part, setPart] = useState<DayPart>(() => {
    const d = new Date();
    return dayPartOf(`${d.getHours()}:${d.getMinutes()}`);
  });
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [intensity, setIntensity] = useState(3);
  const [busy, setBusy] = useState(false);
  // Hangi hedefle ilgili? (isteğe bağlı; seçilmezse "Diğer / emin değilim")

  // Sesli kayıt
  const recorder = useAudioRecorder(VOICE_PRESET);
  const rec = useAudioRecorderState(recorder, 250);
  const [recording, setRecording] = useState(false);
  const [audio, setAudio] = useState<{ uri: string; durationMs: number } | null>(null);

  const startRec = async () => {
    const webProblem = webVoiceProblem();
    if (webProblem) return Alert.alert('Ses kaydedilemiyor', webProblem);
    const perm = await requestRecordingPermissionsAsync();
    if (!perm.granted) return Alert.alert('Mikrofon izni gerekli', 'Ayarlar > Leikki > Mikrofon');
    try {
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      setRecording(true);
    } catch (e) {
      setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => {});
      Alert.alert('Kayıt başlatılamadı', errorText(e));
    }
  };
  // Kaydı bitirir ve kaydı döndürür: Kaydet, kayıt sürerken basılınca durumu beklemeden bu değeri kullanır
  const stopping = useRef<Promise<{ uri: string; durationMs: number } | null> | null>(null);
  const stopRec = () => (stopping.current ??= finishRec().finally(() => { stopping.current = null; }));
  const finishRec = async (): Promise<{ uri: string; durationMs: number } | null> => {
    const durationMs = recorder.getStatus().durationMillis;
    setRecording(false);
    try { await recorder.stop(); } finally { await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }); }
    const got = recorder.uri && durationMs > 500 ? { uri: recorder.uri, durationMs } : null;
    if (got) setAudio(got);
    return got;
  };

  const toggleChild = (id: string) => setChildIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const saving = useRef(false); // kayıt durdurulurken ikinci Kaydet yeni kayıt açmasın
  const save = async () => {
    if (saving.current || !familyId) return;
    if (!childIds.length) return Alert.alert('Hangi çocuk(lar)la ilgili olduğunu seç');
    saving.current = true;
    setBusy(true);
    try {
      let voice = audio;
      if (recording || stopping.current) { // "Kaydı bitir" henüz tamamlanmadıysa da beklenir: ses sessizce düşmesin
        const got = await stopRec().catch(() => null); // çok kısa ya da alınamayan ses de söylenir
        voice = got;
        if (!got) { Alert.alert('Ses kaydı alınamadı', 'Yazdıkların duruyor. Sesi yeniden kaydedebilir ya da Kaydet\'e basıp yalnız yazıyı kaydedebilirsin.'); return; }
      }
      if (!b.trim() && !voice) { Alert.alert('Ne olduğunu kısaca yaz ya da sesli anlat'); return; }
      await addAbc(familyId, session?.user.id, {
        childIds, date, dayPart: part, antecedent: a, behavior: b.trim() || 'Sesli kayıt', consequence: c, intensity,
        audio: voice ?? undefined,
      });
      // Asıl amaç uzmana iletmek: kime gittiğini açıkça söyle
      const nm = (id: string) => children.find((x) => x.id === id)?.name ?? '';
      if (!links) { // paylaşım okunamadı: uzmana gitti / gitmedi diye kesin konuşulmaz
        Alert.alert('Kaydedildi', 'Uzmanla paylaşım durumu şu an okunamadı; Uzmanım bölümünden bakabilirsin.');
        return onDone();
      }
      const shared = childIds.filter((id) => links.some((l) => l.childId === id));
      const experts = [...new Set(links.filter((l) => childIds.includes(l.childId)).map((l) => l.clinician || l.clinic))];
      const notShared = childIds.filter((id) => !shared.includes(id)).map(nm);
      if (experts.length) {
        Alert.alert('Uzmana iletildi', `${experts.join(', ')} kaydı görebilir (${shared.map(nm).join(', ')}).`
          + (notShared.length ? `\n\n${notShared.join(', ')} uzmanla paylaşılmadığı için kayıt yalnız ailede kaldı.` : ''));
      } else {
        Alert.alert('Kaydedildi', 'Uzmanla paylaşım olmadığı için kayıt yalnız ailede. Uzmanım bölümünden bir uzmanla paylaşırsan sonraki kayıtlar ona iletilir.');
      }
      onDone();
    } catch (e) {
      Alert.alert('Kaydedilemedi', errorText(e));
    } finally {
      saving.current = false;
      setBusy(false);
    }
  };

  const recMs = useMemo(() => rec.durationMillis ?? 0, [rec.durationMillis]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 60 }} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" automaticallyAdjustKeyboardInsets>
      <View>
        <Text style={styles.section}>Kimlerle ilgili? (birden çok seçebilirsin)</Text>
        <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap', marginTop: 8 }}>
          {children.map((x) => {
            const on = childIds.includes(x.id);
            return (
              <Pressable key={x.id} onPress={() => { tick(); toggleChild(x.id); }} accessibilityRole="button" {...stateProps({ selected: on })}
                style={{ alignItems: 'center', gap: 4, opacity: on ? 1 : 0.45 }}>
                <Avatar id={x.avatar} size={48} ring={on} />
                <Text style={{ fontSize: 11, fontWeight: '600', color: colors.text }}>{on ? '✓ ' : ''}{x.name}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>


      <View>
        <Text style={styles.section}>Ne zaman?</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <Chip label="Bugün" on={!otherDay && date === today} onPress={() => { setOtherDay(false); setDate(today); }} />
          <Chip label="Dün" on={!otherDay && date === yesterday} onPress={() => { setOtherDay(false); setDate(yesterday); }} />
          <Chip label="Başka gün" on={otherDay} onPress={() => setOtherDay(true)} />
        </View>
        {otherDay && (
          <View style={{ marginTop: 8 }}>
            <DateField mode="date" value={date} onChange={(v) => v && setDate(v)} placeholder="Gün seç" maximumDate={new Date()} />
          </View>
        )}
        <View style={styles.parts}>
          {PARTS.map((p) => (
            <Pressable key={p} onPress={() => { if (part !== p) tick(); setPart(p); }} style={[styles.part, part === p && styles.partOn]}
              accessibilityRole="button" {...stateProps({ selected: part === p })}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: part === p ? colors.onSel : colors.muted }}>{dayPartLabel[p]}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Field label="Öncesinde ne oldu?" value={a} onChange={setA} placeholder="Ör. tablet süresi bitti" />
      <Field label="Ne yaşandı?" value={b} onChange={setB} placeholder="Ör. ağladı, kapıyı çarptı" />
      <Field label="Sonrasında ne oldu?" value={c} onChange={setC} placeholder="Ör. odasına gitti, sakinleşti" />

      <View>
        <Text style={styles.section}>Sesli anlat (isteğe bağlı)</Text>
        <View style={[styles.recBox, { marginTop: 8 }]}>
          {recording ? (
            <>
              <View style={styles.recDot} />
              <Text style={{ flex: 1, color: colors.text, fontVariant: ['tabular-nums'] }}>Kaydediliyor · {mmss(recMs)}</Text>
              <Pressable accessibilityRole="button" onPress={() => { stopRec().catch((e) => Alert.alert('Ses kaydı alınamadı', errorText(e))); }} style={styles.recBtn} accessibilityLabel="Kaydı bitir">
                <Ionicons name="stop" size={18} color={colors.onInk} />
              </Pressable>
            </>
          ) : audio ? (
            <>
              <View style={{ flex: 1 }}><Voice uri={audio.uri} durationMs={audio.durationMs} color={colors.ink} /></View>
              <IconButton name="trash-outline" color={colors.danger} label="Sesli kaydı sil" onPress={() => setAudio(null)} />
            </>
          ) : (
            <>
              <Text style={{ flex: 1, color: colors.muted, fontSize: 13 }}>Yazmak yerine konuşarak da anlatabilirsin. Uzmanın dinleyebilir.</Text>
              <Pressable accessibilityRole="button" onPress={startRec} style={styles.recBtn} accessibilityLabel="Sesli kayda başla">
                <Ionicons name="mic" size={18} color={colors.onInk} />
              </Pressable>
            </>
          )}
        </View>
      </View>

      <View>
        <Text style={styles.section}>Ne kadar zordu?</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable accessibilityRole="button" {...stateProps({ selected: intensity === n })} key={n} onPress={() => { if (intensity !== n) tick(); setIntensity(n); }} accessibilityLabel={`Şiddet ${n}`}
              style={[styles.dot, intensity === n && { backgroundColor: colors.sel }]}>
              <Text style={{ fontWeight: '700', color: intensity === n ? colors.onSel : colors.text }}>{n}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={[styles.cap, { marginTop: 4 }]}>1 hafif · 5 çok zor</Text>
      </View>

      <Pressable accessibilityRole="button" needsOffscreenAlphaCompositing style={[styles.cta, busy && { opacity: 0.6 }]} disabled={busy} onPress={() => { tap(); save(); }}>
        {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={styles.ctaText}>Kaydet</Text>}
      </Pressable>
      {/* Acil durum notu kullanıcı isteğiyle kalktı (24 Kasım 2026, hukuk/50 §9); kayıt onay satırı değişmedi */}
    </ScrollView>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <View>
      <Text style={styles.section}>{label}</Text>
      <TextInput accessibilityLabel={label} value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor={colors.faint}
        style={styles.input} maxLength={400} multiline />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8 },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.text, textAlign: 'center' },
  h: { fontSize: 14, fontWeight: '700', color: colors.text },
  cap: { fontSize: 12, color: colors.muted },
  body: { fontSize: 13, color: colors.text, lineHeight: 19 },
  section: { fontSize: 13, fontWeight: '600', color: colors.muted },
  badge: { fontSize: 11, fontWeight: '700', color: colors.hard.fg, backgroundColor: colors.hard.bg, paddingHorizontal: 8, paddingVertical: 2, borderRadius: radius.pill, overflow: 'hidden' },
  chip: { minHeight: 34, paddingHorizontal: 14, paddingVertical: 6, borderRadius: radius.pill, backgroundColor: colors.card, borderWidth: 1, borderColor: 'transparent', justifyContent: 'center' },
  parts: { flexDirection: 'row', gap: 8, marginTop: 10 },
  part: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 8, borderRadius: radius.md, backgroundColor: colors.card, borderWidth: 1, borderColor: 'transparent' },
  partOn: { backgroundColor: colors.sel },
  input: { letterSpacing: 0, backgroundColor: colors.card, borderRadius: radius.sm, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: colors.text, marginTop: 6 },
  recBox: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderRadius: radius.md, padding: 12 },
  recBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  recDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.danger },
  dot: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  cta: { flexDirection: 'row', gap: 6, height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
});
