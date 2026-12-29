import React, { useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import { useAuth } from '../lib/auth';
import { mfaErrorText, spendRecoveryCode, verifyCode } from '../lib/mfa';
import { cleanCode, cleanRecovery } from '../lib/mfaCore';
import { isPasswordless } from '../lib/socialAccount';
import { SITE_HOST } from '../lib/addresses';
import { useLive } from '../lib/useLive';
import { track } from '../lib/track';
import { colors } from '../theme';
import { Cta, Input, Layout, LinkText } from './AuthScreens';

// Girişte ikinci adım (ortak sozlesme/uzman-guvenligi.md §1). Kodlar ölçüme, günlüğe ya da hata bildirimine yazılmaz.

export const MfaError = ({ text }: { text: string }) => (text ? <Text style={styles.error} accessibilityLiveRegion="polite">{text}</Text> : null);

// Kod alanı + düğme: girişte ve ayarda aynı parça. Yanlış kodda alan boşalır, yazılan kod bir daha gönderilmez.
export function CodeForm({ label, run }: { label: string; run: (code: string) => Promise<void> }) {
  const [code, setCode, codeNow] = useLive('');
  const [busy, setBusy, busyNow] = useLive(false);
  const [note, setNote] = useState('');
  const submit = async () => {
    if (busyNow()) return;
    if (codeNow().length < 6) return setNote('6 haneli kodu yaz.');
    setBusy(true); setNote('');
    try { await run(codeNow()); } catch (e) { setCode(''); setNote(mfaErrorText(e)); } finally { setBusy(false); }
  };
  return (
    <>
      <Input value={code} onChangeText={(t) => { setCode(cleanCode(t)); setNote(''); }} placeholder="6 haneli kod" accessibilityLabel="6 haneli doğrulama kodu"
        keyboardType="number-pad" autoComplete="one-time-code" textContentType="oneTimeCode" autoCorrect={false} onSubmitEditing={submit} returnKeyType="done" />
      <MfaError text={note} />
      <Cta label={label} onPress={submit} busy={busy} />
    </>
  );
}

// reset: şifre yenileme bağlantısından gelindi, koddan sonra yeni şifre ekranı açılır
export function MfaCodeScreen({ onDone, reset }: { onDone: () => void; reset?: boolean }) {
  const { signOut } = useAuth();
  const [recover, setRecover] = useState(false);
  if (recover) return <RecoverScreen onBack={() => setRecover(false)} reset={reset} />;
  return (
    <Layout title="Doğrulama kodu" subtitle="Doğrulama uygulamandaki 6 haneli kodu yaz.">
      <CodeForm label="Devam et" run={async (c) => { await verifyCode(c); track('mfa.code'); onDone(); }} />
      <LinkText onPress={() => setRecover(true)}>Doğrulama uygulamama erişemiyorum</LinkText>
      <LinkText onPress={signOut}>Çıkış yap</LinkText>
    </Layout>
  );
}

function RecoverScreen({ onBack, reset }: { onBack: () => void; reset?: boolean }) {
  const { signOutLocal, session } = useAuth();
  const again = isPasswordless(session?.user) ? 'Yeniden giriş yaparsın' : 'Şifrenle yeniden girersin';
  const [code, setCode, codeNow] = useLive('');
  const [busy, setBusy, busyNow] = useLive(false);
  const [note, setNote] = useState('');
  const submit = async () => {
    if (busyNow()) return;
    const c = cleanRecovery(codeNow());
    if (c.length < 10) return setNote('Kurtarma kodu 10 karakterdir.');
    setBusy(true); setNote('');
    try {
      await spendRecoveryCode(c);
      track('mfa.recover');
      // Sunucu bütün oturumları kapattı; bu cihazdaki de kapanır
      Alert.alert('İki adımlı doğrulama kapandı', reset
        ? 'Şifreni yenilemek için yeni bir bağlantı iste.'
        : 'Yeniden giriş yap. İstersen Aile › Hesap bölümünden yeniden açarsın.');
      await signOutLocal();
    } catch (e) { setNote(mfaErrorText(e)); } finally { setBusy(false); }
  };
  return (
    <Layout title="Kurtarma kodu" onBack={onBack}
      subtitle={`Kurtarma kodlarından birini yaz. İki adımlı doğrulama kapanır ve bütün cihazlardan çıkış yapılır. ${again}; istersen ayarlardan yeniden açarsın.`}>
      <Input value={code} onChangeText={(t) => { setCode(t); setNote(''); }} placeholder="Kurtarma kodu" autoCapitalize="characters" autoCorrect={false}
        autoComplete="off" onSubmitEditing={submit} returnKeyType="done" />
      <MfaError text={note} />
      <Cta label="Kodu kullan" onPress={submit} busy={busy} />
      <Text style={styles.small}>{`Kurtarma kodun yoksa destek@${SITE_HOST} adresine kayıtlı e-postandan yaz. Kimliğini doğruladıktan sonra yardımcı oluruz.`}</Text>
    </Layout>
  );
}

const styles = StyleSheet.create({
  small: { fontSize: 14, lineHeight: 20, color: colors.muted, textAlign: 'center' },
  error: { fontSize: 14, lineHeight: 20, color: colors.danger },
});
