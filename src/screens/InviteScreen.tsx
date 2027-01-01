import { shareMessage } from '../lib/shareText';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, Alert, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import SetupAccount from '../components/SetupAccount';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import { Avatar, Card, IconButton, Segmented } from '../components/ui';
import DateField from '../components/DateField';
import { GameSetupCard } from '../components/GameSetupCard';
import Info from '../components/Info';
import { ClinicianAvatar } from '../components/ClinicianAvatar';
import { MOYO_ACCESS, SHARE_LINK, ShareDetail, TELL_CLINICIAN, historyConsent, shareConsent, shareDetails } from '../data/clinicTexts';
import { useChildConsent } from '../legal';
import { useStore, IssuedCode } from '../store';
import { childAvatars, defaultChildAvatar } from '../data/avatars';
import { ageBands, AgeBand } from '../data/ageBands';
import { hintOf, errorText } from '../lib/errors';
import { track } from '../lib/track';
import { genitive, joinNames } from '../lib/tr';
import { inviteSelection } from '../lib/inviteMatch';
import { PendingInvite, NewChild, acceptInvite, addChildToClinic, childrenWithPastClinician, setHistoryShared, declineInvite, openInvite, INVITE_FINAL, inviteErrorTitle } from '../lib/clinic';
import { tick, tap } from '../lib/haptics';
import RowTarget, { rowProps } from '../components/RowTarget';
import { useLive } from '../lib/useLive';

// Uzman bağla (kullanıcı isteği 28 Ekim 2026, Joon "Link a therapist" örneğinden; ortak/sozlesme/akislar.md 10 adım 6–6d, 19):
// "Uzmanından kod aldın mı?" Evet → kod → aynı ekranda "Bu kimin uzmanı?" (ailedeki çocuklar + uzmanın önerdiği yeni çocuk),
// paylaşılanlar, uyarı + veli beyanı → bağlan → "Hesaplar başarıyla bağlandı".
// Hayır → uzmanına ParentApp'i anlatan paylaşım metni. Davet bağlantısıyla gelindiyse kod hazır gelir.
// Paylaşım yalnız ebeveynin onayıyla; onay metinlerinin sürümü sunucuda kaydedilir (hukuk_notlari.md 3B, 3F).
type Stage = 'form' | 'done';

// Aynı uzmana başka çocuk (Uzmanım › uzman › Paylaşılan çocuklar › Ekle): kod yok, aynı bilgi ve onay, o çocuk seçili
type AddChild = { clinicId: string; childId: string; clinician: string; clinic: string; title: string };

export default function InviteScreen(props: any) {
  return <InviteForm key={props.route.params?.invite?.code} {...props} />;
}

