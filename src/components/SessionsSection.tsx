import { trUpper } from '../lib/trCase';
import React, { useEffect, useMemo, useState } from 'react';
import { errorText } from '../lib/errors';
import { Platform, Share, View, Text, Pressable, StyleSheet, ActivityIndicator, Alert, TextInput, AppState } from 'react-native';
import { stateProps } from '../lib/a11y';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNotifications } from '../notifications';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import Info from './Info';
import Sheet from './Sheet';
import SessionChangeSheet from './SessionChangeSheet';
import { ClinicLink } from '../lib/clinic';
import {
  Session, SESSIONS_KEY, readSessions, refreshSessions, respondSession, respondOffer, sessionError, syncSessionReminders,
  whenLabel, dayLabel, hhmm, placeLabel, STATUS_LABEL, sessionEvent, sessionIcs, feeLabel, FEE_NOTE, withdrawSessionChange, optionLabel, ChangeRequest,
} from '../lib/sessions';
import { shareCalendarFile } from '../lib/calendarFile';
import { track } from '../lib/track';
import { afterModal } from '../lib/modal';
import { tap } from '../lib/haptics';
import { useCached } from '../lib/cached';
import { cacheOwner } from '../lib/cacheCore';
import { useAuth } from '../lib/auth';
import { useTick } from '../lib/useTick';
import LoadFailed from './LoadFailed';

// Uzmanım › <uzman> › Randevular (ortak akislar.md 20, ParentApp 1–9). Sunucuda işlev yoksa ya da gösterilecek randevu
// ve alınabilecek saat yoksa bölüm hiç görünmez. Not, gündem ve paket gelmez (aile görmez).
const OPEN_KEY = 'sessions-open';
const REMINDER_INFO = Platform.OS === 'web'
  ? 'Seans hatırlatmaları yalnızca telefon uygulamasında gelir.'
  : 'Seanstan önce telefonuna hatırlatma gelir (bildirimler açıksa).';
const INFO = 'Uzmanının planladığı seanslar. "Geleceğiz" ya da "Uygun değil" diyerek uzmanına haber verebilirsin. ' + REMINDER_INFO;
// Yeni sunucuda (akislar.md 20.1; Moyo Ebeveyn 5.a): "Uygun değil" yerine "İptal / değiştir"
const INFO_CHANGE = 'Uzmanının planladığı seanslar. "Geleceğiz" diyerek uzmanına haber verebilir, "İptal / değiştir" ile yeni gün ya da saat önerebilir veya randevuyu iptal edebilirsin. ' + REMINDER_INFO;

// Son değişiklik önerisinin sonucu (bekleyen değilse) kartta bir satır; geri alınan ya da uzmanın takvimden değiştirdiği yazılmaz
const RESULT: Partial<Record<ChangeRequest['status'], string>> = {
  accepted: 'Önerdiğin saat kabul edildi.',
  rescheduled: 'Uzmanın randevu saatini güncelledi.',
  kept: 'Uzmanın eski saati korudu.',
  expired: 'Önerine yanıt gelmedi; randevu eski saatinde.',
};

// Cihazdaki seans hatırlatmaları: açılışta, öne gelişte ve yeni seans bildiriminde yeniden kurulur; çıkışta silinir.
// Randevular ortak önbellekten okunur (SESSIONS_KEY): bu okuma Uzmanım'daki listeyi de tazeler, hatırlatmalar okumayla kurulur.
export function SessionReminderSync() {
  const { items } = useNotifications();
  cacheOwner(useAuth().session?.user.id); // bellek bu hesabın (ekran kancası henüz çizilmediyse)
  const latest = items.find((n) => n.kind.startsWith('session_'))?.id;
  useEffect(() => { refreshSessions().catch(() => {}); }, [latest]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => { if (st === 'active') refreshSessions().catch(() => {}); });
    return () => { sub.remove(); syncSessionReminders(null); };
  }, []);
  return null;
}

// Önce eldeki liste, ekran her öne geldiğinde arkada yenileme ("Moyo Mercek: G2"). undefined: ilk okuma sürüyor, null: sunucuda yok
// (bölüm görünmez). failed: ilk okuma başarısız, yeniden deneme gösterilir.
export function useSessions() {
  const r = useCached(SESSIONS_KEY, readSessions);
  const failed = r.data === undefined && !!r.error && !r.refreshing;
  return { list: failed ? null : r.data, reload: r.reload, failed };
}

