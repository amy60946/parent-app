import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  View, Text, TextInput, Pressable, ScrollView, Alert, StyleSheet, ActivityIndicator, Animated, Easing, KeyboardAvoidingView, Platform,
} from 'react-native';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass, PALETTE } from '../theme';
import { useFlag } from '../clientConfig';
import { PARENT_PAYWALL_FLAG } from '../lib/billing';
import { Avatar } from '../components/ui';
import DateField from '../components/DateField';
import Info from '../components/Info';
import CodeEntry, { CodeResult, codeSource } from '../components/CodeEntry';
import { useStore } from '../store';
import { useAuth } from '../lib/auth';
import { track } from '../lib/track';
import { defaultChildAvatar, parentAvatarId } from '../data/avatars';
import ParentAvatarPicker from '../components/ParentAvatarPicker';
import { Step, childSteps, familySteps, relateSteps } from '../data/intake';
import { myAnswers, saveAnswer } from '../lib/intake';
import { AskIntakeConsent, useIntakeConsents } from '../components/IntakeConsent';
import { INTAKE_CONSENT_FLAG, saveIntakeConsent } from '../lib/intakeConsent';
import { afterSensitive, isSensitive, landingStep, mustAsk } from '../lib/intakeConsentRule';
import { PendingInvite, openInvite, pendingInvites } from '../lib/clinic';
import { guestRedeemedText, redeemGuestPass, takePendingGuestCode } from '../lib/guestPass';
import { clearPendingClinicInvite, getPendingClinicInvite } from '../lib/clinicInvite';
import { hintOf, errorText } from '../lib/errors';
import { useSetup } from '../setupContext';
import { useKeyboardHeight } from '../lib/useKeyboardHeight';
import { useAndroidKeyboard } from '../components/KeyboardSpace';
import ChildAvatarPicker, { LocalPhoto } from '../components/ChildAvatarPicker';
import { uploadChildPhoto } from '../lib/avatarPhoto';
import { tick, tap } from '../lib/haptics';
import { useReduceMotion } from '../lib/motion';

// İlk kurulum (kullanıcı kararları 27 Ekim 2026; ortak/sozlesme/akislar.md 16):
// aile soruları → sıradaki (çocuğunu ekle / davet kodum var) → çocuk (uzman daveti ya da form) → çocuk soruları → çocukların
// → hazırlanıyor → seni nasıl görsün → tanıdık mı ×3 → uygulama. Eşinin koduyla katılan çocuk adımlarını görmez.
// Uzman davetiyle (bağlantı ya da kayıttan önce yazılan kod) gelen aile önce "Uzman bağla"yı görür. Bağlanınca (kullanıcı kararı
// 3 Kasım 2026; benchmark NN/g: kısa, atlanabilir, nedeni söylenen sorular) "Aileni tanıyalım" sorulur: Başlayalım → aile soruları →
// her çocuğun soruları → "seni nasıl görsün"; Sonra → doğrudan "seni nasıl görsün", sorular Ben'de "Tanışma sorularını tamamla"da kalır.
// Böylece sorular uygulama rehberinden önce biter.
type Phase = 'start' | 'askIntake' | 'family' | 'next' | 'join' | 'childForm' | 'child' | 'children' | 'loading' | 'nickname' | 'relate';

