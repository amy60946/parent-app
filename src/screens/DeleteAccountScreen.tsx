import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, ActivityIndicator, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import { IconButton } from '../components/ui';
import { useStore } from '../store';
import { useAuth } from '../lib/auth';
import { useBilling } from '../billing';
import { useParentTasks, memberName } from '../parentTasks';
import { track } from '../lib/track';
import { storeManage, storeSubscription } from '../lib/purchases';
import { errorText, hintOf } from '../lib/errors';
import { supabase } from '../lib/supabase';
import { reauthWith, recentOAuth } from '../lib/socialAccount';
import Sheet from '../components/Sheet';
import { tap } from '../lib/haptics';

// Hesabımı sil (hukuk/50 §5.1; ortak delete_account()). Etkin App Store aboneliği varsa önce uyarı (Apple 5.1.1(v):
// ödeme Apple'da sürer, önce iptal; silme yine serbest). Abonelik sunucudan ve bu Apple Kimliği'nden (RevenueCat) okunur. Ailede tek ebeveynse
// ailenin bütün verisi silinir; başka ebeveyn varsa yalnız bu hesap. Onay: "SİL" yazılır.
export default function DeleteAccountScreen({ navigation }: any) {
  const { isOnlyParent, deleteAccount } = useStore();
  const { signOutLocal, session, signInWithGoogle, signInWithApple } = useAuth();
  // Son adım: şifre (kullanıcı isteği 24 Kasım 2026; ortak akislar.md 28): yanlışsa silme yok
  const [askPw, setAskPw] = useState(false);
  const [pw, setPw] = useState('');
  const [pwErr, setPwErr] = useState('');
  const { access } = useBilling();
  const pt = useParentTasks();
  const [only, setOnly] = useState<boolean | null>(null);
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [store, setStore] = useState<{ active: boolean; willRenew: boolean } | null>(null);
  useEffect(() => { isOnlyParent().then(setOnly).catch(() => setOnly(true)); }, [isOnlyParent]);
  useEffect(() => { storeSubscription().then(setStore); }, []);
  const other = pt.members.find((m) => m.id !== pt.me);
  const subscribed = (store?.active && store.willRenew) || (!store && access?.state === 'premium' && access.autoRenew !== false);
  const ok = typed.trim().toLocaleUpperCase('tr') === 'SİL' && !busy;

  const openPw = () => { setPw(''); setPwErr(''); setAskPw(true); };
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
        if (via === 'google') {
          const r = await signInWithGoogle(session?.user.email);
          if (r === 'ok') return finish(uid);
          if (r !== 'redirect') setBusy(false);
          return;
        }
        const r = await signInWithApple();
        if (r.outcome !== 'ok') return setBusy(false);
        // Apple iznini kaldır; olmazsa silme yine sürer (Apple TN3194)
        if (r.code) await supabase.functions.invoke('apple-revoke', { body: { app: 'com.parentapp.ios', code: r.code } }).catch(() => {});
        await finish(uid);
      } },
    ]);
  };
  const del = async () => {
    const email = session?.user.email;
    const uid = session?.user.id;
    if (!email || !pw) return;
    setBusy(true);
    setPwErr('');
    // Şifreyi doğrula: yeni oturum aynı hesapla açılır, sunucu "son girişi" görür (delete_recent_login)
    const { error: signErr } = await supabase.auth.signInWithPassword({ email, password: pw });
    if (signErr) {
      setBusy(false);
      setPwErr((signErr as { code?: string }).code === 'invalid_credentials' || /invalid login/i.test(signErr.message) ? 'Şifre yanlış.' : errorText(signErr));
      return;
    }
    setAskPw(false);
    await finish(uid);
  };
  // uid: silmeyi başlatan hesap. Bu arada oturum başka hesaba geçtiyse (ör. öteki sekme) o hesap silinmez.
  const finish = async (uid: string | undefined) => {
    setBusy(true);
    try {
      const now = (await supabase.auth.getSession()).data.session?.user.id;
      if (!uid || now !== uid) {
        setBusy(false);
        return Alert.alert('Hesap silinmedi', 'Bu arada başka bir hesapla giriş yapılmış. Silmek istediğin hesapla yeniden giriş yap.');
      }
      track('account.delete', { only: !!only });
      await deleteAccount();
      await signOutLocal();
      Alert.alert('Hesabın silindi');
    } catch (e) {
      setBusy(false);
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
        {subscribed && (
          <View style={styles.red}>
            <Text style={[styles.h, { color: colors.danger }]}>Aboneliğin Apple'da devam ediyor.</Text>
            <Text style={styles.text}>Hesabını silmek aboneliği durdurmaz; Apple ücret almaya devam eder. Önce aboneliğini iptal et.</Text>
            <Pressable onPress={storeManage} style={styles.redBtn} accessibilityRole="button">
              <Text style={{ fontWeight: '700', color: colors.danger }}>Aboneliği yönet</Text>
            </Pressable>
          </View>
        )}
        {only === null ? <ActivityIndicator color={colors.ink} /> : only ? (
          <View style={styles.card}>
            <Text style={styles.h}>Hesabını silersen ailen de silinir.</Text>
            <Text style={styles.text}>Ailende başka ebeveyn olmadığı için şunlar kalıcı olarak silinir:</Text>
            {[
              'hesabın ve çocuk profillerin,',
              'rutinler, onaylar, ödüller, inci ve Güneş Taşı geçmişi,',
              'mesajlar, fotoğraflar ve sesli mesajlar,',
              'davranış kayıtları (zor anlar) ve tanışma yanıtları,',
              'uzman paylaşımları (uzmanın erişimi hemen biter) ve uzmanın bu çocuklar için tuttuğu notlar, davranış hedefleri ve takip planı,',
              'oyun yedekleri.',
            ].map((t) => (
              <View key={t} style={{ flexDirection: 'row', gap: 8 }}><Text style={styles.text}>•</Text><Text style={[styles.text, { flex: 1 }]}>{t}</Text></View>
            ))}
            <Text style={styles.text}>Çocuğunun cihazındaki Moyo Oyun'un aileyle bağlantısı kapanır.</Text>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.h}>Yalnız senin hesabın silinir.</Text>
            <Text style={styles.text}>Ailende {other ? memberName(other) : 'başka bir ebeveyn'} da var. Aile, çocuklar ve kayıtlar onda kalır.</Text>
          </View>
        )}
        <Text style={styles.cap}>
          Kanunen saklamamız gereken ödeme kayıtları ve ekip işlem kaydı, e-posta adresin çıkarılarak süresi dolana kadar tutulur. Ücretsiz deneme hakkının tekrar kullanılmaması için e-posta adresinin geri çevrilemez bir özeti saklanır.{' '}
          <Text style={styles.link} onPress={() => navigation.navigate('LegalText', { key: 'gizlilik' })}>Ayrıntı</Text>
        </Text>
        <Text style={styles.h}>Bu işlem geri alınamaz. Onaylamak için SİL yaz:</Text>
        <TextInput value={typed} onChangeText={setTyped} autoCapitalize="characters" placeholder="SİL" placeholderTextColor={colors.faint}
          style={styles.input} accessibilityLabel="Onay için SİL yaz" />
        <Pressable onPress={confirm} disabled={!ok} style={[styles.cta, !ok && { opacity: 0.4 }]} accessibilityRole="button">
          {busy ? <ActivityIndicator color={colors.white} /> : (
            <><Ionicons name="trash-outline" size={18} color={colors.white} /><Text style={styles.ctaText}>Hesabımı kalıcı olarak sil</Text></>
          )}
        </Pressable>
      </ScrollView>
      <Sheet visible={askPw} title="Hesabını silmek için şifreni gir" onClose={() => { if (!busy) setAskPw(false); }}
        footer={(
          <Pressable onPress={() => { tap(); del(); }} disabled={!pw || busy} style={[styles.cta, { marginTop: 12 }, (!pw || busy) && { opacity: 0.4 }]} accessibilityRole="button">
            {busy ? <ActivityIndicator color={colors.white} /> : <Text style={styles.ctaText}>Hesabımı sil</Text>}
          </Pressable>
        )}>
        <TextInput value={pw} onChangeText={(v) => { setPw(v); setPwErr(''); }} secureTextEntry autoFocus autoCapitalize="none" autoComplete="password"
          textContentType="password" placeholder="Şifren" placeholderTextColor={colors.faint} style={[styles.input, { backgroundColor: colors.inset }]} accessibilityLabel="Şifren"
          onSubmitEditing={del} returnKeyType="done" />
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
  red: { backgroundColor: colors.dangerBg, borderRadius: radius.md, padding: 16, gap: 8 },
  redBtn: { alignSelf: 'flex-start', backgroundColor: colors.card, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 8 },
  h: { fontSize: 15, fontWeight: '700', color: colors.text },
  text: { fontSize: 14, lineHeight: 20, color: colors.muted },
  cap: { fontSize: 12, lineHeight: 17, color: colors.muted },
  link: { color: colors.link, fontWeight: '700', textDecorationLine: 'underline' },
  input: { letterSpacing: 0, backgroundColor: colors.card, borderRadius: radius.sm, paddingHorizontal: 14, height: 48, fontSize: 16, fontWeight: '700', color: colors.text },
  cta: { flexDirection: 'row', gap: 8, height: 52, borderRadius: radius.pill, backgroundColor: colors.danger, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.white, fontSize: 15, fontWeight: '700' },
});
