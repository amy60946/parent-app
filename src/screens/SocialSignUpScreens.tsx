import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useAuth } from '../lib/auth';
import { NAMELESS, isHiddenEmail, signedUpWithApple, suggestedName } from '../lib/socialAccount';
import { errorText } from '../lib/errors';
import { getPendingClinicInvite } from '../lib/clinicInvite';
import { acceptSignupConsent, markSignupConsent } from '../lib/legal';
import TermsCheck from '../components/TermsCheck';
import { Cta, Input, Layout, LinkText } from './AuthScreens';

// Google / Apple ile gelen yeni kişi (ortak akislar.md 33): ad + Kullanım Koşulları. Hukuki satır kayıt ekranındakiyle aynı
// (hukuk/50 §1.1): koşullar önceden işaretsiz kutu, altında Aydınlatma Metni bağlantısı (`TermsCheck`). Kabul edilmeden aile hesabı açılmaz.
export function FinishSignUpScreen({ navigation, onDone }: any) {
  const { session, completeSignUp, cancelSignUp } = useAuth();
  const email = session?.user.email ?? '';
  const hidden = isHiddenEmail(email);
  const apple = signedUpWithApple(session?.user);
  const [name, setName] = useState(suggestedName(session?.user));
  const [terms, setTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  // Apple adı oturumdan hemen sonra yazılır: ekran önce açıldıysa boş alan dolsun, kişinin yazdığı değişmesin
  const late = suggestedName(session?.user);
  useEffect(() => { if (late) setName((v) => v || late); }, [late]);
  const askName = !(apple && late && name === late); // Apple adı verdiyse alan yok; kişi önce kendisi yazdıysa kalır

  const submit = async () => {
    if (!apple && !name.trim()) return Alert.alert('Adını yaz.');
    setBusy(true);
    try {
      await completeSignUp(name.trim() || NAMELESS, (await getPendingClinicInvite()) ?? undefined);
      await markSignupConsent(email); // sunucuya yazılamazsa açılışta yeniden denenir (App.tsx)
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
      {askName && <Input value={name} onChangeText={setName} placeholder={apple ? 'Adın (isteğe bağlı)' : 'Adın'} maxLength={80} autoComplete="name" textContentType="name" />}
      <TermsCheck on={terms} onChange={setTerms} navigation={navigation} />
      <Cta label="Hesabımı aç" onPress={submit} busy={busy} disabled={!terms} />
      <LinkText onPress={() => { if (!busy) cancel(); }}>Vazgeç</LinkText>
    </Layout>
  );
}

// Uzman hesabıyla Moyo'ya giriş: roller karışmaz
export function ClinicianAccountScreen() {
  const { session, signOut } = useAuth();
  return (
    <Layout title="Bu bir uzman hesabı" subtitle={`${session?.user.email ?? 'Bu hesap'} Leikki Uzman'da kullanılıyor. Leikki'ye ebeveyn olarak girmek için başka bir e-posta ya da Google hesabı kullan.`}>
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
