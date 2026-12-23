import React, { useEffect, useState } from 'react';
import { Alert, Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import { useAuth } from '../lib/auth';
import { suggestedName } from '../lib/socialAccount';
import { errorText } from '../lib/errors';
import { getPendingClinicInvite } from '../lib/clinicInvite';
import { acceptSignupConsent, markSignupConsent } from '../lib/legal';
import { tick } from '../lib/haptics';
import { Cta, Input, Layout, LinkText, styles } from './AuthScreens';

// Google / Apple ile gelen yeni kişi (ortak akislar.md 33): ad + Kullanım Koşulları. Hukuki satır kayıt ekranındakiyle aynı
// (hukuk/50 §1.1): koşullar önceden işaretsiz kutu, aydınlatma ve gizlilik bağlantı. Kabul edilmeden aile hesabı açılmaz.
export function FinishSignUpScreen({ navigation, onDone }: any) {
  const { session, completeSignUp, cancelSignUp } = useAuth();
  const email = session?.user.email ?? '';
  const hidden = email.endsWith('@privaterelay.appleid.com');
  const [name, setName] = useState(suggestedName(session?.user));
  const [terms, setTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  // Apple adı oturumdan hemen sonra yazılır: ekran önce açıldıysa boş alan dolsun, kişinin yazdığı değişmesin
  const late = suggestedName(session?.user);
  useEffect(() => { if (late) setName((v) => v || late); }, [late]);

  const submit = async () => {
    if (!name.trim()) return Alert.alert('Adını yaz.');
    setBusy(true);
    try {
      await completeSignUp(name, (await getPendingClinicInvite()) ?? undefined);
      await markSignupConsent(); // sunucuya yazılamazsa açılışta yeniden denenir (App.tsx)
      await acceptSignupConsent();
      onDone?.();
    } catch (e) {
      Alert.alert('Hesap açılamadı', errorText(e));
      setBusy(false);
    }
  };
  const cancel = async () => {
    setBusy(true);
    try { await cancelSignUp(); } catch (e) { Alert.alert('İptal edilemedi', errorText(e)); setBusy(false); }
  };

  return (
    <Layout title="Kaydını tamamla" subtitle={hidden || !email ? 'Son bir adım kaldı.' : `${email} ile hesabını açıyorsun.`}>
      <Input value={name} onChangeText={setName} placeholder="Adın" autoComplete="name" textContentType="name" />
      <Pressable onPress={() => { tick(); setTerms(!terms); }} style={styles.legalRow} accessibilityRole="checkbox" accessibilityState={{ checked: terms }}
        accessibilityLabel="Kullanım Koşulları'nı kabul ediyorum">
        <Ionicons name={terms ? 'checkbox' : 'square-outline'} size={20} color={terms ? colors.sel : colors.muted} />
        <Text style={styles.legalText}>
          <Text style={styles.legalLink} onPress={() => navigation.navigate('LegalText', { key: 'kosullar-parentapp' })}>Kullanım Koşulları</Text>'nı kabul ediyorum.{' '}
          <Text style={styles.legalLink} onPress={() => navigation.navigate('LegalText', { key: 'aydinlatma-ebeveyn' })}>Aydınlatma</Text>
          {'\u00A0·\u00A0'}
          <Text style={styles.legalLink} onPress={() => navigation.navigate('LegalText', { key: 'gizlilik' })}>Gizlilik</Text>
        </Text>
      </Pressable>
      <Cta label="Hesabımı aç" onPress={submit} busy={busy} disabled={!terms} />
      <LinkText onPress={() => { if (!busy) cancel(); }}>Vazgeç</LinkText>
    </Layout>
  );
}

// Uzman hesabıyla Moyo'ya giriş: roller karışmaz
export function ClinicianAccountScreen() {
  const { session, signOut } = useAuth();
  return (
    <Layout title="Bu bir uzman hesabı" subtitle={`${session?.user.email ?? 'Bu hesap'} Moyo Uzman'da kullanılıyor. Moyo'ya ebeveyn olarak girmek için başka bir e-posta ya da Google hesabı kullan.`}>
      <Cta label="Başka hesapla gir" onPress={signOut} />
    </Layout>
  );
}

export function AccountCheckFailedScreen({ onRetry }: { onRetry: () => void }) {
  const { signOut } = useAuth();
  return (
    <Layout title="Hesabın açılamadı" subtitle="İnternet bağlantını kontrol edip yeniden dene.">
      <Cta label="Yeniden dene" onPress={onRetry} />
      <LinkText onPress={signOut}>Çıkış yap</LinkText>
    </Layout>
  );
}