const FIRST = 5; // açılışta görünen yaklaşan randevu

export default function SessionsSection({ links, childName, highlight }: {
  links: ClinicLink[]; childName: (id: string) => string; highlight?: string;
}) {
  const { list, reload, failed } = useSessions();
  const [busy, setBusy] = useState<string | null>(null);
  const [showPast, setShowPast] = useState(false);
  const [noteFor, setNoteFor] = useState<Session | null>(null);
  const [note, setNote] = useState('');
  const [changeFor, setChangeFor] = useState<Session | null>(null); // "İptal / değiştir" penceresi
  // Bölüm açılıp kapanır (kullanıcının 30112026 listesi, Moyo Ebeveyn 1: çok sayıda ileri tarihli seansta liste uzuyordu).
  // Seçim cihazda kalır; seçim yoksa 2'den çok yaklaşan randevuda kapalı başlar. Bildirimden gelinince açılır.
  const [expanded, setExpanded] = useState<boolean | null>(null);
  useEffect(() => { AsyncStorage.getItem(OPEN_KEY).then((v) => { if (v === '1' || v === '0') setExpanded((x) => x ?? v === '1'); }).catch(() => {}); }, []);
  const toggle = (v: boolean) => { setExpanded(v); AsyncStorage.setItem(OPEN_KEY, v ? '1' : '0').catch(() => {}); };
  const ids = links.map((l) => l.linkId).join(',');

  const mine = useMemo(() => (list ?? []).filter((s) => links.some((l) => l.linkId === s.linkId)), [list, ids]); // eslint-disable-line react-hooks/exhaustive-deps
  const now = Date.now();
  const ends = (s: Session) => new Date(s.startsAt).getTime() + s.durationMin * 60e3;
  // Yanıt süresi dolan teklif ekranda kalmaz; süre dolunca ve randevu başlayınca / bitince bölüm kendini yeniler
  const offers = mine.filter((s) => s.status === 'offered' && !(s.offerExpiresAt && new Date(s.offerExpiresAt).getTime() <= now));
  useTick(mine.flatMap((s) => [new Date(s.startsAt).getTime(), ends(s), s.offerExpiresAt ? new Date(s.offerExpiresAt).getTime() : 0]));
  const coming = mine.filter((s) => s.status !== 'offered' && ends(s) > now);
  // İlk beşi görünür, kalanı düğmeyle; bildirimden gelinen randevu gizli kalmaz
  const [showAll, setShowAll] = useState(false);
  const upcoming = showAll || coming.findIndex((s) => s.id === highlight) >= FIRST ? coming : coming.slice(0, FIRST);
  const past = mine.filter((s) => s.status !== 'offered' && ends(s) <= now).reverse();
  const many = links.length > 1;
  const anyFee = [...offers, ...upcoming, ...(showPast ? past : [])].some((s) => !!feeLabel(s));
  const changeable = mine.some((s) => s.changeable);
  // Bildirimden geçmiş bir randevuya gelindiyse (ör. uzmanın seans sonrası notu, session_note) geçmiş açık gelir
  const highlightPast = !!highlight && past.some((s) => s.id === highlight);
  useEffect(() => { if (highlightPast) setShowPast(true); }, [highlightPast]);
  useEffect(() => { if (highlight) setExpanded(true); }, [highlight]);
  const listOpen = expanded ?? coming.length <= 2;
  const next = upcoming.find((s) => s.status === 'planned');

  if (failed && links.length) return <LoadFailed text="Randevular yüklenemedi." onRetry={reload} />;
  if (!list || mine.length === 0) return null;

  const run = async (key: string, fn: () => Promise<unknown>, ok?: string) => {
    setBusy(key);
    try { await fn(); await reload(); if (ok) Alert.alert(ok); }
    catch (e) { Alert.alert('Olmadı', sessionError(e)); reload(); } // ör. teklifin süresi doldu: güncel liste gelsin
    setBusy(null);
  };
  const withdraw = (s: Session) => s.request && run(`${s.id}:withdraw`, async () => {
    await withdrawSessionChange(s.request!.id); track('session.change_withdraw');
  }, 'Önerin geri alındı. Randevu eski saatinde.');
  const respond = (s: Session, r: 'ok' | 'unavailable', n?: string) =>
    run(`${s.id}:${r}`, async () => { await respondSession(s.id, r, n); track('session.respond', { response: r }); });
  const offer = (s: Session, accept: boolean) => {
    const go = () => run(`${s.id}:offer`, async () => { await respondOffer(s.id, accept); track('session.offer', { accept }); },
      accept ? 'Randevu senin. Uzmanına haber verildi.' : undefined);
    if (accept) go();
    else Alert.alert('Teklifi istemiyor musun?', 'Saat başka bir aileye açılabilir.', [{ text: 'Vazgeç', style: 'cancel' }, { text: 'İstemiyorum', onPress: go }]);
  };
  const ics = async (s: Session) => {
    try { await shareCalendarFile('randevu.ics', sessionIcs(s), sessionEvent(s)); track('session.ics'); }
    catch (e) {
      if (Platform.OS !== 'android') {
        Alert.alert('Takvime eklenemedi', errorText(e));
        return;
      }
      const message = [
        s.kindLabel, new Date(s.startsAt).toLocaleString('tr-TR'), `${s.durationMin} dk`,
        s.clinician, s.clinic, placeLabel(s),
      ].filter(Boolean).join(' · ');
      Alert.alert('Takvim dosyası açılamadı', errorText(e, 'Randevu bilgilerini metin olarak paylaşabilirsin.'), [
        { text: 'Vazgeç', style: 'cancel' },
        { text: 'Metni paylaş', onPress: async () => {
          try { await Share.share({ message }); }
          catch (err) { Alert.alert('Paylaşılamadı', errorText(err)); }
        } },
      ]);
    }
  };

  return (
    <View style={{ gap: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Text style={styles.section}>Randevular</Text>
        <Info title="Randevular" text={changeable ? INFO_CHANGE : INFO} />
        <Pressable onPress={() => toggle(!listOpen)} hitSlop={10} style={styles.toggle} accessibilityRole="button"
          {...stateProps({ expanded: listOpen })} accessibilityLabel={listOpen ? 'Randevuları gizle' : 'Randevuları göster'}>
          <Ionicons name={listOpen ? 'chevron-up' : 'chevron-down'} size={20} color={colors.ink} />
        </Pressable>
      </View>

      {!listOpen && (
        <Pressable onPress={() => toggle(true)} style={[styles.card, styles.row]} accessibilityRole="button" accessibilityLabel="Randevuları göster">
          <Ionicons name="calendar-outline" size={20} color={colors.ink} />
          <View style={{ flex: 1 }}>
            <Text style={styles.rowTitle}>{next ? `Sıradaki: ${whenLabel(next.startsAt)}` : 'Yaklaşan randevu yok'}</Text>
            <Text style={styles.cap}>{[coming.length > 1 ? `${coming.length} yaklaşan randevu` : '', past.length ? `${past.length} geçmiş` : ''].filter(Boolean).join(' · ') || 'Dokun, randevuları gör'}</Text>
          </View>
          <Ionicons name="chevron-down" size={16} color={colors.faint} />
        </Pressable>
      )}

      {offers.map((s) => (
        <View key={s.id} style={[styles.card, styles.offer, highlight === s.id && styles.hl]}>
          <Text style={[styles.kicker, styles.offerTag]}>{trUpper(`Boşalan saat · ${many ? childName(s.childId) : s.clinician}`)}</Text>
          <Text style={styles.when}>{whenLabel(s.startsAt)}</Text>
          <Text style={styles.cap}>{[`${s.durationMin} dk`, s.kindLabel, placeLabel(s)].join(' · ')}</Text>
          {!!feeLabel(s) && <Text style={styles.cap}>{feeLabel(s)}</Text>}
          {!!s.offerExpiresAt && <Text style={styles.cap}>Yanıt için son: {whenLabel(s.offerExpiresAt)}</Text>}
          <View style={styles.btnRow}>
            <Pressable onPress={() => { tap(); offer(s, true); }} disabled={!!busy} style={[styles.small, styles.smallOn]} accessibilityRole="button">
              {busy === `${s.id}:offer` ? <ActivityIndicator size="small" color={colors.onInk} /> : <Text style={[styles.smallText, { color: colors.onInk }]}>Kabul et</Text>}
            </Pressable>
            <Pressable onPress={() => offer(s, false)} disabled={!!busy} style={styles.small} accessibilityRole="button">
              <Text style={styles.smallText}>İstemiyorum</Text>
            </Pressable>
          </View>
        </View>
      ))}

      {listOpen && upcoming.length === 0 && past.length > 0 && (
        <View style={styles.card}><Text style={[styles.cap, { paddingVertical: 16 }]}>Yaklaşan randevu yok.</Text></View>
      )}
      {listOpen && upcoming.map((s) => {
            const open = s.status === 'planned' && new Date(s.startsAt).getTime() > now;
            return (
              <View key={s.id} style={[styles.card, styles.item, highlight === s.id && styles.hl]}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
                  <View style={{ flex: 1, gap: 2 }}>
                    {many && <Text style={styles.kicker}>{trUpper(childName(s.childId))}</Text>}
                    <Text style={styles.when}>{whenLabel(s.startsAt)}</Text>
                    <Text style={styles.cap}>{[`${s.durationMin} dk`, s.kindLabel, placeLabel(s)].join(' · ')}</Text>
                    {!!feeLabel(s) && <Text style={styles.cap}>{feeLabel(s)}</Text>}
                  </View>
                  {s.status !== 'planned' && <StatusChip s={s} />}
                </View>
                {open && s.changeable && (
                  s.request?.status === 'pending' ? (
                    <View style={styles.req}>
                      <Text style={styles.reqTag}>Değişiklik istendi</Text>
                      <Text style={[styles.reqText, { fontWeight: '700' }]}>Önerilen gün ve saat</Text>
                      {s.request.options.map((o) => <Text key={o.date} style={styles.reqText}>{optionLabel(o)}</Text>)}
                      {!!s.request.note && <Text style={styles.cap}>Not: {s.request.note}</Text>}
                      <Text style={styles.cap}>Uzmanın onaylayana kadar mevcut randevu geçerli.</Text>
                      <View style={[styles.btnRow, { alignItems: 'center' }]}>
                        <Pressable onPress={() => withdraw(s)} disabled={!!busy} hitSlop={10} style={styles.tap} accessibilityRole="button">
                          {busy === `${s.id}:withdraw` ? <ActivityIndicator size="small" color={colors.ink} /> : <Text style={styles.link}>Öneriyi geri al</Text>}
                        </Pressable>
                        <View style={{ flex: 1 }} />
                        <Pressable onPress={() => setChangeFor(s)} disabled={!!busy} hitSlop={10} style={styles.tap} accessibilityRole="button">
                          <Text style={[styles.link, { color: colors.danger }]}>Randevuyu iptal et</Text>
                        </Pressable>
                      </View>
                    </View>
                  ) : s.familyResponse === 'ok' ? (
                    <View style={[styles.btnRow, { alignItems: 'center' }]}>
                      <Ionicons name="checkmark-circle" size={18} color={colors.easy.fg} />
                      <Text style={[styles.resp, { flex: 1 }]}>Geleceğini bildirdin</Text>
                      <Pressable onPress={() => setChangeFor(s)} style={styles.smallInline} disabled={!!busy} accessibilityRole="button">
                        <Text style={styles.smallText}>İptal / değiştir</Text>
                      </Pressable>
                    </View>
                  ) : (
                    <View style={styles.btnRow}>
                      <Pressable onPress={() => { tap(); respond(s, 'ok'); }} disabled={!!busy} style={[styles.small, styles.smallSoft]} accessibilityRole="button">
                        {busy === `${s.id}:ok` ? <ActivityIndicator size="small" color={colors.onInk} /> : <Text style={[styles.smallText, { color: colors.onInk }]}>Geleceğiz</Text>}
                      </Pressable>
                      <Pressable onPress={() => setChangeFor(s)} disabled={!!busy} style={styles.small} accessibilityRole="button">
                        <Text style={styles.smallText}>İptal / değiştir</Text>
                      </Pressable>
                    </View>
                  )
                )}
                {open && s.changeable && s.request && s.request.status !== 'pending' && !!RESULT[s.request.status] && (
                  <Text style={styles.cap}>{RESULT[s.request.status]}{s.request.answerNote ? ` Uzmanının notu: ${s.request.answerNote}` : ''}</Text>
                )}
                {s.status === 'cancelled' && !!s.cancelledBy && (
                  <Text style={styles.cap}>{s.cancelledBy === 'family' ? 'Sen iptal ettin.' : `Uzmanın iptal etti.${s.request?.status === 'cancelled' && s.request.answerNote ? ` Not: ${s.request.answerNote}` : ''}`}</Text>
                )}
                {!!s.clinicianNote && <ClinicianNote text={s.clinicianNote} />}
                {open && !s.changeable && (
                  s.familyResponse ? (
                    <View style={[styles.btnRow, { alignItems: 'center' }]}>
                      <Ionicons name={s.familyResponse === 'ok' ? 'checkmark-circle' : 'close-circle'} size={18}
                        color={s.familyResponse === 'ok' ? colors.easy.fg : colors.danger} />
                      <Text style={[styles.resp, { flex: 1 }]} numberOfLines={2}>
                        {s.familyResponse === 'ok' ? 'Geleceğini bildirdin' : `Uygun değil dedin${s.familyNote ? ` · ${s.familyNote}` : ''}`}
                      </Text>
                      <Pressable onPress={() => (s.familyResponse === 'ok' ? (setNote(''), setNoteFor(s)) : respond(s, 'ok'))} hitSlop={12} style={styles.tap} disabled={!!busy} accessibilityRole="button">
                        <Text style={styles.link}>{s.familyResponse === 'ok' ? 'Uygun değil' : 'Geleceğiz'}</Text>
                      </Pressable>
                    </View>
                  ) : (
                    <View style={styles.btnRow}>
                      <Pressable onPress={() => { tap(); respond(s, 'ok'); }} disabled={!!busy} style={[styles.small, styles.smallSoft]} accessibilityRole="button">
                        {busy === `${s.id}:ok` ? <ActivityIndicator size="small" color={colors.onInk} /> : <Text style={[styles.smallText, { color: colors.onInk }]}>Geleceğiz</Text>}
                      </Pressable>
                      <Pressable onPress={() => { setNote(''); setNoteFor(s); }} disabled={!!busy} style={styles.small} accessibilityRole="button">
                        <Text style={styles.smallText}>Uygun değil</Text>
                      </Pressable>
                    </View>
                  )
                )}
                {open && (
                  <Pressable onPress={() => ics(s)} style={styles.ics} hitSlop={12} accessibilityRole="button" accessibilityLabel="Takvime ekle">
                    <Ionicons name="calendar-outline" size={15} color={colors.ink} />
                    <Text style={styles.link}>Takvime ekle</Text>
                  </Pressable>
                )}
              </View>
            );
          })}
      {listOpen && upcoming.length < coming.length && (
        <Pressable onPress={() => setShowAll(true)} style={[styles.card, styles.row]} accessibilityRole="button">
          <Text style={[styles.link, { flex: 1 }]}>{coming.length - upcoming.length} randevu daha göster</Text>
          <Ionicons name="chevron-down" size={16} color={colors.muted} />
        </Pressable>
      )}
      {listOpen && past.length > 0 && (
        <View style={styles.card}>
          <Pressable onPress={() => setShowPast((v) => !v)} style={styles.row} accessibilityRole="button">
            <Text style={[styles.cap, { flex: 1 }]}>Geçmiş randevular · {past.length}</Text>
            <Ionicons name={showPast ? 'chevron-up' : 'chevron-down'} size={16} color={colors.muted} />
          </Pressable>
          {showPast && past.map((s) => (
            <View key={s.id} style={[styles.sep, { paddingVertical: 13, gap: 8 }, highlight === s.id && styles.hlRow]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.pastWhen}>{dayLabel(s.startsAt)} · {hhmm(s.startsAt)}{many ? ` · ${childName(s.childId)}` : ''}</Text>
                  <Text style={styles.cap}>{[s.kindLabel, feeLabel(s)].filter(Boolean).join(' · ')}</Text>
                </View>
                <StatusChip s={s} />
              </View>
              {/* Uzmanın seans sonrası "Aileye not"u (Moyo Mercek 11; akislar.md 20.1 adım 3) */}
              {!!s.clinicianNote && <ClinicianNote text={s.clinicianNote} />}
            </View>
          ))}
        </View>
      )}

      {listOpen && anyFee && <Text style={[styles.cap, { paddingHorizontal: 4 }]}>{FEE_NOTE}</Text>}

      <Sheet visible={!!noteFor} title="Bu saat uygun değil" onClose={() => setNoteFor(null)}
        footer={(
          <View style={{ paddingTop: 12 }}>
            <Pressable style={styles.btn} disabled={!!busy} accessibilityRole="button" onPress={() => {
              const s = noteFor; if (!s) return;
              tap();
              setNoteFor(null);
              afterModal(() => respond(s, 'unavailable', note.trim() || undefined));
            }}>
              <Text style={styles.btnText}>Uzmanıma haber ver</Text>
            </Pressable>
          </View>
        )}>
        <Text style={styles.cap}>{noteFor ? `${whenLabel(noteFor.startsAt)} · ${noteFor.kindLabel}` : ''}</Text>
        <TextInput value={note} onChangeText={(t) => setNote(t.slice(0, 300))} placeholder="Kısa not (isteğe bağlı): ör. o gün okulda gezi var"
          placeholderTextColor={colors.muted} multiline style={styles.input} accessibilityLabel="Kısa not" />
        <Text style={styles.cap}>Uzmanın yeni bir saat önerebilir.</Text>
      </Sheet>

      <SessionChangeSheet session={changeFor} onClose={() => setChangeFor(null)}
        onDone={(msg) => { setChangeFor(null); reload(); afterModal(() => Alert.alert(msg)); }} />
    </View>
  );
}

// Uzmanın aileye notu (seans notlarındaki "Aileye not" alanı; yalnız o alan aileye gelir)
function ClinicianNote({ text }: { text: string }) {
  return (
    <View style={styles.cnote}>
      <Ionicons name="chatbox-ellipses-outline" size={16} color={colors.ink} style={{ marginTop: 1 }} />
      <Text style={[styles.cap, { flex: 1, color: colors.text }]}><Text style={{ fontWeight: '700' }}>Uzmanından not: </Text>{text}</Text>
    </View>
  );
}

function StatusChip({ s }: { s: Session }) {
  const tone = s.status === 'done' ? colors.easy : s.status === 'planned' ? { bg: colors.inset, fg: colors.text }
    : s.status === 'postponed' ? colors.medium : colors.hard;
  return <View style={[styles.chip, { backgroundColor: tone.bg }]}><Text style={[styles.chipText, { color: tone.fg }]}>{STATUS_LABEL[s.status]}</Text></View>;
}

const styles = StyleSheet.create({
  section: { fontSize: 16, fontWeight: '800', color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 16, borderWidth: 1.5, borderColor: 'transparent', ...glass.card },
  offer: { paddingVertical: 14, gap: 4 },
  offerTag: { alignSelf: 'flex-start', color: colors.amber, backgroundColor: colors.amberBg, borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 2, overflow: 'hidden' },
  hl: { backgroundColor: colors.selSoft },
  hlRow: { backgroundColor: colors.inset, marginHorizontal: -16, paddingHorizontal: 16 },
  item: { paddingVertical: 16, gap: 12 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 13 },
  rowTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  kicker: { fontSize: 11, fontWeight: '700', color: colors.muted, letterSpacing: 0.3 },
  when: { fontSize: 16, fontWeight: '700', color: colors.text },
  pastWhen: { fontSize: 14, fontWeight: '600', color: colors.text },
  cap: { fontSize: 12, lineHeight: 17, color: colors.muted },
  resp: { fontSize: 14, fontWeight: '600', color: colors.text },
  link: { fontSize: 13, fontWeight: '700', color: colors.link },
  ics: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 10 },
  tap: { paddingVertical: 6 },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 4, width: '100%', maxWidth: 420 }, // iPad'de iki düğme kart boyunca yayılmasın
  btn: { height: 46, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  btnText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
  small: { flex: 1, height: 46, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  smallOn: { backgroundColor: colors.ink },
  smallInline: { height: 46, paddingHorizontal: 16, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  smallSoft: { backgroundColor: colors.ink },
  smallText: { fontSize: 14, fontWeight: '700', color: colors.text },
  chip: { borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 },
  chipText: { fontSize: 11, fontWeight: '700' },
  input: { minHeight: 80, borderRadius: radius.sm, borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.inset, padding: 12, fontSize: 15, color: colors.text, textAlignVertical: 'top', marginVertical: 10 },
  toggle: { marginLeft: 'auto', width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card },
  req: { gap: 6, backgroundColor: colors.inset, borderRadius: radius.sm, padding: 10 },
  reqTag: { alignSelf: 'flex-start', fontSize: 11, fontWeight: '700', color: colors.amber, backgroundColor: colors.amberBg, borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 2, overflow: 'hidden' },
  reqText: { fontSize: 13, lineHeight: 18, color: colors.text },
  cnote: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', backgroundColor: colors.inset, borderRadius: radius.sm, padding: 10 },
});
