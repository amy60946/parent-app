import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet, TextInput, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import Sheet from './Sheet';
import DateField from './DateField';
import {
  Session, DayPart, ChangeOption, PART_LABEL, requestSessionChange, cancelSessionByFamily, sessionError, whenLabel, shortDate,
} from '../lib/sessions';
import { addDays, toISO } from '../dates';
import { track } from '../lib/track';

// "İptal / değiştir" (kullanıcının 30 Kasım listesi, Moyo Ebeveyn 5.a ve 5.a.i; ortak akislar.md 20.1).
// İki yol: yeni gün ya da saat önermek (uzmanın onayına gider, yanıt gelene kadar eski randevu geçerli) ya da doğrudan iptal
// (uzmana hemen bildirim). İkisinde de isteğe bağlı not. Önce değiştirme, en sonda kırmızı iptal; iptal bir kez sorulur.
// Kurallar sunucuda: en çok 3 farklı gün, 60 gün içinde; tam saat en az 3 saat sonra; seansa 3 saatten az kala öneri yok.
// Benchmark (30 Kasım 2026): Outlook "Propose new time" (öneri onaylanana dek eski toplantı geçerli), Jane ve Cal.com
// (iptal penceresi sonucu söyler, neden isteğe bağlı), NN/g onay pencereleri.
const DAYS_AHEAD = 14; // gün çipleri: bugünden itibaren iki hafta (sunucu 60 güne kadar kabul eder)
const MAX_DAYS = 3;
const NOTE_MAX = 300;
const PARTS: DayPart[] = ['morning', 'afternoon', 'evening'];
const HOUR = 3600e3;

type Pick = { part?: DayPart; time?: string; exact?: boolean };
// Gün çipi: "Pzt 8 Ara" (ay adı kısaltılır)
const chipLabel = (d: string) => shortDate(d).replace(/ (\S+)$/, (_m, ay: string) => ` ${ay.slice(0, 3)}`);

export default function SessionChangeSheet({ session, onClose, onDone }: {
  session: Session | null; onClose: () => void; onDone: (message: string) => void;
}) {
  const [mode, setMode] = useState<'change' | 'cancel'>('change');
  const [picks, setPicks] = useState<Record<string, Pick>>({});
  const [order, setOrder] = useState<string[]>([]); // seçilen günler, seçiliş sırasıyla
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const left = session ? new Date(session.startsAt).getTime() - Date.now() : 0;
  const tooLate = left < 3 * HOUR;
  const pending = session?.request?.status === 'pending';
  const canChange = !tooLate && !pending;

  // Pencere her açılışta temiz başlar; öneri yapılamıyorsa doğrudan iptal seçili
  useEffect(() => {
    if (!session) return;
    setMode(canChange ? 'change' : 'cancel');
    setPicks({}); setOrder([]); setNote(''); setBusy(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id]);

  const days = useMemo(() => {
    const today = new Date();
    return Array.from({ length: DAYS_AHEAD }, (_, i) => toISO(addDays(today, i)));
  }, [session?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleDay = (d: string) => {
    if (order.includes(d)) {
      setOrder(order.filter((x) => x !== d));
      setPicks(({ [d]: _, ...rest }) => rest);
      return;
    }
    if (order.length >= MAX_DAYS) return Alert.alert(`En çok ${MAX_DAYS} gün seçebilirsin`, 'Birini kaldırıp başka bir gün seç.');
    setOrder([...order, d]);
    setPicks({ ...picks, [d]: {} });
  };
  const setPick = (d: string, p: Pick) => setPicks({ ...picks, [d]: p });

  const options: ChangeOption[] = order
    .map((d) => ({ d, p: picks[d] ?? {} }))
    .filter(({ p }) => (p.exact ? !!p.time : !!p.part))
    .map(({ d, p }) => (p.exact ? { date: d, time: p.time } : { date: d, part: p.part }));
  const ready = order.length > 0 && options.length === order.length;

  const send = async () => {
    if (!session || !ready) return;
    const soon = options.find((o) => o.time && new Date(`${o.date}T${o.time}:00`).getTime() < Date.now() + 3 * HOUR);
    if (soon) return Alert.alert('Bu saat çok yakın', `${shortDate(soon.date)} ${soon.time} için en az 3 saat sonrası seçilmeli.`);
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
          accessibilityState={{ disabled: !ready || busy }}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Öneriyi uzmanıma gönder</Text>}
        </Pressable>
      ) : (
        <Pressable onPress={cancel} disabled={busy} style={[styles.btn, styles.btnDanger, busy && { opacity: 0.6 }]} accessibilityRole="button">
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
            title="Yeni gün ya da saat öner" text="Uzmanın onaylarsa randevu güncellenir." />
          {mode === 'change' && canChange && (
            <View style={{ gap: 10 }}>
              <Text style={styles.h}>Hangi günler uyar? <Text style={styles.cap}>(en çok {MAX_DAYS})</Text></Text>
              <View style={styles.chips}>
                {days.map((d) => {
                  const on = order.includes(d);
                  return (
                    <Pressable key={d} onPress={() => toggleDay(d)} style={[styles.chip, on && styles.chipOn]} accessibilityRole="button"
                      accessibilityState={{ selected: on }}>
                      <Text style={[styles.chipText, on && { color: '#fff' }]}>{chipLabel(d)}</Text>
                    </Pressable>
                  );
                })}
              </View>
              {order.map((d) => {
                const p = picks[d] ?? {};
                return (
                  <View key={d} style={styles.day}>
                    <Text style={styles.dayTitle}>{shortDate(d)}</Text>
                    <View style={styles.chips}>
                      {PARTS.map((part) => {
                        const on = !p.exact && p.part === part;
                        return (
                          <Pressable key={part} onPress={() => setPick(d, { part })} style={[styles.chip, on && styles.chipOn]} accessibilityRole="button"
                            accessibilityState={{ selected: on }}>
                            <Text style={[styles.chipText, on && { color: '#fff' }]}>{PART_LABEL[part]}</Text>
                          </Pressable>
                        );
                      })}
                      <Pressable onPress={() => setPick(d, { exact: true, time: p.time })} style={[styles.chip, p.exact && styles.chipOn]} accessibilityRole="button"
                        accessibilityState={{ selected: !!p.exact }}>
                        <Text style={[styles.chipText, p.exact && { color: '#fff' }]}>Saat seç</Text>
                      </Pressable>
                    </View>
                    {p.exact && <DateField mode="time" value={p.time} onChange={(v) => setPick(d, { exact: true, time: v })} placeholder="Saat (ör. 16:00)" />}
                  </View>
                );
              })}
              <Text style={styles.cap}>Yanıt gelene kadar randevu eski saatinde geçerli. 48 saat içinde yanıt gelmezse öneri düşer.</Text>
            </View>
          )}

          <Choice on={mode === 'cancel'} danger onPress={() => setMode('cancel')}
            title="Randevuyu iptal et" text="Randevu hemen iptal olur, uzmanına bildirim gider." />

          <TextInput value={note} onChangeText={(t) => setNote(t.slice(0, NOTE_MAX))} multiline style={styles.input}
            placeholder="Kısa not (isteğe bağlı): ör. o gün okulda gezi var" placeholderTextColor={colors.muted} accessibilityLabel="Kısa not" />
        </View>
      )}
    </Sheet>
  );
}

