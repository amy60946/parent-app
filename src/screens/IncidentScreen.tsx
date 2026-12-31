import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import { IconButton } from '../components/ui';
import DateField from '../components/DateField';
import FieldPair from '../components/FieldPair';
import { Bar, Field, Footer, Radio, Scale, s as p } from '../components/FormParts';
import { type IncidentInput, OTHER_CHOICE, RESPONSES, incidentError, knownIncidents, noneError, reportIncident, reportable, sentIncident, useBehaviorDays, useIncidents,
  useTargetBehaviorsState } from '../lib/incidents';
import { changedMeanwhile, choiceOk, countProblem, maybeSaved, minutesLabel, minutesProblem } from '../lib/incidentForm';
import IncidentList from '../components/IncidentList';
import Sheet from '../components/Sheet';
import { fromISO, todayISO } from '../dates';
import { track } from '../lib/track';
import { tick, tap } from '../lib/haptics';
import LoadFailed from '../components/LoadFailed';

// Davranış olayı bildir (ortak akislar.md 24 adım 2; rakibin aile uygulamasına sadık, ClinicApp behaviors/IncidentPreview.tsx ile aynı):
// 1 "Hangi davranış oldu?" (uzmanın hedef davranışları + Hiçbiri) → 2 kayıt türüne göre ayrıntı (sıklık: tarih + kaç kez; ABC: tarih +
// önce + sonra; süre: tarih + ne kadar; Hiçbiri: ne oldu + hepsi) → 3 "Hangi stratejiyi denedin?" + çocuğun tepkisi (1 Kötü … 5 Çok iyi;
// ebeveynin gözlemi, puan değil) → Gönder (family_incident_report) → teşekkür. Mevcut "Davranış kaydı" (Abc) ile birleştirilmedi.
// Birden çok çocuk uzmanla paylaşılmışsa 1. adımın üstünde çocuk seçilir. `clinicId` verilirse yalnız o uzmanın paylaşımları.
// Rapor Aşama 2 (2 Aralık 2026; ortak akislar.md 24 adım 6): uzman tetikleyici / sonuç listesi yazdıysa ABC'de önce ve sonra
// çiplerle seçilir, "Diğer" seçilince serbest metin; liste boşsa bugünkü serbest metin.
// Birden çok kayıt türü (23 Kasım, tamamlandı 28 Aralık 2026): seçili her türün alanı sorulur; sayı birden büyükse süre tek olay içindir.
// Uzman form açıkken davranışı kaldırır ya da istediği bilgiyi değiştirirse form takılmaz, ilgili adıma döner. "Bildirilen olaylar" son 30 gün.
type Step = 'pick' | 'details' | 'strategy' | 'thanks';
const NONE = '__none__';
const hhmm = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

