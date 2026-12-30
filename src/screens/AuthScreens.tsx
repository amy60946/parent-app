import React, { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, TextInput, Pressable, Image, Alert, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator, TextInputProps } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import FairyScene from '../components/FairyScene';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass, PALETTE, pageBg } from '../theme';
import { IconButton } from '../components/ui';
import TermsCheck from '../components/TermsCheck';
import SocialSignIn from '../components/SocialSignIn';
import * as Linking from 'expo-linking';
import { useAuth, authErrorText, mobileBrowser, PASSWORD_CHANGED, PASSWORD_CHANGED_ONLY, CURRENT_PASSWORD_WRONG } from '../lib/auth';
import { APP_AUTH_URL, appLinkFor, linkCopy } from '../lib/authLink';
import { track } from '../lib/track';
import { CODE_SOURCE } from '../components/CodeEntry';
import { clearPendingClinicInvite, getPendingClinicInvite, inviteFlowKey, isInviteToken, leaveInviteFlow, setPendingClinicInvite, typedInvite, typingInvite } from '../lib/clinicInvite';
import { InviteInfo, inviteInfo } from '../lib/clinic';
import { clearSignupConsent, markSignupConsent } from '../lib/legal';
import { tap } from '../lib/haptics';
import { mfaErrorText, needsCode, verifyCode } from '../lib/mfa';
import { cleanCode } from '../lib/mfaCore';
import { useLive } from '../lib/useLive';

const MIN_PASSWORD = 8;
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

/* ---------- Ortak parçalar ---------- */

// Tanıtım sitesindeki tanım (leikki.com.tr/ebeveyn, 24 Kasım 2026), uygulamanın "sen" diliyle
const MOYO_DEFINITION = 'Çocuğunun günlük rutinini planla, zorlandığı anları not et, ilerlemeyi gör.';

// Uygulama simgesi (M1) marka yazısının üstünde (8 Aralık 2026). Ekran okuyucu atlar: yazının etiketi yeter.
// Gölge sarmalayıcıda; görselin köşesi kırpıldığında gölge kesilmesin.
function AppIcon({ size = 76 }: { size?: number }) {
  const r = Math.round((size * 17) / 76);
  return (
    <View style={{ width: size, height: size, borderRadius: r, ...glass.cardEdge }} accessible={false}
      accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Image source={require('../../assets/icon.png')} style={{ width: size, height: size, borderRadius: r }} accessible={false}
        accessibilityIgnoresInvertColors />
    </View>
  );
}

export function Layout({ title, subtitle, onBack, logo, children }: {
  title: string; subtitle?: string; onBack?: () => void; logo?: boolean; children: React.ReactNode;
}) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.form}>
          <View style={{ height: 36, justifyContent: 'center' }}>
            {onBack && <IconButton name="chevron-back" label="Geri" onPress={onBack} />}
          </View>
          {/* Giriş formunda simge küçük (56 pt): klavye açılınca şifre alanı küçük telefonda da görünür kalsın */}
          {logo && <View style={{ marginTop: 28 }}><AppIcon size={56} /></View>}
          <Text style={[styles.brand, logo && { marginTop: 16 }]}>Leikki</Text>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          <View style={{ gap: 12, marginTop: 24 }}>{children}</View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Input({ secure, ...props }: TextInputProps & { secure?: boolean }) {
  const [hidden, setHidden] = useState(true);
  return (
    <View style={styles.inputWrap}>
      <TextInput
        {...props}
        accessibilityLabel={props.accessibilityLabel ?? props.placeholder}
        secureTextEntry={secure && hidden}
        placeholderTextColor={colors.muted}
        style={styles.input}
      />
      {secure && (
        <Pressable accessibilityRole="button" onPress={() => setHidden((h) => !h)} hitSlop={10} accessibilityLabel={hidden ? 'Şifreyi göster' : 'Şifreyi gizle'}>
          <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.muted} />
        </Pressable>
      )}
    </View>
  );
}

export function Cta({ label, onPress, busy, disabled }: { label: string; onPress: () => void; busy?: boolean; disabled?: boolean }) {
  return (
    <Pressable style={[styles.cta, (busy || disabled) && { opacity: busy ? 0.7 : 0.45 }]} onPress={() => { tap(); onPress(); }} disabled={busy || disabled}
      accessibilityRole="button" {...stateProps({ disabled: !!(busy || disabled) })}>
      {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={styles.ctaText}>{label}</Text>}
    </Pressable>
  );
}