function Note({ text }: { text: string }) {
  return (
    <View style={styles.note}>
      <Ionicons name="information-circle-outline" size={18} color="#7A5400" />
      <Text style={[styles.cap, { flex: 1, color: '#7A5400' }]}>{text}</Text>
    </View>
  );
}

function Choice({ on, disabled, danger, onPress, title, text }: {
  on: boolean; disabled?: boolean; danger?: boolean; onPress: () => void; title: string; text: string;
}) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={[styles.choice, on && styles.choiceOn, disabled && { opacity: 0.45 }]}
      accessibilityRole="radio" accessibilityState={{ checked: on, disabled: !!disabled }}>
      <View style={[styles.dot, on && styles.dotOn]}>{on && <View style={styles.dotIn} />}</View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.choiceTitle, danger && { color: colors.danger }]}>{title}</Text>
        <Text style={styles.cap}>{text}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cap: { fontSize: 12, lineHeight: 17, color: '#5F6678' },
  h: { fontSize: 13, fontWeight: '700', color: colors.navy },
  note: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', backgroundColor: '#FFF3D6', borderRadius: radius.sm, padding: 10 },
  choice: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', borderWidth: 1.5, borderColor: colors.line, borderRadius: radius.md, padding: 12 },
  choiceOn: { borderColor: colors.navy, backgroundColor: '#F7F8FC' },
  choiceTitle: { fontSize: 15, fontWeight: '700', color: colors.navy },
  dot: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  dotOn: { borderColor: colors.navy },
  dotIn: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.navy },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { height: 34, paddingHorizontal: 11, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  chipOn: { backgroundColor: colors.navy, borderColor: colors.navy },
  chipText: { fontSize: 13, fontWeight: '600', color: colors.navy },
  day: { gap: 8, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line, paddingTop: 10 },
  dayTitle: { fontSize: 14, fontWeight: '700', color: colors.navy },
  input: { minHeight: 70, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.line, padding: 12, fontSize: 15, color: colors.navy, textAlignVertical: 'top' },
  btn: { height: 48, borderRadius: radius.md, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  btnOff: { backgroundColor: colors.faint },
  btnDanger: { backgroundColor: '#FDE7EA' },
  btnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
