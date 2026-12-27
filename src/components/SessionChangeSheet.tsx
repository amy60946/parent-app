import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet, TextInput, Alert, ActivityIndicator } from 'react-native';
import { stateProps } from '../lib/a11y';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import Sheet from './Sheet';
import DateField from './DateField';
import FieldPair from './FieldPair';
import {
  Session, ChangeOption, requestSessionChange, cancelSessionByFamily, sessionError, whenLabel, shortDate, hhmm,
} from '../lib/sessions';
import { addDays } from '../dates';
import { istanbulDay, toIstanbul } from '../lib/istanbul';
import { track } from '../lib/track';
import { tick, tap } from '../lib/haptics';
import { useTick } from '../lib/useTick';

// "İptal / değiştir" (kullanıcının 30 Kasım listesi, Moyo Ebeveyn 5.a ve 5.a.i; ortak akislar.md 20.1).
// İki yol: yeni gün ya da saat önermek (uzmanın onayına gider, yanıt gelene kadar eski randevu geçerli) ya da doğrudan iptal
// (uzmana hemen bildirim). İkisinde de isteğe bağlı not. Önce değiştirme, en sonda kırmızı iptal; iptal bir kez sorulur.
// Kurallar sunucuda: en çok 3 farklı gün, 60 gün içinde; tam saat en az 3 saat sonra; seansa 3 saatten az kala öneri yok.
// Kullanıcı kararı (1 Aralık 2026, "Moyo Ebeveyn 5.a.i"): gün çipleri ve günün bölümü kalktı ("2. adım çok kalabalık");
// her seçenek bir gün ve bir saat menüsü (Outlook "yeni saat öner" gibi), en çok 3 seçenek.
// Benchmark (30 Kasım 2026): Outlook "Propose new time" (öneri onaylanana dek eski toplantı geçerli), Jane ve Cal.com
// (iptal penceresi sonucu söyler, neden isteğe bağlı), NN/g onay pencereleri.
const MAX_OPTIONS = 2; // kullanıcı kararı 1 Aralık 2026 (akşam): en çok 2 seçenek (sunucu 3'e kadar kabul eder)
const DAYS_LIMIT = 60; // sunucu kuralı: bugünden 60 gün ileriye kadar
const NOTE_MAX = 300;
const HOUR = 3600e3;

type Alt = { date?: string; time?: string };