export function LinkText({ children, onPress }: { children: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={8} style={{ alignSelf: 'center', paddingVertical: 6 }}>
      <Text style={styles.link}>{children}</Text>
    </Pressable>
  );
}

function Sent({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View style={styles.sent}>
      <Ionicons name={icon} size={22} color={colors.ink} />
      <Text style={{ flex: 1, fontSize: 13, color: colors.text, lineHeight: 19 }}>{text}</Text>
    </View>
  );
}

/* ---------- Çocuk oturumu açık kalmış cihaz ----------
   ParentApp yalnızca ebeveyn uygulamasıdır (16 Ekim 2026). Çocuk giriş kodunu Pofi Adası oyununa yazar.
   Eski sürümden kalan çocuk (anonim) oturumu varsa yalnızca bu cihazda kapatılır; çocuğun oyun bağlantısı silinmez. */

export function ChildHomeScreen() {
  const { signOutLocal } = useAuth();
  return (
    <View style={{ flex: 1, backgroundColor: '#0E0B2E' }}>
      <StatusBar style="light" />
      <FairyScene />
      <SafeAreaView style={[fairy.content, { justifyContent: 'center' }]}>
        <View style={[fairy.card, { alignItems: 'center', gap: 12 }]}>
          <Text style={fairy.cardTitle}>Leikki ebeveyn uygulamasıdır</Text>
          <Text style={{ color: '#E9E3FF', fontSize: 15, textAlign: 'center', lineHeight: 21 }}>
            Çocuğunun giriş kodu Leikki Oyun'da kullanılır. Ebeveyn olarak devam etmek için giriş yap.
          </Text>
          <Pressable accessibilityRole="button" onPress={signOutLocal} style={[fairy.cta, { alignSelf: 'stretch' }]}>
            <Text style={fairy.ctaText}>Ebeveyn girişine geç</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

/* ---------- Ebeveyn girişi ---------- */

function CodeBand({ code, text }: { code: string; text: string }) {
  return (
    <View style={styles.inviteBand} accessibilityRole="summary">
      <Ionicons name="key-outline" size={20} color={colors.ink} />
      <Text style={{ flex: 1, fontSize: 14, color: colors.text }}>Davet kodun {code}. {text}</Text>
    </View>
  );
}

export function LoginScreen({ navigation }: any) {
  const { signIn, resendConfirmation } = useAuth();
  const [email, setEmail, emailNow] = useLive('');
  const [password, setPassword, passwordNow] = useLive('');
  const [busy, setBusy, busyNow] = useLive(false);
  const [code, setCode] = useState<string | null>(null); // az önce yazılan kod: hangi hesapla kullanılacağı girişten önce görünür
  useFocusEffect(useCallback(() => {
    let live = true;
    inviteFlowKey().then((k) => { if (live) setCode(k && !isInviteToken(k) ? k : null); });
    return () => { live = false; };
  }, []));

  const submit = async () => {
    const email = emailNow(), password = passwordNow();
    if (busyNow()) return;
    if (!isEmail(email)) return Alert.alert('Geçerli bir e-posta adresi yaz.');
    if (!password) return Alert.alert('Şifreni yaz.');
    setBusy(true);
    try {
      await signIn(email, password);
    } catch (e) {
      const code = (e as { code?: string }).code;
      if (code === 'email_not_confirmed') {
        Alert.alert('E-posta doğrulanmadı', authErrorText(e), [
          { text: 'Vazgeç', style: 'cancel' },
          {
            text: 'Tekrar gönder',
            onPress: () => resendConfirmation(email)
              .then(() => Alert.alert('Gönderildi', 'Doğrulama bağlantısını tekrar gönderdik.'))
              .catch((err) => Alert.alert('Gönderilemedi', authErrorText(err))),
          },
        ]);
      } else {
        Alert.alert('Giriş yapılamadı', authErrorText(e));
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout title="Ebeveyn girişi" subtitle="Ailenin rutinlerine kaldığın yerden devam et." logo>
      {!!code && <CodeBand code={code} text="Giriş yapınca kullanılacak." />}
      <SocialSignIn />
      <Input value={email} onChangeText={setEmail} placeholder="E-posta" keyboardType="email-address"
        autoCapitalize="none" autoComplete="email" textContentType="emailAddress" />
      <Input value={password} onChangeText={setPassword} placeholder="Şifre" secure
        autoComplete="current-password" textContentType="password" onSubmitEditing={submit} />
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Forgot', { email })} hitSlop={8} style={{ alignSelf: 'flex-end' }}>
        <Text style={[styles.small, { color: colors.link, fontWeight: '600' }]}>Şifremi unuttum</Text>
      </Pressable>
      <Cta label="Giriş yap" onPress={submit} busy={busy} />
      <LinkText onPress={() => navigation.navigate('ExpertAsk')}>Hesabın yok mu? Kayıt ol</LinkText>
    </Layout>
  );
}

/* ---------- Açılış: Başla / Hesabım var (kullanıcı kararı 27 Ekim 2026; marka tasarımı sonra) ---------- */

// Bu ekrana dönüldü: süren davet girişi bırakıldı. Web'de Google'dan dönünce sayfa bu ekranla açılır; giriş bitene dek bırakılmış sayılmaz.
const useLeaveInviteFlow = () => {
  const { socialOpening } = useAuth();
  useFocusEffect(useCallback(() => { if (!socialOpening) leaveInviteFlow(); }, [socialOpening]));
};

export function WelcomeScreen({ navigation }: any) {
  // Uzman davet bağlantısıyla gelindiyse kod sorusu atlanır
  // Önceden kalan 6 haneli kod kod ekranında gösterilir: kişi "Devam" ya da "Kodsuz devam et" der
  const start = async () => {
    const k = await getPendingClinicInvite();
    if (k && !isInviteToken(k)) navigation.navigate('ExpertCode', { code: k });
    else navigation.navigate(k ? 'SignUp' : 'ExpertAsk');
  };
  useLeaveInviteFlow();
  // Web (tanıtım sayfasındaki "Ücretsiz başla" / "Giriş yap", 4 Kasım 2026): /app/?kayit ya da #kayit → kayıt akışı, ?giris / #giris → giriş
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const q = new URLSearchParams(window.location.search);
    const h = window.location.hash.replace('#', '');
    const giris = q.has('giris') || h === 'giris', kayit = q.has('kayit') || h === 'kayit';
    if (!giris && !kayit) return;
    window.history.replaceState(null, '', window.location.pathname);
    if (giris) navigation.navigate('Login'); else start();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <SafeAreaView style={[styles.safe, pageBg]}>
      <StatusBar style="dark" />
      {/* Kullanıcı isteği 24 Kasım 2026: marka yazısı + Moyo'nun tanımı (tanıtım sitesindeki tanım, uygulamanın "sen" diliyle);
          eski slogan kalktı. Geniş ekranda (web, iPad) içerik ve düğmeler ortada, en çok 420 nokta. */}
      <View style={[styles.narrow, { flex: 1, padding: 24, justifyContent: 'center', alignItems: 'center', gap: 16 }]}>
        <AppIcon />
        <Image source={require('../../assets/brand-wordmark.png')} style={{ width: 148, height: 52, marginVertical: 6, tintColor: colors.wordmark }} resizeMode="contain"
          accessibilityRole="image" accessibilityLabel="Leikki" accessibilityIgnoresInvertColors />
        <Text style={[styles.subtitle, { fontSize: 16, lineHeight: 23, textAlign: 'center', marginTop: 0 }]}>{MOYO_DEFINITION}</Text>
      </View>
      <View style={[styles.narrow, { padding: 24, gap: 12 }]}>
        <Cta label="Başla" onPress={start} />
        <Pressable onPress={() => navigation.navigate('Login')} style={styles.ghost} accessibilityRole="button">
          <Text style={styles.ghostText}>Hesabım var, giriş yap</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

// Davet kodun var mı? Hayır → kayıt · Evet → kod ekranı → kayıt · Hesabım var → giriş
// 3 Kasım 2026: yalnız uzman kodu değil, aile davet kodu da (8 karakter; akislar.md 19). Kodun türünü sistem anlar.
// Kodsuz devam: önceki denemede yazılan kod kayda gitmesin. Uzmanın bağlantısından gelen anahtar kalır.
const withoutCode = async (navigation: any) => {
  const k = await getPendingClinicInvite();
  if (k && !isInviteToken(k)) await clearPendingClinicInvite(k);
  navigation.navigate('SignUp');
};
export function ExpertAskScreen({ navigation }: any) {
  useLeaveInviteFlow();
  return (
    <Layout title="Davet kodun var mı?" subtitle={`${CODE_SOURCE}.`} onBack={() => navigation.goBack()}>
      <Cta label="Hayır" onPress={() => withoutCode(navigation)} />
      <Pressable onPress={() => navigation.navigate('ExpertCode')} style={styles.ghost} accessibilityRole="button">
        <Text style={styles.ghostText}>Evet</Text>
      </Pressable>
      <LinkText onPress={() => navigation.navigate('Login')}>Hesabın var mı? Giriş yap</LinkText>
    </Layout>
  );
}

export function ExpertCodeScreen({ navigation, route }: any) {
  const [code, setCode, codeNow] = useLive<string>(route.params?.code ?? '');
  const next = async (to: 'SignUp' | 'Login') => {
    const code = codeNow();
    if (code.length !== 6) return Alert.alert('Kod 6 karakter olmalı', `${CODE_SOURCE}: harfleri kontrol et.`);
    // Kod cihazda bekler, oturum açılınca kendiliğinden kullanılır: uzman kodunda davet ekranı, eşin kodunda aileye katılma
    await typedInvite(code);
    navigation.navigate(to);
  };
  return (
    <Layout title="Davet kodunu yaz" subtitle={`${CODE_SOURCE}. Hesabın açılınca kendiliğinden kullanılır.`} onBack={() => navigation.goBack()}>
      <TextInput value={code} onChangeText={(v) => { const c = v.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6); setCode(c); typingInvite(c); }} placeholder="KOD" placeholderTextColor={colors.faint}
        autoCapitalize="characters" autoCorrect={false} autoFocus onSubmitEditing={() => next('SignUp')} accessibilityLabel="Davet kodu" style={styles.bigCode} />
      <Cta label="Devam" onPress={() => next('SignUp')} />
      <LinkText onPress={() => next('Login')}>Hesabım var, bu kodla giriş yap</LinkText>
      <LinkText onPress={() => withoutCode(navigation)}>Kodsuz devam et</LinkText>
    </Layout>
  );
}

/* ---------- Kayıt ---------- */

export function SignUpScreen({ navigation, route }: any) {
  const { signUp, resendConfirmation } = useAuth();
  const [name, setName, nameNow] = useLive('');
  const [email, setEmail, emailNow] = useLive('');
  const [password, setPassword, passwordNow] = useLive('');
  const [busy, setBusy, busyNow] = useLive(false);
  const [sentTo, setSentTo] = useState<string | undefined>();
  const [terms, setTerms] = useState(false); // Kullanım Koşulları (önceden işaretli değil; hukuk/50 §1.1)
  // Uzman davet bağlantısıyla gelindiyse bant + kayıtta meta (akislar.md 10 adım 5). Kod, kayıttan sonraki "Kodun var mı?" ekranında.
  const [clinicKey, setClinicKey] = useState<string | undefined>();
  const [clinic, setClinic] = useState<InviteInfo | null>(null);
  useEffect(() => {
    getPendingClinicInvite().then(async (k) => {
      if (!k) return;
      setClinicKey(k);
      if (isInviteToken(k)) setClinic(await inviteInfo(k));
    });
  }, []);

  const submit = async () => {
    const name = nameNow(), email = emailNow(), password = passwordNow();
    if (busyNow()) return;
    if (!name.trim()) return Alert.alert('Adını yaz.');
    if (!isEmail(email)) return Alert.alert('Geçerli bir e-posta adresi yaz.');
    if (password.length < MIN_PASSWORD) return Alert.alert(`Şifre en az ${MIN_PASSWORD} karakter olmalı.`);
    if (!terms) return Alert.alert('Kullanım Koşulları', 'Hesap açmak için Kullanım Koşulları\'nı okuyup kabul etmelisin.');
    // Bağlantıdaki davet artık geçerli değilse (süresi doldu / kullanıldı) gönderilmez
    // Ekran açıkken gelen yeni uzman bağlantısı eskisinin yerine geçer; bekleyen kayıt silindiyse ya da değiştiyse eskisi gönderilmez
    const fresh = await getPendingClinicInvite();
    const key = !fresh ? undefined : fresh !== clinicKey ? (isInviteToken(fresh) ? fresh : undefined)
      : !clinic || clinic.status === 'open' || clinic.status === 'error' ? fresh : undefined;
    setBusy(true);
    try {
      // Kayıttan sonra uygulama daveti yeniden bağlamayı dener (aynı aile için zararsız), sonra davet ekranını açar
      if (!key && clinicKey) await clearPendingClinicInvite(clinicKey);
      await markSignupConsent(email); // oturum açılınca legal_accept('parent', …) ile yazılır (koşullar + aydınlatma gösterildi)
      const { needsConfirmation } = await signUp(email, password, name, key);
      if (needsConfirmation) setSentTo(email.trim());
    } catch (e) {
      await clearSignupConsent(); // kayıt olmadı: onay kimsenin hesabına yazılmasın
      Alert.alert('Kayıt olunamadı', authErrorText(e));
    } finally {
      setBusy(false);
    }
  };

  if (sentTo) {
    return (
      <Layout title="E-postanı kontrol et" onBack={() => navigation.navigate('Login')}>
        <Sent icon="mail-open-outline" text={`${sentTo} adresine hoş geldin e-postası gönderdik. İçindeki bağlantıya bu telefondan dokununca hesabın açılır.`} />
        <LinkText
          onPress={() => resendConfirmation(sentTo)
            .then(() => Alert.alert('Gönderildi', 'E-postayı tekrar gönderdik.'))
            .catch((e) => Alert.alert('Gönderilemedi', authErrorText(e)))}
        >
          E-posta gelmedi mi? Tekrar gönder
        </LinkText>
      </Layout>
    );
  }

  return (
    <Layout title="Kayıt ol" subtitle="Çocuklarına sorumluluk ver, gelişimlerini birlikte takip edin." onBack={() => navigation.goBack()}>
      {!!clinicKey && !isInviteToken(clinicKey) && (
        <CodeBand code={clinicKey} text="Hesabın açılınca kullanılacak." />
      )}
      {clinic?.status === 'open' && (
        <View style={styles.inviteBand} accessibilityRole="summary">
          <Ionicons name="briefcase-outline" size={20} color={colors.ink} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text }}>{clinic.clinician || clinic.clinic} seni davet etti</Text>
            <Text style={styles.small}>{[clinic.title, clinic.clinic].filter(Boolean).join(' · ') || 'Kayıt olunca davet hazır olacak.'}</Text>
          </View>
        </View>
      )}
      {!!clinic && clinic.status !== 'open' && clinic.status !== 'error' && (
        <Text style={[styles.small, { color: colors.danger }]}>
          {clinic.status === 'expired' ? 'Davetin süresi doldu (davetler 3 gün geçerli). Kayıttan sonra uzmanının yeni kodunu yazabilirsin.'
            : clinic.status === 'not_found' ? 'Davet bulunamadı. Kayıttan sonra uzmanının yeni kodunu yazabilirsin.'
            : 'Bu davet kullanılmış. Kayıttan sonra uzmanının yeni kodunu yazabilirsin.'}
        </Text>
      )}
      {/* Koşullar Google / Apple'dan dönünce "Kaydını tamamla" ekranında sorulur (akislar.md 33) */}
      <SocialSignIn />
      <Input value={name} onChangeText={setName} placeholder="Adın" maxLength={80} autoComplete="name" textContentType="name" />
      <Input value={email} onChangeText={setEmail} placeholder="E-posta" keyboardType="email-address"
        autoCapitalize="none" autoComplete="email" textContentType="emailAddress" />
      <Input value={password} onChangeText={setPassword} placeholder={`Şifre (en az ${MIN_PASSWORD} karakter)`} secure
        autoComplete="new-password" textContentType="newPassword" onSubmitEditing={submit} />
      {/* Hukuki satır (hukuk/50 §1.1; kullanıcı isteği 28 Ekim 2026: tek küçük satır, ayrıntı bağlantılarda): koşullar kutulu;
          aydınlatma ve gizlilik kutusuz bağlantı; açık rıza bu ekranda yok */}
      <TermsCheck on={terms} onChange={setTerms} navigation={navigation} />
      <Cta label="Kayıt ol" onPress={submit} busy={busy} disabled={!terms} />
      <LinkText onPress={() => navigation.navigate('Login')}>Zaten hesabın var mı? Giriş yap</LinkText>
    </Layout>
  );
}

/* ---------- Şifremi unuttum ---------- */

export function ForgotPasswordScreen({ navigation, route }: any) {
  const { sendPasswordReset } = useAuth();
  const [email, setEmail, emailNow] = useLive<string>(route.params?.email ?? '');
  const [busy, setBusy, busyNow] = useLive(false);
  const [sent, setSent] = useState<string | null>(null); // gönderilen adres (alan bu sırada değişebilir)

  const submit = async () => {
    const email = emailNow();
    if (busyNow()) return;
    if (!isEmail(email)) return Alert.alert('Geçerli bir e-posta adresi yaz.');
    setBusy(true);
    try {
      await sendPasswordReset(email);
      setSent(email.trim());
    } catch (e) {
      Alert.alert('Gönderilemedi', authErrorText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout title="Şifremi unuttum" subtitle="E-posta adresine şifre yenileme bağlantısı gönderelim." onBack={() => navigation.goBack()}>
      {sent ? (
        <Sent icon="mail-open-outline" text={`${sent} adresine bir bağlantı gönderdik. E-postadaki bağlantıya dokun ve yeni şifreni belirle. Bağlantı telefonda Leikki'yi, bilgisayarda Leikki'nin web sayfasını açar.`} />
      ) : (
        <>
          <Input value={email} onChangeText={setEmail} placeholder="E-posta" keyboardType="email-address"
            autoCapitalize="none" autoComplete="email" textContentType="emailAddress" onSubmitEditing={submit} />
          <Cta label="Bağlantı gönder" onPress={submit} busy={busy} />
        </>
      )}
    </Layout>
  );
}

/* ---------- Yeni şifre (e-postadaki bağlantıdan gelinir) ---------- */

export function NewPasswordScreen() {
  const { updatePassword, signOut, session, recovery, cancelPasswordChange } = useAuth();
  const email = session?.user.email;
  const voluntary = !recovery; // girişte zayıf şifre uyarısından geldi: Geri oturumu kapatmaz
  const [password, setPassword, passwordNow] = useLive('');
  const [again, setAgain, againNow] = useLive('');
  const [busy, setBusy, busyNow] = useLive(false);

  const submit = async () => {
    const password = passwordNow(), again = againNow();
    if (busyNow()) return;
    if (password.length < MIN_PASSWORD) return Alert.alert(`Şifre en az ${MIN_PASSWORD} karakter olmalı.`);
    if (password !== again) return Alert.alert('Şifreler aynı değil.');
    setBusy(true);
    try {
      const others = await updatePassword(password);
      Alert.alert(others ? 'Şifren güncellendi' : PASSWORD_CHANGED_ONLY, others ? undefined : OTHERS_LATER);
    } catch (e) {
      Alert.alert('Şifre güncellenemedi', authErrorText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout title="Yeni şifre belirle" subtitle={voluntary ? 'Güvenliğin için yeni bir şifre seç.' : email ? `${email} hesabın için yeni bir şifre seç. Bu hesap senin değilse geri dön.` : 'Hesabın için yeni bir şifre seç.'} onBack={voluntary ? cancelPasswordChange : signOut}>
      <Input value={password} onChangeText={setPassword} placeholder={`Yeni şifre (en az ${MIN_PASSWORD} karakter)`} secure
        autoComplete="new-password" textContentType="newPassword" />
      <Input value={again} onChangeText={setAgain} placeholder="Yeni şifre (tekrar)" secure
        autoComplete="new-password" textContentType="newPassword" onSubmitEditing={submit} />
      <Cta label="Şifreyi kaydet" onPress={submit} busy={busy} />
    </Layout>
  );
}

/* ---------- E-posta bağlantısı (web; ortak akislar.md 30) ---------- */

const OTHERS_LATER = 'Bağlantın düzelince şifreni bir kez daha değiştir; öteki cihazlar o zaman kapanır.';

// Bağlantı açılınca hemen doğrulanmaz: "Devam et" (e-posta tarayıcıları tek kullanımlık anahtarı önceden tüketmesin).
// Telefonun / tabletin tarayıcısında bağlantıyı uygulamaya aktarma seçeneği de var (Moyo yüklüyse açılır).
export function LinkConfirmScreen() {
  const { pendingLink, confirmLink, dismissLink } = useAuth();
  const [busy, setBusy] = useState(false);
  if (!pendingLink) return null;
  const copy = linkCopy(pendingLink.type);
  const go = async () => {
    setBusy(true);
    try { await confirmLink(); } finally { setBusy(false); }
  };
  return (
    <Layout title={copy.title} subtitle={copy.text}>
      <Cta label="Devam et" onPress={go} busy={busy} />
      {mobileBrowser() && (
        <LinkText onPress={() => { Linking.openURL(appLinkFor(pendingLink)).catch(() => {}); /* uygulama yoksa hiçbir şey açılmaz: Devam et burada kalır */ }}>Leikki yüklüyse uygulamada aç</LinkText>
      )}
      <LinkText onPress={dismissLink}>Vazgeç</LinkText>
    </Layout>
  );
}

// Bağlantıyla e-posta onaylandı: hesabın e-postası yazar (başkasının bağlantısıyla girildiyse fark edilsin)
export function EmailConfirmedScreen() {
  const { confirmedEmail, clearConfirmed, signOut } = useAuth();
  const web = Platform.OS === 'web';
  const phoneWeb = web && mobileBrowser();
  return (
    <Layout title="E-postan onaylandı"
      subtitle={`${confirmedEmail || 'Hesabın'} hesabı hazır.${phoneWeb ? ' Leikki uygulamasında e-posta ve şifrenle giriş yapabilirsin.' : ''}`}>
      <Cta label={web ? "Web'de devam et" : 'Devam et'} onPress={clearConfirmed} />
      {phoneWeb && <LinkText onPress={() => { Linking.openURL(APP_AUTH_URL).catch(() => {}); }}>Uygulamada devam et</LinkText>}
      <LinkText onPress={() => { clearConfirmed(); signOut(); }}>Bu e-posta senin değilse çıkış yap</LinkText>
    </Layout>
  );
}

/* ---------- Şifre değiştir (Aile › Hesap; ortak akislar.md 31) ---------- */

// Mevcut şifre + yeni şifre (iki kez). Yeni şifre kuralı kayıttakiyle aynı (sunucu sızıntı listesini de denetler, akislar 28).
// Başarıda bu cihazda oturum sürer, öteki cihazlarınki kapanır; "Şifren değişti" e-postasını sunucu gönderir.
type Field = 'current' | 'new' | 'again' | 'code';
export function PasswordChangeScreen({ navigation }: any) {
  const { changePassword, sendPasswordReset, session } = useAuth();
  const email = session?.user.email ?? '';
  const [current, setCurrent, currentNow] = useLive('');
  const [password, setPassword, passwordNow] = useLive('');
  const [again, setAgain, againNow] = useLive('');
  const [busy, setBusy, busyNow] = useLive(false);
  // Hata, ilgili alanın altında görünür (mevcut şifre yanlışsa ilk alanın altında)
  const [error, setErrorState] = useState<{ field: Field; text: string } | null>(null);
  const setError = (field: Field, text: string) => setErrorState({ field, text });
  // İki adımlı doğrulaması olan hesapta sunucu kod isterse alan aynı formda açılır (ortak uzman-guvenligi.md §1)
  const [askCode, setAskCode, askCodeNow] = useLive(false);
  const [code, setCode, codeNow] = useLive('');
  const clear = () => setErrorState(null);
  const errorAt = (field: Field) =>
    error?.field === field ? <Text style={styles.error} accessibilityLiveRegion="polite">{error.text}</Text> : null;

  const submit = async () => {
    const current = currentNow(), password = passwordNow(), again = againNow();
    if (busyNow()) return;
    clear();
    if (!current) return setError('current', 'Mevcut şifreni yaz.');
    if (password.length < MIN_PASSWORD) return setError('new', `Yeni şifre en az ${MIN_PASSWORD} karakter olmalı.`);
    if (password !== again) return setError('again', 'Şifreler aynı değil.');
    if (askCodeNow() && codeNow().length < 6) return setError('code', '6 haneli kodu yaz.');
    setBusy(true);
    try {
      if (askCodeNow()) {
        try { await verifyCode(codeNow()); setAskCode(false); } catch (e) { setCode(''); setError('code', mfaErrorText(e)); return; }
      }
      const others = await changePassword(current, password);
      track('settings.password');
      Alert.alert(others ? PASSWORD_CHANGED : PASSWORD_CHANGED_ONLY, others ? undefined : OTHERS_LATER, [{ text: 'Tamam', onPress: () => navigation.goBack() }]);
    } catch (e) {
      if (needsCode(e)) { setAskCode(true); return setError('code', 'Doğrulama uygulamandaki 6 haneli kodu yaz.'); }
      const text = authErrorText(e);
      setError(text === CURRENT_PASSWORD_WRONG ? 'current' : 'new', text);
    } finally {
      setBusy(false);
    }
  };
  const forgot = () => Alert.alert('Şifreni mi unuttun?', `${email} adresine şifre yenileme bağlantısı gönderelim.`, [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Gönder', onPress: async () => {
      try { await sendPasswordReset(email); Alert.alert('Bağlantı gönderildi', 'E-postadaki bağlantıya dokun ve yeni şifreni belirle.'); }
      catch (e) { Alert.alert('Gönderilemedi', authErrorText(e)); }
    } },
  ]);

  return (
    <Layout title="Şifre değiştir" subtitle={email ? `${email} hesabının şifresi` : undefined} onBack={() => navigation.goBack()}>
      <Input value={current} onChangeText={(v) => { setCurrent(v); clear(); }} placeholder="Mevcut şifre" secure
        autoComplete="current-password" textContentType="password" />
      {errorAt('current')}
      <Input value={password} onChangeText={(v) => { setPassword(v); clear(); }} placeholder={`Yeni şifre (en az ${MIN_PASSWORD} karakter)`} secure
        autoComplete="new-password" textContentType="newPassword" />
      {errorAt('new')}
      <Input value={again} onChangeText={(v) => { setAgain(v); clear(); }} placeholder="Yeni şifre (tekrar)" secure
        autoComplete="new-password" textContentType="newPassword" onSubmitEditing={submit} />
      {errorAt('again')}
      {askCode && <Input value={code} onChangeText={(v) => { setCode(cleanCode(v)); clear(); }} placeholder="6 haneli kod" accessibilityLabel="6 haneli doğrulama kodu"
        keyboardType="number-pad" autoComplete="one-time-code" textContentType="oneTimeCode" autoCorrect={false} onSubmitEditing={submit} />}
      {errorAt('code')}
      <Cta label="Şifreyi değiştir" onPress={submit} busy={busy} />
      <LinkText onPress={forgot}>Şifreni mi unuttun?</LinkText>
    </Layout>
  );
}

const fairy = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 24, width: '100%', maxWidth: 560, alignSelf: 'center' },
  card: {
    backgroundColor: PALETTE.scrim[0], borderRadius: 28, padding: 22,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)',
  },
  cardTitle: { fontSize: 20, fontWeight: '800', color: colors.white, textAlign: 'center' },
  cta: {
    height: 56, borderRadius: 18, backgroundColor: '#FFD36E', alignItems: 'center', justifyContent: 'center', marginTop: 20,
    shadowColor: '#FFD36E', shadowOpacity: 0.5, shadowRadius: 14, shadowOffset: { width: 0, height: 4 },
  },
  ctaText: { fontSize: 17, fontWeight: '800', color: '#3B2300' },
});