function InviteForm({ navigation, route }: any) {
  const add: AddChild | undefined = route.params?.add;
  const fromSetup = !!route.params?.fromSetup;
  const { children, refresh, createChildCode } = useStore();
  const [invite, setInvite] = useState<PendingInvite | undefined>(add
    ? { code: '', clinic: add.clinic, clinician: add.clinician, title: add.title } : route.params?.invite);
  const [stage, setStage] = useState<Stage>('form');
  const [done, setDone] = useState<{ childIds: string[]; newId?: string } | null>(null);

  // Kod adımı (davet yoksa)
  const [has, setHas] = useState<'yes' | 'no'>('yes');
  const [code, setCode, codeNow] = useLive('');
  const [checking, setChecking, checkingNow] = useLive(false);
  const [codeError, setCodeError] = useState<string | undefined>();

  // Kimin uzmanı: yeni çocuk (uzmanın önerdiği ya da ebeveynin yazdığı) + ailede zaten olan çocuklar
  // Aynı adda çocuk varsa o seçili gelir; ad farklıysa ebeveyn seçer (yanlışlıkla ikinci kayıt açılmasın)
  const first = useRef(add ? { picked: [add.childId], newOn: false } : inviteSelection(children, invite?.childName)).current;
  const [newOn, setNewOn] = useState(first.newOn);
  const [name, setName] = useState(invite?.childName ?? '');
  const [group, setGroup] = useState<AgeBand | undefined>(invite?.childAgeGroup);
  const [more, setMore] = useState(false);
  const [birthday, setBirthday] = useState<string | undefined>();
  const [gender, setGender] = useState<'kız' | 'erkek' | undefined>();
  const [avatar, setAvatarState] = useState(() => defaultChildAvatar(children));
  const touched = useRef(false); // resim elle seçilmediyse kardeşlerde olmayan ilk karakter
  const setAvatar = (a: string) => { touched.current = true; setAvatarState(a); };
  useEffect(() => { if (!touched.current) setAvatarState(defaultChildAvatar(children)); }, [children]);
  const [picked, setPicked] = useState<string[]>(first.picked);
  const [history, setHistory] = useState(false); // açık rıza önceden işaretli olamaz (ortak hukuk/README.md sorun 1)
  const [agreed, setAgreed] = useState(false);
  // Önceki uzman seçeneği yalnız daha önce paylaşılmış çocukta; okunamazsa görünmez (sonra uzmanın sayfasından açılabilir)
  const [past, setPast] = useState<string[]>([]);
  useEffect(() => { childrenWithPastClinician().then(setPast, () => {}); }, []);
  const [busy, setBusy] = useState(false);

  const who = invite?.clinician || invite?.clinic || 'Uzmanın';
  const suggested = !!invite?.childName;
  const toggle = (id: string) => {
    if (past.includes(id)) setHistory(false); // önceki uzman izni adı yazan çocuk için verilir: çocuk değişince yeniden sorulur
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };
  const pickedNames = children.filter((c) => picked.includes(c.id)).map((c) => c.name);
  const pastPicked = children.filter((c) => picked.includes(c.id) && past.includes(c.id));
  const shareHistory = history && pastPicked.length > 0;
  // Onay cümlesindeki adlar: seçilen çocuklar + yazılan yeni çocuk
  const consentNames = [...pickedNames, ...(newOn && name.trim() ? [name.trim()] : [])];
  const titled = [invite?.title, who].filter(Boolean).join(' ');
  const validNew = !newOn || (name.trim().length > 0 && name.trim().length <= 40);
  const canSend = !!invite && agreed && validNew && (newOn || picked.length > 0) && !busy;
  const close = () => navigation.goBack();

  // Kod: daveti bu aileye bağla; hâlâ bekliyorsa aynı ekranda "Bu kimin uzmanı?" açılır
  const check = async (value = codeNow()) => {
    if (checkingNow()) return;
    if (value.length !== 6) return setCodeError('Kod 6 karakter olmalı.');
    setChecking(true);
    setCodeError(undefined);
    try {
      const r = await openInvite(value);
      if (codeNow() !== value) return; // bu sırada kod düzeltildi: eski kodun sonucu gösterilmez, yenisi aşağıda denetlenir
      if (r.kind === 'old') return setCodeError('Bu sürüm sunucuyla eşleşmiyor. Uygulamayı güncelle.');
      if (r.kind === 'done') {
        Alert.alert('Bu daveti zaten kabul ettin', `${r.invite.clinician || r.invite.clinic} ile paylaşım Uzmanım sekmesinde.`, [{ text: 'Tamam', onPress: close }]);
        return;
      }
      track('invite.code', { suggested: !!r.invite.childName });
      setInvite(r.invite);
      const sel = inviteSelection(children, r.invite.childName);
      setNewOn(sel.newOn);
      setPicked(sel.picked);
      setName(r.invite.childName ?? '');
      setGroup(r.invite.childAgeGroup);
    } catch (e) {
      if (codeNow() !== value) return;
      const hint = hintOf(e);
      setCodeError(hint === 'accepted' ? `${inviteErrorTitle(hint)}.` : errorText(e));
    } finally {
      setChecking(false);
      const now = codeNow();
      if (now !== value && now.length === 6) check(now);
    }
  };

  const child = (allowDuplicate = false): NewChild | null => (newOn ? {
    name: name.trim(), age_group: group, birthday, gender, avatar, ...(allowDuplicate ? { allow_duplicate: true } : {}),
  } : null);

  const sendAdd = async (a: AddChild) => {
    setBusy(true);
    try {
      const linkId = await addChildToClinic(a.clinicId, a.childId);
      track('invite.add_child', { history: shareHistory });
      // Paylaşım oluştu; önceki kayıtların izni ayrı yazılır, olmazsa söylenir (uzmanın sayfasından yeniden açılabilir)
      if (shareHistory && linkId) {
        try { await setHistoryShared(linkId, true); }
        catch (e) { Alert.alert('Önceki uzmanın kayıtları paylaşılamadı', `Paylaşım başladı. ${errorText(e)}`); }
      }
      close();
    } catch (e) {
      Alert.alert('Paylaşılamadı', errorText(e));
    } finally {
      setBusy(false);
    }
  };

  const send = async (newChild: NewChild | null, ids: string[]) => {
    if (!invite) return;
    setBusy(true);
    try {
      const r = await acceptInvite(invite.code, newChild, ids, shareHistory && ids.length > 0);
      if (!r.ok) {
        // Aynı adda çocuk ailede var: aynı çocuksa onu seç, değilse yine de ekle
        const d = r.duplicate;
        Alert.alert(`Kayıtlarında ${d.name} adında bir çocuk var`, 'Aynı çocuksa onu seç; değilse yine de yeni ekleyebilirsin.', [
          { text: 'Vazgeç', style: 'cancel' },
          { text: 'Yine de yeni ekle', onPress: () => send(child(true), ids) },
          // Mevcut çocuk seçilir, gönderilmez: önceki uzman kayıtları seçeneği ve rıza metni ekranda görünsün, ebeveyn yeniden onaylasın
          { text: 'Kayıtlı olanı seç', onPress: () => { setNewOn(false); setHistory(false); setAgreed(false); setPicked((p) => [...new Set([...p, d.childId])]); } },
        ]);
        return;
      }
      track('invite.accept', { n: r.childIds.length, new: !!newChild, history: shareHistory && ids.length > 0 });
      await refresh();
      setDone({ childIds: r.childIds, newId: r.childIds.find((x) => !ids.includes(x)) });
      setStage('done');
    } catch (e) {
      const hint = hintOf(e);
      if (hint && INVITE_FINAL.includes(hint)) {
        Alert.alert(inviteErrorTitle(hint), errorText(e), [{ text: 'Tamam', onPress: close }]);
      } else Alert.alert('Bağlanamadı', errorText(e));
    } finally {
      setBusy(false);
    }
  };

  const decline = () => invite && Alert.alert(
    'Bu davet sana ait değil mi?',
    `Davet kapanır ve ${who} bilgilendirilir. Hiçbir bilgin paylaşılmaz.`,
    [
      { text: 'Vazgeç', style: 'cancel' },
      {
        text: 'Daveti kapat', style: 'destructive',
        onPress: async () => {
          if (busy) return;
          setBusy(true); // kabul ile ret aynı anda gitmesin
          try { await declineInvite(invite.code); track('invite.decline'); close(); }
          catch (e) { Alert.alert('Kapatılamadı', errorText(e)); }
          finally { setBusy(false); }
        },
      },
    ],
  );

  // Kurulumdan gelindiyse: kurulum kaldığı yerden sürer (tanışma soruları davetle gelen ailede sonra; Ben'de hatırlatılır)
  const finish = () => (fromSetup && done ? navigation.navigate('Setup', { linked: true }) : close());

  if (stage === 'done' && done && invite) {
    return <Done invite={invite} who={who} done={done} fromSetup={fromSetup} onClose={finish} createChildCode={createChildCode} />;
  }

  const label = ageBands.find((b) => b.id === group)?.label;
  return (
    <Screen title={add ? 'Uzmanla paylaş' : 'Uzman bağla'} onClose={close}>
      {!invite ? (
        <View style={{ gap: 14 }}>
          <Text style={styles.lead}>Uzmanından davet kodu aldın mı?</Text>
          <Segmented<'yes' | 'no'> value={has} onChange={setHas} options={[{ id: 'yes', label: 'Evet' }, { id: 'no', label: 'Hayır' }]} />
          {has === 'yes' ? (
            <View style={{ gap: 8 }}>
              <Text style={styles.label}>Uzman kodu</Text>
              <View style={[styles.codeWrap, !!codeError && { borderColor: colors.danger }]}>
                <Ionicons name="keypad-outline" size={18} color={colors.muted} />
                <TextInput value={code} autoFocus autoCapitalize="characters" autoCorrect={false} placeholder="KOD" placeholderTextColor={colors.faint}
                  onChangeText={(v) => {
                    const c = v.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6);
                    setCode(c);
                    setCodeError(undefined);
                    if (c.length === 6) check(c);
                  }}
                  onSubmitEditing={() => check()} style={styles.codeInput} accessibilityLabel="Uzman kodu" />
                {checking && <ActivityIndicator color={colors.ink} />}
              </View>
              {!!codeError && <Text style={{ fontSize: 13, color: colors.danger }}>{codeError}</Text>}
              <Text style={styles.cap}>Kod, uzmanının gönderdiği e-postada ya da mesajdadır. Kodu yazınca kimin davet ettiğini görürsün.</Text>
            </View>
          ) : (
            <View style={{ gap: 12 }}>
              <Card style={{ gap: 8 }}>
                <Text style={styles.h}>Sorun değil</Text>
                <Text style={styles.small}>Leikki'yi uzmanın olmadan da kullanabilirsin. Çocuğunla çalışan bir uzman varsa Leikki Uzman'da hesap açıp sana bir davet kodu gönderebilir.</Text>
                <Pressable onPress={() => { track('invite.tell'); shareMessage(TELL_CLINICIAN); }} style={styles.share} accessibilityRole="button">
                  <Ionicons name="share-outline" size={16} color={colors.ink} />
                  <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text }}>Uzmanına anlat</Text>
                </Pressable>
              </Card>
              <Pressable style={styles.cta} onPress={close} accessibilityRole="button"><Text style={styles.ctaText}>Şimdilik geç</Text></Pressable>
            </View>
          )}
        </View>
      ) : (
        <View style={{ gap: 16 }}>
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <ClinicianAvatar name={who} />
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={styles.h}>{who}</Text>
              {!!(invite.title || invite.clinic) && <Text style={styles.cap}>{[invite.title, invite.clinic !== who ? invite.clinic : ''].filter(Boolean).join(' · ')}</Text>}
              {!add && <Text style={styles.cap}>Kod {invite.code}</Text>}
            </View>
          </Card>

          <View style={{ gap: 8 }}>
            <Text style={styles.lead}>{add ? 'Bu çocuğun bilgilerini de paylaş' : 'Bu kimin uzmanı?'}</Text>
            <Card style={{ paddingVertical: 4 }}>
              {children.filter((c) => !add || c.id === add.childId).map((c, i) => (
                <Pressable key={c.id} onPress={() => { tick(); toggle(c.id); }} style={[styles.pickRow, i > 0 && styles.sep]} accessibilityRole="checkbox"
                  {...stateProps({ checked: picked.includes(c.id) })} accessibilityLabel={c.name}>
                  <Avatar id={c.avatar} size={34} />
                  <Text style={[styles.h, { flex: 1 }]}>{c.name}</Text>
                  <Check on={picked.includes(c.id)} />
                </Pressable>
              ))}
              {!add && (children.length > 0 || suggested) && (
                <Pressable onPress={() => { tick(); setNewOn(!newOn); }} style={[styles.pickRow, children.length > 0 && styles.sep]} accessibilityRole="checkbox"
                  {...stateProps({ checked: newOn })}>
                  <View style={styles.newIcon}><Ionicons name={suggested ? 'person-add-outline' : 'add'} size={18} color={colors.ink} /></View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.h}>{suggested ? `${name.trim() || invite.childName} (yeni)` : 'Yeni çocuk ekle'}</Text>
                    {suggested && <Text style={styles.cap}>Uzmanının yazdığı bilgiler{label ? ` · ${label}` : ''}; kontrol edip düzeltebilirsin</Text>}
                  </View>
                  <Check on={newOn} />
                </Pressable>
              )}
              {newOn && (
                <View style={[{ gap: 12, paddingVertical: 12 }, (children.length > 0 || suggested) && styles.sep]}>
                  <View>
                    <Text style={styles.cap}>Çocuğun adı ya da takma adı</Text>
                    <TextInput accessibilityLabel="Çocuğun adı ya da takma adı" value={name} onChangeText={setName} maxLength={40} placeholder="Ad" placeholderTextColor={colors.muted} style={styles.input} />
                  </View>
                  <View style={{ gap: 6 }}>
                    <Text style={styles.cap}>Yaş grubu</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                      {ageBands.map((b) => (
                        <Pressable key={b.id} onPress={() => { if (group !== b.id) tick(); setGroup(b.id); }} style={[styles.chip, group === b.id && styles.chipOn]} accessibilityRole="button" {...stateProps({ selected: group === b.id })}>
                          <Text style={[styles.chipText, group === b.id && { color: colors.onSel }]}>{b.label}</Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>
                  <Pressable accessibilityRole="button" onPress={() => setMore(!more)} hitSlop={6} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Text style={{ fontSize: 13, fontWeight: '600', color: colors.link }}>Doğum günü, cinsiyet, simge (isteğe bağlı)</Text>
                    <Ionicons name={more ? 'chevron-up' : 'chevron-down'} size={14} color={colors.link} />
                  </Pressable>
                  {more && (
                    <View style={{ gap: 12 }}>
                      <View>
                        <Text style={styles.cap}>Doğum günü</Text>
                        <DateField mode="date" value={birthday} onChange={setBirthday} placeholder="Seç" clearable maximumDate={new Date()} />
                      </View>
                      <View style={{ flexDirection: 'row', gap: 8 }}>
                        {(['kız', 'erkek'] as const).map((g) => (
                          <Pressable accessibilityRole="button" {...stateProps({ selected: gender === g })} key={g} onPress={() => { tick(); const v = gender === g ? undefined : g; setGender(v); }}
                            style={[styles.chip, gender === g && styles.chipOn]}>
                            <Text style={[styles.chipText, gender === g && { color: colors.onSel }]}>{g === 'kız' ? 'Kız' : 'Erkek'}</Text>
                          </Pressable>
                        ))}
                      </View>
                      <ScrollView keyboardShouldPersistTaps="handled" horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, flexShrink: 0 }} contentContainerStyle={{ gap: 10 }}>
                        {childAvatars.map((a) => (
                          <Pressable key={a.id} onPress={() => { if (avatar !== a.id) tick(); setAvatar(a.id); }} accessibilityLabel={a.name} accessibilityRole="button" {...stateProps({ selected: avatar === a.id })}>
                            <Avatar id={a.id} size={46} ring={avatar === a.id} />
                          </Pressable>
                        ))}
                      </ScrollView>
                    </View>
                  )}
                </View>
              )}
            </Card>
          </View>

          {/* Onay (uzman-paylasim-v5): tek cümle açık durur, aşağıdaki düğme onun onayıdır; geri kalan her şey cümledeki altı çizili "açık rıza"ya
              dokununca açılır (Oguz, 24 Aralık 2026: ayrı "Ayrıntılı liste" bağlantısı yok; cümlenin tamamı aynı yazı tipi ve renkte).
              Aydınlatma burada yinelenmez: kayıt ekranında gösterilir (Oguz, 24 Aralık 2026; KVKK md. 10, İlke Kararı 2026/347) */}
          <Card style={{ paddingVertical: 4 }}>
            <Info title="Açık rızanın ayrıntısı" trigger={(open) => {
              const [before, after] = shareConsent(consentNames.length ? genitive(joinNames(consentNames)) : '', invite.clinician, invite.clinic).split(SHARE_LINK);
              return (
                <View style={{ gap: 6, paddingVertical: 12 }}>
                  <Text style={styles.h} accessibilityRole="header">Açık rıza</Text>
                  <Text style={styles.consent}>{before}<Text style={{ textDecorationLine: 'underline' }} onPress={open} suppressHighlighting accessibilityRole="link" accessibilityHint="Ayrıntısını açar">{SHARE_LINK}</Text>{after}</Text>
                </View>
              );
            }}><Details items={shareDetails(titled, !add)} /></Info>
            {/* Uzman değişimi: önceki uzmanın kayıtları (adı gizlenir), ayrı açık rıza (uzman-gecis-v2) */}
            {pastPicked.length > 0 && (
              <Pressable {...rowProps} style={[styles.checkRow, styles.sep]} onPress={() => { tick(); setHistory(!history); }}>
                <RowTarget onPress={() => { tick(); setHistory(!history); }} role="checkbox" state={{ checked: history }} label="Önceki uzmanın kayıtlarını da paylaş (adı gizlenir)" />
                <Check on={history} />
                <Text style={[styles.h, { flex: 1 }]}>Önceki uzmanın kayıtlarını da paylaş (adı gizlenir)</Text>
                <Info title="Önceki uzmanın kayıtları" text={historyConsent(joinNames(pastPicked.map((c) => c.name)), who)} />
              </Pressable>
            )}
            <Pressable style={[styles.checkRow, styles.sep]} onPress={() => { tick(); setAgreed(!agreed); }} accessibilityRole="checkbox" {...stateProps({ checked: agreed })}>
              <Check on={agreed} />
              <Text style={[styles.h, { flex: 1 }]}>Bu uzmanı tanıyorum ve çocuğun velisiyim (yasal temsilcisiyim).</Text>
            </Pressable>
          </Card>
          {/* Bilgi: rızanın parçası değil, kutuya ve düğmeye bağlı değil (ortak hukuk/30 §1.2) */}
          <Text style={styles.cap}>{MOYO_ACCESS}</Text>

          <Pressable needsOffscreenAlphaCompositing style={[styles.cta, { backgroundColor: colors.cta }, !canSend && { opacity: 0.45 }]} disabled={!canSend} onPress={() => { tap(); if (add) sendAdd(add); else send(child(), picked); }}
            accessibilityRole="button" {...stateProps({ disabled: !canSend })}>
            {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={[styles.ctaText, { color: colors.onCta }]}>Onayla ve paylaş</Text>}
          </Pressable>
          <Pressable onPress={add ? close : decline} disabled={busy} {...stateProps({ disabled: busy })} hitSlop={8} style={[{ alignSelf: 'center', paddingVertical: 6 }, busy && { opacity: 0.45 }]} accessibilityRole="button">
            <Text style={{ fontSize: 14, fontWeight: '600', color: add ? colors.muted : colors.danger }}>{add ? 'Vazgeç' : 'Bu davet bana ait değil'}</Text>
          </Pressable>
          <Text style={[styles.cap, { textAlign: 'center' }]}>Reddetmen uygulamayı kullanmanı engellemez.</Text>
        </View>
      )}
      {fromSetup && !busy && <SetupAccount />}
    </Screen>
  );
}