export default function SetupScreen({ navigation, route }: any) {
  const { children } = useStore();
  const { finish } = useSetup();
  const referral = useFlag(PARENT_PAYWALL_FLAG); // kapalıyken aile davet kodu kullanılmaz ve anlatılmaz (30 Kasım 2026)
  const [phase, setPhase] = useState<Phase>(children.length ? 'children' : 'start');
  const [childId, setChildId] = useState<string | undefined>();
  const [joined, setJoined] = useState(false);
  const [invited, setInvited] = useState(false); // uzman daveti bağlandı: sorular bağlantıdan sonra
  const [queue, setQueue] = useState<string[]>([]); // davetli akışta sırası gelecek çocuklar
  const [busy, setBusy] = useState(false);

  // Başlangıç: bekleyen uzman daveti varsa "Uzman bağla" (kod hazır); kapatılırsa aile sorularıyla sürer
  useEffect(() => {
    if (phase !== 'start') return;
    (async () => {
      let invite: PendingInvite | undefined;
      // Kayıttan önce yazılan aile davet kodu (3 Kasım 2026): şimdi kullanılır; olmazsa nedeni ve sonra nereye yazılacağı söylenir
      const guest = await takePendingGuestCode();
      if (guest && referral) {
        try { Alert.alert('Davet kodu kullanıldı', guestRedeemedText(await redeemGuestPass(guest))); }
        catch (e) { Alert.alert('Davet kodu kullanılamadı', `${errorText(e)}\n\nKodu sonra Aile › Hesap › Kod gir bölümüne yazabilirsin.`); }
      }
      try {
        const key = await getPendingClinicInvite();
        if (key) {
          try {
            const r = await openInvite(key);
            if (r.kind === 'pending') invite = r.invite;
          } catch (e) {
            Alert.alert('Uzman daveti açılamadı', `${errorText(e)}\n\nKurulumdan sonra Uzmanım sekmesinden kodla bağlanabilirsin.`);
          }
          await clearPendingClinicInvite();
        }
        if (!invite) invite = (await pendingInvites().catch(() => []))[0];
      } finally {
        setPhase('family');
        if (invite) navigation.navigate('Invite', { invite, fromSetup: true });
      }
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // "Uzman bağla"dan dönüş: bağlandıysa önce "Aileni tanıyalım" (Başlayalım / Sonra), sonra "seni nasıl görsün"
  useEffect(() => {
    if (!route.params?.linked) return;
    navigation.setParams({ linked: undefined });
    setInvited(true);
    setPhase('askIntake');
  }, [route.params?.linked]); // eslint-disable-line react-hooks/exhaustive-deps

  // Davetli akış: aile sorularından sonra çocukların soruları sırayla, bitince "seni nasıl görsün"
  const nextChild = (rest: string[]) => {
    if (!rest.length) { setChildId(undefined); setPhase('nickname'); return; }
    setChildId(rest[0]);
    setQueue(rest.slice(1));
    setPhase('child');
  };

  // "Çocuğunu ekle": uzman daveti bekliyorsa önerisiyle davet ekranı, yoksa form
  const addChild = async () => {
    setBusy(true);
    try {
      const key = await getPendingClinicInvite();
      if (key) {
        try {
          const r = await openInvite(key);
          await clearPendingClinicInvite();
          if (r.kind === 'pending') return navigation.navigate('Invite', { invite: r.invite, fromSetup: true });
        } catch (e) {
          await clearPendingClinicInvite();
          Alert.alert('Uzman daveti açılamadı', `${errorText(e)}\n\nÇocuğunu kendin ekleyebilirsin; uzman kodunu sonra Aile › Hesap › Kod gir bölümüne yazabilirsin.`);
        }
      }
      const inv = (await pendingInvites().catch(() => []))[0];
      if (inv) return navigation.navigate('Invite', { invite: inv, fromSetup: true });
      setPhase('childForm');
    } finally {
      setBusy(false);
    }
  };

  const onCode = (r: CodeResult) => {
    if (r.kind === 'invite') return navigation.navigate('Invite', { invite: r.invite, fromSetup: true });
    if (r.kind === 'family') { setJoined(true); setPhase('nickname'); return; }
    if (r.kind === 'guest') { Alert.alert('Davet kodu kullanıldı', guestRedeemedText(r.trialEndsAt)); setPhase('next'); return; }
    Alert.alert('Bu daveti zaten kabul ettin', 'Paylaşım Uzmanım sekmesinde.');
  };

  const child = children.find((c) => c.id === childId);
  const done = () => finish(joined ? 'joined' : 'children');

  if (phase === 'start') return <Shell><ActivityIndicator color={colors.ink} style={{ flex: 1 }} /></Shell>;
  if (phase === 'askIntake') {
    return (
      <Center icon="clipboard-outline" title="Aileni tanıyalım" text="Birkaç kısa soru; öneriler ailene göre gelsin."
        foot="Yaklaşık 3 dakika"
        primary={{ label: 'Başlayalım', onPress: () => { track('intake.invited', { start: true }); setPhase('family'); } }}
        secondary={{ label: 'Sonra', onPress: () => { track('intake.invited', { start: false }); setPhase('nickname'); } }} />
    );
  }
  if (phase === 'family') {
    return <Questionnaire key="family" steps={familySteps} childId={null}
      onDone={() => (invited ? nextChild(children.map((c) => c.id)) : setPhase('next'))}
      onBackFirst={invited ? () => setPhase('askIntake') : undefined} />;
  }
  if (phase === 'child' && childId) {
    return <Questionnaire key={childId} steps={childSteps(child?.name ?? 'Çocuğun')} childId={childId} childName={child?.name}
      onDone={() => (invited ? nextChild(queue) : setPhase('children'))}
      onBackFirst={() => (invited ? setPhase('family') : setPhase('children'))} />;
  }
  if (phase === 'next') {
    return (
      <Center icon="people-outline" title="Şimdi aileni ekleyelim" text="Sonra başka çocuk da ekleyebilirsin."
        primary={{ label: 'Çocuğunu ekle', onPress: addChild, busy }}
        secondary={{ label: 'Davet kodum var', onPress: () => setPhase('join') }}
        onBack={() => setPhase('family')} />
    );
  }
  if (phase === 'join') {
    return (
      <Shell onBack={() => setPhase('next')}>
        <View style={{ flex: 1, justifyContent: 'center', gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
            <Text style={styles.title}>Kodu yaz</Text>
            <Info title="Hangi kod?" text={'Eşin Moyo\'da Aile › + › Ebeveyn bölümünden 6 haneli bir kod üretir; bu kodla aynı aileye katılırsın, çocuklar ve rutinler ortak olur. Uzmanından kod aldıysan onu da buraya yazabilirsin.' + (referral ? '\n\nBir aile sana 8 karakterli davet kodu gönderdiyse onu yaz: ücretsiz deneme süresi 7 gün uzar.' : '')} />
          </View>
          <Text style={[styles.text, { textAlign: 'center' }]}>{codeSource(referral)}</Text>
          <CodeEntry onResult={onCode} autoFocus />
        </View>
      </Shell>
    );
  }
  if (phase === 'childForm') {
    return <ChildForm first={!children.length} onBack={() => setPhase(children.length ? 'children' : 'next')}
      onSaved={(id) => { setChildId(id); setPhase('child'); }} />;
  }
  if (phase === 'children') {
    return <ChildrenList onContinue={() => setPhase('loading')} onAdd={() => setPhase('childForm')} />;
  }
  if (phase === 'loading') return <Loading onDone={() => setPhase('nickname')} />;
  if (phase === 'nickname') return <Nickname onDone={() => setPhase('relate')} />;
  return <Relate onDone={done} />;
}

/* ---------- ortak parçalar ---------- */

// onSkip: sağ üst köşede küçük "Geç" (tanışma soruları; kullanıcı kararı 20 Kasım 2026, ortak hukuk_notlari
// "Kullanıcının hukuk kararları" 7: soruların hepsi atlanabilir, atlanan soru yanıtsız kalır).
function Shell({ children, onBack, progress, onSkip }: { children: React.ReactNode; onBack?: () => void; progress?: number; onSkip?: () => void }) {
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.top}>
          <View style={{ width: 40 }}>
            {onBack && (
              <Pressable onPress={onBack} hitSlop={10} accessibilityRole="button" accessibilityLabel="Geri">
                <Ionicons name="chevron-back" size={24} color={colors.ink} />
              </Pressable>
            )}
          </View>
          {progress !== undefined && <Progress value={progress} />}
          <View style={{ width: 40, alignItems: 'flex-end' }}>
            {onSkip && (
              <Pressable onPress={onSkip} hitSlop={12} accessibilityRole="button" accessibilityLabel="Bu soruyu geç">
                <Text style={styles.skip}>Geç</Text>
              </Pressable>
            )}
          </View>
        </View>
        <View style={{ flex: 1, paddingHorizontal: 20, paddingBottom: 16 }}>{children}</View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// İlerleme çubuğu: değer değişince kayarak dolar (adımlar arası geçiş akıcı görünsün)
function Progress({ value }: { value: number }) {
  const w = useRef(new Animated.Value(value)).current;
  const reduce = useReduceMotion();
  useEffect(() => {
    Animated.timing(w, { toValue: value, duration: reduce ? 0 : 260, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, [value, w, reduce]);
  return (
    <View style={styles.track} accessibilityLabel={`İlerleme yüzde ${Math.round(value * 100)}`}>
      <Animated.View style={[styles.fill, { width: w.interpolate({ inputRange: [0, 1], outputRange: ['4%', '100%'], extrapolate: 'clamp' }) }]} />
    </View>
  );
}

type Btn = { label: string; onPress: () => void; busy?: boolean; disabled?: boolean };
type CenterProps = {
  icon: keyof typeof Ionicons.glyphMap; title: string; text?: string; primary: Btn; secondary?: Btn; info?: string;
  points?: { icon: string; text: string }[]; foot?: string; source?: string;
};
function Center({ onBack, progress, ...body }: CenterProps & { onBack?: () => void; progress?: number }) {
  return <Shell onBack={onBack} progress={progress}><CenterBody {...body} /></Shell>;
}

// Bilgi ekranı gövdesi: simge, başlık, metin, isteğe bağlı maddeler, kaynak ve alt not
function CenterBody({ icon, title, text, primary, secondary, info, points, foot, source }: CenterProps) {
  return (
    <>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
        <View style={styles.icon}><Ionicons name={icon} size={40} color={colors.ink} /></View>
        <Text style={[styles.title, { textAlign: 'center' }]} accessibilityRole="header">{title}</Text>
        {!!text && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8 }}>
            <Text style={[styles.text, { textAlign: 'center' }]}>{text}</Text>
            {!!info && <Info title={title} text={info} />}
          </View>
        )}
        {!!points?.length && (
          <View style={styles.points}>
            {points.map((pt) => (
              <View key={pt.text} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={styles.pointIcon}><Ionicons name={pt.icon as any} size={18} color={colors.ink} /></View>
                <Text style={[styles.text, { flex: 1 }]}>{pt.text}</Text>
              </View>
            ))}
          </View>
        )}
        {!!source && <Text style={[styles.cap, { textAlign: 'center' }]}>Kaynak: {source}</Text>}
      </View>
      <View style={{ gap: 10 }}>
        {!!foot && <Text style={[styles.cap, { textAlign: 'center' }]}>{foot}</Text>}
        <Cta {...primary} />
        {secondary && <Cta {...secondary} ghost />}
      </View>
    </>
  );
}

function Cta({ label, onPress, busy, disabled, ghost }: Btn & { ghost?: boolean }) {
  return (
    <Pressable onPress={() => { if (!ghost) tap(); onPress(); }} disabled={busy || disabled} accessibilityRole="button" {...stateProps({ disabled: !!(busy || disabled) })}
      style={[ghost ? styles.ghost : styles.cta, (busy || disabled) && { opacity: 0.45 }]}>
      {busy ? <ActivityIndicator color={ghost ? colors.ink : colors.onCta} /> : <Text style={ghost ? styles.ghostText : styles.ctaText}>{label}</Text>}
    </Pressable>
  );
}

/* ---------- soru akışı ---------- */

export function Questionnaire({ steps, childId, childName, onDone, onBackFirst }: {
  steps: Step[]; childId: string | null; childName?: string; onDone: () => void; onBackFirst?: () => void;
}) {
  const { session } = useAuth();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const [multi, setMulti] = useState<string[]>([]);
  const advancing = useRef(false);
  const step = steps[i];
  // Dokuz sorudan önce izin (ortak akislar.md 36): izin yoksa bu soruların yerinde izin ekranı durur
  const consents = useIntakeConsents();
  const ask = mustAsk(childId, consents.data, useFlag(INTAKE_CONSENT_FLAG));
  const asking = ask && isSensitive(step);
  const [consentBusy, setConsentBusy] = useState(false);
  const qCount = steps.filter((s) => s.kind === 'question').length;
  const qIndex = steps.slice(0, i + 1).filter((s) => s.kind === 'question').length;

  useEffect(() => { if (session) myAnswers(session.user.id, childId).then(setAnswers).catch(() => {}); }, [session, childId]);

  // Geçiş (kullanıcı geri bildirimi 28 Ekim 2026: "takılıp akıyor"): yanıt beklenmeden ilerlenir, kayıt arka planda;
  // yeni adım ilk karede saydam ve hafif kaymış çizilir, sonra yerine akar (yerel animasyon).
  const anim = useRef(new Animated.Value(1)).current;
  const dir = useRef(1);
  const reduce = useReduceMotion();
  useLayoutEffect(() => {
    if (reduce) { anim.setValue(1); return; }
    anim.setValue(0);
    Animated.timing(anim, { toValue: 1, duration: 240, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [i, anim, reduce]);
  const go = useCallback((target: number) => {
    advancing.current = false;
    if (target >= steps.length) return onDone();
    if (target < 0) return onBackFirst?.();
    const to = landingStep(steps, target, ask);
    const s = steps[to];
    if (s.kind === 'question' && s.multi) setMulti(answersRef.current[s.key] ?? []); // seçimler ilk karede hazır
    dir.current = to >= i ? 1 : -1;
    setI(to);
  }, [i, steps, ask, onDone, onBackFirst]);

  const approve = async () => {
    if (!childId || consentBusy) return;
    setConsentBusy(true);
    try {
      const next = await saveIntakeConsent(childId, true);
      setMulti(answersRef.current[steps[i].kind === 'question' ? steps[i].key : ''] ?? []);
      consents.set(next); // izin kesinleşince aynı yerde ilk soru görünür
      track('intake.consent', { on: true });
    } catch (e) {
      Alert.alert('Onay kaydedilemedi', errorText(e));
    } finally {
      setConsentBusy(false);
    }
  };
  const declineConsent = () => { track('intake.consent', { on: false }); go(afterSensitive(steps)); };

  const answer = (values: string[]) => {
    if (step.kind !== 'question' || advancing.current) return;
    advancing.current = true;
    answersRef.current = { ...answersRef.current, [step.key]: values };
    setAnswers(answersRef.current);
    saveAnswer(childId, step.key, values).catch((e) => Alert.alert('Yanıt kaydedilemedi', errorText(e)));
    track('intake.answer', { q: step.key });
    setTimeout(() => go(i + 1), step.multi ? 0 : 140); // tek seçimde seçilenin vurgusu bir an görünsün
  };

  // Geç: yanıt kaydedilmez (daha önce verilmiş yanıt varsa olduğu gibi kalır), sonraki adıma geçilir
  const skipQuestion = () => {
    if (step?.kind !== 'question' || advancing.current) return;
    track('intake.skip', { q: step.key });
    go(i + 1);
  };

  if (!step) return null;
  const back = i > 0 ? () => go((asking ? landingStep(steps, i, true) : i) - 1) : onBackFirst;
  const slide = { flex: 1, opacity: anim, transform: [{ translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [dir.current * 28, 0] }) }] };

  let body: React.ReactNode;
  if (asking) {
    body = <AskIntakeConsent child={childName ?? 'Çocuğun'} busy={consentBusy} onYes={approve} onSkip={declineConsent} />;
  } else if (step.kind !== 'question') {
    body = <CenterBody icon={step.icon as any} title={step.title} text={step.text} primary={{ label: (step.kind === 'intro' && step.cta) || 'Devam', onPress: () => go(i + 1) }}
      points={step.kind === 'intro' ? step.points : undefined} foot={step.kind === 'intro' ? step.foot : undefined}
      source={step.kind === 'note' ? step.source : undefined} />;
  } else {
    const chosen = step.multi ? multi : answers[step.key] ?? [];
    const skip = step.exclude ? answers[step.exclude] ?? [] : [];
    const options = step.options.filter((o) => !skip.includes(o.key));
    const toggle = (key: string, exclusive?: boolean) => setMulti((p) => {
      if (exclusive) return p.includes(key) ? [] : [key];
      const base = p.filter((k) => !step.options.find((o) => o.key === k)?.exclusive);
      return base.includes(key) ? base.filter((k) => k !== key) : [...base, key];
    });
    body = (
      <>
        <ScrollView contentContainerStyle={{ gap: 10, paddingBottom: 16 }} showsVerticalScrollIndicator={false}>
          {!!step.prefix && <Text style={[styles.text, { textAlign: 'center' }]}>{step.prefix}</Text>}
          <Text style={[styles.title, { textAlign: 'center', marginBottom: 8 }]} accessibilityRole="header">{step.title}</Text>
          {step.multi && <Text style={[styles.cap, { textAlign: 'center' }]}>Uyanların hepsini seç</Text>}
          {options.map((o) => {
            const on = chosen.includes(o.key);
            return (
              <Pressable key={o.key} onPress={() => { tick(); if (step.multi) toggle(o.key, o.exclusive); else answer([o.key]); }}
                accessibilityRole={step.multi ? 'checkbox' : 'button'} {...stateProps({ checked: on, selected: on })}
                style={[styles.option, on && styles.optionOn]}>
                <Text style={[styles.optionText, on && { color: colors.onSelSoft, fontWeight: '700' }]}>{o.label}</Text>
                {step.multi && <View style={[styles.box, on && styles.boxOn]}>{on && <Ionicons name="checkmark" size={14} color={colors.onSel} />}</View>}
              </Pressable>
            );
          })}
        </ScrollView>
        <View style={{ gap: 8 }}>
          {step.multi && <Cta label="İleri" onPress={() => answer(multi.filter((k) => !skip.includes(k)))} disabled={!multi.some((k) => !skip.includes(k))} />}
        </View>
      </>
    );
  }
  return (
    <Shell onBack={back} progress={qIndex / qCount} onSkip={step.kind === 'question' && !asking ? skipQuestion : undefined}>
      <Animated.View key={asking ? 'izin' : i} style={slide}>{body}</Animated.View>
    </Shell>
  );
}

/* ---------- çocuk formu ---------- */

function ChildForm({ first, onSaved, onBack }: { first: boolean; onSaved: (id: string) => void; onBack: () => void }) {
  const { addChild, children, familyId } = useStore();
  const [photo, setPhoto] = useState<LocalPhoto | null>(null);
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'kız' | 'erkek' | undefined>();
  const [birthday, setBirthday] = useState<string | undefined>();
  const [avatar, setAvatarState] = useState(defaultChildAvatar());
  const touched = useRef(false); // avatar elle seçilmediyse cinsiyet seçilince o cinsiyetin ilk Okti'si gelir
  const setAvatar = (a: string) => { touched.current = true; setAvatarState(a); };
  const pickGender = (g: 'kız' | 'erkek' | undefined) => { setGender(g); if (!touched.current && !photo) setAvatarState(defaultChildAvatar(g)); };
  const [busy, setBusy] = useState(false);
  const [picking, setPicking] = useState(false); // doğum günü seçicisi açıkken Kaydet gizli, seçici görünür kaydırılır
  const ios = useKeyboardHeight(), android = useAndroidKeyboard();
  const kb = ios || android; // klavye açıkken de Kaydet gizli: klavyenin üstüne binip formu kapatmasın (geri bildirim 28 Ekim)
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const save = async () => {
    const nm = name.trim();
    if (!nm) return Alert.alert('Çocuğunun adını yaz');
    const same = children.find((c) => c.name.trim().toLocaleLowerCase('tr') === nm.toLocaleLowerCase('tr'));
    if (same && !(await new Promise<boolean>((res) => Alert.alert(`Kayıtlarında ${same.name} adında bir çocuk var`, 'Aynı çocuğu iki kez eklemek istemiyorsan vazgeç.',
      [{ text: 'Vazgeç', style: 'cancel', onPress: () => res(false) }, { text: 'Yine de ekle', onPress: () => res(true) }])))) return;
    setBusy(true);
    let av = avatar;
    if (photo && familyId) {
      try { av = await uploadChildPhoto(familyId, photo.uri, photo.mime); }
      catch (e) { setBusy(false); return Alert.alert('Fotoğraf yüklenemedi', errorText(e)); }
    }
    const id = await addChild({ name: nm, avatar: av, gender, birthday });
    setBusy(false);
    if (id) onSaved(id);
  };
  return (
    <Shell onBack={onBack}>
      <ScrollView ref={scroll} contentContainerStyle={{ gap: 14, paddingBottom: 16 }} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <Text style={[styles.title, { textAlign: 'center' }]} accessibilityRole="header">{first ? 'İlk çocuğunu ekle' : 'Çocuk ekle'}</Text>
        <View>
          <Text style={styles.label}>Adı</Text>
          <TextInput value={name} onChangeText={setName} maxLength={40} placeholder="Çocuğunun adı" placeholderTextColor={colors.muted} style={styles.input}
            returnKeyType="done" autoCapitalize="words" />
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {([['kız', 'Kız'], ['erkek', 'Erkek']] as const).map(([k, l]) => (
            <Pressable key={k} onPress={() => { tick(); pickGender(gender === k ? undefined : k); }} style={[styles.chip, gender === k && styles.chipOn]}
              accessibilityRole="button" {...stateProps({ selected: gender === k })}>
              <Text style={[styles.chipText, gender === k && { color: colors.onSel }]}>{l}</Text>
            </Pressable>
          ))}
        </View>
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={styles.label}>Doğum günü (isteğe bağlı)</Text>
            <Info title="Doğum günü" text="Yaşına uygun rutin ve adım önermek ve oyunun dilini ayarlamak için kullanılır." />
          </View>
          <DateField mode="date" value={birthday} onChange={setBirthday} placeholder="Tarih seç" clearable maximumDate={new Date()}
            onOpenChange={(o) => { setPicking(o); if (o) setTimeout(() => scroll.current?.scrollTo({ y: 180, animated: true }), 60); }} />
        </View>
        <View>
          <Text style={styles.label}>Avatar: fotoğraflarından seç ya da bir simge</Text>
          <View style={{ paddingVertical: 4 }}>
            <ChildAvatarPicker avatar={avatar} photo={photo} onAvatar={setAvatar} onPhoto={setPhoto} gender={gender} />
          </View>
        </View>
      </ScrollView>
      {!picking && !kb && (
        <>
          {/* Veli beyanı satırı kaldırıldı (kullanıcı kararı 3 Kasım 2026): beyan Kullanım Koşulları'nda (hukuk/50 §1.4) */}
          <Cta label="Kaydet" onPress={save} busy={busy} disabled={!name.trim()} />
        </>
      )}
    </Shell>
  );
}

/* ---------- çocukların ---------- */

function ChildrenList({ onContinue, onAdd }: { onContinue: () => void; onAdd: () => void }) {
  const { children, renameChild } = useStore();
  const [edit, setEdit] = useState<string | undefined>();
  const [draft, setDraft] = useState('');
  return (
    <Shell>
      <ScrollView contentContainerStyle={{ gap: 10, paddingTop: 24 }} keyboardShouldPersistTaps="handled">
        <View style={[styles.icon, { alignSelf: 'center' }]}><Ionicons name="heart-outline" size={40} color={colors.ink} /></View>
        <Text style={[styles.title, { textAlign: 'center', marginBottom: 8 }]} accessibilityRole="header">Çocukların</Text>
        {children.map((c) => (
          <View key={c.id} style={styles.option}>
            <Avatar id={c.avatar} size={36} />
            {edit === c.id ? (
              <TextInput value={draft} onChangeText={setDraft} autoFocus maxLength={40} style={[styles.optionText, { paddingVertical: 0 }]}
                onEndEditing={() => { renameChild(c.id, draft); setEdit(undefined); }} />
            ) : (
              <Text style={[styles.optionText, { fontWeight: '700' }]}>{c.name}</Text>
            )}
            <Pressable onPress={() => { setEdit(c.id); setDraft(c.name); }} hitSlop={10} accessibilityLabel={`${c.name} adını düzenle`}>
              <Ionicons name="create-outline" size={20} color={colors.ink} />
            </Pressable>
          </View>
        ))}
      </ScrollView>
      <View style={{ gap: 10 }}>
        <Text style={[styles.cap, { textAlign: 'center' }]}>Sonra başka çocuk da ekleyebilirsin</Text>
        <Cta label="Devam" onPress={onContinue} disabled={!children.length} />
        <Cta label="Başka çocuk ekle" onPress={onAdd} ghost />
      </View>
    </Shell>
  );
}

/* ---------- hazırlanıyor ---------- */

function Loading({ onDone }: { onDone: () => void }) {
  const p = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(p, { toValue: 1, duration: 1500, easing: Easing.out(Easing.quad), useNativeDriver: false }).start(() => onDone());
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Shell>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <View style={styles.icon}><Ionicons name="search-outline" size={40} color={colors.ink} /></View>
        <Text style={[styles.title, { textAlign: 'center' }]}>Her çocuk için odak alanlarını belirliyoruz</Text>
        <View style={[styles.track, { flex: 0, width: '80%' }]}>
          <Animated.View style={[styles.fill, { width: p.interpolate({ inputRange: [0, 1], outputRange: ['4%', '100%'] }) }]} />
        </View>
      </View>
    </Shell>
  );
}

/* ---------- çocuğun seni nasıl görsün ---------- */

function Nickname({ onDone }: { onDone: () => void }) {
  const { parent, updateParent } = useStore();
  const [nick, setNick] = useState(parent.nickname && parent.nickname !== 'Ben' ? parent.nickname : '');
  const [avatar, setAvatar] = useState(parentAvatarId(parent.avatar));
  const save = () => {
    if (!nick.trim()) return Alert.alert('Takma adını yaz', 'Örneğin Anne, Baba, Teyze.');
    updateParent({ nickname: nick.trim(), avatar });
    onDone();
  };
  return (
    <Shell>
      <ScrollView contentContainerStyle={{ gap: 14, paddingTop: 16 }} keyboardShouldPersistTaps="handled">
        <View style={{ alignSelf: 'center' }}><Avatar id={avatar} size={88} ring /></View>
        <Text style={[styles.title, { textAlign: 'center' }]} accessibilityRole="header">Çocuğun seni oyunda nasıl görsün?</Text>
        <View>
          <Text style={styles.label}>Takma adın</Text>
          <TextInput value={nick} onChangeText={setNick} maxLength={20} placeholder="Örn. Anne" placeholderTextColor={colors.muted} style={styles.input} />
        </View>
        <View>
          <Text style={styles.label}>Oyundaki yüzün: Okti</Text>
          <ParentAvatarPicker value={avatar} onChange={setAvatar} />
        </View>
      </ScrollView>
      <Cta label="İleri" onPress={save} disabled={!nick.trim()} />
    </Shell>
  );
}

/* ---------- tanıdık geliyor mu ×3 ---------- */

const scenes: Record<'remind' | 'chart' | 'tired', { bg: string; icons: (keyof typeof Ionicons.glyphMap)[] }> = {
  remind: { bg: '#FDE9D9', icons: ['chatbubble-ellipses-outline', 'repeat-outline', 'game-controller-outline'] },
  chart: { bg: '#E6F4EA', icons: ['calendar-outline', 'star-outline', 'trending-down-outline'] },
  tired: { bg: '#E6EAF5', icons: ['moon-outline', 'battery-dead-outline', 'cafe-outline'] },
};

function Relate({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const [busy, setBusy] = useState(false);
  const r = relateSteps[i];
  const sc = scenes[r.scene];
  const pick = async (v: 'yes' | 'no') => {
    if (busy) return;
    setBusy(true);
    try { await saveAnswer(null, r.key, [v]); } catch { /* bir sonraki kurulumda tekrar sorulmaz; geç */ }
    setBusy(false);
    if (i + 1 < relateSteps.length) setI(i + 1); else onDone();
  };
  const skip = () => {
    if (busy) return;
    track('intake.skip', { q: r.key });
    if (i + 1 < relateSteps.length) setI(i + 1); else onDone();
  };
  return (
    <Shell onBack={i > 0 ? () => setI(i - 1) : undefined} progress={(i + 1) / relateSteps.length} onSkip={skip}>
      <View style={{ flex: 1, gap: 16, justifyContent: 'center' }}>
        <Text style={[styles.title, { textAlign: 'center' }]} accessibilityRole="header">Bu cümle sana tanıdık geliyor mu?</Text>
        <View style={[styles.scene, { backgroundColor: sc.bg }]}>
          <Text style={styles.quote}>“{r.quote}”</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 18, paddingVertical: 24 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {sc.icons.map((ic, k) => (
              <View key={ic} style={[styles.sceneIcon, k === 1 && { transform: [{ translateY: -10 }] }]}>
                <Ionicons name={ic} size={34} color={PALETTE.ink[0]} />
              </View>
            ))}
          </View>
        </View>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}><Cta label="Hayır" onPress={() => pick('no')} ghost busy={busy} /></View>
        <View style={{ flex: 1 }}><Cta label="Evet" onPress={() => pick('yes')} busy={busy} /></View>
      </View>
    </Shell>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10, minHeight: 48 },
  skip: { fontSize: 15, fontWeight: '600', color: colors.muted },
  track: { flex: 1, height: 8, borderRadius: 4, backgroundColor: colors.inset, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4, backgroundColor: colors.progress },
  icon: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.text, lineHeight: 29 },
  points: { alignSelf: 'stretch', gap: 14, backgroundColor: colors.card, borderRadius: radius.md, padding: 16, marginTop: 8, ...glass.card },
  pointIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 15, color: colors.muted, lineHeight: 21 },
  cap: { fontSize: 12, color: colors.muted },
  label: { fontSize: 13, fontWeight: '600', color: colors.muted, marginBottom: 6 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 54, paddingHorizontal: 16, paddingVertical: 12, borderRadius: radius.md, backgroundColor: colors.card, borderWidth: 1.5, borderColor: 'transparent' },
  optionOn: { borderColor: 'transparent', backgroundColor: colors.selSoft },
  optionText: { flex: 1, fontSize: 15, color: colors.text },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center' },
  boxOn: { backgroundColor: colors.sel, borderColor: colors.sel },
  input: { backgroundColor: colors.card, borderRadius: radius.sm, paddingHorizontal: 14, paddingVertical: 13, fontSize: 16, color: colors.text },
  chip: { paddingHorizontal: 18, height: 40, borderRadius: 20, borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: colors.sel, borderColor: colors.sel },
  chipText: { fontSize: 14, fontWeight: '600', color: colors.text },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onCta, fontSize: 16, fontWeight: '700' },
  ghost: { height: 52, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  ghostText: { color: colors.text, fontSize: 16, fontWeight: '700' },
  scene: { borderRadius: radius.lg, padding: 20 },
  quote: { fontSize: 18, fontWeight: '700', color: '#4A2B12', textAlign: 'center', lineHeight: 25 },
  sceneIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.75)', alignItems: 'center', justifyContent: 'center' },
});
