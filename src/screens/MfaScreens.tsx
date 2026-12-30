import React, { useState } from 'react';
import { Alert, Linking, StyleSheet, Text } from 'react-native';
import { useAuth } from '../lib/auth';
import { mfaErrorText, verifyCode } from '../lib/mfa';
import { cleanCode } from '../lib/mfaCore';
import { SUPPORT_MAIL } from '../lib/addresses';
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

export function MfaCodeScreen({ onDone }: { onDone: () => void }) {
  const { signOut } = useAuth();
  const [noApp, setNoApp] = useState(false);
  if (noApp) return <NoAppScreen onBack={() => setNoApp(false)} />;
  return (
    <Layout title="Doğrulama kodu" subtitle="Doğrulama uygulamandaki 6 haneli kodu yaz.">
      <CodeForm label="Devam et" run={async (c) => { await verifyCode(c); track('mfa.code'); onDone(); }} />
      <LinkText onPress={() => setNoApp(true)}>Doğrulama uygulamama erişemiyorum</LinkText>
      <LinkText onPress={signOut}>Çıkış yap</LinkText>
    </Layout>
  );
}

// Telefonu yanında olmayan destek ekibine yazar (kurtarma kodu yok: Oguz, 30 Aralık 2026)
function NoAppScreen({ onBack }: { onBack: () => void }) {
  const write = () => { Linking.openURL(`mailto:${SUPPORT_MAIL}?subject=${encodeURIComponent('İki adımlı doğrulama')}`)
    .catch(() => Alert.alert('E-posta uygulaması açılamadı', `${SUPPORT_MAIL} adresine yaz.`)); };
  return (
    <Layout title="Uygulamana erişemiyor musun?" onBack={onBack}
      subtitle={`${SUPPORT_MAIL} adresine kayıtlı e-postandan yaz. Kimliğini doğruladıktan sonra yardımcı oluruz.`}>
      <Text style={styles.small}>Başka bir cihazına da doğrulama uygulaması eklediysen oradaki kodla girebilirsin.</Text>
      <Cta label="E-posta yaz" onPress={write} />
    </Layout>
  );
}

const styles = StyleSheet.create({
  small: { fontSize: 14, lineHeight: 20, color: colors.muted, textAlign: 'center' },
  error: { fontSize: 14, lineHeight: 20, color: colors.danger },
});