function Screen({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle} accessibilityRole="header">{title}</Text>
        <IconButton name="close" label="Kapat" onPress={onClose} />
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 48 }} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* ---------- Hesaplar bağlandı + çocuğun tabletini bağla (QR + yazılı kod) ---------- */

function Done({ invite, who, done, fromSetup, onClose, createChildCode }: {
  invite: PendingInvite; who: string; done: { childIds: string[]; newId?: string }; fromSetup: boolean; onClose: () => void;
  createChildCode: (id: string) => Promise<IssuedCode>;
}) {
  const { children } = useStore();
  const shared = children.filter((c) => done.childIds.includes(c.id));
  // Tablet bağlama: yeni eklenen çocuk, yoksa oyuna henüz bağlanmamış ilk paylaşılan çocuk. Kurulumda tablet sonra (cihaz kurulumu).
  const target = useMemo(() => (fromSetup ? undefined : shared.find((c) => c.id === done.newId && !c.linked) ?? shared.find((c) => !c.linked)), [shared, done.newId, fromSetup]);
  // Kod üretildiği çocuğa bağlı durur: o çocuk oyuna bağlanınca kart sıradaki çocuğa geçer, eski kod onun adıyla görünmez
  const [issued, setIssued] = useState<{ childId: string; code: IssuedCode } | undefined>();
  const code = issued && issued.childId === target?.id ? issued.code : undefined;
  const [busy, setBusy] = useState(false);
  const { ensureChildConsent, consentUi } = useChildConsent();
  const issue = async () => {
    if (!target) return;
    if (!(await ensureChildConsent(target.name))) return; // veli onayı: kod/QR'dan önce (hukuk/50 §1.3)
    setBusy(true);
    const childId = target.id;
    try { setIssued({ childId, code: await createChildCode(childId) }); }
    catch (e) { Alert.alert('Kod üretilemedi', errorText(e)); }
    finally { setBusy(false); }
  };
  const names = joinNames(shared.map((c) => c.name)) || 'çocuğun';
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Uzman bağla</Text>
        <IconButton name="close" label="Kapat" onPress={onClose} />
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 48 }}>
        <View style={styles.doneCard}>
          <View style={styles.doneIcon}><Ionicons name="checkmark" size={34} color={colors.white} /></View>
          <Text style={[styles.lead, { textAlign: 'center' }]} accessibilityRole="header">Hesaplar başarıyla bağlandı</Text>
          <Text style={[styles.small, { textAlign: 'center' }]}>
            {who} artık {names} ile ilgili onayladığın kayıtları görebilir. Paylaşımı istediğin an Uzmanım sekmesinden durdurabilirsin.
          </Text>
        </View>
        {target && !target.linked && (
          <Card style={{ gap: 12 }}>
            <Text style={styles.h} accessibilityRole="header">{target.name} için Leikki Oyun</Text>
            <GameSetupCard name={target.name} linked={target.linked} code={code} busy={busy} onIssue={issue} />
          </Card>
        )}
        <Pressable style={fromSetup ? styles.cta : styles.ghost} onPress={onClose} accessibilityRole="button">
          <Text style={fromSetup ? styles.ctaText : { color: colors.text, fontWeight: '700' }}>
            {fromSetup ? 'Devam' : target && !target.linked && !code ? 'Sonra bağlarım' : 'Tamam'}
          </Text>
        </Pressable>
      </ScrollView>
      {consentUi}
    </SafeAreaView>
  );
}