export default function IncidentScreen({ navigation, route }: any) {
  // Önce eldeki liste (ekran beklemeden açılır), arkada yenileme ("Moyo Mercek: G2")
  const { list: all, refreshing, failed, reload } = useTargetBehaviorsState();
  const links = useMemo(() => reportable(all).filter((l) => !route.params?.clinicId || l.clinicId === route.params.clinicId), [all, route.params?.clinicId]);
  const [linkId, setLinkId] = useState<string | null>(route.params?.linkId ?? null);
  const link = links.find((l) => l.linkId === linkId) ?? (!linkId && links.length === 1 ? links[0] : undefined);
  useEffect(() => { if (!linkId && links.length === 1) setLinkId(links[0].linkId); }, [links, linkId]);

  const [step, setStep] = useState<Step>('pick');
  const [pick, setPick] = useState<string | null>(route.params?.behaviorId ?? null); // ana ekrandaki karttan gelince seçili
  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState(hhmm(new Date()));
  const [f, setF] = useState({ name: '', count: '', minutes: '', before: '', after: '', tried: '' });
  const [ac, setAc] = useState<string | null>(null); // öncül seçimi (uzmanın listesi + Diğer)
  const [cc, setCc] = useState<string | null>(null); // sonuç seçimi
  const [strategy, setStrategy] = useState<string | null>(null);
  const [response, setResponse] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState(''); // uzman form açıkken bir şey değiştirdiyse adımın üstünde kısa açıklama
  const [history, setHistory] = useState(false);
  const past = useIncidents(links.length > 0);
  const tried = useRef<{ input: IncidentInput; known: Set<string> } | null>(null); // yanıtı gelmeyen son gönderim
  const set = (k: keyof typeof f) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  const reset = () => {
    setPick(null); setDate(todayISO()); setTime(hhmm(new Date())); setF({ name: '', count: '', minutes: '', before: '', after: '', tried: '' });
    setAc(null); setCc(null); setStrategy(null); setResponse(null); setStep('pick'); setNote(''); tried.current = null;
  };
  const close = () => navigation.goBack();
  // "Bugün olmadı" kısa yolu (rapor Aşama 2 adım 7): seçili hedef davranış bugün hiç olmadıysa form doldurulmadan işaretlenir.
  // Sunucuda yoksa (days null) ya da bugün zaten işaret / olay varsa görünmez.
  const none = useBehaviorDays(links.length > 0);
  const [noneBusy, setNoneBusy] = useState(false);
  const markNone = async (behaviorId: string, title: string) => {
    if (!link || noneBusy) return;
    setNoneBusy(true);
    try {
      await none.mark(link.linkId, behaviorId, todayISO(), true);
      track('behavior.none', { on: true, today: true, from: 'form' });
      Alert.alert('Kaydedildi', `"${title}" bugün olmadı diye işaretlendi.`); // kart ekranda görünmüyor olabilir: onay burada
      close();
    } catch (e) { Alert.alert('Kaydedilemedi', noneError(e)); } finally { setNoneBusy(false); }
  };
  const home = () => navigation.popTo('Tabs', { screen: 'Ben' });

  const b = link?.behaviors.find((x) => x.id === pick);
  // İlk çizimde önbellek görünebilir. Odak yenilemesi başladıktan sonra bir kez ilerle.
  const [opening, setOpening] = useState<boolean | null>(route.params?.fromNotification ? null : false);
  useEffect(() => { if (route.params?.fromNotification) setOpening(true); }, []);
  useEffect(() => {
    if (!opening || refreshing || all === undefined || failed) return;
    setOpening(false);
    if (b) setStep('details');
  }, [opening, all, refreshing, failed, b]);
  const other = pick === NONE;
  const at = (() => { const d = fromISO(date); const [h, m] = time.split(':').map(Number); d.setHours(h || 0, m || 0, 0, 0); return d; })();
  const dateErr = at.getTime() > Date.now() + 5 * 60e3 ? 'Olay zamanı ileri olamaz.'
    : at.getTime() < Date.now() - 30 * 864e5 ? 'En çok 30 gün öncesinin olayı bildirilebilir.' : '';
  // Sunucudaki kurallar (family_incident_report): seçili HER tür için alan zorunlu: sıklıkta sayı ≥ 1, ABC'de önce + sonra,
  // sürede dakika; diğer olayda davranışın adı. Uzman birden çok tür seçebilir (23 Kasım 2026).
  const has = (t: 'frequency' | 'abc' | 'duration') => !!b?.logTypes.includes(t);
  const aList = b?.antecedentOptions ?? [], cList = b?.consequenceOptions ?? [];
  // Sunucu kuralı: her biri için "Diğer" dışında bir seçim ya da serbest metin yeter (abc_required)
  const abOk = (list: string[], choice: string | null, text: string) => choiceOk(list, choice, text, OTHER_CHOICE);
  const countErr = other || has('frequency') ? countProblem(f.count) : '', minutesErr = other || has('duration') ? minutesProblem(f.minutes) : '';
  const detailsOk = !dateErr && !countErr && !minutesErr && (other ? !!f.name.trim()
    : !!b && (!has('frequency') || f.count !== '')
      && (!has('abc') || (abOk(aList, ac, f.before) && abOk(cList, cc, f.after)))
      && (!has('duration') || f.minutes !== ''));
  const strategyOk = detailsOk && (other || strategy === NONE || (!!strategy && !!b?.strategies.includes(strategy))) && response !== null;
  // Seçili davranış listede yok (uzman kaldırdı ya da kaydı kapattı; bildirimden ya da karttan gelince de olabilir): boş adımda kalınmaz
  const lost = opening !== null && !!pick && (!link || (!other && !b)) && !refreshing && all !== undefined && !failed;
  useEffect(() => { if (lost && step !== 'thanks') { reset(); setNote('Uzmanın bu davranışı listeden kaldırmış. Olan davranışı aşağıdan seç.'); } }, [lost]);

  const sent = () => { tried.current = null; past.reload(); setStep('thanks'); };
  const send = async () => {
    if (!link) return;
    setBusy(true);
    setNote('');
    let input: IncidentInput | null = null;
    try {
      const num = (v: string) => (v === '' ? undefined : Number(v));
      // Listeden seçimde serbest metin gitmez; "Diğer"de yazılan metin gider
      const textOf = (list: string[], choice: string | null, text: string) => (list.length && choice !== OTHER_CHOICE ? '' : text.trim());
      input = other ? {
        linkId: link.linkId, occurredAt: at.toISOString(), otherBehavior: f.name.trim(), count: num(f.count), durationMin: num(f.minutes),
        antecedent: f.before.trim(), consequence: f.after.trim(), strategy: f.tried.trim(), response: response ?? undefined,
      } : {
        linkId: link.linkId, behaviorId: b!.id, occurredAt: at.toISOString(),
        count: has('frequency') ? num(f.count) : undefined, durationMin: has('duration') ? num(f.minutes) : undefined,
        antecedent: has('abc') ? textOf(aList, ac, f.before) : '', consequence: has('abc') ? textOf(cList, cc, f.after) : '',
        antecedentChoice: has('abc') && aList.length && ac ? ac : undefined, consequenceChoice: has('abc') && cList.length && cc ? cc : undefined,
        strategy: strategy && strategy !== NONE ? strategy : '', response: response ?? undefined,
      };
      // Önceki deneme yanıtsız kaldıysa kayıt sunucuya ulaşmış olabilir: ikinci kez göndermeden önce bakılır
      const before = tried.current;
      if (before && await sentIncident(before.input, before.known)) {
        if (JSON.stringify(before.input) !== JSON.stringify(input)) Alert.alert('Olay daha önce ulaşmış', 'İlk gönderdiğin hâli uzmanında görünüyor. Sonradan yaptığın değişiklik eklenmedi.');
        sent();
        return;
      }
      const known = knownIncidents();
      tried.current = { input, known };
      await reportIncident(input);
      track('incident.report', { type: other ? 'other' : b!.logTypes.join('+'), strategy: other ? !!f.tried.trim() : strategy !== NONE,
        ...(!other && has('abc') && (aList.length || cList.length) ? { choice: true } : {}) });
      if (!other) none.reload(); // "Başka bir olay bildir"de "Bugün olmadı" kısa yolu güncel olsun
      sent();
    } catch (e) {
      const m = (e as Error | undefined)?.message ?? '';
      const changed = changedMeanwhile(m);
      if (!maybeSaved(m)) tried.current = null;
      if (changed) {
        reload();
        if (changed === 'behavior') { reset(); setNote('Uzmanın bu davranışı listeden kaldırmış. Olan davranışı aşağıdan seç.'); }
        else { setStep('details'); setNote('Uzmanın bu davranış için istediği bilgileri değiştirmiş. Boş kalan yeri doldurup yeniden gönder.'); }
      } else Alert.alert('Gönderilemedi', incidentError(e));
    } finally { setBusy(false); }
  };

  // Bildirimden gelindiyse (yeni eklenen hedef davranış) eldeki liste o paylaşımı ya da davranışı henüz içermeyebilir:
  // "davranış yok" demeden önce süren yenileme beklenir
  const wanted = route.params?.behaviorId ?? null;
  const awaited = refreshing && (!links.length || (!!wanted && !links.some((l) => l.behaviors.some((x) => x.id === wanted))));
  if (all === undefined || awaited || (opening !== false && !failed)) {
    return <SafeAreaView style={styles.safe}><ActivityIndicator color={colors.ink} style={{ marginTop: 60 }} /></SafeAreaView>;
  }
  if (!links.length) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.top}><View style={{ flex: 1 }} /><IconButton name="close" label="Kapat" onPress={close} /></View>
        {failed ? <LoadFailed onRetry={reload} /> : <Text style={[p.p, { textAlign: 'center', padding: 24 }]}>Uzmanın henüz bildirilecek bir davranış eklemedi.</Text>}
      </SafeAreaView>
    );
  }

  if (step === 'thanks') {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 12, flexGrow: 1, justifyContent: 'center' }}>
          <View style={p.intro}>
            <Ionicons name="checkmark-circle-outline" size={36} color={colors.easy.fg} />
            <Text style={[p.h, { textAlign: 'center' }]}>Bu olayı kaydettiğin için teşekkürler</Text>
            <Text style={[p.p, { textAlign: 'center' }]}>Düzenli kayıt, uzmanının davranışın ne zaman ve neden olduğunu görmesine ve birlikte en işe yarayan stratejiyi bulmanıza yardım eder.</Text>
          </View>
          <Pressable onPress={reset} style={styles.primary} accessibilityRole="button"><Text style={styles.primaryText}>Başka bir olay bildir</Text></Pressable>
          <Pressable onPress={home} style={styles.ghost} accessibilityRole="button"><Text style={styles.ghostText}>Ana sayfaya dön</Text></Pressable>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const n = step === 'pick' ? 1 : step === 'details' ? 2 : 3;
  let content: React.ReactNode = null;
  let footer: React.ReactNode = null;
  if (step === 'pick') {
    content = (
      <>
        {(links.length > 1 || !link) && (
          <View style={{ gap: 8 }}>
            <Text style={p.label}>Hangi çocuğun?</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {links.map((l) => {
                const on = link?.linkId === l.linkId;
                return (
                  <Pressable key={l.linkId} onPress={() => { if (on) return; tick(); reset(); setLinkId(l.linkId); }} style={[styles.chip, on && styles.chipOn]}
                    accessibilityRole="radio" {...stateProps({ selected: on }, 'radio')}>
                    <Text style={[styles.chipText, on && { color: colors.onSel }]}>{l.childName || 'Çocuk'}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}
        {link && (
          <>
            {!!note && <Text style={p.p} accessibilityLiveRegion="polite">{note}</Text>}
            <Text style={p.h}>Hangi davranış oldu?</Text>
            {[...link.behaviors.map((x) => ({ id: x.id, title: x.title })), { id: NONE, title: 'Hiçbiri' }].map((o) => (
              <Radio key={o.id} label={o.title} on={pick === o.id} onPress={() => { if (pick === o.id) return; reset(); setPick(o.id); }} />
            ))}
            {!!b && !!none.days && !none.days[b.id]?.[todayISO()] && (
              <View style={styles.noneRow}>
                <Text style={styles.noneText}>Bugün hiç olmadıysa:</Text>
                <Pressable onPress={() => { tap(); markNone(b.id, b.title); }} disabled={noneBusy} hitSlop={12} accessibilityRole="button"
                  accessibilityHint="Olay bildirmeden, bu davranışın bugün hiç olmadığını kaydeder">
                  {noneBusy ? <ActivityIndicator color={colors.ink} /> : <Text style={styles.noneLink}>"Bugün olmadı" diye işaretle</Text>}
                </Pressable>
              </View>
            )}
            <Pressable onPress={() => setHistory(true)} hitSlop={8} style={{ alignSelf: 'flex-start', marginTop: 12 }} accessibilityRole="button">
              <Text style={styles.noneLink}>Bildirilen olaylar</Text>
            </Pressable>
            <Sheet visible={history} title="Bildirilen olaylar" onClose={() => setHistory(false)}>
              <Text style={p.tiny}>{link.childName ? `${link.childName} için son 30 gün` : 'Son 30 gün'}</Text>
              <IncidentList rows={past.data?.filter((x) => x.childId === link.childId)} error={past.error} onRetry={past.reload} empty="Son 30 günde bildirilmiş olay yok." />
            </Sheet>
          </>
        )}
      </>
    );
    footer = <Footer back="Vazgeç" onBack={close} next="İleri" disabled={!link || !(other || b)} onNext={() => { setNote(''); setStep('details'); }} />;
  } else if (step === 'details') {
    const when = (
      <View style={{ gap: 6 }}>
        <Text style={p.label}>Olay tarihi</Text>
        <FieldPair firstStyle={{ flex: 3 }} secondStyle={{ flex: 2 }}
          first={(open) => <DateField mode="date" value={date} onChange={(v) => v && setDate(v)} placeholder="Gün seç" maximumDate={new Date()} onOpenChange={open} />}
          second={(open) => <DateField mode="time" value={time} onChange={(v) => v && setTime(v)} placeholder="Saat" onOpenChange={open} />} />
        {!!dateErr && <Text style={[p.tiny, { color: colors.danger }]}>{dateErr}</Text>}
      </View>
    );
    const beforeText = <Field label="Bu olaydan önce ne oldu?" value={f.before} onChange={set('before')} placeholder="ör. Televizyonu kapatması istendi" multiline max={500} />;
    const afterText = <Field label="Bu olaydan sonra ne oldu?" value={f.after} onChange={set('after')} placeholder="ör. Bağırdı, bir ayrıcalık kaldırıldı" multiline max={500} />;
    const before = !other && aList.length
      ? <Choices label="Bu olaydan önce ne oldu?" list={aList} value={ac} onChange={setAc} text={f.before} onText={set('before')} placeholder="ör. Televizyonu kapatması istendi" />
      : beforeText;
    const after = !other && cList.length
      ? <Choices label="Bu olaydan sonra ne oldu?" list={cList} value={cc} onChange={setCc} text={f.after} onText={set('after')} placeholder="ör. Bağırdı, bir ayrıcalık kaldırıldı" />
      : afterText;
    const under = (text: string) => !!text && <Text style={[p.tiny, { color: colors.danger }]} accessibilityLiveRegion="polite">{text}</Text>;
    const minutes = <View style={{ gap: 6 }}><Field label={minutesLabel(f.count, other || has('frequency'))} value={f.minutes} onChange={set('minutes')} placeholder="0" numeric />{under(minutesErr)}</View>;
    const count = <View style={{ gap: 6 }}><Field label="Kaç kez oldu?" value={f.count} onChange={set('count')} placeholder="0" numeric />{under(countErr)}</View>;
    content = (
      <>
        <Text style={p.tiny}>{other ? 'Diğer olay' : b?.title}</Text>
        {!!note && <Text style={p.p} accessibilityLiveRegion="polite">{note}</Text>}
        {other ? (
          <>
            <Field label="Ne oldu?" value={f.name} onChange={set('name')} placeholder="Davranışın adı" max={120} />
            {when}{before}{after}{count}{minutes}
          </>
        ) : <>{when}{has('frequency') && count}{has('duration') && minutes}{has('abc') && <>{before}{after}</>}</>}
      </>
    );
    footer = <Footer back="Geri" onBack={() => setStep('pick')} next="İleri" disabled={!detailsOk} onNext={() => setStep('strategy')} />;
  } else {
    content = (
      <>
        <Text style={p.h}>Hangi stratejiyi denedin?</Text>
        {other ? (
          <Field label="Ne denedin?" value={f.tried} onChange={set('tried')} placeholder="ör. Sakin bir köşeye geçtik" multiline max={200} />
        ) : (
          [...(b?.strategies ?? []), NONE].map((x, i) => (
            <Radio key={`${i}:${x}`} label={x === NONE ? 'Hiçbiri' : x} on={strategy === x} onPress={() => setStrategy(x)} />
          ))
        )}
        <Text style={[p.h, { marginTop: 10 }]}>Çocuğun bu uygulamaya ne kadar iyi tepki verdi?</Text>
        <Scale value={response} onChange={setResponse} low="Kötü" high="Çok iyi" labels={RESPONSES.map((r) => r.label)} />
      </>
    );
    footer = <Footer back="Geri" onBack={() => setStep('details')} next="Gönder" disabled={!strategyOk} busy={busy} onNext={send} />;
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: 20, paddingTop: 8, gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text style={[p.h, { flexShrink: 1 }]} accessibilityRole="header">Davranış olayı bildir</Text>
          <View style={{ flexGrow: 1 }} />
          <Text style={[p.tiny, { flexShrink: 0 }]}>{n} / 3</Text>
          <IconButton name="close" label="Kapat" onPress={close} />
        </View>
        <Bar pct={(n / 3) * 100} tone={colors.progress} />
        {!!link?.childName && <Text style={[p.tiny, { fontSize: 13, fontWeight: '600', color: colors.text }]}>{link.childName} için</Text>}
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView resetKey={step} contentContainerStyle={{ padding: 20, gap: 12, flexGrow: 1 }} keyboardShouldPersistTaps="handled">{content}</ScrollView>
        {/* Ortak Footer 14 pt içeride; düğmeler sayfa içeriğiyle (20) aynı hizada olsun */}
        <View style={{ paddingHorizontal: 6 }}>{footer}</View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Uzmanın listesi çip olarak + her zaman "Diğer"; "Diğer" seçilince kısa serbest metin (en çok 500)
function Choices({ label, list, value, onChange, text, onText, placeholder }: {
  label: string; list: string[]; value: string | null; onChange: (v: string | null) => void; text: string; onText: (v: string) => void; placeholder: string;
}) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={p.label}>{label}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityRole="radiogroup" accessibilityLabel={label}>
        {[...list, OTHER_CHOICE].map((o) => {
          const on = value === o;
          return (
            <Pressable key={o} onPress={() => { tick(); onChange(on ? null : o); }} style={[styles.chip, on && styles.chipOn, { maxWidth: '100%' }]}
              accessibilityRole="radio" {...stateProps({ selected: on }, 'radio')}>
              <Text style={[styles.chipText, on && { color: colors.onSel }]}>{o}</Text>
            </Pressable>
          );
        })}
      </View>
      {value === OTHER_CHOICE && <Field label="Kısaca yaz" value={text} onChange={onText} placeholder={placeholder} multiline max={500} />}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  chip: { borderWidth: 1, borderColor: 'transparent', borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: colors.card },
  chipOn: { backgroundColor: colors.sel },
  chipText: { fontSize: 14, fontWeight: '700', color: colors.text },
  noneRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 6, rowGap: 4, marginTop: 16, minHeight: 32 },
  noneText: { fontSize: 14, color: colors.muted, flexShrink: 1 },
  noneLink: { fontSize: 14, fontWeight: '700', color: colors.link },
  primary: { height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  primaryText: { color: colors.onCta, fontSize: 16, fontWeight: '700' },
  ghost: { height: 50, borderRadius: radius.pill, borderWidth: 1, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.inset },
  ghostText: { color: colors.text, fontSize: 15, fontWeight: '600' },
});