export default function SessionChangeSheet({ session, onClose, onDone }: {
  session: Session | null; onClose: () => void; onDone: (message: string) => void;
}) {
  const [picked, setMode] = useState<'change' | 'cancel'>('change');
  const [alts, setAlts] = useState<Alt[]>([{}]);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const left = session ? new Date(session.startsAt).getTime() - Date.now() : 0;
  const tooLate = left < 3 * HOUR;
  const pending = session?.request?.status === 'pending';
  const canChange = !tooLate && !pending;
  useTick(session ? [new Date(session.startsAt).getTime() - 3 * HOUR] : []); // pencere açıkken 3 saat sınırı geçilirse öneri kapanır

  const mode = canChange ? picked : 'cancel';

  // Pencere her açılışta temiz başlar; öneri yapılamıyorsa doğrudan iptal seçili
  useEffect(() => {
    if (!session) return;
    setMode(canChange ? 'change' : 'cancel');
    // Saat, seansın kendi saatiyle başlar (çoğu aile aynı saati başka bir güne ister)
    setAlts([{ time: hhmm(session.startsAt) }]); setNote(''); setBusy(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id]);

  const minDay = useMemo(() => new Date(), [session?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const maxDay = useMemo(() => addDays(new Date(), DAYS_LIMIT), [session?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const setAlt = (i: number, a: Alt) => setAlts(alts.map((x, j) => (j === i ? { ...x, ...a } : x)));
  const addAlt = () => setAlts([...alts, { time: alts[alts.length - 1]?.time }]);
  const removeAlt = (i: number) => setAlts(alts.filter((_, j) => j !== i));

  const options: ChangeOption[] = alts.filter((a) => a.date && a.time).map((a) => ({ date: a.date!, time: a.time! }));
  const ready = alts.length > 0 && options.length === alts.length;

  const send = async () => {
    if (!session || !ready) return;
    if (new Date(session.startsAt).getTime() - Date.now() < 3 * HOUR) {
      setMode('cancel');
      return Alert.alert('Artık yeni saat önerilemez', 'Seansa 3 saatten az kaldı. İstersen randevuyu iptal edebilir ya da uzmanını arayabilirsin.');
    }
    // Gün kuralını sunucu İstanbul gününe göre uygular: yurt dışında cihazın günüyle aynı olmayabilir
    const sent = options.map((o) => toIstanbul(o).date);
    if (new Set(sent).size !== sent.length) {
      return Alert.alert('Her seçenek ayrı bir gün olmalı', new Set(options.map((o) => o.date)).size === options.length
        ? 'Seçtiğin saatler Türkiye saatiyle aynı güne geliyor. Birini başka bir güne çevir.' : 'Aynı günü iki kez seçtin. Birini başka bir güne çevir.');
    }
    const today = istanbulDay(0), last = istanbulDay(DAYS_LIMIT);
    if (sent.some((d) => d < today || d > last)) {
      return Alert.alert('Bu gün seçilemez', `Bugünden ${DAYS_LIMIT} gün sonrasına kadar bir gün seç.`);
    }
    if (options.some((o) => o.time && !/:(00|15|30|45)$/.test(o.time))) {
      return Alert.alert('Saat uygun değil', 'Dakikayı 00, 15, 30 veya 45 olarak seç.');
    }
    const soon = options.find((o) => o.time && new Date(`${o.date}T${o.time}:00`).getTime() < Date.now() + 3 * HOUR);
    if (soon) return Alert.alert('Bu saat çok yakın', `${shortDate(soon.date)} ${soon.time} için en az 3 saat sonrası seçilmeli.`);
    tap();
    setBusy(true);
    try {
      await requestSessionChange(session.id, options, note.trim() || undefined);
      track('session.change_request', { n: options.length, has_time: options.some((o) => !!o.time) });
      onDone('Önerin uzmanına gitti. Yanıt gelene kadar randevu eski saatinde geçerli.');
    } catch (e) {
      setBusy(false);
      Alert.alert('Gönderilemedi', sessionError(e));
    }
  };

  const cancel = () => {
    if (!session) return;
    Alert.alert('Randevu iptal edilsin mi?', `${whenLabel(session.startsAt)} · ${session.kindLabel}\nUzmanına hemen haber verilir.`, [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Randevuyu iptal et', style: 'destructive', onPress: async () => {
        setBusy(true);
        try {
          await cancelSessionByFamily(session.id, note.trim() || undefined);
          track('session.family_cancel');
          onDone('Randevu iptal edildi. Uzmanına haber verildi.');
        } catch (e) {
          setBusy(false);
          Alert.alert('İptal edilemedi', sessionError(e));
        }
      } },
    ]);
  };

  const footer = (
    <View style={{ paddingTop: 12, gap: 8 }}>
      {mode === 'change' ? (
        <Pressable onPress={send} disabled={!ready || busy} style={[styles.btn, (!ready || busy) && styles.btnOff]} accessibilityRole="button"
          {...stateProps({ disabled: !ready || busy })}>
          {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={styles.btnText}>Öneriyi uzmanıma gönder</Text>}
        </Pressable>
      ) : (
        <Pressable needsOffscreenAlphaCompositing onPress={cancel} disabled={busy} style={[styles.btn, styles.btnDanger, busy && { opacity: 0.6 }]} accessibilityRole="button">
          {busy ? <ActivityIndicator color={colors.danger} /> : <Text style={[styles.btnText, { color: colors.danger }]}>Randevuyu iptal et</Text>}
        </Pressable>
      )}
    </View>
  );

  return (
    <Sheet visible={!!session} title="İptal / değiştir" onClose={onClose} footer={footer}>
      {session && (
        <View style={{ gap: 12 }}>
          <Text style={styles.cap}>{whenLabel(session.startsAt)} · {session.kindLabel}</Text>
          {tooLate ? (
            <Note text="Seansa 3 saatten az kaldı; yeni saat önerilemez. İstersen randevuyu iptal edebilir ya da uzmanını arayabilirsin." />
          ) : pending ? (
            <Note text="Uzmanında bekleyen bir önerin var. Yeni öneri için önce onu kartta geri al; iptal her zaman yapılabilir." />
          ) : left < 24 * HOUR ? (
            <Note text="Seansa 24 saatten az kaldı; uzmanın önerini zamanında görmeyebilir." />
          ) : null}

          <Choice on={mode === 'change'} disabled={!canChange} onPress={() => setMode('change')}
            title="Yeni gün ve saat öner" text="Uzmanının onayıyla kesinleşir." />
          {mode === 'change' && canChange && (
            <View style={{ gap: 8 }}>
              <Text style={styles.h}>Önerilen gün ve saat</Text>
              {alts.map((a, i) => (
                <FieldPair key={i} secondStyle={{ width: 104 }}
                  first={(onOpenChange) => (
                    <DateField compact mode="date" value={a.date} onChange={(v) => setAlt(i, { date: v })} placeholder="Gün seç"
                      minimumDate={minDay} maximumDate={maxDay} bg={colors.inset} onOpenChange={onOpenChange} />
                  )}
                  second={(onOpenChange) => (
                    <DateField compact mode="time" value={a.time} onChange={(v) => setAlt(i, { time: v })} placeholder="Saat" minuteInterval={15}
                      bg={colors.inset} onOpenChange={onOpenChange} />
                  )}>
                  {i > 0 ? (
                    <Pressable onPress={() => removeAlt(i)} hitSlop={10} style={styles.altX} accessibilityRole="button" accessibilityLabel={`${i + 1}. seçeneği kaldır`}>
                      <Ionicons name="close" size={18} color={colors.muted} />
                    </Pressable>
                  ) : alts.length > 1 ? <View style={styles.altX} /> : null}
                </FieldPair>
              ))}
              {alts.length < MAX_OPTIONS && (
                <Pressable onPress={addAlt} hitSlop={8} style={styles.addAlt} accessibilityRole="button">
                  <Ionicons name="add" size={16} color={colors.link} />
                  <Text style={styles.addAltText}>Seçenek ekle</Text>
                </Pressable>
              )}
            </View>
          )}

          <TextInput value={note} onChangeText={(t) => setNote(t.slice(0, NOTE_MAX))} multiline style={styles.input}
            placeholder="Kısa not (isteğe bağlı): ör. o gün okulda gezi var" placeholderTextColor={colors.muted} accessibilityLabel="Kısa not" />

          {/* Ortası güncellemek, altı iptal için (kullanıcı kararı 1 Aralık 2026, akşam): göz ikisini hemen ayırsın diye ayraç ve boşluk */}
          <View style={styles.split} />
          <Choice on={mode === 'cancel'} danger onPress={() => setMode('cancel')}
            title="Randevuyu iptal et" text="Hemen iptal olur, uzmanına bildirilir." />
        </View>
      )}
    </Sheet>
  );
}

function Note({ text }: { text: string }) {
  return (
    <View style={styles.note}>
      <Ionicons name="information-circle-outline" size={18} color={colors.amber} />
      <Text style={[styles.cap, { flex: 1, color: colors.amber }]}>{text}</Text>
    </View>
  );
}

function Choice({ on, disabled, danger, onPress, title, text }: {
  on: boolean; disabled?: boolean; danger?: boolean; onPress: () => void; title: string; text: string;
}) {
  return (
    <Pressable needsOffscreenAlphaCompositing onPress={() => { if (!on) tick(); onPress(); }} disabled={disabled} style={[styles.choice, on && styles.choiceOn, disabled && { opacity: 0.45 }]}
      accessibilityRole="radio" {...stateProps({ checked: on, disabled: !!disabled })}>
      <View style={[styles.dot, on && styles.dotOn]}>{on && <View style={styles.dotIn} />}</View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.choiceTitle, danger && { color: colors.danger }]}>{title}</Text>
        <Text style={styles.cap}>{text}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cap: { fontSize: 12, lineHeight: 17, color: colors.muted },
  h: { fontSize: 13, fontWeight: '700', color: colors.text },
  note: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', backgroundColor: colors.amberBg, borderRadius: radius.sm, padding: 10 },
  choice: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', borderWidth: 1.5, borderColor: 'transparent', backgroundColor: colors.inset, borderRadius: radius.md, padding: 12 },
  choiceOn: { backgroundColor: colors.selSoft },
  choiceTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  dot: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  dotOn: { borderColor: colors.sel },
  dotIn: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.sel },
  split: { height: StyleSheet.hairlineWidth, backgroundColor: colors.line, marginTop: 12, marginBottom: 4 },
  altX: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  addAlt: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', paddingVertical: 6 },
  addAltText: { fontSize: 14, fontWeight: '700', color: colors.link },
  input: { minHeight: 70, borderRadius: radius.sm, borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.inset, padding: 12, fontSize: 15, color: colors.text, textAlignVertical: 'top' },
  btn: { height: 48, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  btnOff: { opacity: 0.45 },
  btnDanger: { backgroundColor: colors.dangerBg },
  btnText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
});
