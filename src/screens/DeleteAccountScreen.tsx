import { trUpper } from '../lib/trCase';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ActivityIndicator, Alert, Platform } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import { IconButton } from '../components/ui';
import { useStore } from '../store';
import { useAuth } from '../lib/auth';
import { useParentTasks, memberName } from '../parentTasks';
import { track } from '../lib/track';
import type { AppleGrant } from '../lib/deleteAccountCore';
import { errorText, hintOf } from '../lib/errors';
import { supabase } from '../lib/supabase';
import { reauthWith, recentOAuth } from '../lib/socialAccount';
import { hasTotp, holdMfa, mfaErrorText, needsCode, verifyCode } from '../lib/mfa';
import { cleanCode } from '../lib/mfaCore';
import Sheet from '../components/Sheet';
import { tap } from '../lib/haptics';
import { useLive } from '../lib/useLive';

// Hesabımı sil (hukuk/50 §5.1; ortak delete_account(); Apple 5.1.1(v)). Ailede tek ebeveynse
// ailenin bütün verisi silinir; başka ebeveyn varsa yalnız bu hesap. Onay: "SİL" yazılır.
export default function DeleteAccountScreen({ navigation }: any) {
  const { isOnlyParent, deleteAccount } = useStore();
  const { signOutLocal, session, signInWithGoogle, signInWithApple } = useAuth();
  // Son adım: şifre (kullanıcı isteği 24 Kasım 2026; ortak akislar.md 28): yanlışsa silme yok
  const [askPw, setAskPw] = useState(false);
  // İki adımlı doğrulaması olan hesapta yeniden giriş oturumu ilk adıma düşürür: aynı pencerede kod istenir (ortak uzman-guvenligi.md §1).
  // Kapı (MfaGate) o sırada araya girmesin diye tutulur; pencere kapanınca yeniden bakar.
  const [askCode, setAskCode, askCodeNow] = useLive(false);
  const hold = useRef<(() => void) | null>(null);
  const pending = useRef<{ uid: string | undefined; apple?: AppleGrant } | null>(null);
  const letGo = () => { pending.current = null; hold.current?.(); hold.current = null; };
  useEffect(() => letGo, []); // eslint-disable-line react-hooks/exhaustive-deps
  const closeAsk = () => { setAskPw(false); setAskCode(false); setPw(''); letGo(); };
  const [pw, setPw, pwNow] = useLive('');
  const [pwErr, setPwErr] = useState('');
  const pt = useParentTasks();
  const [only, setOnly] = useState<boolean | null>(null);
  const [unknown, setUnknown] = useState(false);
  const [typed, setTyped] = useState('');
  const [busy, setBusy, busyNow] = useLive(false);
  // Neyin silineceği bilinmeden silme açılmaz; okunamadıysa "ailen de silinir" diye kesin konuşulmaz
  const readFamily = useCallback(() => { setUnknown(false); isOnlyParent().then(setOnly).catch(() => setUnknown(true)); }, [isOnlyParent]);
  useEffect(() => { readFamily(); }, [readFamily]);
  const other = pt.members.find((m) => m.id !== pt.me);
  const ok = trUpper(typed.trim()) === 'SİL' && only !== null && !busy;

  const openPw = () => { setPw(''); setPwErr(''); setAskCode(false); setAskPw(true); };
  // Yeniden giriş tamam: doğrulaması varsa kod, yoksa silme. Kayıt okunamazsa silme başlamaz.
  const afterLogin = async (uid: string | undefined, apple?: AppleGrant) => {
    pending.current = { uid, apple };
    let code: boolean;
    try { code = await hasTotp(); } catch (e) { setBusy(false); setAskPw(false); letGo(); Alert.alert('Hesap silinemedi', mfaErrorText(e)); return; }
    if (!pending.current) return;
    if (!code) { setAskPw(false); return finish(uid); }
    setBusy(false); setPw(''); setPwErr(''); setAskCode(true); setAskPw(true);
  };
  const delWithCode = async () => {
    if (busyNow()) return;
    const attempt = pending.current;
    if (!attempt) return;
    if (pwNow().length < 6) return setPwErr('6 haneli kodu yaz.');
    setBusy(true); setPwErr('');
    try { await verifyCode(pwNow()); } catch (e) { setBusy(false); setPw(''); setPwErr(mfaErrorText(e)); return; }
    if (pending.current !== attempt) return;
    setAskPw(false); setAskCode(false);
    await finish(attempt.uid);
  };
  // Google / Apple hesabı (ortak akislar.md 33): şifre yerine aynı hesapla yeniden giriş. Başka hesap seçilirse auth.tsx oturumu
  // kapatır, silme sürmez. Web'de sayfa Google'a gidip döner; dönünce kişi bu ekrana yeniden gelir (son 10 dakikadaki giriş yeter).
  const via = reauthWith(session?.user, Platform.OS === 'ios');
  const confirm = () => {
    if (!via) return openPw();
    const uid = session?.user.id;
    if (via === 'google' && Platform.OS === 'web' && recentOAuth(session?.access_token)) return finish(uid);
    const who = via === 'apple' ? 'Apple' : 'Google';
    Alert.alert(`${who} ile yeniden gir`, `Hesabını silmek için ${who} ile bir kez daha giriş yapman gerekiyor.`, [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Devam et', onPress: async () => {
        setBusy(true);
        hold.current = holdMfa();
        if (via === 'google') {
          const r = await signInWithGoogle(session?.user.email);
          if (r === 'ok') return afterLogin(uid);
          if (r !== 'redirect') { setBusy(false); letGo(); }
          return;
        }
        const r = await signInWithApple();
        if (r.outcome !== 'ok') { setBusy(false); letGo(); return; }
        await afterLogin(uid, r.code && r.receivedAt != null ? { code: r.code, receivedAt: r.receivedAt } : undefined);
      } },
    ]);
  };
  const del = async () => {
    const email = session?.user.email;
    const uid = session?.user.id;
    const pw = pwNow();
    if (!email || !pw || busyNow()) return;
    setBusy(true);
    setPwErr('');
    // Şifreyi doğrula: yeni oturum aynı hesapla açılır, sunucu "son girişi" görür (delete_recent_login)
    hold.current ??= holdMfa();
    const { error: signErr } = await supabase.auth.signInWithPassword({ email, password: pw });
    if (signErr) {
      setBusy(false); letGo();
      setPwErr((signErr as { code?: string }).code === 'invalid_credentials' || /invalid login/i.test(signErr.message) ? 'Şifre yanlış.' : errorText(signErr));
      return;
    }
    await afterLogin(uid);
  };
  // uid: silmeyi başlatan hesap. Bu arada oturum başka hesaba geçtiyse (ör. öteki sekme) o hesap silinmez.
  const finish = async (uid: string | undefined) => {
    setBusy(true);
    try {
      const now = (await supabase.auth.getSession()).data.session?.user.id;
      if (!uid || now !== uid) {
        setBusy(false); letGo();
        return Alert.alert('Hesap silinmedi', 'Bu arada başka bir hesapla giriş yapılmış. Silmek istediğin hesapla yeniden giriş yap.');
      }
      track('account.delete', { only: !!only });
      await deleteAccount(uid, pending.current?.apple);
      await signOutLocal();
      Alert.alert('Hesabın silindi');
    } catch (e) {
      setBusy(false);
      // Sunucu kod istedi (ör. doğrulama az önce başka cihazda açıldı): kapı tutulurken aynı pencerede sorulur
      if (needsCode(e)) { pending.current ??= { uid }; hold.current ??= holdMfa(); setPw(''); setPwErr(''); setAskCode(true); setAskPw(true); return; }
      letGo();
      if (hintOf(e) === 'recent_login_required') {
        if (via) return Alert.alert('Hesap silinemedi', 'Güvenliğin için yeniden giriş yapıp tekrar dene.');
        openPw(); setPwErr('Güvenliğin için şifreni yeniden gir.'); return;
      }
      Alert.alert('Hesap silinemedi', errorText(e));
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.top}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        <Text style={styles.topTitle}>Hesabımı sil</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        {unknown ? (
          <View style={styles.card}>
            <Text style={styles.text}>Nelerin silineceğini şu an okuyamadık. İnternet bağlantını kontrol edip yeniden dene.</Text>
            <Text style={styles.link} onPress={readFamily} accessibilityRole="button">Tekrar dene</Text>
          </View>
        ) : only === null ? <ActivityIndicator color={colors.ink} /> : only ? (
          <View style={styles.card}>
            <Text style={styles.h}>Hesabını silersen ailen de silinir.</Text>
            <Text style={styles.text}>Ailende başka ebeveyn olmadığı için şunlar kalıcı olarak silinir:</Text>
            {[
              'hesabın ve çocuk profillerin,',
              'rutinler, onaylar, ödüller, inci ve Güneş Taşı geçmişi,',
              'mesajlar, fotoğraflar ve sesli mesajlar,',
              'davranış kayıtları (zor anlar) ve tanışma yanıtları,',
              'uzman paylaşımları (uzmanın erişimi hemen biter) ve uzmanın bu çocuklar için tuttuğu notlar, davranış hedefleri ve öteki kayıtlar,',
              'oyun yedekleri.',
            ].map((t) => (
              <View key={t} style={{ flexDirection: 'row', gap: 8 }}><Text style={styles.text}>•</Text><Text style={[styles.text, { flex: 1 }]}>{t}</Text></View>
            ))}
            <Text style={styles.text}>Çocuğunun cihazındaki Leikki Oyun'un aileyle bağlantısı kapanır.</Text>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.h}>Yalnız senin hesabın silinir.</Text>
            <Text style={styles.text}>Aile, çocuklar ve kayıtlar ailendeki öteki ebeveynde{other ? ` (${memberName(other)})` : ''} kalır.</Text>
          </View>
        )}
        <Text style={styles.cap}>
          Kanunen saklamamız gereken ödeme kayıtları ve ekip işlem kaydı, e-posta adresin çıkarılarak süresi dolana kadar tutulur.{' '}
          <Text style={styles.link} onPress={() => navigation.navigate('LegalText', { key: 'gizlilik' })}>Ayrıntı</Text>
        </Text>
        <Text style={styles.h}>Bu işlem geri alınamaz. Onaylamak için SİL yaz:</Text>
        <TextInput value={typed} onChangeText={setTyped} autoCapitalize="characters" placeholder="SİL" placeholderTextColor={colors.faint}
          style={styles.input} accessibilityLabel="Onay için SİL yaz" />
        <Pressable needsOffscreenAlphaCompositing onPress={confirm} disabled={!ok} style={[styles.cta, !ok && { opacity: 0.4 }]} accessibilityRole="button">
          {busy ? <ActivityIndicator color={colors.white} /> : (
            <><Ionicons name="trash-outline" size={18} color={colors.white} /><Text style={styles.ctaText}>Hesabımı kalıcı olarak sil</Text></>
          )}
        </Pressable>
      </ScrollView>
      <Sheet visible={askPw} title={askCode ? 'Hesabını silmek için doğrulama kodunu gir' : 'Hesabını silmek için şifreni gir'} onClose={() => { if (!busyNow()) closeAsk(); }}
        footer={(
          <Pressable needsOffscreenAlphaCompositing onPress={() => { tap(); if (askCodeNow()) delWithCode(); else del(); }} disabled={!pw || busy} style={[styles.cta, { marginTop: 12 }, (!pw || busy) && { opacity: 0.4 }]} accessibilityRole="button">
            {busy ? <ActivityIndicator color={colors.white} /> : <Text style={styles.ctaText}>Hesabımı sil</Text>}
          </Pressable>
        )}>
        {askCode ? (
          <TextInput key="kod" value={pw} onChangeText={(v) => { setPw(cleanCode(v)); setPwErr(''); }} autoFocus keyboardType="number-pad" autoComplete="one-time-code" textContentType="oneTimeCode"
            placeholder="6 haneli kod" placeholderTextColor={colors.faint} style={[styles.input, { backgroundColor: colors.inset }]} accessibilityLabel="6 haneli doğrulama kodu"
            onSubmitEditing={delWithCode} returnKeyType="done" />
        ) : <TextInput key="sifre" value={pw} onChangeText={(v) => { setPw(v); setPwErr(''); }} secureTextEntry autoFocus autoCapitalize="none" autoComplete="password"
          textContentType="password" placeholder="Şifren" placeholderTextColor={colors.faint} style={[styles.input, { backgroundColor: colors.inset }]} accessibilityLabel="Şifren"
          onSubmitEditing={del} returnKeyType="done" />}
        {!!pwErr && <Text style={[styles.text, { color: colors.danger }]}>{pwErr}</Text>}
      </Sheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 6 },
  topTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: 16, gap: 8, ...glass.card },
  h: { fontSize: 15, fontWeight: '700', color: colors.text },
  text: { fontSize: 14, lineHeight: 20, color: colors.muted },
  cap: { fontSize: 12, lineHeight: 17, color: colors.muted },
  link: { color: colors.link, fontWeight: '700', textDecorationLine: 'underline' },
  input: { letterSpacing: 0, backgroundColor: colors.card, borderRadius: radius.sm, paddingHorizontal: 14, height: 48, fontSize: 16, fontWeight: '700', color: colors.text },
  cta: { flexDirection: 'row', gap: 8, height: 52, borderRadius: radius.pill, backgroundColor: colors.danger, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.white, fontSize: 15, fontWeight: '700' },
});