export const styles = StyleSheet.create({
  inviteBand: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: radius.md, padding: 14, ...glass.card },
  safe: { flex: 1 },
  error: { fontSize: 13, fontWeight: '600', color: colors.danger },
  scroll: { padding: 24, paddingTop: 8, flexGrow: 1 },
  form: { width: '100%', maxWidth: 372, alignSelf: 'center', flexGrow: 1 }, // kaydırma alanının içinde (420 - iki yanda 24 boşluk)
  narrow: { width: '100%', maxWidth: 420, alignSelf: 'center' }, // geniş ekranda form ve düğmeler ortada (24 Kasım 2026)
  brand: { fontSize: 13, fontWeight: '700', color: colors.muted, letterSpacing: 1, marginTop: 28 },
  title: { fontSize: 24, fontWeight: '700', color: colors.text, marginTop: 6 },
  subtitle: { fontSize: 13, color: colors.muted, marginTop: 6, lineHeight: 19 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.card, borderRadius: radius.sm,
    paddingHorizontal: 14,
  },
  input: { letterSpacing: 0, flex: 1, paddingVertical: 14, fontSize: 15, color: colors.text },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  ghost: { height: 52, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  ghostText: { color: colors.text, fontSize: 15, fontWeight: '700' },
  hero: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  bigCode: { height: 64, borderRadius: radius.sm, backgroundColor: colors.card, fontSize: 28, fontWeight: '800', letterSpacing: 8, textAlign: 'center', color: colors.text },
  ctaText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
  link: { fontSize: 13, fontWeight: '600', color: colors.link },
  small: { fontSize: 12, color: colors.muted },
  sent: { flexDirection: 'row', gap: 12, backgroundColor: colors.card, borderRadius: radius.md, padding: 16, alignItems: 'center', ...glass.card },
});