// "Açık rızanın ayrıntısı" penceresinin içi: başlık + cümle ya da maddeler
function Details({ items }: { items: ShareDetail[] }) {
  return (
    <View style={{ gap: 14 }}>
      {items.map((d) => (
        <View key={d.title} style={{ gap: 4 }}>
          <Text style={styles.label} accessibilityRole="header">{d.title}</Text>
          {!!d.text && <Text style={styles.consent}>{d.text}</Text>}
          {d.items?.map((t) => (
            <View key={t} style={{ flexDirection: 'row', gap: 8 }}>
              <Text style={styles.consent}>•</Text>
              <Text style={[styles.consent, { flex: 1 }]}>{t}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <View style={[styles.box, on && { backgroundColor: colors.sel, borderColor: colors.sel }]}>
      {on && <Ionicons name="checkmark" size={15} color={colors.onSel} />}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 10 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: colors.text },
  lead: { fontSize: 18, fontWeight: '700', color: colors.text, lineHeight: 25 },
  label: { fontSize: 13, fontWeight: '700', color: colors.text },
  h: { fontSize: 15, fontWeight: '600', color: colors.text },
  cap: { fontSize: 12, lineHeight: 17, color: colors.muted },
  small: { fontSize: 14, color: colors.muted, lineHeight: 20 },
  input: { backgroundColor: colors.inset, borderRadius: radius.sm, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: colors.text, marginTop: 4 },
  codeWrap: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderRadius: radius.sm, borderWidth: 1.5, borderColor: 'transparent', paddingHorizontal: 14, height: 54 },
  codeInput: { flex: 1, fontSize: 20, fontWeight: '800', letterSpacing: 4, color: colors.text },
  share: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', marginTop: 2, paddingHorizontal: 14, height: 40, borderRadius: radius.pill, backgroundColor: colors.inset },
  pickRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  newIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  chip: { paddingHorizontal: 14, height: 36, borderRadius: 18, borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: colors.sel, borderColor: colors.sel },
  chipText: { fontSize: 13, fontWeight: '600', color: colors.text },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 14 },
  box: { width: 24, height: 24, borderRadius: 7, borderWidth: 1.5, borderColor: colors.faint, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  consent: { fontSize: 14, lineHeight: 21, color: colors.text },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
  ghost: { height: 48, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.inset },
  doneCard: { alignItems: 'center', gap: 10, backgroundColor: colors.card, borderRadius: radius.lg, padding: 24, ...glass.card },
  doneIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.easy.fg, alignItems: 'center', justifyContent: 'center' },
});
